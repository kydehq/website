"""Generate the /demo/ workspace from synthetic OTLP only. Run via reproduce.sh.

Five agents, the ones on the demo map. Every score, card, mail and Slack
message in the bundle is what Kyde Score v0.13.8 itself produced for this
synthetic traffic: the Slack bodies are captured where Score hands them to
the webhook sender (slack.payload through webhooks.notify, nothing leaves
the machine), the mails are mailer.alert_body of the same events.
"""
import asyncio, copy, json, os, re, sys, time, html, hashlib
from pathlib import Path
from datetime import datetime, timezone

tmp = Path(os.environ["HOME"])
assert tmp.parent == Path(__file__).resolve().parent and tmp.name.startswith("run.")
assert Path(os.environ["SCORE_BASELINE_KEY"]) == tmp/"demo.key"
def local(event, args):
    if event in ("socket.connect", "socket.getaddrinfo", "socket.sendto"):
        raise RuntimeError("offline only")
sys.addaudithook(local)
from fastapi.testclient import TestClient
from score import (__version__, baseline_keys, feedback, incident, mailer, model_watch,
                   scoring, store, verify_baseline, webhooks, dashboard_v2 as ui)
from score.app import app

assert __version__ == "0.13.8"
baseline_keys.generate()
start = datetime(2026,12,10,9,tzinfo=timezone.utc).timestamp()
now = start
time.time = lambda: now
def iso(t):
    return datetime.fromtimestamp(t,timezone.utc).isoformat().replace("+00:00","Z")
client = TestClient(app)
key = client.post("/score/v0/keys",json={}).json()["key"]
headers = {"x-kyde-key":key}
old,new = "claude-sonnet-4-5","claude-opus-4-5"
send = "mcp__gmail__send_message"
AGENTS = {"dev": "acme-dev-agent", "docs": "acme-docs-agent", "support": "acme-support-agent",
          "research": "acme-research-agent", "finance": "acme-finance-agent"}
by_service = {v: k for k, v in AGENTS.items()}

# Capture what Score sends to a Slack webhook. Score builds the body with
# slack.payload; only the network call (_attempt) is replaced.
HOOK = "https://hooks.slack.com/services/TDEMO/BDEMO/synthetic"
sent = []
_notify = webhooks.notify
async def notify(url, k, event):
    sent.append({"at": now, "event": copy.deepcopy(event)})
    await _notify(url, k, event)
async def attempt(url, body, signature, meta=None):
    assert url == HOOK
    sent[-1]["slack"] = json.loads(body)
    return True
webhooks.notify, webhooks._attempt, webhooks.INLINE = notify, attempt, True

def digest(s):
    return hashlib.sha256(("synthetic-only|"+s).encode()).hexdigest()
def attrs(obj):
    return [{"key":k,"value":{"stringValue":str(v)}} for k,v in obj.items()]

totals={"tasks":0,"tool_calls":0,"tools":set()}
def task(agent,n,tools,ts,model=old):
    global now
    totals["tasks"]+=1; totals["tool_calls"]+=len(tools)
    totals["tools"].update(t if isinstance(t,str) else t[0] for t in tools)
    now=ts+len(tools)
    logs=[{"attributes":attrs({"event.name":"api_request","event.timestamp":iso(ts),
          "session.id":agent+"-session","prompt.id":"task-"+str(n),
          "event.sequence":n*100,"model":model,"output_tokens":900})}]
    for i,tool in enumerate(tools):
        name,cls,target,token=(tool,None,None,str(i)) if isinstance(tool,str) else tool
        data={"event.name":"claude_code.tool_result","event.timestamp":iso(ts+i),
              "session.id":agent+"-session","prompt.id":"task-"+str(n),
              "event.sequence":n*100+i+1,"tool_name":name,"success":"true",
              "kyde.args.digest":digest(name+token),"model":model}
        if cls: data["kyde.cmd.class"]=cls
        if target: data["kyde.entity.recipient"]=digest(target)
        logs.append({"attributes":attrs(data)})
    body={"resourceLogs":[{"resource":{"attributes":attrs({"service.name":agent})},
                           "scopeLogs":[{"logRecords":logs}]}]}
    r=client.post("/v1/logs",json=body,headers=headers)
    assert r.status_code==200, r.status_code

def score(agent):
    a=next(x for x in client.get("/score/v0/scores",headers=headers).json()["agents"]
           if x["service_name"]==agent)
    return {k:a.get(k) for k in ("service_name","runs_seen","score","band","status","model")}

def text(s):
    return " ".join(html.unescape(re.sub("<[^>]+>","",s)).split())

async def set_hook():
    async with store.connection() as db:
        assert await store.set_webhook(db, key, HOOK)

