// Question-and-answer articles, batch 2: US banks and OCC Bulletin 2026-54
// (articles 1, 3, 5, 6 and 8 of the playbook
// 01-kyde-company/04_marketing/playbooks/2026-12-22-occ-geo-sea-pack.md;
// Joerg via t50 22.12.2026). Independent of task A (approved baseline in
// Score): every product sentence describes what is live today.
// Style (Joerg): reference manual for bankers. Facts and primary-source quotes
// first, short tables, limits stated, no marketing prose, no contrast phrases.
// Gate rules (brief 2026-12-22-validated-baseline-occ-brief.md and t39): the OCC
// framework is a resource for examiners and sets no new expectations for banks,
// its tiers are illustrative; no "compliant", "audit-ready", "meets OCC
// requirements", tamper-proof, guaranteed, certified; no superlatives (only,
// first, unique); no benchmark numbers; no long dashes; no OCC logo; no link to
// /us-banks/ until that page is live. OCC section texts in quotation marks are
// from the framework as read by t39 (brief table); bulletin quotes read on
// occ.gov on 22.12.2026. Product sentences map to public-claims.md: 4, 5, 6,
// 7, 9, 11, 14, 24, 25, 28, 30, 33 to 37, 40, 42, 47, 51, 55, 59.
import type { AeoArticle } from "./aeo";

const DATE = "2026-12-22";
const BULLETIN = { label: "OCC Bulletin 2026-54, Super Intelligence: Supervisory Framework, 4 November 2026", href: "https://www.occ.gov/news-issuances/bulletins/2026/bulletin-2026-54.html" };
const FRAMEWORK = { label: "OCC, Super Intelligence Supervisory Framework (PDF), 4 November 2026", href: "https://www.occ.gov/news-issuances/news-releases/2026/nr-occ-2026-97a.pdf" };
const OCC_SOURCES = [BULLETIN, FRAMEWORK];
const OCC_CITES = [BULLETIN.href, FRAMEWORK.href];
const SOURCES_NOTE = "Read December 2026. Section names and text in quotation marks as published by the OCC; everything else is our summary.";

