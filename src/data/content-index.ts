// The site's own content index, in one place.
//
// These three lists used to live inline in the pages that render them. They
// have a second reader now — /site-index.json, which is what the WebMCP tools
// in WebMcpTools.astro search — and a list with two readers that is declared
// twice is a list that will disagree with itself by Christmas. Same reason
// LOCALE_PAIRS lives in locales.ts rather than on the pages.
//
// Adding a page: add it here, and it appears on the hub, in the JSON index,
// and in the agent-facing search at once.
//
// `live` and `readTime` are display fields carried by some rows and not
// others; nothing filters on them. They are typed optional for that reason,
// rather than because anything reads them as a flag.

import { AEO } from "./aeo";

export type Article = {
  category: string;
  title: string;
  summary: string;
  href: string;
  readTime?: string;
  live?: boolean;
  /** ISO publication date. Dated entries are the ones the RSS feed carries;
   *  the guides and research notes are undated on purpose, because they hang
   *  off regulation rather than off news. */
  date?: string;
};

export type GlossaryTerm = {
  term: string;
  slug: string;
  teaser: string;
};

export const ARTICLES: Article[] = [
    // Question-and-answer articles, AEO batch 1 (src/data/aeo.ts).
    ...AEO.map((q) => ({
        category: "Question",
        title: q.question,
        summary: q.description,
        href: `/articles/${q.slug}/`,
        date: q.date,
        readTime: "3 min read",
        live: true,
    })),
    {
        category: "Incident",
        title: "AI Agent Infinite Loop Cost: How a Claude Code Hook Deadlock Ran for Six Days",
        summary: "Two conflicting hooks kept headless Claude Code sessions retrying one refused edit for six days, at a reported cost of about $9,364. How the loop formed and how to cap it.",
        href: "/incidents/claude-code-infinite-loop-cost/",
        date: "2026-11-09",
        readTime: "5 min read",
        live: true,
    },
    {
        category: "Incident",
        title: "AI Agent Incident at WorkOS: How a Research Agent Reached a Live Sales API",
        summary: "A security researcher's benchmark agent left its test environment and retrieved real records from an exposed WorkOS API. What WorkOS confirmed, which signal came first, and what operators can change.",
        href: "/incidents/workos-artex/",
        date: "2026-11-07",
        readTime: "5 min read",
        live: true,
    },
    {
        category: "Incidents",
        title: "AI Agent Incidents: Weekly Reports",
        summary: "Documented cases in which an AI agent with tools did something it was not supposed to do: what happened, which signal came first, and what operators can change.",
        href: "/incidents/",
    },
    {
        category: "Research · Note",
        title: "Behavioral Drift in AI Agents: Seven Forms and What Your Logs Can Show",
        summary: "Behavioral drift is not a single, well-defined phenomenon. At least seven related ways agent behavior can change, in our own synthesis: drift can be inherited between agents, agents can stop before the work is done, and reward hacking is related but different. Which signals are visible in production logs, at what cost, and where the evidence is still missing.",
        href: "/behavioral-drift/",
        // Dated for the feed only. The page itself stays visually undated: it
        // hangs off research and Article 72 rather than off the product, so a
        // byline would make it look stale long before it is. Nothing but
        // rss.xml.ts reads this field.
        date: "2026-09-05",
    },
    {
        category: "Insurance · Liability · Complete Guide",
        title: "AI Agent Insurance: Liability, Coverage, and the Evidence Infrastructure",
        summary: "How liability is assigned under EU law (AI Act, PLD 2024, DORA), what AI agent coverage exists today (AIUC-1, Munich Re aiSure, HSB), why certification alone isn't enough, and what kind of behavioral record makes AI agents easier to insure.",
        href: "/ai-agent-insurance/",
        readTime: "16 min read",
        live: true,
    },
    {
        category: "Essay · Insurance · Part I of III",
        title: "Trust Is a Property of Infrastructure.",
        summary: "Every transformative technology earns trust the same way: through the confidence infrastructure that grows around it. Hartford Steam Boiler, Lloyd's aviation pools, usage-based auto insurance, and what this means for autonomous AI agents.",
        href: "/blog/confidence-infrastructure-part-1/",
        date: "2026-06-29",
        readTime: "8 min read",
        live: true,
    },
    {
        category: "Essay · Regulatory · Part II of III",
        title: "Who Is Liable When an AI Agent Fails, and What It Takes to Show What Happened",
        summary: "The EU AI Act, the revised Product Liability Directive and DORA each shape who answers for AI agent failures. None of them says how to show what an agent actually did. This essay looks at that gap.",
        href: "/blog/confidence-infrastructure-part-2/",
        date: "2026-06-29",
        readTime: "8 min read",
        live: true,
    },
    {
        category: "Essay · Technical · Part III of III",
        title: "The Telematics for Autonomous Systems",
        summary: "Usage-based auto insurance replaced proxies with real behavioral data. AI agent insurance will follow. This essay examines the technical architecture of continuous behavioral monitoring: Ed25519 signing, hash chaining, WORM storage, behavioral baselines, and why independence from the monitored system is non-negotiable.",
        href: "/blog/confidence-infrastructure-part-3/",
        date: "2026-06-29",
        readTime: "7 min read",
        live: true,
    },
    {
        category: "Governance · Complete Guide",
        title: "AI Agent Governance: The Complete Enterprise Guide",
        summary: "What AI agent governance is, why existing approaches (provider controls, application guardrails, framework observability) fall short, four requirements (identity, scope, enforcement, ledger), what EU and UK regulators expect, and what governance infrastructure needs to do.",
        href: "/ai-agent-governance/",
        readTime: "14 min read",
        live: true,
    },
    {
        category: "Security · Complete Guide",
        title: "Shadow AI: What It Is, Why It's a Risk, and How to Stop It",
        summary: "78% of employees using AI tools at work are using tools IT did not provision. Shadow AI is already in your production systems, here is what it looks like, why it creates regulatory exposure under GDPR and the EU AI Act, and how to govern it without killing adoption.",
        href: "/shadow-ai/",
        readTime: "12 min read",
        live: true,
    },
    {
        category: "Regulatory · Complete Guide",
        title: "EU AI Act Compliance for AI Agents: The Complete Guide",
        summary: "Everything enterprises need to know about EU AI Act compliance for AI agents, Annex III classification, Articles 12, 14, 26 obligations, the December 2, 2027 deadline, the three structural gaps most organizations have, and a six-step action plan for building the audit infrastructure.",
        href: "/eu-ai-act-compliance/",
        readTime: "15 min read",
        live: true,
    },
    {
        category: "Regulatory · Reference",
        title: "Qualified Electronic Ledger: What the EU Has Required Since January 2026",
        summary: "A new EU trust service under Articles 45k and 45l of the eIDAS Regulation, with technical rules in force since 6 January 2026. What REQ-7.5-04 mandates about hash chaining, what the Article 45k(2) presumption does and does not cover, why the December 2027 deadline belongs to the EUDI Wallet and not to ledgers, and why Germany still has no authorised provider.",
        href: "/qualified-electronic-ledger/",
        readTime: "10 min read",
        live: true,
    },
    {
        category: "Compliance",
        title: "AI Agent Audit Trail: What to Record and How to Prove It",
        summary: "What an audit trail for AI agents needs: the event, when it happened and when it was seen, periods with no data as entries, decisions with role and reason, and a chain anyone can check offline.",
        href: "/ai-agent-audit-trail/",
        readTime: "6 min read",
        live: true,
    },
    {
        category: "Security",
        title: "Tamper-Evident Logs for AI Agents, Checked Offline",
        summary: "How a signed hash chain makes an AI agent's log tamper-evident, what it proves and what it does not, and how to check it offline with the file and the public keys.",
        href: "/tamper-evident-agent-logs/",
        readTime: "5 min read",
        live: true,
    },
    {
        category: "Compliance",
        title: "Auditing AI Agents: The Evidence Auditors Ask For",
        summary: "Four questions auditors ask of any control: who decided with what authority, what was reviewed, whether data was changed, and whether it can be repeated. Applied to AI agents.",
        href: "/auditing-ai-agents/",
        readTime: "6 min read",
        live: true,
    },
    {
        category: "Security",
        title: "Rogue AI Agents: Detecting Hijacked and Derailed Agents",
        summary: "AI agents go off course in four common ways: hijacked by prompt injection, stuck in a loop, drifting after a model change, or overreaching their permissions. What each looks like in the tool calls, and what it takes to notice and stop it.",
        href: "/rogue-ai-agents/",
        date: "2026-11-07",
        readTime: "5 min read",
        live: true,
    },
    {
        category: "Security",
        title: "A Kill Switch for AI Agents",
        summary: "Stopping an agent from inside depends on the agent still working as intended. A kill switch outside the agent sits in the path, is granular, runs in your environment and leaves a record. How Kyde Control blocks agents, tools and requests at a gateway.",
        href: "/ai-agent-kill-switch/",
        date: "2026-11-07",
        readTime: "6 min read",
        live: true,
    },
    {
        category: "Technical",
        title: "LLM-as-a-Judge vs. Deterministic Detectors for AI Agents",
        summary: "Asking another model whether an agent behaved is flexible but not repeatable, costs a model call per task, reads content and can itself be manipulated. Deterministic detectors are reproducible and cheap but only see what is in the data. Which fits production monitoring.",
        href: "/llm-as-judge-vs-deterministic-detectors/",
        date: "2026-11-07",
        readTime: "7 min read",
        live: true,
    },
    {
        category: "Security",
        title: "Detecting Indirect Prompt Injection in AI Agents",
        summary: "Indirect prompt injection hides instructions in web pages, emails and files an agent reads. Filtering the input catches known patterns, but the attacker controls the wording. A successful injection changes what the agent does, and that is visible in its tool calls without reading any prompt.",
        href: "/agent-prompt-injection-detection/",
        date: "2026-11-07",
        readTime: "7 min read",
        live: true,
    },
    {
        category: "Technical",
        title: "Detecting AI Agents Stuck in a Loop",
        summary: "Agents loop when a tool keeps failing, when they cannot tell a task is done, or when a plan circles. Counting repeats flags almost every agent. Comparing a hash of the parameters and counting only back-to-back repeats detects runaway loops from the first task, without reading content.",
        href: "/agent-loop-detection/",
        date: "2026-11-07",
        readTime: "6 min read",
        live: true,
    },
    {
        category: "Technical",
        title: "How to pause risky Claude Code tool calls with hooks",
        summary: "A PreToolUse hook runs before every Claude Code tool call and can allow, ask or deny it. The hard part is the rule. Kyde's hook tells the agent and you when a call leaves its baseline; stopping it needs a gateway in the path.",
        href: "/pause-claude-code-tool-calls/",
        date: "2026-12-04",
        readTime: "5 min read",
        live: true,
    },
    {
        category: "Technical",
        title: "What OpenTelemetry's GenAI Conventions Can and Can't Tell You About Your Agents",
        summary: "The OpenTelemetry GenAI conventions give every agent framework a shared way to describe a run: gen_ai.* spans for model calls, tool calls and agent runs. They do not tell you whether a run was normal. That depends on the sequence of calls compared with the agent's own history, which no single span carries.",
        href: "/blog/genai-semantic-conventions-drift/",
        date: "2026-11-07",
        readTime: "6 min read",
        live: true,
    },
    {
        category: "Regulatory · Strategic",
        title: "AI Agents in Critical Infrastructure: How NIST, the EU AI Act and NIS-2 Line Up",
        summary: "NIST's new concept note for critical infrastructure, the EU AI Act and NIS-2 were written independently. They still ask operators for similar things: a record of what AI systems did, real human oversight, and controlled behavior when something fails.",
        href: "/blog/nist-critical-infrastructure-ai-convergence/",
        date: "2026-05-17",
        readTime: "6 min read",
        live: true,
    },
    {
        category: "Regulatory",
        title: "What the UK's Digital Regulators Said About Agentic AI",
        summary: "The DRCF, which brings together the CMA, FCA, ICO and Ofcom, published a foresight paper on agentic AI. It is explicitly not policy, but it shows where four UK regulators see risk and why deploying organizations should keep their own record of what their agents do.",
        href: "/blog/drcf-agentic-ai-foresight/",
        date: "2026-05-02",
        readTime: "5 min read",
        live: true,
    },
    {
        category: "Security",
        title: "Agent Goal Hijacking: Why It's Hard to Detect and What Helps",
        summary: "OWASP ranks Agent Goal Hijack as the top risk for autonomous AI agents. A hijacked agent uses its own legitimate access, so classic security tools see nothing wrong. Detection depends on knowing how each agent normally behaves.",
        href: "/blog/agent-goal-hijacking/",
        date: "2026-05-02",
        readTime: "6 min read",
        live: true,
    },
    {
        category: "Regulatory",
        title: "The EU AI Act Is Coming. Regardless of What Brussels Decides in May.",
        summary: "The Digital Omnibus trilogue collapsed on 28 April 2026, then reached preliminary agreement on May 7: Annex III enforcement moved to December 2, 2027. What the collapse looked like from the inside, and why the obligations were delayed with their substance intact.",
        href: "/blog/eu-ai-act-omnibus-collapse/",
        date: "2026-05-02",
        readTime: "5 min read",
        live: true,
    },
    {
        category: "Reference",
        title: "AI Agent Security, AI Governance, and Agent Enforcement: Three Categories Enterprises Are Confusing",
        summary: "CISOs and compliance teams are evaluating products that all describe themselves as 'AI governance', but solve fundamentally different problems. This article defines the three distinct categories, maps them to regulatory requirements, and identifies where each falls short.",
        href: "/blog/ai-governance-three-categories/",
        date: "2026-04-24",
        readTime: "6 min read",
        live: true,
    },
    {
        category: "Strategic",
        title: "Every Vendor Governs Their Stack. Nobody Governs the Chain.",
        summary: "Microsoft has a governance story. Google has a governance story. Every major platform vendor is building agent governance, for the agents that run inside their own stack. Nobody is building governance for what happens between stacks. That gap is where most of the risk lives.",
        href: "/blog/nobody-governs-the-chain/",
        date: "2026-04-23",
        readTime: "6 min read",
        live: true,
    },
    {
        category: "Security",
        title: "Your Employees Are Already Using AI. You Just Don't Know How.",
        summary: "78% of AI users bring their own tools to work. Your employees are not waiting for your AI strategy. They already have one, and the data they're processing with it isn't yours to govern yet.",
        href: "/blog/employees-using-ai-shadow/",
        date: "2026-03-26",
        readTime: "5 min read",
        live: true,
    },
    {
        category: "Technical · Strategic",
        title: "The End of the App Layer: Why MCP Changes Everything About AI Governance",
        summary: "MCP lets AI agents connect directly to enterprise systems, bypassing the application layer that was always the implicit governance control point. The app layer doesn't get rebuilt. It gets bypassed. Something needs to replace the control point it represented.",
        href: "/blog/mcp-changes-ai-governance/",
        date: "2026-03-25",
        readTime: "6 min read",
        live: true,
    },
    {
        category: "Security",
        title: "What Happens When an AI Agent Gets Compromised, And Nobody Has the Logs",
        summary: "ForcedLeak demonstrated prompt injection against production enterprise agents in 2025. The most important question it raises isn't technical, it's operational. If this happened in your environment, would you know?",
        href: "/blog/compromised-agent-no-logs/",
        date: "2026-03-25",
        readTime: "5 min read",
        live: true,
    },
    {
        category: "Security",
        title: "Shadow AI Is Already in Your Production Systems, You Just Can't See It",
        summary: "Shadow AI is the same problem as Shadow IT, at a different order of magnitude. Every LLM call that touches enterprise data without logging, attribution, or scope is a liability accumulating in silence.",
        href: "/blog/shadow-ai-production-systems/",
        date: "2026-03-25",
        readTime: "5 min read",
        live: true,
    },
    {
        category: "Technical",
        title: "The Missing Layer in Every Agent Architecture",
        summary: "The distinction between agent core and agent harness cuts to the heart of what most enterprise deployments get wrong. Single-user architecture breaks at scale in four predictable ways. The harness isn't an add-on, for enterprise, it's the product.",
        href: "/blog/missing-layer-agent-architecture/",
        date: "2026-03-25",
        readTime: "5 min read",
        live: true,
    },
    {
        category: "Thought Leadership",
        title: "HBR Just Described the Problem. Here's the Infrastructure That Solves It.",
        summary: "Harvard Business Review identified four frictions that derail enterprise AI agent deployments: identity, context, control, and accountability. The article stops short of specifying what the infrastructure layer looks like. That's what we build.",
        href: "/blog/hbr-ai-agents-infrastructure/",
        date: "2026-03-25",
        readTime: "5 min read",
        live: true,
    },
    {
        category: "Regulatory",
        title: "DORA and AI Agents: Why Your LLM Provider's Log Doesn't Satisfy Article 30",
        summary: "DORA is already in force. Financial entities using AI agents for operational functions have a specific problem: vendor-provided logs don't constitute an independent audit trail. Here's why, and what does.",
        href: "/blog/dora-ai-agents/",
        date: "2026-03-25",
        readTime: "4 min read",
        live: true,
    },
    {
        category: "Regulatory",
        title: "What the EU AI Act Actually Requires for Audit Trails, And What Most Enterprises Are Missing",
        summary: "The enforcement deadline is December 2, 2027. Most enterprises assume their LLM provider's logs will be sufficient. They won't be. Here's what the regulation actually demands, and where the gaps are.",
        href: "/blog/eu-ai-act-audit-trails/",
        date: "2026-03-25",
        readTime: "5 min read",
        live: true,
    },
];

