// Demo page only. Load the unmodified Score verify.js first.
// Supply the demo fingerprint from the published build, never from an upload.
// No production trust pins are added. demo_example is an unsigned label.
globalThis.verifyKydeDemo = async function (text, pinnedDemoKid) {
  const result = await globalThis.KydeVerify.verify(text, [pinnedDemoKid]);
  if (result.status !== "valid") return result;
  const r = JSON.parse(text);
  if (r.record_format !== "kyde.incident.v1" ||
      r.jwks.keys[0].demo_example !== true || r.seal.payload.kid !== pinnedDemoKid) {
    return {status: "invalid", message: "Not the expected demo incident."};
  }
  return {...result, status: "example", demo_example: true,
    message: "Example key, not a real record. Ed25519 signature verified."};
};
