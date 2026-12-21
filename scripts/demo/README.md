# Kyde demo · v0.13.8

Run `scripts/demo/reproduce.sh` from the website repo. It writes
`src/data/demo-bundle.json` and `public/demo/incident.json`. It uses Score at
`/Users/home/Code/02-Kyde/04-kyde-score-import` (tag v0.13.8) with a
disposable SQLite database, synthetic OTLP, a simulated clock and a fresh
Ed25519 key. The private key is destroyed after the run. Signatures, alarm IDs
and key fingerprints therefore change with every run.

The workspace is the five agents on the /demo/ map, `acme-dev-agent`,
`acme-docs-agent`, `acme-support-agent`, `acme-research-agent` and
`acme-finance-agent`, 30 learning tasks each from 10 Dec. Then:

- Documentation emails a recipient it never used: red, the signed incident.
- Support emails a new customer, as in every task. Its first one after
  learning raises a card; gen.py answers it once with "Yes, any new
  recipient" through Score's own one-click form. The next new customer is
  usual. Later Support calls the same CRM lookup 10 times: a loop.
- Developer deletes build files and Finance pays its known vendor, as always:
  first score, normal.
- Researcher moves to another model and stays 24 hours: the model message.

Every Slack message is captured where Score hands it to the webhook sender
(`slack.payload` through `webhooks.notify`); only the network call is
replaced, nothing leaves the machine. URLs and tokens are left out of the
bundle, the rest is Score's text. Mails are `mailer.alert_body` of the same
events. Dashboard cards are text from the actual render. The recipient
fingerprint Kyde shows is a hash of a synthetic string. Use textContent or
Astro text, never innerHTML.

The download is the unchanged embedded incident for the documentation
agent's recipient case. It seals the redacted snapshot; scores, messages and
the other agents are outside this signature.

For demo UI only, load the original v0.13.8 verify.js followed by
`public/verify/verify-demo.js`. Call
`await verifyKydeDemo(incidentJsonText, pinnedDemoKid)`. Pin the published
bundle's demo_jwk.kid at build time. Never use a key from an uploaded file as a
trust anchor. The helper returns status `example` after verification. Do not
put this key in production trust lists.