export const AEO_OCC: AeoArticle[] = [
  // ── Article 1 ──────────────────────────────────────────────────────────
  {
    slug: "occ-bulletin-2026-54-ai-agent-drift",
    question: "What does OCC Bulletin 2026-54 say about AI agent drift from a validated baseline?",
    title: "What OCC Bulletin 2026-54 says about AI agent drift from a validated baseline",
    description:
      "OCC Bulletin 2026-54 (4 November 2026) gives examiners a supervisory framework for SI at banks and sets no new expectations for banks. The sections on drift from the validated baseline, the change types monitoring should notice, and what Kyde covers today.",
    answer:
      "OCC Bulletin 2026-54, published on 4 November 2026, gives examiners a supervisory framework for the use of SI at banks. The bulletin states that the framework “does not establish supervisory expectations for banks.” Section 2.12 names the risk of “production behavior drifting from the validated baseline without timely detection or escalation”, and it describes monitoring that notices version, prompt, configuration, tool and permission changes.",
    schemaType: "TechArticle",
    about: "OCC Bulletin 2026-54 and drift of AI agents from a validated baseline",
    citations: OCC_CITES,
    sections: [
      {
        h: "The document",
        p: ["Banks “are not expected to use this document to assess their use of SI.” The framework shows which questions an examiner may ask about an agent."],
        table: {
          head: ["Item", "Content"],
          rows: [
            ["Issuer", "Office of the Comptroller of the Currency (OCC)"],
            ["Bulletin", "2026-54, 4 November 2026"],
            ["Title", "Super Intelligence: Supervisory Framework"],
            ["Addressed to", "Chief executive officers of national banks, federal savings associations and federal branches and agencies; department and division heads; all examining personnel"],
            ["Status (bulletin)", "A resource for examiners. The framework “does not establish supervisory expectations for banks.”"],
            ["Scope of an examination", "Tailored “based on the materiality of the SI use case.”"],
            ["Tiers", "Illustrative"],
            ["SI", "“Super Intelligence”: the technologies previously covered by the term “Artificial Intelligence” as defined in 15 USC 9401(3), and their advancing capabilities"],
          ],
        },
      },
      {
        h: "Where the framework addresses drift",
        p: [],
        table: {
          head: ["Section", "Text"],
          rows: [
            ["2.12 Performance Monitoring, overview table", "“Production behavior drifting from the validated baseline without timely detection or escalation”"],
            ["2.12 Performance Monitoring", "Monitoring should notice version changes, prompt and configuration changes, new tools and permissions. Thresholds can trigger “review, re-validation, reduced autonomy, or suspension.”"],
            ["2.5 Model Risk Management Extensions", "“prompt changes, or vendor updates could alter behavior between periodic reviews and may justify more frequent monitoring or re-validation.”"],
            ["2.13 Testing", "Testing across the lifecycle; in production, “change testing, and re-validation.”"],
          ],
        },
      },
      {
        h: "Change types and how Kyde sees them",
        p: ["Kyde reads tool-call metadata. The table lists each change type from section 2.12 and what Kyde does with it today."],
        table: {
          head: ["Change", "In the metadata", "Kyde today"],
          rows: [
            ["New model or model version", "Model name per call", "Detected on the second run on the new model and shown in the dashboard at once. Email and webhook follow once the new model has stayed for 24 hours."],
            ["Vendor update under the same model name", "Not visible", "Not detected as a switch. Visible when behavior changes."],
            ["Prompt or configuration change", "Not visible", "Kyde does not read prompts. Visible when tools, order or frequency change."],
            ["New tool", "Tool name", "Alert with the reason in plain words."],
            ["New permission", "Visible when used", "Visible when the agent uses it through a new tool or a new recipient."],
            ["New recipient", "Salted hash of the recipient", "Alert with the reason in plain words."],
          ],
        },
      },
      {
        h: "What Kyde does",
        p: [],
        list: [
          "Learns a baseline per agent from its own runs: tools, systems, recipients, frequency. Learning takes 30 tasks over at least 3 days; on Claude Code, with enough history, Kyde reads past local sessions and knows the agent's normal work on day one.",
          "A person confirms the baseline. Every version of it stays in the agent's record, with the person who confirmed it.",
          "Scores each task with fixed statistics, no language model. The same record always gives the same score.",
          "Alerts a person by email, Slack or webhook, with the reason in plain words.",
          "Records each alert and each answer, with person, role and reason, in a signed record per agent.",
        ],
      },
      {
        h: "Open points",
        p: [],
        list: [
          "The baseline Kyde uses today is learned in operation and confirmed by a person. It is not built from pre-deployment test runs and carries no test evidence.",
          "Kyde does not read prompts, arguments or results.",
          "Small changes in behavior are not reliably detected.",
          "Kyde does not reduce autonomy or suspend an agent. Stopping a call needs a gateway in the bank's network: Kyde Control, on request.",
          "Re-validation is the bank's process. Kyde reports the change that may call for it.",
        ],
      },
    ],
    faqs: [
      { q: "Is OCC Bulletin 2026-54 a new rule for banks?", a: "No. The bulletin states that the framework “does not establish supervisory expectations for banks” and is “intended as a resource to assist examiners in their supervisory activities.” Banks are not expected to use it to assess their use of SI." },
      { q: "Which OCC section covers drift from a validated baseline?", a: "Section 2.12, in its overview table, names “production behavior drifting from the validated baseline without timely detection or escalation.” The same section describes the monitoring and what thresholds can trigger; sections 2.5 and 2.13 describe re-validation." },
      { q: "What changes should AI agent monitoring catch?", a: "Section 2.12 lists version changes, prompt and configuration changes, new tools and permissions. Kyde detects model switches, new tools and new recipients from metadata; prompt and configuration changes become visible to Kyde when they change behavior." },
    ],
    links: [
      { label: "The Kyde Record: one signed record per agent", href: "/record/" },
      { label: "The interactive demo: five agents, one map", href: "/demo/" },
      { label: "Detect behavior drift after a model update", href: "/articles/detect-model-update-behavior-drift/" },
    ],
    sources: OCC_SOURCES,
    sourcesNote: SOURCES_NOTE,
    date: DATE,
  },

  // ── Article 3 ──────────────────────────────────────────────────────────
  {
    slug: "monitor-autonomous-payment-agents",
    question: "How do you monitor autonomous payment agents after go-live?",
    title: "How to monitor autonomous payment agents after go-live",
    description:
      "Compare every tool call of a payment agent with its own baseline and alert a person on a new recipient, a new tool or missing data. The OCC Tier 1 example, the signals, the response, and where monitoring ends.",
    answer:
      "Record each tool call of the payment agent as metadata and compare it with the agent's own baseline: which tools, how often, and which recipients it pays. Alert a person when the agent pays a recipient outside its baseline, uses a new tool or stops sending data. The OCC supervisory framework uses a fully autonomous, customer-facing payment agent as its Tier 1 example and calls its tiers illustrative.",
    schemaType: "TechArticle",
    about: "Monitoring autonomous payment agents in production",
    citations: OCC_CITES,
    sections: [
      {
        h: "The OCC example (section 3.1)",
        p: [
          "Section 3.1: “a fully autonomous, customer-facing payment agent sits at Tier 1, regardless of how well it performs in testing.”",
          "The framework calls its tiering illustrative. The tier of an agent is the bank's decision. The example ties the tier to autonomy and customer contact, not to test results.",
        ],
      },
      {
        h: "Signals",
        p: [],
        table: {
          head: ["Signal", "What happened", "Kyde"],
          rows: [
            ["New recipient", "A payment to a recipient the agent never used in its baseline", "Alert. The recipient arrives as a salted hash; Kyde does not see the account details."],
            ["New tool", "A tool the agent never used", "Alert with the reason in plain words."],
            ["Loop", "The same call repeated within one task", "Counted from the parameter hash kyde.args.digest. The Kyde hook sends it in Claude Code; standard OpenTelemetry and agentgateway do not, so on those paths Kyde counts no loops."],
            ["No data", "The agent stops reporting at a time it usually reports", "An entry in the record with start and end. Kyde cannot tell whether the agent stopped working or stopped reporting."],
            ["Model switch", "The agent runs on a different model", "Detected on the second run on the new model and shown in the dashboard at once. Email and webhook follow once the new model has stayed for 24 hours."],
          ],
        },
      },
      {
        h: "Response",
        p: [
          "Kyde sends the alert by email, Slack or webhook. A person answers it. The answer goes into the agent's record with the person, their role, the reason and the bank's control ID.",
          "The agent keeps running. The answer does not undo the payment.",
        ],
      },
      {
        h: "Stopping a payment",
        p: ["Kyde (hosted) observes and alerts in every plan. Stopping a call needs Kyde Control, a gateway in the bank's network, available on request."],
        table: {
          head: ["Function", "Kyde (hosted)", "Kyde Control"],
          rows: [
            ["Read tool calls as metadata", "Yes", "Yes"],
            ["Alert a person", "Yes", "Yes"],
            ["Stop a call before it reaches a model, a tool or a system", "No", "Yes"],
            ["Hold a call until a person releases it", "No", "Yes"],
          ],
        },
      },
      {
        h: "Limits",
        p: [],
        list: [
          "Kyde does not see amounts, invoice content or account details.",
          "A wrong payment to a recipient the agent already uses stays inside the baseline and raises no recipient alert.",
          "Wrong content along the agent's usual flow is not visible to Kyde.",
          "Kyde assigns no tiers.",
        ],
      },
    ],
    faqs: [
      { q: "Is a payment agent automatically Tier 1 under the OCC framework?", a: "The framework uses a fully autonomous, customer-facing payment agent as its Tier 1 example and calls its tiering illustrative. The framework is a resource for examiners; the tier of an agent is the bank's decision." },
      { q: "What signals show a payment agent has gone off task?", a: "A payment to a recipient outside its baseline, a tool it never used, a period without data at a time it usually reports, and a switch to a different model." },
      { q: "Can monitoring stop a payment?", a: "Kyde (hosted) cannot. It alerts a person and records the answer; the agent keeps running. Stopping a call before it runs needs a gateway in the bank's network, such as Kyde Control." },
    ],
    links: [
      { label: "AI agents in finance operations", href: "/industries/finance-operations/" },
      { label: "The Kyde Record: one signed record per agent", href: "/record/" },
      { label: "The interactive demo: payments and new recipients", href: "/demo/" },
      { label: "Kyde Control: a gateway in your own network", href: "/control/" },
    ],
    sources: OCC_SOURCES,
    sourcesNote: SOURCES_NOTE,
    date: DATE,
  },

  // ── Article 5 ──────────────────────────────────────────────────────────
  {
    slug: "monitor-third-party-ai-agents-banks",
    question: "How do you monitor third-party AI agents in bank systems?",
    title: "How to monitor third-party AI agents in bank systems (OCC section 2.9)",
    description:
      "Give each provider agent a defined purpose, collect its tool calls as telemetry and compare them with its own baseline. OCC section 2.9, the setup per agent, which agents Kyde sees, and how to limit what an agent does.",
    answer:
      "Give each provider agent a defined purpose, collect its tool calls as telemetry, and compare them with a baseline learned for that agent. Alert a person on a new tool, a new recipient or a model switch, and route the agent's calls through a gateway in the bank's network where the bank needs to limit them. OCC section 2.9 says a bank “may also monitor and potentially limit what provider agents do.”",
    schemaType: "TechArticle",
    about: "Monitoring third-party AI agents at banks, OCC section 2.9",
    citations: OCC_CITES,
    sections: [
      {
        h: "Framework text",
        p: ["The framework is a resource for examiners and sets no new expectations for banks."],
        table: {
          head: ["Section", "Text"],
          rows: [
            ["2.9 Third-Party & Vendor Risk", "The bank “may also monitor and potentially limit what provider agents do.”"],
            ["2.1 Defined Purpose and Permitted Use", "Data, systems, tools and actions “stated in terms that can be tested.” “Activity outside the approved purpose may be treated as a control failure.”"],
          ],
        },
      },
      {
        h: "Setup per provider agent",
        p: [],
        list: [
          "Name the agent and state its purpose in one sentence. The agent can suggest both; a person can change them.",
          "Send its telemetry to Kyde: OpenTelemetry, the Kyde hook, or the provider's own telemetry.",
          "Let the baseline form: 30 tasks over at least 3 days. On Claude Code, with enough history, Kyde reads past local sessions and knows the agent's normal work on day one.",
          "Confirm the baseline. Name the accountable person and the monitor for the agent.",
          "Route alerts to them by email, Slack or webhook.",
        ],
      },
      {
        h: "Agents Kyde sees",
        p: ["Status as on kyde.com/integrations."],
        table: {
          head: ["Agent", "Status"],
          rows: [
            ["Claude Code, Cowork", "Tested"],
            ["Own agents with OpenTelemetry (SDK, Collector, agentgateway)", "Works via OpenTelemetry"],
            ["Codex, Gemini CLI, Antigravity", "Supported, in test"],
            ["GitHub Copilot, Claude Agent SDK, LangChain, LangGraph", "Coming soon"],
            ["Normal Claude chat, voice platform webhooks", "Not supported"],
          ],
        },
      },
      {
        h: "Limiting what an agent does",
        p: [
          "Kyde (hosted) observes and alerts. It does not limit an agent in any plan.",
          "Kyde Control is a gateway in the bank's network. It stops a call before it reaches a model, a tool or a system and holds it until a person releases it. Available on request.",
          "With agentgateway, Kyde reads the gateway's traces after the calls. Any blocking stays with agentgateway's own policies.",
        ],
      },
      {
        h: "Blind spots",
        p: [],
        list: [
          "Agents whose telemetry does not reach Kyde are not visible to it, the normal chat in Claude Desktop among them.",
          "A provider update under the same model name is not detected as a model switch.",
          "Kyde does not read prompts or content. A change in the provider's instructions shows when it changes behavior.",
        ],
      },
    ],
    faqs: [
      { q: "Can a bank monitor an AI agent it did not build?", a: "Yes, if the agent's tool calls reach the monitoring system as telemetry. Kyde learns a baseline for each agent from its own runs, regardless of the provider." },
      { q: "What does “limit what provider agents do” mean in practice?", a: "A control in the path of the agent's calls that can stop a call or hold it for a person. Kyde (hosted) does not do this; Kyde Control, a gateway in the bank's network, does." },
      { q: "Which agents can Kyde see?", a: "Claude Code and Cowork (tested), own agents that send OpenTelemetry, and Codex, Gemini CLI and Antigravity (supported, in test). The normal Claude chat is not visible." },
    ],
    links: [
      { label: "agentgateway: send MCP traces to Kyde", href: "/integrations/agentgateway/" },
      { label: "The Kyde Record: one signed record per agent", href: "/record/" },
      { label: "The interactive demo: five agents, one map", href: "/demo/" },
    ],
    sources: OCC_SOURCES,
    sourcesNote: SOURCES_NOTE,
    date: DATE,
  },

  // ── Article 6 ──────────────────────────────────────────────────────────
  {
    slug: "reconstruct-ai-agent-decisions",
    question: "What evidence reconstructs an AI agent decision or override?",
    title: "What evidence reconstructs an AI agent decision or override",
    description:
      "The agent's tool calls in order, the approvals and overrides people gave, and proof that the trail was not changed afterwards. OCC sections 2.14 and 2.15, the fields per entry, the integrity check, and the limits.",
    answer:
      "Three things: the agent's tool calls in order with their times; the approvals and overrides people gave, with who decided, in which role and why; and proof that the trail was not changed afterwards. OCC section 2.14 names tool calls, approvals and overrides as evidence for reconstruction.",
    schemaType: "TechArticle",
    about: "Evidence to reconstruct AI agent actions, approvals and overrides",
    citations: OCC_CITES,
    sections: [
      {
        h: "Framework text",
        p: ["Summaries of the framework sections; the framework is a resource for examiners and sets no new expectations for banks."],
        table: {
          head: ["Section", "Subject"],
          rows: [
            ["2.14 Documentation & Auditability", "Tool calls, approvals and overrides as evidence to reconstruct what happened"],
            ["2.15 Internal Audit & Independent Challenge", "Independence between those who operate a system and those who validate it"],
          ],
        },
      },
      {
        h: "Fields per entry in the Kyde Record",
        p: ["Kyde keeps one record per agent: what it normally does, what it did, and who decided what. The fields follow the audit record checklist of NIST SP 800-53, control AU-3."],
        table: {
          head: ["Field", "Content"],
          rows: [
            ["What", "Type of event, from a fixed list"],
            ["When it happened", "Time of the event, UTC"],
            ["When Kyde saw it", "Time of detection, UTC"],
            ["Where", "The agent and the service it runs in"],
            ["Source", "OpenTelemetry, MCP or a hook"],
            ["Outcome", "What the event led to"],
            ["Who", "The person who answered, as a pseudonym"],
            ["Role", "The role that person held at the time"],
            ["Why", "The reason they gave"],
            ["Control ID", "The bank's own control ID, from its control matrix"],
          ],
        },
      },
      {
        h: "Integrity check",
        p: [],
        list: [
          "Every entry is signed (Ed25519) and carries the entry before it. A changed or deleted entry breaks the chain.",
          "Every entry has its own number per agent, so a missing entry stands out.",
          "The chain is checked offline with the record file alone, without a Kyde account, for example at kyde.com/verify. Nothing is sent to Kyde.",
          "Export per agent and time span as OSCAL assessment results. A single incident can be shared as a signed JSON file and checked at kyde.com/verify.",
          "A period without data is an entry of its own, with start and end.",
        ],
      },
      {
        h: "Independence (section 2.15)",
        p: [
          "Kyde runs apart from the agent and its provider. Anyone holding a record file can check its chain. Independent challenge itself is work for people in the bank; Kyde gives them material and does not replace internal audit.",
        ],
      },
      {
        h: "Limits",
        p: [],
        list: [
          "Kyde keeps metadata: which tool, when, how often, with what outcome. Prompts, arguments and results are not stored; the content of a step stays in the bank's own logs.",
          "The person in a decision is the one declared in Kyde, not a checked identity.",
          "A passed check shows what Kyde's key signed. It does not show that the agent reported every call.",
          "Call data is kept 90 days on every plan; the record stays until the key is deleted.",
        ],
      },
    ],
    faqs: [
      { q: "Which records does an examiner need to reconstruct an agent action?", a: "The tool calls in order with their times, the approvals and overrides with the person, role and reason, and a way to show that these entries were not changed. OCC section 2.14 names tool calls, approvals and overrides as evidence for reconstruction." },
      { q: "How can you show a log was not changed?", a: "Sign each entry and include the previous entry in it. A changed or deleted entry then breaks the chain. A Kyde record file can be checked offline, without a Kyde account." },
      { q: "Does the record contain prompts?", a: "No. The Kyde Record holds metadata, decisions and signatures. Prompts, arguments and results stay in the bank's own systems." },
    ],
    links: [
      { label: "The Kyde Record: fields, chain and export", href: "/record/" },
      { label: "A verifiable AI agent incident report", href: "/articles/verifiable-ai-agent-incident-report/" },
      { label: "The interactive demo: verify a signed example incident", href: "/demo/" },
    ],
    sources: OCC_SOURCES,
    sourcesNote: SOURCES_NOTE,
    date: DATE,
  },

  // ── Article 8 ──────────────────────────────────────────────────────────
  {
    slug: "metadata-only-ai-agent-monitoring",
    question: "How do you keep AI agent monitoring metadata-only and still see baseline drift?",
    title: "How to keep AI agent monitoring metadata-only and still see baseline drift",
    description:
      "Drift in agent behavior shows in tool-call metadata: which tools, in what order, how often, with what outcome, to which recipients. The fields Kyde receives, the signals they carry, and what stays invisible.",
    answer:
      "Monitor the agent's tool calls: which tools it calls, in what order, how often, with what outcome, and to which recipients, with recipients sent as salted hashes. Changes in these fields show drift, loops and the consequences of a prompt injection, while prompts, arguments and results stay in the bank's systems.",
    schemaType: "TechArticle",
    about: "Metadata-only monitoring of AI agents for baseline drift",
    citations: OCC_CITES,
    sections: [
      {
        h: "Fields Kyde receives",
        p: ["Kyde reads these fields from OpenTelemetry or from the Kyde hook."],
        table: {
          head: ["Field", "Sent to Kyde"],
          rows: [
            ["Tool name", "Yes"],
            ["Time and duration", "Yes"],
            ["Outcome (success or error)", "Yes"],
            ["Model name", "Yes"],
            ["Recipient of a payment or message", "Salted hash"],
            ["Tool and input, for loop counting (kyde.args.digest)", "Salted hash; sent by the Kyde hook in Claude Code, not by standard OpenTelemetry or agentgateway"],
            ["Project folder, for agents without a fixed name", "Folder name, never the path"],
            ["Prompt, arguments, results", "No"],
          ],
        },
      },
      {
        h: "Signals in the metadata",
        p: [],
        table: {
          head: ["Signal", "Change in the fields"],
          rows: [
            ["Drift", "The mix or frequency of tools shifts against the baseline"],
            ["New tool", "A tool name outside the baseline"],
            ["New recipient", "A recipient hash outside the baseline"],
            ["Loop", "The same call hash repeated within one task; needs kyde.args.digest"],
            ["Model switch", "The model name changes"],
            ["Prompt injection", "Its consequence: a new tool or a new recipient"],
            ["No data", "No calls in a period when the agent usually reports"],
          ],
        },
      },
      {
        h: "Not visible in metadata",
        p: [],
        list: [
          "A wrong answer along the agent's usual flow.",
          "The injected text itself. Kyde sees what the agent does next.",
          "An injection that uses the agent's usual tools and recipients.",
          "Small changes in behavior; these are not reliably detected.",
          "A project folder name can itself reveal something, such as a customer name. Set a fixed agent name to avoid it.",
        ],
      },
      {
        h: "Hosting and scoring",
        p: [
          "Kyde is hosted in the EU and stores call metadata, no prompts or content. Scoring uses fixed statistics, no language model, so there is no model call per score. The same record always gives the same score.",
          "OCC section 2.12 describes monitoring that notices version changes, prompt and configuration changes, new tools and permissions. Model switches and new tools are in the metadata; prompt and configuration changes appear when they change behavior.",
        ],
      },
      {
        h: "Content-based tools",
        p: ["Tools that evaluate content read prompts and outputs. An overview of tools for silent failures is on kyde.com/silent-failure-detection-tools."],
      },
    ],
    faqs: [
      { q: "Can drift be detected without reading prompts?", a: "Yes, when the drift changes what the agent does: its tools, their order and frequency, its outcomes and its recipients. Wrong content along the usual flow is not visible without reading content." },
      { q: "What does a monitoring tool need to see from an AI agent?", a: "Per call: the tool name, time, duration, outcome and model, plus salted hashes of recipients. Loop counting also needs a salted hash of the tool and input (kyde.args.digest), which the Kyde hook sends in Claude Code and standard OpenTelemetry does not. Prompts, arguments and results are not needed for behavior monitoring." },
      { q: "Where is the data hosted?", a: "Kyde is hosted in the EU and stores call metadata, no prompts or content. Kyde Control runs in the bank's own network." },
    ],
    links: [
      { label: "Monitor MCP tool calls without reading prompts", href: "/articles/monitor-mcp-tool-calls-without-prompts/" },
      { label: "agentgateway: send MCP traces to Kyde", href: "/integrations/agentgateway/" },
      { label: "Silent failure detection tools", href: "/silent-failure-detection-tools/" },
      { label: "The Kyde Record: one signed record per agent", href: "/record/" },
    ],
    sources: OCC_SOURCES,
    sourcesNote: SOURCES_NOTE,
    date: DATE,
  },
];