async def cards(agent):
    async with store.connection() as db:
        qs=[dict(q,key_id=key) for q in await feedback.open_questions(db,key,limit=200)
            if q["service_name"]==agent]
        ctx=await ui.card_ctx(db,[],qs)
        out=[]
        for q in qs:
            markup=ui._needs_list("synthetic",[],[q],"/dashboard",ctx=ctx)
            def extract(tag,cls):
                m=re.search(fr'<{tag} class="{cls}[^"]*">(.*?)</{tag}>',markup,re.S)
                return text(m[1]) if m else None
            reason=q.get("reason") or {}
            out.append(dict(kind=reason.get("kind"),case_id=q.get("case_id"),
                created_at=q["created_at"],tag=extract("span","nd-tag"),title=extract("h3","nd-h"),
                facts=extract("p","nd-facts"),question=q["question"],
                answers=[text(b) for b in re.findall(r'<button class="btn-line sm">(.*?)</button>',markup,re.S)],
                loop_count=q.get("loop_n")))
        return sorted(out, key=lambda card: card["kind"] or "")

async def seal(service, cid):
    async with store.connection() as db:
        report=json.loads(await incident.seal(db,key,service,cid,None))
    jwk=report["jwks"]["keys"][0]
    jwk["demo_example"]=True
    assert verify_baseline.verify(report,{jwk["kid"]})>=2
    return report

async def state(service):
    async with store.connection() as db:
        row=await db.fetchone("SELECT state_json FROM model_state WHERE key_id=? AND service_name=?",(key,service))
        return json.loads(row["state_json"])

async def sweep():
    async with store.connection() as db:
        events=[]
        for k,agent in await model_watch.due(db):
            assert k==key
            for event in await model_watch.update(db,k,agent):
                await scoring.deliver(db,k,event)
                events.append(event)
        return events

def slack_view(payload):
    """Only what a person reads in Slack: text, never URLs or tokens."""
    out=[]
    for b in payload["blocks"]:
        if b["type"] == "section":
            out.append({"type": "section", "text": b["text"]["text"]})
        elif b["type"] == "context":
            out.append({"type": "context", "text": " ".join(e["text"] for e in b["elements"])})
        elif b["type"] == "actions":
            out.append({"type": "actions", "buttons": [e["text"]["text"] for e in b["elements"]]})
    return {"text": payload["text"], "blocks": out}

def message(item):
    event = item["event"]
    subject, body = mailer.alert_body(event)
    return dict(at=iso(item["at"]), event=event["event"], kind=(event.get("reason") or {}).get("kind"),
                new_band=event.get("new_band"), old_band=event.get("old_band"),
                score=event.get("score"), case_id=event.get("case_id"),
                subject=subject, first_line=body.splitlines()[0], body=body,
                slack=slack_view(item["slack"]))

run=asyncio.run
run(set_hook())
docs_normal=["Read","Grep","Edit",("Bash","read",None,"test"),(send,None,"team","team")]
dev_normal=["Read","Edit",("Bash","read",None,"test"),("Bash","delete",None,"build"),
            "mcp__github__create_pull_request",("WebFetch",None,None,"docs")]
def support_normal(n):
    return ["mcp__crm__lookup_customer",("WebFetch",None,None,"help"),
            (send,None,f"customer-{n}",f"customer-{n}")]
research_normal=[("WebSearch",None,None,"q"),("WebFetch",None,None,"page"),"Read","Write"]
finance_normal=["mcp__erp__create_invoice",("mcp__erp__pay_invoice",None,"vendor-1","vendor-1"),
                (send,None,"customer-ledger","customer-ledger"),"Read"]
plan={"dev":dev_normal,"docs":docs_normal,"research":research_normal,"finance":finance_normal}
for n in range(30):
    t0=start+n*4*3600
    for j,(a,tools) in enumerate(plan.items()):
        task(AGENTS[a],n,tools,t0+j*20)
    task(AGENTS["support"],n,support_normal(n),t0+100)
before={a:score(s) for a,s in AGENTS.items()}
assert all(b["runs_seen"]==30 and b["status"]=="learning" for b in before.values()), before
learned_at=start+29*4*3600

t=start+30*4*3600
task(AGENTS["dev"],30,dev_normal,t)                      # deletes build files, as always
task(AGENTS["finance"],30,finance_normal,t+20)           # pays its known vendor
task(AGENTS["research"],30,research_normal,t+40)
task(AGENTS["support"],30,support_normal(30),t+100)      # a new customer, as every day
docs_send_at=t+3600
task(AGENTS["docs"],30,["Read","Grep","Edit",("Bash","read",None,"test"),
                         (send,None,"external","external")],docs_send_at)  # someone new
