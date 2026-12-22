// Deliberately usable from file:// without an ES module loader or server.
globalThis.KydeVerify = (() => {
  "use strict";
  const pins = Object.freeze([]); // Release: independently supplied SHA-256 key IDs.
  const limit = 32 * 1024 * 1024;
  const bytes = s => new TextEncoder().encode(s);
  // Keep the entire signed tree, including future extension fields.
  // Emit keys in UTF-16 order even when they look like array indices.
  function canonical(value) {
    if (value === null || typeof value !== "object") {
      require(typeof value !== "number" || Number.isSafeInteger(value), "Unsupported signed number.");
      require(typeof value !== "string" || !/[\uD800-\uDFFF]/u.test(value), "Invalid Unicode.");
      return JSON.stringify(value);
    }
    if (Array.isArray(value)) return "[" + value.map(canonical).join(",") + "]";
    return "{" + Object.keys(value).sort().map(k => canonical(k) + ":" + canonical(value[k])).join(",") + "}";
  }
  const second = s => s.slice(0, 19) + "Z";
  const hex = a => Array.from(new Uint8Array(a), b => b.toString(16).padStart(2, "0")).join("");
  const hash = async a => hex(await crypto.subtle.digest("SHA-256", a));
  const digest = s => s ? hash(bytes(s)) : null;
  const require = (ok, message) => { if (!ok) throw new Error(message); };
  function decode(s, length) {
    require(typeof s === "string" && /^[A-Za-z0-9_-]+$/.test(s), "Invalid encoding.");
    const raw = atob(s.replaceAll("-", "+").replaceAll("_", "/"));
    require(raw.length === length && btoa(raw).replaceAll("+", "-").replaceAll("/", "_")
      .replace(/=+$/, "") === s, "Invalid key or signature length.");
    return Uint8Array.from(raw, c => c.charCodeAt(0));
  }

  function parse(text) {
    require(typeof text === "string" && text.length <= limit, "Choose a JSON file up to 32 MiB.");
    const value = JSON.parse(text);
    // JSON.parse accepts duplicate keys. Check decoded names before trusting the object.
    const stack = [];
    for (const token of text.matchAll(/"(?:\\.|[^"\\])*"\s*:?|[{}\[\]]/g)) {
      const t = token[0];
      if (t === "{" || t === "[") stack.push(new Set());
      else if (t === "}" || t === "]") stack.pop();
      else if (t.endsWith(":")) {
        const name = JSON.parse(t.slice(0, -1));
        require(!stack.at(-1).has(name), "Duplicate JSON field.");
        stack.at(-1).add(name);
      }
      require(stack.length <= 64, "Too many nested fields.");
    }
    return value;
  }

  // Two pinned RFC 3161 profiles. Never import trust anchors from the upload.
  const authorities = {
    freetsa: {
      "32e841a95cc1164101ffde41298ef2fc75c1c4372ef095e88a6bbd47dfb191fc": ["20260215194422", "20400202194422"]
    },
    sectigo: {
      "d14751ba71cd8883e560166406cf62cd229a5fe91e308d301976feb23ea90156": ["20260325000000", "20370624235959"],
      "a1275b9c448e09844a9c729d623ae5718d84733e0477b86a451895c5fe909ead": ["20250327000000", "20360321235959"],
      "628f3382fbc41070c3f68dd0e1836cde5027aff295f39ffb1d587dd3e0b949b7": ["20240115000000", "20350414235959"],
      "1b301a2c8cfec98e087fe49aa1193b49da4a7d461914e7fcc124a3478601ec04": ["20240115000000", "20350414235959"]
    }
  };
  const need = ok => require(ok, "Invalid timestamp proof.");
  function parts(data) {
    const out = [];
    for (let i = 0; i < data.length;) {
      const start = i;
      need(i + 2 <= data.length && out.length < 128);
      const tag = data[i++];
      let n = data[i++];
      if (n >= 128) {
        const k = n - 128;
        need(k > 0 && k <= 3 && i + k <= data.length && data[i]);
        n = 0;
        for (let j = 0; j < k; j++) n = n * 256 + data[i++];
        need(n >= 128);
      }
      need(i + n <= data.length);
      out.push({tag, raw:data.subarray(start, i+n), data:data.subarray(i, i+n)});
      i += n;
    }
    return out;
  }
  function value(obj, tag) { need(obj.tag === tag); return obj.data; }
  const children = (obj, tag=48) => parts(value(obj, tag));
  function one(items) { need(items.length === 1); return items[0]; }
  const oid = obj => hex(value(obj, 6));
  function component(obj) {
    let v = value(obj, 2);
    need(v.length && v[0] < 128);
    if (!v[0]) { need(v[1] >= 128); v = v.slice(1); }
    need(v.length <= 48);
    const out = new Uint8Array(48);
    out.set(v, 48-v.length);
    return out;
  }
  async function timestamp(provider, token, root, day) {
    need(typeof token === "string" && token.length <= 90000);
    const encoded = atob(token);
    need(btoa(encoded) === token && encoded.length <= 65536);
    const raw = Uint8Array.from(encoded, x => x.charCodeAt(0));
    const reply = children(one(parts(raw)));
    need(reply.length === 2 && ["00","01"].includes(hex(value(children(reply[0])[0], 2))));
    const content = children(reply[1]);
    need(content.length === 2 && oid(content[0]) === "2a864886f70d010702");
    const cms = children(one(children(content[1], 160)));
    need(cms.length === 5);
    const tst = "2a864886f70d0109100104", sha = "6086480165030402";
    const enc = children(cms[2]);
    need(enc.length === 2 && oid(enc[0]) === tst);
    const info = value(one(children(enc[1], 160)), 4);
    const fields = children(one(parts(info))), imprint = children(fields[2]);
    need(hex(value(fields[0], 2)) === "01" && imprint.length === 2 &&
      oid(children(imprint[0])[0]) === sha+"01" && hex(value(imprint[1], 4)) === root);
    const when = new TextDecoder().decode(value(fields[4], 24));
    const matches = [];
    for (const c of children(cms[3], 160)) {
      const validity = authorities[provider][await hash(c.raw)];
      if (validity) matches.push({c, validity});
    }
    const {c, validity: [from, until]} = one(matches);
    // A snapshot requested just before midnight can be stamped up to 15s later.
    const tomorrow = new Date(Date.parse(day + "T00:00:00Z") + 86400000).toISOString().slice(0,10);
    const date = when.slice(0,8), clock = when.slice(8,14);
    need(/^\d{14}(\.\d+)?Z$/.test(when) && /^(?:[01]\d|2[0-3])[0-5]\d[0-5]\d$/.test(clock)
      && (date === day.replaceAll("-", "") || (date === tomorrow.replaceAll("-", "") && clock < "000015")) &&
      when.slice(0,14) >= from && when.slice(0,14) <= until);
    const cert = children(children(c)[0]);
    const signer = children(one(children(cms[4], 49)));
    const sid = children(signer[1]), ec = provider === "freetsa";
    need(signer.length === 6 && sid.length === 2 && hex(sid[0].raw) === hex(cert[3].raw)
      && hex(sid[1].raw) === hex(cert[1].raw));
    need(hex(one(children(cms[1],49)).raw) === hex(signer[2].raw)
      && oid(children(signer[2])[0]) === sha+(ec ? "03" : "02")
      && oid(children(signer[4])[0]) === (ec ? "2a8648ce3d040304" : "2a864886f70d010101"));
    const attrs = new Map(), digest = ec ? "SHA-512" : "SHA-384";
    for (const item of children(signer[3], 160)) {
      const pair = children(item), id = oid(pair[0]);
      need(pair.length === 2 && !attrs.has(id));
      attrs.set(id, one(children(pair[1], 49)));
    }
    need(oid(attrs.get("2a864886f70d010903")) === tst &&
      hex(value(attrs.get("2a864886f70d010904"), 4)) === hex(await crypto.subtle.digest(digest, info)));
    const signed = signer[3].raw.slice();
    signed[0] = 49;
    const alg = ec ? {name:"ECDSA", namedCurve:"P-384", hash:digest}
                   : {name:"RSASSA-PKCS1-v1_5", hash:digest};
    const key = await crypto.subtle.importKey("spki", cert[6].raw, alg, false, ["verify"]);
    let sig = value(signer[5], 4);
    if (ec) {
      const pair = children(one(parts(sig)));
      need(pair.length === 2);
      sig = new Uint8Array([...component(pair[0]), ...component(pair[1])]);
    }
    need(await crypto.subtle.verify(alg, key, sig, signed));
  }

  async function verifyDays(r) {
    const days = r.daily_anchors === undefined ? [] : r.daily_anchors;
    need(Array.isArray(days));
    let last = "", summary = "";
    for (const a of days) {
      const {day, path, stamps} = a;
      need(/^\d{4}-\d\d-\d\d$/.test(day) && day > last &&
        new Date(day).toISOString().slice(0,10) === day);
      last = day;
      const heads = ["baseline", "record"].map(k => {
        need(Number.isSafeInteger(a[k]) && a[k] >= 0);
        return a[k] ? r[k+"_chain"][a[k]-1].signature : "";
      });
      need(heads.some(Boolean) && Array.isArray(path) && path.length <= 64);
      let node = await hash(bytes(["", "kyde.day.v1", day, ...heads].join("\0")));
      for (const sibling of path) {
        need(typeof sibling === "string" && /^[0-9a-f]{64}$/.test(sibling));
        const pair = [node, sibling].sort().join("");
        node = await hash(new Uint8Array([1, ...pair.match(/../g).map(s => parseInt(s,16))]));
      }
      need(node === a.root && Object.keys(stamps).sort().join() === "freetsa,sectigo");
      const labels = [];
      for (const name of Object.keys(authorities)) {
        if (stamps[name] !== null) await timestamp(name, stamps[name], node, day);
        labels.push(name + (stamps[name] === null ? " not anchored that day" : " anchored"));
      }
      summary = day + " (baseline " + a.baseline + ", record " + a.record + ") " + labels.join(", ") + ".";
    }
    return summary ? days.length+" daily proofs checked. Latest snapshot "+summary : "No independent timestamp supplied.";
  }

  async function verify(text, trusted = pins) {
    let where = "File";
    try {
      const r = parse(text);
      const incident = r?.record_format === "kyde.incident.v1";
      if (!incident && typeof r?.record_format === "string" && r.record_format !== "kyde.record.v1")
        return {status:"unsupported", message:"This Record version needs a different verifier."};
      require(!r?.proof_withheld, "Private historical entries withheld.");
      require(incident || r?.record_format === "kyde.record.v1" && typeof r.service_name === "string"
        && typeof r.baseline_account === "string" && r.baseline_account, "Choose a Kyde Record v1 JSON file.");
      require(globalThis.crypto?.subtle, "WebCrypto is unavailable. Use a current browser.");
      const keys = new Map(), used = new Set(), records = new Map(), stamps = new Map();
      require(Array.isArray(r.jwks?.keys) && r.jwks.keys.length, "Missing public keys.");
      for (const [i, k] of r.jwks.keys.entries()) {
        where = "Key " + (i + 1);
        require(k.kty === "OKP" && k.crv === "Ed25519" && k.use === "sig" && k.alg === "EdDSA"
          && !("d" in k), "Expected an Ed25519 public signing key.");
        const raw = decode(k.x, 32);
        require(!keys.has(k.kid) && await hash(raw) === k.kid, "Duplicate or mismatched key fingerprint.");
        keys.set(k.kid, await crypto.subtle.importKey("raw", raw, "Ed25519", false, ["verify"]));
      }
      if (incident) {
        where = "Incident seal";
        const p = r.seal?.payload;
        require(Object.keys(r).sort().join() === "entries,jwks,record_format,seal"
          && Object.keys(r.seal).sort().join() === "payload,signature"
          && p.type === r.record_format && keys.size === 1 && keys.has(p.kid)
          && Array.isArray(r.entries) && r.entries.length === p.count && p.count >= 2,
          "Incomplete Incident Report.");
        require(await crypto.subtle.verify("Ed25519", keys.get(p.kid), decode(r.seal.signature, 64),
          bytes(canonical(p))), "Signature does not match the incident.");
        let head = null;
        for (const [i, entry] of r.entries.entries()) {
          where = "Incident entry " + (i + 1);
          require(entry.case_id === p.case_id && entry.previous_sha256 === head
            && (entry.kind === "review") === (i === p.count - 1), "Incident chain does not match.");
          head = await digest(canonical(entry));
        }
        require(head === p.head_sha256, "Incident seal does not match.");
        const known = trusted.includes(p.kid);
        return {status: known ? "valid" : "untrusted", count:p.count, ids:[p.kid], latest:p.signed_at,
          message: (known ? "Valid. " : "Signature matches, but the signing key is not independently trusted. ")
            + "Incident Report sealed " + p.signed_at.slice(0, 10) + " UTC."};
      }
      const agent = await digest(r.baseline_account + "\0" + r.service_name);
      let approved = null, version = 0, review = null, revision = 0, changes = null, passed = null;
      const versions = new Map(), signatures = new Set(), retired = new Set();
      const predecessor = r.unsigned_predecessor_sha256;
      if (Object.hasOwn(r, "unsigned_predecessor_sha256")) {
        require(r.baseline_chain?.length && typeof predecessor === "string"
          && /^[a-f0-9]{64}$/.test(predecessor), "Invalid unsigned predecessor.");
      }
      let count = 0, latest = "", head = null;
      for (const baseline of [true, false]) {
        where = baseline ? "Baseline" : "Events";
        const chain = baseline ? r.baseline_chain : r.service_name ? r.record_chain : [];
        require(Array.isArray(chain), "Missing chain.");
        if (!r.service_name) require(!r.record_chain?.length, "Unexpected agent data.");
        let previous = null;
        for (const [i, entry] of chain.entries()) {
          where = (baseline ? "Baseline " : "Event ") + (i + 1);
          require(entry && Object.keys(entry).sort().join() === "payload,signature", "Missing signed entry.");
          const p = entry.payload;
          require(p && typeof p === "object" && !Array.isArray(p), "Invalid signed fields.");
          require(keys.has(p.kid), "Missing matching public key.");
          require(await crypto.subtle.verify("Ed25519", keys.get(p.kid), decode(entry.signature, 64),
            bytes(canonical(p))), "Signature does not match the entry.");
          require(p.type === (baseline ? "kyde.baseline.v1" : "kyde.entry.v1")
            && p.account === r.baseline_account && p.service_name === r.service_name,
            "This entry belongs to a different record.");
          require(p.previous_signature === previous, "Missing or out-of-order entry.");
          require(p.seq === i+1 && p.signed_at && p.method_version && p.agent === agent,
            "Sequence, agent or signing metadata does not match.");
          previous = entry.signature;
          used.add(p.kid);
          count++;
          const at = baseline ? p.confirmed_at : p.at;
          if (!latest || Date.parse(at) > Date.parse(latest)) latest = at;
          if (baseline) {
            require(p.previous_hash === (head ? head.hash : predecessor ?? null)
              && p.scope === (r.service_name ? "agent" : "organization"), "Baseline history does not match.");
            head = p;
            signatures.add(entry.signature);
            stamps.set(p.hash + "|" + p.confirmed_at, p);
          } else {
            if (p.kind === "validation") {
              const v = p.validation, approval = v.action === "approved";
              const pair = v.snapshot_sha256 + ":" + v.evidence_sha256;
              const human = ["tests", "deployment"].includes(v.source);
              require(/^[a-f0-9]{64}:[a-f0-9]{64}$/.test(pair) && p.event === null
                && p.baseline_sha256 === v.snapshot_sha256 && !!p.person_id === human
                && !!p.role === human && p.via === (human ? "dashboard" : "automatic")
                && v.version === version + Number(approval)
                && v.reference_sha256 === (approved ? approved.slice(0, 64) : null),
                "Invalid validation reference.");
              if (v.action === "recommended") {
                require(["live", "deployment", "model_watch"].includes(v.source) && v.result === null
                  && v.categories.length && v.review_id && v.changes_sha256 && pair === approved
                  && (!review || v.review_id === review) && v.revision === revision + 1,
                  "Invalid re-validation recommendation.");
                review = v.review_id; changes = v.changes_sha256; revision++; passed = null;
              } else {
                require(v.source === "tests" && v.review_id === review && v.revision === revision
                  && v.changes_sha256 === changes, "Stale validation review.");
                if (v.action === "result") {
                  require(review && ["pass", "fail"].includes(v.result), "Invalid test result.");
                  passed = v.result === "pass" ? pair : null;
                } else {
                  require(approval && v.result === "pass" && (!version || passed === pair),
                    "Missing matching test result.");
                  approved = pair; version++; review = changes = passed = null; revision = 0;
                }
              }
              continue;
            }
            if (["role_assigned", "role_revoked"].includes(p.kind)) {
              require(p.person_id && p.from && ["accountable","monitor"].includes(p.role), "Incomplete role.");
              continue;
            }
            if (p.kind === "control_assigned") {
              require(typeof p.control_id === "string" && "catalog" in p && p.from, "Incomplete control.");
              continue;
            }
            if (p.kind === "baseline_retired") {
              require(signatures.has(p.retired_signature), "Retired baseline does not match.");
              retired.add(p.retired_signature);
              continue;
            }
            if (p.kind === "baseline_version") {
              require(p.version >= 1 && p.sha256 && "adopted_by" in p && "confirmed_by" in p
                && (!versions.has(p.version) || versions.get(p.version) === p.sha256)
                && (!versions.has(p.version - 1) || versions.get(p.version - 1) === p.prev_sha256),
                "Baseline version does not match.");
              versions.set(p.version, p.sha256);
              continue;
            }
            if (!records.has(p.ref)) records.set(p.ref, {stack: [], notes: new Map()});
            const rec = records.get(p.ref);
            if (p.kind !== "event") {
              const expected = p.recipient_call
                ? rec.recipients?.get(p.recipient_call.record_id) : (rec.hash ?? null);
              require(p.event_ref === expected, "Link to event does not match.");
            }
            if (p.kind === "event") {
              require(["otel","hook","mcp"].includes(p.event.source) && p.event.outcome
                && p.event.baseline_sha256 === p.baseline_sha256, "Incomplete event.");
              rec.hash = await digest(canonical(p));
              if ("recipient_record_id" in p) {
                rec.recipients ??= new Map();
                rec.recipients.set(p.recipient_record_id, rec.hash);
              }
              if (rec.action?.kind === "closure") {
                rec.stack = []; rec.action = null; rec.event = null; rec.notes.clear();
              }
              rec.event ??= p;
            } else if (p.kind === "reason") {
              if (!rec.notes.has(p.alert_id)) rec.notes.set(p.alert_id, []);
              rec.notes.get(p.alert_id).push(p);
            }
            else {
              if (p.kind === "undo") {
                const index = rec.stack.findLastIndex(d => d.alert_id === p.alert_id);
                const prior = rec.stack[index];
                if (p.answer === "unextend") {
                  require(p.ref.startsWith("P-") && prior?.answer === "yes_from_now_on", "Invalid extension undo.");
                  rec.unextended = p.at;
                } else if (prior) rec.stack.splice(index, 1);
                require(p.undoes === (prior ? await digest(canonical(prior)) : null), "Undo target does not match.");
              } else {
                require(["decision", "closure"].includes(p.kind), "Unknown action.");
                rec.stack.push(p);
              }
              rec.action = rec.stack.at(-1);
              rec.notes.set(p.alert_id, []);
            }
          }
        }
      }
      where = "Record";
      if (Object.hasOwn(r, "empty_record_proof")) {
        const {empty_record_proof: proof, ...rest} = r;
        const p = proof.payload;
        require(!count && r.service_name && r.baseline_account && !r.cases.length
          && !r.decisions.length && !r.daily_anchors.length && p.type === "kyde.empty-record.v1"
          && p.sha256 === await digest(canonical(rest)) && keys.has(p.kid)
          && await crypto.subtle.verify("Ed25519", keys.get(p.kid), decode(proof.signature, 64),
            bytes(canonical(p))), "Invalid empty snapshot.");
        used.add(p.kid);
        latest = r.generated_at;
      }
      require(count || r.empty_record_proof, "No signed entries.");
      if (retired.has(r.baseline_chain.at(-1)?.signature)) head = null;
      require(head ? r.contract?.hash === head.hash && r.contract.confirmed_at === head.confirmed_at
        && r.contract.schema_version === head.schema_version : r.contract === null, "Current baseline does not match.");
      if (r.service_name) {
        const c = r.contract_in_force;
        const actor = (by, id, p) => (id ?? null) === p.confirmed_by
          && (p.confirmed_by === null ? by === null
            : r.disclosure === "shared" ? canonical(by) === canonical({person_id:id, role:p.role})
            : typeof by?.email === "string" && by.email.trim() && by.role === p.role);
        require(head ? c?.hash === head.hash && c.confirmed_at === second(head.confirmed_at)
          && c.confirmed_via === head.confirmed_via && actor(c.confirmed_by, c.person_id, head) : c === null,
          "Current confirmation does not match.");
        for (const [i, item] of r.baseline_confirmations.entries()) {
          where = "Confirmation " + (i + 1);
          const p = stamps.get(item.hash + "|" + item.occurred_at);
          // t50 17.12.: like verify_baseline.py, person_id must be present (null for no person)
          require(p && Object.hasOwn(item, "person_id") && item.detected_at === p.confirmed_at && item.at === second(p.confirmed_at)
            && item.via === p.confirmed_via && actor(item.by, item.person_id, p), "Confirmation does not match.");
        }
        await compare(r, records, name => { where = name; });
      }
      where = "Daily anchor";
      const days = await verifyDays(r);
      const ids = [...used], known = ids.every(id => trusted.includes(id));
      return {status: known ? "valid" : "untrusted", count, ids, latest,
        message: (known ? "Valid. " : "Signatures match, but the signing key is not independently trusted. ")
          + (count ? count + " signed " + (count === 1 ? "entry" : "entries") + ". Latest signed date: "
          + latest.slice(0, 10) + " UTC. " + days : "Signed snapshot. No signed history.")
          + (predecessor ? " The earlier baseline is unsigned." : "")};
    } catch (e) {
      const reason = e.name === "NotSupportedError" ? "This browser does not support Ed25519."
        : e.name === "Error" ? e.message : "Invalid JSON or missing fields.";
      return {status: "invalid", message: where + ": " + reason};
    }
  }

  async function compare(r, records, locate) {
    const expected = new Set(), seen = new Set();
    const labels = new Map(Object.entries({real:"no", denied:"no", intended:"yes_once",
      approved:"yes_once", approved_extended:"yes_from_now_on", learn:"yes_from_now_on",
      false_alarm:"wrong_detection"}));
    const clocks = (x, p) => p && x.occurred_at === p.occurred_at && x.detected_at === p.detected_at;
    const person = (x, p) => x.by && x.by.role === p.role && x.person_id === p.person_id
      && (r.disclosure !== "shared" || canonical(x.by) === canonical({person_id:p.person_id, role:p.role}));
    for (const [i, c] of r.cases.entries()) {
      locate("Case " + (i + 1));
      const ref = String(c.id), rec = records.get(ref), p = rec?.action;
      require(!seen.has(ref) && clocks(c, rec?.event) && c.kind === rec.event.event.type, "Event or times do not match.");
      const detail = p?.recipient_call ?? rec.event.recipient_call ?? null;
      require(canonical(c.recipient_call ?? null) === canonical(detail)
        && (!p?.recipient_call || c.answer_text === p.answer_text), "Recipient does not match.");
      seen.add(ref);
      if (!p) {
        require(!c.by && !c.closed_by && ["open","pending","expired","timed_out"].includes(c.status),
          "No signed decision for this status.");
        continue;
      }
      require((labels.get(c.answer) ?? c.answer) === p.answer && c.answered_at === second(p.at)
        && c.status === (ref.startsWith("P-") ? c.answer : "resolved"), "Answer does not match.");
      if (p.kind === "closure") require(c.closed_by === "kyde" && !c.by, "Kyde closed this case.");
      else {
        require(!c.closed_by && (p.person_id ? person(c, p) : !c.by), "Decision maker does not match.");
        if (p.person_id) expected.add(ref);
      }
    }
    for (const [i, d] of r.decisions.entries()) {
      locate("Decision " + (i + 1));
      const ref = "case_id" in d ? String(d.case_id) : "P-" + d.hold_id;
      require(expected.delete(ref), "Unexpected decision.");
      const {action:p, event} = records.get(ref);
      const notes = records.get(ref).notes.get(p.alert_id);
      require(canonical(d.recipient_call ?? null) === canonical(p.recipient_call ?? null)
        && (!p.recipient_call || d.what === p.answer_text), "Recipient decision does not match.");
      require(d.answer === p.answer && d.at === second(p.at) && d.via === p.via
        && person(d, p) && clocks(d, event) && d.channel === p.channel && d.event_ref === p.event_ref
        && d.control_id === p.control_id && d.extension_undone_at === records.get(ref).unextended, "Decision details do not match.");
      require(notes.length === d.reasons.length && d.reason === (d.reasons.at(-1)?.reason ?? null)
        && d.reason_at === (notes.at(-1)?.at ?? null), "Reason does not match.");
      for (const [j, n] of notes.entries()) {
        const x = d.reasons[j];
        const matches = r.disclosure === "shared"
          ? x.reason === null && n.reason_sha256 === x.sha256
          : n.reason_sha256 === await digest(x.reason);
        require(matches && n.person_id === x.person_id
          && n.at === x.at, "Reason " + (j + 1) + " does not match.");
      }
    }
    locate("Record");
    const c = r.counts;
    require(!expected.size && c.unusual === r.cases.length && c.decided_by_person === r.decisions.length
      && c.closed_by_kyde === r.cases.filter(x => x.closed_by === "kyde").length
      && c.open === r.cases.filter(x => ["open","pending"].includes(x.status)).length
      && c.baseline_confirmations === r.baseline_confirmations.length, "Missing decisions or inconsistent totals.");
  }

  return Object.freeze({verify, pins, limit, timestamp});
})();