export const GUIDES: Article[] = [
    {
        category: "Technical · Security",
        title: "How to Detect Shadow AI",
        summary: "Step-by-step technical methods to identify unscoped AI systems in enterprise networks using DNS rules, SIEM queries, and behavioral patterns.",
        href: "/guides/detect-shadow-ai/",
        readTime: "25 min read",
        tags: ["Detection", "SIEM", "Network Monitoring"]
    },
    {
        category: "Regulatory · Compliance",
        title: "How to Classify AI Systems Under EU AI Act",
        summary: "Framework for determining if your AI systems are High-Risk, General-Purpose, or Low-Risk. Includes the 8 Annex III areas and the obligations of deployers.",
        href: "/guides/classify-ai-systems/",
        readTime: "30 min read",
        tags: ["Annex III", "Risk Assessment", "Obligations"]
    },
    {
        category: "Implementation · Compliance",
        title: "Shadow AI Governance Checklist",
        summary: "8-phase checklist for implementing AI governance from discovery to audit readiness. Includes 70+ checkboxes, RACI matrix, and incident response planning.",
        href: "/guides/governance-checklist/",
        readTime: "35 min read",
        tags: ["Framework", "Compliance", "Monitoring"]
    },
];

export const GLOSSARY_TERMS: GlossaryTerm[] = [
  {
    term: "AI Agent Governance",
    slug: "ai-agent-governance",
    teaser: "The infrastructure that controls what agents may do, enforces it at runtime, and produces checkable evidence.",
  },
  {
    term: "Behavioral Firewall",
    slug: "behavioral-firewall",
    teaser: "Enforcement between agents and the systems they act on: what is not allowed does not execute.",
  },
  {
    term: "Observability vs Governance",
    slug: "agent-observability-vs-governance",
    teaser: "Telemetry describes behavior after the fact; governance constrains it before execution. The difference, side by side.",
  },
  {
    term: "AI Agent Audit Trail",
    slug: "ai-agent-audit-trail",
    teaser: "A tamper-evident record of every action across six dimensions: who, what, when, where, why, how.",
  },
  {
    term: "Agent Attestation",
    slug: "agent-attestation",
    teaser: "Signed proof that an agent operated within its mandate, checkable by third parties without raw data.",
  },
  {
    term: "Trust Score for AI Agents",
    slug: "ai-agent-trust-score",
    teaser: "A behavioral rating of the deployed agent, normalized across providers. Measures conduct.",
  },
  {
    term: "Levels of Agent Autonomy",
    slug: "agent-autonomy-levels",
    teaser: "The ladder from read-only to self-directed, and why promotion should be earned with evidence.",
  },
  {
    term: "Human-in-the-Loop Approval",
    slug: "human-in-the-loop-ai-agents",
    teaser: "Explicit human sign-off before designated actions execute, and why it must be recorded to count.",
  },
  {
    term: "AI Governance Proxy (AI Gateway)",
    slug: "ai-governance-proxy",
    teaser: "One network control point for the agent traffic you route through it: identity, policy, evidence, zero code changes.",
  },
  {
    term: "Knowledge Egress",
    slug: "knowledge-egress",
    teaser: "The continuous outflow of proprietary information through AI usage, invisible to classic DLP.",
  },
];

