
**6.1 Telemetry.** Our hosted scoring service at score.kyde.com processes telemetry that you send about your AI agents via OpenTelemetry, the Kyde hook (for Claude Code, Codex, Gemini CLI and Antigravity), the plugins or the API, or that you import from past Claude Code sessions (6.1a). A server-side allowlist keeps only these fields and drops everything else before storage:

- run identifiers: session, prompt, request and tool-call IDs, agent name. If you set no agent name, the hook names the agent after the tool and the name of the project folder (for example "claude-code · billing"). Only the folder name is sent, never its path, and none for your home folder or temporary folders. A folder name can itself reveal something, such as a customer name; set KYDE_AGENT to choose the name yourself;
- tool-call metadata: tool name, success, error type, duration, input and result size in bytes, permission decision and its source;
- model name, token counts and estimated cost per request;
- hook execution metadata and terminal type;
- the class of a shell command (for example read, delete, send), never the command itself;
- salted entity hashes computed on the sender's side.

For Gemini CLI and Antigravity, the Kyde hook builds this telemetry on your machine and sends only tool name, model name, success, duration, the folder name and salted hashes; no tool arguments leave your machine. The installer switches off Gemini's own telemetry, which contains arguments, unless you have configured it yourself.

Prompts, tool arguments, tool results, file contents, email addresses and user or organisation IDs are dropped on arrival and never stored. Call records are deleted 90 days after they were received. The frozen baseline window is kept for the life of the scoring key, so published scores remain auditable. Keys that never receive data expire after 30 days. Revoking a key (DELETE /score/v0/keys or the revoke_key tool) immediately and permanently deletes all data stored under it.

Where a business sends telemetry about agents used by its staff, that business is the controller and we act as its processor under our [Data Processing Agreement](https://kyde.com/terms/dpa/). Otherwise the legal basis is Art. 6(1)(b) GDPR (providing the service you requested).

**6.1a Import of past sessions.** If you run `npx @kyde/score import` or agree when the installer asks, a program on your machine reads the Claude Code session files of the current project and derives exactly what the hook would have sent live. It sends only these values, never a prompt, reply, command, file name or path. Imported call records count as received on the day of the import. You can discard an import within 7 days.

**6.1b Baselines shared between your agents.** Within one key, a person signed in to the dashboard can let a new agent start with the confirmed baseline of a similar agent of the same key. Only the baseline is copied, never call records. Baselines never cross keys.

**6.2 Account and sign-in.** If you claim a key, we store your email address, the time you confirmed it, and the version of the [Terms](https://kyde.com/terms/) you accepted. We use your email address to send the confirmation link, sign-in links, score alerts and service notices. Sign-in links are single-use and expire. Signing in sets one strictly necessary session cookie (kyde_session). It holds your email address and an expiry, is signed by the server, cannot be read by scripts, is sent over HTTPS only and expires after 24 hours. No consent is required for it (§ 25(2) no. 2 TDDDG). If you connect an AI client to the MCP endpoint via OAuth, we store the client registration and access tokens until they expire or you revoke the key. Legal basis: Art. 6(1)(b) GDPR. We delete your email address when you revoke the key.

**6.2a The Kyde Record.** For each agent we keep a signed, chained record of alerts, gaps in the data, baseline versions and answers. When a person answers an alert, confirms a baseline or sets the roles of an agent ("accountable", "monitor") and your control ID, the Record stores a random pseudonym for that person instead of the email address, together with the role at that time, the reason given, the channel (dashboard, email, chat) and the time. We keep the link between email address and pseudonym under your key, so that you can see who acted; it is not part of the Record itself. A reason is free text you write; do not put personal data in it you do not need. The Record is kept until you revoke the key. Legal basis: as in 6.1 (processing on your behalf, otherwise Art. 6(1)(b) GDPR). Revoking the key deletes the Record with all other data.

**6.2b Shared Records.** On plans that include sharing (Team, Control), every Record has a read-only link that you can give to people outside your organisation, such as your customers or auditors. Sharing is on by default and can be switched off in the dashboard; a link is valid for 90 days and can be revoked. A shared Record is redacted: it shows a pseudonym with role instead of a person, only a checksum instead of a reason, only the number and kind of recipients instead of their fingerprints, and no "accountable", "monitor" or contract summary. A Record that still contains an email address is not shown at all. The agent name and tool names remain visible. You decide with whom you share a link and are responsible for doing so lawfully. When someone opens a shared Record, our server may log the request (IP address, time, page) for security. These logs are kept only as long as needed for that purpose. Legal basis: Art. 6(1)(f) GDPR, our legitimate interest in protecting the service.

**6.2c Audit bundle.** A signed-in user can download all Records of a key for a chosen period as one ZIP file for auditors. The bundle is not redacted (it can contain email addresses and reasons) and is marked confidential. Who receives it is your decision and responsibility.

**6.2d Daily timestamp.** Once a day we compute one SHA-256 value over the heads of all Record chains and have it timestamped by FreeTSA and by Sectigo (RFC 3161). Only this value is sent to them, no personal data and nothing that identifies you or an agent. The timestamp lets anyone check offline that a Record existed at that time. It is not a qualified timestamp.

**6.3 Product updates.** Only if you opt in separately, we send occasional product update emails. Legal basis: your consent, Art. 6(1)(a) GDPR. You can withdraw it at any time in the dashboard or through the link in every email. Withdrawal does not affect earlier processing.

**6.4 Abuse protection.** To limit key creation and ingest, we keep short-lived rate-limit counters per IP address and per key. Legal basis: Art. 6(1)(f) GDPR, our legitimate interest in protecting the service. The counters expire automatically.

**6.5 Webhooks.** If you set a webhook URL, we store it and a delivery log (time, status code) solely to deliver score notifications.

**6.6 Processors and location.** The service runs on servers of Hetzner Online GmbH in Germany under a data processing agreement pursuant to Art. 28 GDPR. Emails are sent through Google Workspace (Google Ireland Ltd.). Google may process data in the USA, based on the EU-US Data Privacy Framework and the EU Standard Contractual Clauses. We do not sell data or share it for advertising.

