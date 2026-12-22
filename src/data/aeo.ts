// Question-and-answer articles for answer engines (AEO), batch 1 of the
// playbook 01-kyde-company/04_marketing/playbooks/2026-12-21-aeo-40-questions.md
// (questions 1 to 5, t50 21.12.2026, Joerg's go).
// Gate rules (t39): no blocking or stopping by Kyde, no tamper-proof,
// audit-ready, guaranteed, certified, forever, no named regulation, no D-131
// benchmark numbers (claim 57 stopped), day-one import named for Claude Code
// only (claim 59), no long dashes. Every product sentence maps to a claim in
// 04_marketing/brand/public-claims.md: 1, 3, 4, 5, 6, 7, 9, 11, 24, 25, 33 to 35,
// 46, 47, 52, 58, 59.

import { AEO_OCC } from "./aeo-occ";

export type AeoTable = { head: string[]; rows: string[][] };
export type AeoSection = { h: string; p: string[]; list?: string[]; table?: AeoTable };
export type AeoLink = { label: string; href: string };
export type AeoArticle = {
  slug: string;
  question: string;
  title: string;
  description: string;
  answer: string;
  sections: AeoSection[];
  faqs: { q: string; a: string }[];
  links: AeoLink[];
  date: string;
  /** batch 2 (OCC): schema type, topic, primary sources (shown and cited) */
  schemaType?: "Article" | "TechArticle";
  about?: string;
  citations?: string[];
  sources?: AeoLink[];
  sourcesNote?: string;
};

const DATE = "2026-12-21";

