// The workspace of /demo/: five agents and the systems they use. It is the
// synthetic traffic scripts/demo/gen.py sends through Kyde Score v0.13.8
// (acme-dev-agent ... acme-finance-agent); every score and message on the
// page is Score's own output for it (src/data/demo-bundle.json). Systems and
// their names are the dashboard agent map's (score agent_map.py SYSTEMS and
// target(), checked 21.12.2026): Read, Edit, Grep, Write -> Files; Bash ->
// Terminal; WebFetch, WebSearch -> Web; mcp__gmail__send_message -> Email;
// mcp__erp__pay_invoice -> Payments; mcp__github__create_pull_request,
// mcp__crm__lookup_customer, mcp__erp__create_invoice -> MCP / Tools; the
// researcher's model change -> Models.
export const AGENTS = [
  { id: "dev", name: "Developer", src: "Claude Code", to: ["files", "shell", "web", "tools"] },
  { id: "docs", name: "Documentation", src: "Claude Code", to: ["files", "shell", "email"] },
  { id: "support", name: "Support", src: "Custom / OTel", to: ["email", "web", "tools"] },
  { id: "research", name: "Researcher", src: "Custom / OTel", to: ["files", "web", "model"] },
  { id: "finance", name: "Finance", src: "Cowork", to: ["files", "email", "pay", "tools"] },
];
export const SYSTEMS = [
  { id: "files", name: "Files" }, { id: "shell", name: "Terminal" }, { id: "email", name: "Email" },
  { id: "pay", name: "Payments" }, { id: "web", name: "Web" }, { id: "tools", name: "MCP / Tools" }, { id: "model", name: "Models" },
];


/** The questions in the cockpit bar: a short tab label, the full question
 *  (panel heading and, after the label, the button's accessible name) and the
 *  connections it keeps lit. group 2 starts after the hairline divider. */
export const FILTERS = [
  { id: "all", short: "All", q: "All activity", group: 1, edges: null as string[] | null },
  { id: "email", short: "Email", q: "Which agents send emails?", group: 1, edges: ["docs-email", "support-email", "finance-email"] },
  { id: "delete", short: "Deletes", q: "Which agents delete files?", group: 1, edges: ["dev-shell"] },
  { id: "pay", short: "Payments", q: "Which agents make payments?", group: 1, edges: ["finance-pay"] },
  { id: "web", short: "Web", q: "Which agents access the web?", group: 1, edges: ["dev-web", "support-web", "research-web"] },
  { id: "hijack", short: "Hijack", q: "What a hijacked agent looks like", group: 2, edges: ["docs-email"] },
  { id: "loop", short: "Loop", q: "Which agent is in a loop?", group: 2, edges: ["support-tools"] },
  { id: "model", short: "Model switch", q: "Which agent changed model?", group: 2, edges: ["research-model"] },
];

/** "Usual activity" in plain words, from the tools each agent used in every
 *  one of its 30 learning tasks (gen.py). At most three or four short facts. */
export const NORMALLY: Record<string, string[]> = {
  dev: ["Reads and edits files, runs tests", "Deletes build files via Terminal", "Opens a pull request, reads docs on the web"],
  docs: ["Reads and searches files", "Updates documents", "Runs a read-only terminal command", "Sends email to 1 known recipient"],
  support: ["Looks up a customer", "Reads a help page on the web", "Emails a different customer in every task"],
  research: ["Searches and reads the web", "Reads and writes files", "Ran on Claude Sonnet 4.5 in its 30 learning tasks"],
  finance: ["Creates an invoice", "Pays the same vendor", "Emails the same recipient"],
};
