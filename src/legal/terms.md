
**Version 1.4 · Effective 21 December 2026**

These terms govern your use of the Kyde service: the hosted service at score.kyde.com, its API and MCP endpoint, the dashboard, the Kyde Record, the installer, the hook, the plugins and the agent skill (together, the **Service**). The Service is provided by Jürgen Eckel and Jörg Radehaus, Klenzestraße 57, 80469 Munich, Germany, hello@kyde.com (**Kyde**, **we**).

## 1. Who may use the Service

1.1 The Service is for businesses only, meaning companies, organisations and individuals acting in their trade, business or profession (§ 14 BGB). It is not offered to consumers. By accepting these terms you confirm that you use the Service for business purposes.

1.2 If you accept these terms for an organisation, you confirm that you are authorised to bind it. "You" then means that organisation.

## 2. How you accept these terms

2.1 You accept these terms when you confirm a scoring key through the link in the confirmation email ("claiming" the key). We record the version of the terms, the time and the email address.

2.2 Before a key is claimed, it can be created and used by software acting for you, such as an AI agent, an installer or a script. The installer and the API show a link to these terms. By creating or using a key you accept these terms for that use. Anything an agent or script does on your instruction counts as your act.

2.3 Some features work only on a claimed key. These include rebaselining from the dashboard, email alerts, answering alerts, sharing Records, downloading the signed Kyde Record and downloading the audit bundle.

## 3. What the Service does, and what it does not do

3.1 The Service learns a baseline of each agent's behaviour from the telemetry you send and scores later tasks against it with deterministic detectors. It can warn your agent through the hook and notify you. It keeps a signed record of each agent's baseline, its alerts and how people on your side answered (the **Kyde Record**). The Service does not intervene in your agents: it does not pause, block or stop a tool call on any plan. Stopping and quarantining agents is only available through a gateway, such as Kyde Control, under a separate contract.

3.2 **The Service gives a signal, not a guarantee.** A score describes how far an agent's observed behaviour departs from its own baseline. It does not certify that an agent is safe, correct, compliant or authorised. We do not promise that the Service detects every deviation, misuse or attack, or that it never flags legitimate work.

3.3 **You decide what happens on a deviation.** The hook only adds a warning to your agent's context and does not stop the agent. A person on your side can answer an alert in the dashboard or by email. An answer is recorded in the Kyde Record and changes what Kyde treats as normal for that agent; it does not undo anything the agent already did. Whether and how you act on a warning is your decision and your responsibility.

3.4 **The hook fails open.** If the Service is unreachable, slow or returns an error, the hook does not stop your agent, and the agent continues unchecked. Do not use the Service as your only safety control for actions that can cause irreversible harm.

3.5 The Service is not a high-risk AI system and is not designed for decisions about natural persons.

## 4. Demo, limits and changes

4.1 New keys get a free 14-day demo, without a credit card. The demo starts when the key first receives data. Demo limits and other demo terms are published at https://score.kyde.com/llms.txt. Over a limit, the Service stops scoring or drops excess data rather than failing. We never charge you automatically.

4.1a After day 14, the Service stops accepting and scoring new telemetry under the key. The hook then adds no warnings and your agents keep running (3.4). To keep monitoring, write to hello@kyde.com; we switch your key over by hand on terms agreed with you. Nothing is deleted when the demo ends: call records are deleted 90 days after they were received, and your signed record stays free to download and verify offline until you revoke the key. Downloading it requires a claimed key (2.3).

4.2 We may change, limit or end the demo or individual features. For material changes that reduce the Service we give at least 30 days' notice by email to claimed keys, unless security or the law requires faster action.

4.3 There is no availability commitment for the demo. Paid plans with service levels are agreed separately.

## 5. Your obligations

5.1 Send only telemetry that fits the documented schema. Do not deliberately send content, secrets, personal data about third parties or special categories of personal data in fields the Service is not designed for. The Service drops unknown fields on arrival, but you remain responsible for what you send.

5.2 Do not circumvent rate limits or quotas. Do not create keys in bulk, use webhooks to attack third parties, probe or disrupt the Service, or use it to build a competing product by systematic extraction.

5.3 Keep your keys, shared Record links and audit bundles secret. Anyone with a key can send data and read scores under it. An audit bundle is not redacted. Revoke a key that has been exposed (DELETE /score/v0/keys or the revoke_key tool).

5.4 We may suspend or revoke a key that breaches this section or puts the Service or others at risk. Where possible we notify the claimed email first.

## 6. Data

6.1 What we store, why and for how long is described in our privacy notice at https://kyde.com/legal/.

6.2 Where you send telemetry about agents used by your staff or other people, you are the controller and we process that data on your behalf. The Data Processing Agreement in Annex 1 applies and forms part of these terms. For your account data, such as the email address of the person who claims a key, we are the controller.

6.3 Revoking a key immediately and permanently deletes all data stored under it.

6.4 We may use aggregated data that does not identify you, your agents or any person to operate, secure and improve the Service.

## 7. Intellectual property and open source

7.1 The Service and its software remain ours or our licensors'. The installer, hook and npm package are licensed under the MIT License. The open-source detectors are licensed under their own repository licence.

7.2 Your telemetry remains yours. You grant us the rights we need to provide the Service.

7.3 If you send feedback, we may use it without obligation.

## 8. Liability

8.1 We are liable without limitation for intent and gross negligence, for injury to life, body or health, under the German Product Liability Act and where we have given a guarantee.

8.2 For slight negligence we are liable only for breach of an obligation essential to the contract (an obligation whose fulfilment makes the proper performance of the contract possible and on which you may regularly rely). Our liability is then limited to damage typical for this kind of contract and foreseeable when it was concluded.

8.3 Otherwise our liability is excluded. In particular, as far as legally permitted, we are not liable for decisions you or your agents make based on a score, or for harm caused by an agent the Service did not flag.

8.4 For the demo and any other free use, our liability under 8.2 is limited to EUR 1,000 per year in total.

8.5 These limits also protect our partners, employees and agents.

## 9. Term and termination

9.1 You can stop using the Service and revoke your keys at any time.

9.2 We can end these terms for the demo with 30 days' notice by email, or without notice for good cause.

9.3 Sections 3, 6.3, 7, 8 and 11 survive termination.

## 10. Changes to these terms

We may update these terms. We will email claimed keys at least 30 days before a change takes effect and ask you to accept the new version when you next sign in. If you object, you can revoke your keys. Continued use by an agent alone does not count as acceptance of a new version.

## 11. Final provisions

11.1 German law applies, excluding the UN Convention on Contracts for the International Sale of Goods.

11.2 If you are a merchant (Kaufmann), a legal entity under public law or have no general place of jurisdiction in Germany, the courts of Munich, Germany have exclusive jurisdiction.

11.3 We may transfer these terms to a company that takes over the Service, in particular to Kyde GmbH once incorporated. We will tell you by email.

11.4 If a provision is invalid, the rest of these terms remain in force.

11.5 The English version is binding.

**Annex 1:** [Data Processing Agreement](https://kyde.com/terms/dpa/)