const BATCH1: AeoArticle[] = [
  {
    slug: "detect-prompt-injection-after-it-gets-through",
    question: "How do I detect prompt injection in an AI agent after it gets through?",
    title: "How to detect prompt injection in an AI agent after it gets through",
    description:
      "Watch what the agent does next. A successful injection changes the agent's tool calls: a new tool, a new recipient, a different mix. How to see that from metadata, and what it misses.",
    answer:
      "Watch what the agent does next. An injection that works changes the agent's tool calls: it uses a tool it never used for this task, writes or pays to a recipient it never used, or shifts its mix of actions. Compare every run against a baseline learned for that agent from its own past runs. This works on metadata alone, without reading prompts, and it misses an injection that stays inside the agent's normal pattern.",
    sections: [
      {
        h: "Why some injections get past the input filter",
        p: [
          "A filter in front of the model looks for injected instructions in what the agent reads. It catches known patterns. The attacker controls the wording, though, and can paraphrase, split or translate the instruction until the filter no longer recognizes it.",
          "So plan for some attempts to get through, and ask the second question: how fast do you notice when one does?",
        ],
      },
      {
        h: "The signals after an injection",
        p: ["An injected goal usually needs something the original task did not. That shows up in the calls:"],
        list: [
          "A tool the agent has never used for this task. The sharpest signal.",
          "A new recipient: a payment or a mail to an address the agent never used before.",
          "An abrupt shift in which tools are called and how often.",
          "A slow drift over many runs, for example from a poisoned memory or a changing source.",
        ],
      },
      {
        h: "What you need",
        p: [
          "A baseline per agent. Fifty search calls are normal for a research agent and unusual for a billing agent, so normal has to be learned from each agent's own runs.",
          "Kyde learns it from the first 30 tasks over at least 3 days. On Claude Code it can also read past local sessions, metadata only, and know the agent's normal work on the first day.",
        ],
      },
      {
        h: "What this misses",
        p: [
          "Kyde does not see the injected text, only its consequences. An injection that uses the tools the agent always uses, with ordinary looking calls, can pass. Wrong content inside a normal sequence of calls is invisible to it.",
          "Detection also comes after the first unusual call. If that call must never happen, you need something in the agent's path that can pause it.",
        ],
      },
      {
        h: "What Kyde does when it sees one",
        p: [
          "Kyde scores the run against the agent's baseline and says why in plain words. It alerts a person by mail, webhook or Slack. In Claude Code with the Kyde hook, the next tool call carries a warning in the agent's own context. The agent keeps running: Kyde does not stop it. The alert and every answer to it go into the agent's signed record.",
        ],
      },
    ],
    faqs: [
      { q: "Does Kyde read the prompt to find the injection?", a: "No. Kyde reads metadata only: which tool, in which order, in which session, with what outcome. It sees the consequence of an injection in the tool calls, not the injected text." },
      { q: "Can Kyde block the injected tool call?", a: "No. Kyde alerts and keeps a signed record. It does not step into a run. Stopping a call before it runs needs something in the agent's path, such as a gateway." },
      { q: "Which injections does behavioral detection miss?", a: "Those that stay inside the agent's normal pattern: the same tools it always uses, with calls that look ordinary. Sending data out through a tool the agent already uses in every task is the hard case." },
    ],
    links: [
      { label: "Detecting indirect prompt injection in AI agents", href: "/agent-prompt-injection-detection/" },
      { label: "How Kyde works", href: "/score/" },
      { label: "Pricing and the 14-day demo", href: "/pricing/" },
    ],
    date: DATE,
  },
  {
    slug: "monitor-mcp-tool-calls-without-prompts",
    question: "How do I monitor MCP tool calls without logging prompts or secrets?",
    title: "How to monitor MCP tool calls without logging prompts or secrets",
    description:
      "Keep the call, drop the content. Which fields an MCP tool call needs for behavioral monitoring, how to strip the rest in an OpenTelemetry Collector, and what you give up.",
    answer:
      "Keep the call and drop the content. For each MCP tool call, send only the tool name, the session, the agent's identity, success or error and the time. If you need to know whether a recipient is new, send a salted hash of it instead of the address. Strip everything else before it leaves your network, for example with an allowlist in an OpenTelemetry Collector. Prompts, arguments and results never need to leave.",
    sections: [
      {
        h: "What a call needs",
        p: ["Behavioral monitoring compares what an agent does with what it usually does. For that it needs the shape of each call, not its content:"],
        list: [
          "Tool name, for example gen_ai.tool.name.",
          "Session or run, for example mcp.session.id, so calls of one task belong together.",
          "Agent identity, as a technical ID, never a person's email address.",
          "Outcome: success or error. A tool error can arrive with HTTP 200, so read the MCP result, not the HTTP status.",
          "Optional: a salted hash of the recipient, so a new recipient is visible while the address stays with you.",
        ],
      },
      {
        h: "Strip the rest before it leaves",
        p: [
          "Run a Collector in your own network and keep an allowlist of attributes. Anything not on the list is dropped, so a new field added by an update cannot leak by accident. Hash recipients in the Collector with a secret salt that stays with you.",
          "Kyde also drops unknown fields on arrival, and attributes pass a deny-by-default allowlist before storage. Do the stripping on your side anyway, so the content never leaves your network at all.",
        ],
      },
      {
        h: "Where the calls come from",
        p: [
          "If your MCP traffic runs through a gateway, take the calls from the gateway's traces. For agentgateway there is a ready Collector configuration that keeps only the fields above.",
          "In Claude Code, the Kyde hook builds the telemetry itself and sends metadata only, with recipients and arguments as locally salted hashes.",
        ],
      },
      {
        h: "What you give up",
        p: [
          "Without content, nothing can judge what a call said. A wrong answer, or data sent out inside a call the agent makes every day, looks normal. You see changes in behavior: a new tool, a new recipient, a different mix, a loop.",
        ],
      },
    ],
    faqs: [
      { q: "Can I hash recipients and still see a new one?", a: "Yes. Hash each recipient with a secret salt that stays in your network. The same address always gives the same hash, so a hash Kyde has not seen for this agent means a new recipient, and the address itself never leaves." },
      { q: "Does Kyde store tool arguments or results?", a: "No. Prompts, tool arguments, tool results and file contents are dropped on arrival and never stored. Kyde keeps the tool name, run, outcome, duration and salted hashes." },
      { q: "How do I read an MCP tool error that comes back with HTTP 200?", a: "Take the error from the MCP result (isError or an error field), not from the HTTP status. The agentgateway configuration for Kyde does this with a CEL expression in the gateway's tracing attributes." },
    ],
    links: [
      { label: "agentgateway with Kyde", href: "/integrations/agentgateway/" },
      { label: "Limits and privacy", href: "/docs/score/limits/" },
      { label: "Pricing and the 14-day demo", href: "/pricing/" },
    ],
    date: DATE,
  },
  {
    slug: "detect-model-update-behavior-drift",
    question: "How do I tell if a silent model update changed my AI agent's behavior?",
    title: "How to tell if a silent model update changed your AI agent's behavior",
    description:
      "Record the model name on every run, and compare behavior against the agent's own baseline. What a model change looks like in telemetry, and what stays invisible when the name does not change.",
    answer:
      "Record the model name on every run, and compare the agent's behavior with its own baseline. If the model name or version changes, the telemetry shows it: Kyde sees a model change on the second run on the new model and alerts once the new model stays 24 hours. If the provider changes the model behind the same name, nothing in the telemetry says so, and you can only see the effect: a clear shift in which tools the agent calls and how often.",
    sections: [
      {
        h: "Case 1: the model name changes",
        p: [
          "OpenTelemetry's GenAI conventions carry the requested and the responding model on every call. When either changes, you know when it happened and on which run.",
          "Kyde names the first run on the new model and alerts once the new model stays 24 hours. A single run on another model, or a switch back within those 24 hours, raises nothing.",
        ],
      },
      {
        h: "Case 2: the name stays, the model changes",
        p: [
          "A silent update under the same name leaves no trace in the metadata. What can change is the behavior: the agent calls other tools, in another order, more or less often.",
          "That is visible only against a baseline of the agent's own normal work. Kyde compares each run with it and alerts on a clear change. Small changes are not reliably visible this way.",
        ],
      },
      {
        h: "What to compare",
        list: [
          "The mix of tools per task, and how it shifts over many runs.",
          "New tools the agent did not use before.",
          "Errors and retries per task.",
          "The share of tasks that end the way they usually end.",
        ],
        p: [],
      },
      {
        h: "What this does not tell you",
        p: [
          "Behavior is not quality. An agent can call the same tools in the same order and still give worse answers. Kyde reads no content, so it cannot judge them.",
          "For a wider view, the Kyde drift table shows how agents behave after a move to a new model, aggregated over many keys once at least five keys report the same model, never one customer's agent.",
        ],
      },
    ],
    faqs: [
      { q: "Does Kyde detect a model update under the same model name?", a: "Not as a model change, because nothing in the telemetry changes. Kyde sees it only if the agent's behavior changes clearly against its baseline." },
      { q: "When does Kyde alert on a model change?", a: "It sees the change on the second run on the new model and alerts once the new model stays 24 hours. A brief switch and back raises nothing." },
      { q: "Does Kyde measure answer quality after a model change?", a: "No. Kyde reads metadata, not content. It shows changes in what the agent does, not in how good its answers are." },
    ],
    links: [
      { label: "How agents behave after a model change", href: "/drift/" },
      { label: "Behavioral drift in AI agents", href: "/behavioral-drift/" },
      { label: "Pricing and the 14-day demo", href: "/pricing/" },
    ],
    date: DATE,
  },
  {
    slug: "verifiable-ai-agent-incident-report",
    question: "How do I create a verifiable incident report for an AI agent?",
    title: "How to create a verifiable incident report for an AI agent",
    description:
      "Write the record while it happens, not afterwards: what the agent usually does, what it did, who decided what. Sign every entry into a chain, so anyone can check it offline with the file alone.",
    answer:
      "Build the report from a record written while things happened, not reconstructed afterwards. It needs four parts: what the agent usually does, what it actually did, who decided what and when, and a signature over every entry. Chain the entries so that each one carries the one before it. Then anyone can check offline, with the file alone, that no entry was changed or removed. Kyde keeps such a signed record for every agent.",
    sections: [
      {
        h: "What goes into the record",
        p: ["Each entry answers the questions an incident review asks:"],
        list: [
          "What happened, as a type from a fixed list.",
          "When it happened, and separately when it was seen.",
          "Where: the agent and the service it runs in.",
          "Source: OpenTelemetry, MCP or a hook.",
          "Who answered, in which role, why, and when. Kyde stores a pseudonym for the person.",
          "Your own control ID, if you track one.",
        ],
      },
      {
        h: "Why a chain, and why offline",
        p: [
          "Each entry is signed and carries the one before it. Change or delete one, and the chain no longer adds up. The check needs only the record file and the public key, so you do not have to trust Kyde for it.",
        ],
      },
      {
        h: "Gaps count too",
        p: [
          "If an agent sends no data for a while, the gap becomes an entry of its own, with its start and end. The record says that no data arrived, not why. An incident report should show these periods rather than hide them.",
        ],
      },
      {
        h: "Sharing it",
        p: [
          "On Team, you share a redacted, read-only record with a customer or auditor. The audit bundle from the settings holds all records of a key with an offline check. It is not redacted, so keep it confidential.",
          "During the 14-day demo and after it, your signed record stays free to download and check offline until you revoke the key (download needs a claimed key).",
        ],
      },
    ],
    faqs: [
      { q: "How do I check a Kyde record without a Kyde account?", a: "Open kyde.com/verify and load the record file. The check runs in your browser, offline, with the file alone." },
      { q: "Can Kyde change an entry later?", a: "Not without breaking the chain, and anyone can check the chain offline." },
      { q: "Does the record contain prompts or tool arguments?", a: "No. It holds what happened, when, the baseline it was measured against and who decided what. Prompts, arguments and results are never stored." },
    ],
    links: [
      { label: "The Kyde Record", href: "/record/" },
      { label: "Check a record file", href: "/verify/" },
      { label: "Pricing and the 14-day demo", href: "/pricing/" },
    ],
    date: DATE,
  },
  {
    slug: "detect-runaway-loops-coding-agents",
    question: "How do I stop runaway loops in coding agents like Claude Code or Codex?",
    title: "How to catch runaway loops in coding agents like Claude Code or Codex",
    description:
      "A loop is the same tool with the same arguments, back to back. How to detect it from a hash of the arguments, from the first task, and what you need to end it.",
    answer:
      "First detect the loop, then end it. A runaway loop is the same tool called with the same arguments, back to back. Hash each call's arguments and count identical calls in a row: Kyde alarms from 3 identical calls in a row and marks the task as runaway from 10, from the first task. Kyde does not stop the agent. In Claude Code, the Kyde hook puts a warning into the agent's own context; ending the session is up to you, or to something in the agent's path that can stop calls.",
    sections: [
      {
        h: "Why counting tool calls does not work",
        p: [
          "Agents search, read and search again as part of normal work. A count per tool flags almost every agent. Two details make the signal useful: compare the arguments too, and count only calls that follow each other directly.",
        ],
      },
      {
        h: "Detect it without reading the arguments",
        p: [
          "A hash of each call's arguments is enough. Two identical calls give the same hash, and nothing about the arguments can be read from it. With tool name and hash on every call, a loop is a fixed rule that needs no learning period.",
          "In Claude Code, the Kyde hook sends this hash itself. For other agents, send one log event per tool call with the hash. Without a hash, Kyde does not count repeats, because it cannot tell an identical call from a second legitimate one.",
        ],
      },
      {
        h: "End it",
        list: [
          "Read the warning: in Claude Code with the Kyde hook, the agent sees it in its own context on the next call.",
          "Get the alert: mail, webhook or Slack reach a person, at 10 identical calls in a row even while Kyde is still learning the agent.",
          "End the session yourself, or set a turn or budget limit in the harness where it offers one.",
          "To stop calls before they run, put something in the agent's path, such as a gateway.",
        ],
        p: [],
      },
      {
        h: "What this does not see",
        p: [
          "Kyde does not read token counts or your bill. A loop that changes its arguments on every call, without making progress, is not an identical repeat and is not counted as one.",
        ],
      },
    ],
    faqs: [
      { q: "Does Kyde stop a looping Claude Code session?", a: "No. Kyde warns the agent through the hook, alerts a person and records the loop. The agent keeps running until you or something in its path ends it." },
      { q: "How many repeats count as a loop?", a: "Kyde alarms from 3 identical calls in a row and marks the task as runaway from 10. A different call in between starts the count again." },
      { q: "Does loop detection need a learning period?", a: "No. It is a fixed rule on tool name and argument hash, so it works from the first task." },
    ],
    links: [
      { label: "Detecting AI agents stuck in a loop", href: "/agent-loop-detection/" },
      { label: "Integrations", href: "/integrations/" },
      { label: "Pricing and the 14-day demo", href: "/pricing/" },
    ],
    date: DATE,
  },
];

// Batch 2, US banks and OCC Bulletin 2026-54 (src/data/aeo-occ.ts).
export const AEO: AeoArticle[] = [...BATCH1, ...AEO_OCC];