// The pages that are the product rather than writing about it. Hand-kept and
// deliberately short: an agent asking what Kyde is should land on one of these,
// not on the eleventh blog post about the EU AI Act.
export const KEY_PAGES: Article[] = [
  {
    category: "Platform",
    title: "Runtime Anomaly Detection for AI Agents",
    summary: "Know when your AI agents go off task. Kyde scores every action your agents take against their own normal behavior and alerts you when it changes: drift, loops that burn money, new tools after a prompt injection.",
    href: "/",
  },
  {
    category: "Platform",
    title: "Kyde Control: the gateway in your network",
    summary: "The gateway in the data path of your AI. One line, its base URL. Rules checked before a call runs, stop and quarantine with a human release, and a hash-chained ledger where a changed entry breaks the chain. Runs in your network.",
    href: "/control/",
  },
  {
    category: "Platform",
    title: "Integrations",
    summary: "Where Kyde works, and where it doesn't. Tested with Claude Code and Cowork; supported and in test: Codex, Gemini CLI and Antigravity; coming soon: GitHub Copilot, Claude Agent SDK, LangChain and LangGraph; works via OpenTelemetry with your own SDK, the Collector and agentgateway; not supported: the normal Claude chat and voice platform webhooks.",
    href: "/integrations/",
  },
  {
    category: "Platform",
    title: "agentgateway with Kyde",
    summary: "agentgateway's MCP traces through a private OpenTelemetry Collector to Kyde: alerts on new tools, new recipients and shifts per agent, with a signed record. Kyde observes; it does not block. Tested with agentgateway v1.8.1 on 21 December 2026.",
    href: "/integrations/agentgateway/",
  },
  {
    category: "Platform",
    title: "Tools to detect silent failures in AI agents",
    summary: "Braintrust, Datadog LLM Observability, Kyde, Langfuse, LangSmith and Raindrop, checked December 2026: what each reads, whether it can pause, pricing model and best for. Content tools judge answers; Kyde alerts on behavior change.",
    href: "/silent-failure-detection-tools/",
  },
  {
    category: "Platform",
    title: "AI Agent Drift Detection",
    summary: "How to detect drift in AI agents in production: hijacked agents, loops and silent changes after updates, and how Kyde turns them into a score per agent and an alert.",
    href: "/agent-drift-detection/",
  },
  {
    category: "Platform",
    title: "Kyde: Hosted Drift Scoring for AI Agents",
    summary: "Point an agent's OpenTelemetry at score.kyde.com and get a 0 to 90 behavioral drift score per agent, with a signed webhook when a score changes band. Self-serve key, MCP server, no SDK, free 14-day demo.",
    href: "/score/",
  },
  {
    category: "Platform",
    title: "Industries",
    summary: "Anomaly detection for AI agents in recurring business processes: claims, KYC and AML, customer service and finance operations.",
    href: "/industries/",
  },
  {
    category: "Industry",
    title: "AI Agents in Insurance Claims",
    summary: "Kyde learns how a claims agent normally decides and detects when it starts deciding differently.",
    href: "/industries/insurance/",
  },
  {
    category: "Industry",
    title: "AI Agents in KYC and AML",
    summary: "Kyde learns how a KYC or AML agent normally follows its procedure and detects when it leaves it.",
    href: "/industries/banking/",
  },
  {
    category: "Industry",
    title: "AI Agents in Customer Service",
    summary: "Kyde learns what a service agent normally does and detects when it reaches for anything else.",
    href: "/industries/customer-service/",
  },
  {
    category: "Industry",
    title: "AI Agents in Finance Operations",
    summary: "Kyde learns the usual recipients of an invoice or payment agent and detects the payment that goes somewhere new.",
    href: "/industries/finance-operations/",
  },
  {
    category: "Reference",
    title: "Kyde Documentation",
    summary: "The gateway behind the layer: quickstart, user manual, deployment and reference for the OpenAI-compatible governance proxy.",
    href: "/docs/",
  },
  {
    category: "Company",
    title: "About Kyde",
    summary: "The sealed pact for the machine economy: like the pact in Goethe's Faust, Kyde gives human and autonomous intelligence one legible order, a deterministic threshold between normal and anomalous behavior and a sealed record that regulators, auditors and counterparties can recompute. Built in Europe.",
    href: "/company/",
  },
  {
    category: "Reference",
    title: "FAQ",
    summary: "What security and compliance teams ask before deploying the gateway: latency, data privacy, audit evidence, and how it differs from a SIEM or an API gateway.",
    href: "/faq/",
  },
];