if (typeof document !== "undefined") {
  let summary = "Choose a Kyde Record on this page first.";
  // The host can read the verdict. It cannot provide a URL, a file or trusted keys.
  try {
    if (typeof document.modelContext?.registerTool === "function") {
      Promise.resolve(document.modelContext.registerTool({
        name: "verify_record",
        description: "Return the local verification result for the Record selected by the user. No file contents.",
        inputSchema: {type:"object", properties:{}, additionalProperties:false},
        annotations: {readOnlyHint:true, consequentialHint:false},
        execute: async () => summary
      })).catch(() => {});
    }
  } catch { /* Optional browser feature. Keep the local verifier available. */ }
  if (document.getElementById("kyde-verifier")) {
    const root = document.getElementById("kyde-verifier");
    const input = root.querySelector("input"), zone = root.querySelector("label");
    const output = root.querySelector("section");
    let generation = 0;
    function show({status, message, ids}) {
      summary = status + ". " + message;
      output.hidden = false;
      output.dataset.state = status;
      output.querySelector("strong").textContent = message;
      output.querySelector("pre").textContent = ids ? "Signing key fingerprints\n" + ids.join("\n") : "";
    }
    async function check(files) {
      const id = ++generation;
      if (files.length !== 1 || files[0].size > KydeVerify.limit)
        return show({status:"invalid", message:"Choose one JSON file up to 32 MiB."});
      show({status:"pending", message:"Checking signatures…"});
      try {
        const text = new TextDecoder("utf-8", {fatal:true}).decode(await files[0].arrayBuffer());
        const result = await KydeVerify.verify(text);
        if (id === generation) show(result);
      } catch {
        if (id === generation) show({status:"invalid", message:"Could not read the file as UTF-8."});
      }
    }
    input.addEventListener("change", () => { check([...input.files]); input.value = ""; });
    document.addEventListener("dragover", e => { e.preventDefault(); zone.classList.add("active"); });
    document.addEventListener("dragleave", () => zone.classList.remove("active"));
    document.addEventListener("drop", e => {
      e.preventDefault(); zone.classList.remove("active"); check([...e.dataTransfer.files]);
    });
  }
}