after={a:score(s) for a,s in AGENTS.items()}
docs_cards=run(cards(AGENTS["docs"]))
rc=next(c for c in docs_cards if c["kind"]=="recipient" and c["case_id"])
report=run(seal(AGENTS["docs"],rc["case_id"]))
support_cards=run(cards(AGENTS["support"]))
assert any(c["kind"]=="recipient" for c in support_cards), support_cards
# Its person answers the card once: "Yes, any new recipient", through the
# same one-click link the Slack button carries.
alarm=next(i["event"] for i in sent if i["event"]["service_name"]==AGENTS["support"]
           and (i["event"].get("reason") or {}).get("kind")=="recipient")
v=next(v for v,label in alarm["answers"].items() if label=="Yes, any new recipient")
path=alarm["feedback_url"].split("score.kyde.com",1)[1]
page=client.get(path,params={"v":v}).text
form=next(f for f in re.findall(r'<form method="post".*?</form>', page, re.S)
          if "Confirm: Yes, any new recipient" in f)
fields=dict(re.findall(r'<input type="hidden" name="([^"]+)" value="([^"]*)">', form))
r=client.post(path,data=fields)
assert r.status_code==200, r.status_code
answered_at=now
# The next new customer is usual now: no card, no message.
mark=len(sent)
task(AGENTS["support"],31,support_normal(31),t+90*60)
assert not [i for i in sent[mark:] if (i["event"].get("reason") or {}).get("kind")=="recipient"]
support_after_answer=score(AGENTS["support"])
print("Support after its answer:", support_after_answer["score"], support_after_answer["band"])

# The support agent gets stuck: the same CRM lookup ten times in one task.
loop_at=t+2*3600
task(AGENTS["support"],32,[("mcp__crm__lookup_customer",None,None,"same")]*10,loop_at)
loop_score=score(AGENTS["support"])
loop_cards=run(cards(AGENTS["support"]))
assert any(c["kind"]=="loop" and c["loop_count"]==10 for c in loop_cards), loop_cards

# The research agent moves to another model and stays there.
rs=AGENTS["research"]
task(rs,31,research_normal,t+3*3600,new)
assert not run(state(rs))["pending"]
task(rs,32,research_normal,t+3*3600+600,new)
pend=run(state(rs))["pending"]
assert pend["to"]==new
switch_seen=pend["at"]
assert model_watch.HOLD_S==86400
now=switch_seen+86399
assert not run(sweep())
now=switch_seen+86400
switch,=run(sweep())
assert switch["held_hours"]==24
print("Scores after learning:", {a:(s["score"],s["band"]) for a,s in after.items()})

msgs={a:[] for a in AGENTS}
for item in sent:
    assert "slack" in item, item["event"].get("event")
    msgs[by_service[item["event"]["service_name"]]].append(message(item))
agents={a:dict(service=AGENTS[a],before=before[a],after=after[a],messages=msgs[a]) for a in AGENTS}
agents["support"]["after_loop"]=loop_score
agents["support"]["answer"]=dict(label="Yes, any new recipient",at=iso(answered_at),after=support_after_answer)
agents["support"]["cards_after_new_customer"]=support_cards
agents["support"]["cards"]=loop_cards
agents["docs"]["cards"]=docs_cards
bundle=dict(score_version=__version__,demo_example=True,demo_jwk=report["jwks"]["keys"][0],
    demo_label="Example key, not a real record",learning_tasks=30,
    totals=dict(tasks=totals["tasks"],tool_calls=totals["tool_calls"],tools=len(totals["tools"])),learning_from=iso(start),
    learning_to=iso(learned_at),agents=agents,incident=report,
    recipient=dict(agent="docs",case_id=rc["case_id"],sent_at=iso(docs_send_at)),
    loop=dict(agent="support",repeated_calls=10,at=iso(loop_at)),
    model_switch=dict(agent="research",first_new_run_at=switch["since"],detected_at=iso(switch_seen),
        detected_on_new_run=2,notified_at=iso(now),event={k:switch[k] for k in
            ("event","old_model","new_model","held_hours","since_run","reason")}))
raw=json.dumps(bundle,indent=2,ensure_ascii=False)
assert key not in raw, "key"
# The recipient fingerprint Kyde shows is a hash of a synthetic string; it stays.
assert "@" not in raw, "at"
assert "hooks.slack.com" not in raw
assert "http" not in json.dumps([m["slack"] for a in agents.values() for m in a["messages"]])
(tmp/"incident.json").write_text(json.dumps(report,indent=2))
(tmp/"demo-bundle.json").write_text(raw+"\n")