// One flat list, derived from the four above. Three readers now: the JSON index
// at /site-index.json, the per-page card images at /og/<slug>.png, and the
// WebMCP search that reads the JSON. Deriving it here rather than in each of
// them is the same rule the file opens with.
export type IndexEntry = {
  title: string;
  href: string;
  kind: string;
  summary: string;
};

const asEntries = (rows: Article[], kind: string): IndexEntry[] =>
  rows.map(({ title, summary, href, category }) => ({
    title,
    href,
    kind: `${kind} · ${category}`,
    summary,
  }));

export const ALL_ENTRIES: IndexEntry[] = [
  ...asEntries(KEY_PAGES, "Page"),
  ...asEntries(ARTICLES, "Article"),
  ...asEntries(GUIDES, "Guide"),
  ...GLOSSARY_TERMS.map(({ term, slug, teaser }) => ({
    title: term,
    href: `/glossary/${slug}`,
    kind: "Glossary",
    summary: teaser,
  })),
];

// German pages get a card but not an index entry. The JSON index and the WebMCP
// search are the English site; dropping four German rows into them would put
// results a caller cannot read in front of an English question. A shared card
// image has no such problem, and a German article showing the generic wordmark
// while its English counterpart shows its own title is exactly the asymmetry
// the locale pairing exists to avoid.
export const DE_PAGES: IndexEntry[] = [
  {
    title: "Wissen",
    href: "/de/wissen/",
    kind: "Wissen",
    summary: "Der deutschsprachige Wissens-Cluster.",
  },
  {
    title: "Behavioral Drift bei AI Agents",
    href: "/de/wissen/behavioral-drift/",
    kind: "Wissen · Forschung",
    summary: "Sieben verwandte Formen, in denen sich Agent-Verhalten verändern kann.",
  },
  {
    title: "Souveräne KI: eine Bestandsaufnahme",
    href: "/de/wissen/souveraene-ki/",
    kind: "Wissen · Markt",
    summary: "Wo sich Souveränität entscheidet, und wo nicht.",
  },
  {
    title: "Qualifizierte elektronische Journale",
    href: "/de/wissen/qualifiziertes-elektronisches-journal/",
    kind: "Wissen · Regulatorik",
    summary: "Was die Durchführungsverordnung verlangt und wer sie bislang erfüllt.",
  },
];

// Pages people share that are not in the index. Without a row here they fell
// back to the old black wordmark card on X and LinkedIn (Joerg 22.12.2026).
// Card only, for the same reason as the German pages: the index stays the short
// list of what Kyde is. The title is the page's own title.
export const CARD_ONLY: IndexEntry[] = [
  {
    title: "What are your AI agents actually doing?",
    href: "/demo/",
    kind: "Page · Demo",
    summary: "The Kyde demo on a synthetic workspace.",
  },
  {
    title: "The Kyde Record: a signed audit trail per AI agent",
    href: "/record/",
    kind: "Page · Record",
    summary: "The signed record Kyde keeps per agent.",
  },
  {
    title: "Pricing: Kyde and Kyde Control",
    href: "/pricing/",
    kind: "Page · Pricing",
    summary: "Plans and prices.",
  },
  {
    title: "Kyde Research: measuring how AI agents behave",
    href: "/research/",
    kind: "Page · Research",
    summary: "Empirical research on how AI agents behave.",
  },
  {
    title: "Check a Kyde Record",
    href: "/verify/",
    kind: "Page · Verify",
    summary: "Check a Kyde Record file in the browser.",
  },
  {
    title: "AI agents at European insurers",
    href: "/eu-insurers/",
    kind: "Page · EU insurers",
    summary: "EIOPA, DORA, Solvency II and the Product Liability Directive, source by source, next to Kyde.",
  },
  {
    title: "KI\u2011Agenten und die BaFin",
    href: "/de/bafin-ki-agenten/",
    kind: "Seite · BaFin",
    summary: "Orientierungshilfe, BDAI-Prinzipien und MaRisk, Quelle für Quelle neben Kyde.",
  },
];

/** Everything that gets a card image of its own. Not the search index. */
export const CARD_PAGES: IndexEntry[] = [...ALL_ENTRIES, ...DE_PAGES, ...CARD_ONLY];

// The card for every other page, one per language, in the same style. Drawn at
// /og/<slug>.png like the rest; no page lives at /kyde/ or /kyde-de/.
export const FALLBACK_CARDS = {
  en: { slug: "kyde", title: "Runtime Anomaly Detection for AI Agents", kind: "kyde.com" },
  de: { slug: "kyde-de", title: "Ungewöhnliches Verhalten von KI‑Agenten erkennen", kind: "kyde.com · Deutsch" },
} as const;

// Card text that differs from the index title, keyed by href. The index keeps
// the page's own title for search and agents; the card carries a headline
// written for a feed (Joerg via t39, 23.12.2026). `sub` is an optional second
// line under the headline, set only once it is approved.
export const CARD_TEXT: Record<string, { title: string; sub?: string }> = {
  "/": { title: "Spot unusual AI agent behavior" },
};

/** Title and optional second line drawn on a page's card. */
export const cardText = (entry: IndexEntry): { title: string; sub?: string } =>
  CARD_TEXT[entry.href] ?? { title: entry.title };

// Bumped whenever the cards change, so X and LinkedIn fetch them again instead
// of showing the copy they cached for the old URL (about a week on X).
export const OG_VERSION = 3;

// A path becomes a filename: "/" is home, everything else flattens its slashes.
// Kept trivial and reversible on purpose — the card for a page has to be
// findable from the page's own URL, at build time, with no lookup table.
export const ogSlug = (href: string): string => {
  const trimmed = href.replace(/^\/+|\/+$/g, "");
  return trimmed === "" ? "home" : trimmed.replace(/\//g, "-");
};

/** The entry a URL belongs to, or undefined when the page is not in the index. */
export const entryForPath = (pathname: string): IndexEntry | undefined => {
  const norm = (p: string) => "/" + p.replace(/^\/+|\/+$/g, "");
  const want = norm(pathname);
  return CARD_PAGES.find((e) => norm(e.href) === want);
};
