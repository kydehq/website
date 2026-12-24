// Footer of the new pages: products and developer links first, then the
// published library for SEO (same list as the live footer's "Learn"), then the
// company. When the pages go live, this belongs in Footer.astro itself.
import { INDUSTRIES } from "./industries";

const SKILL_URL = "https://score.kyde.com/skill.md";
const SKILL_REPO = "https://github.com/kydehq/kyde-score-skill";
const GITHUB = "https://github.com/kydehq/behavioral-drift-detection";

export const labFooterLinks = {
  // Observe · Attest · Enforce (Joerg via t50, 24.12.2026): the three stages
  // on their existing pages, so no URL changes.
  Products: [
    { label: "Observe", href: "/score/" },
    { label: "Attest", href: "/record/" },
    { label: "Enforce", href: "/control/" },
    { label: "Pricing", href: "/pricing/" },
    { label: "Research", href: "/research/" },
  ],
  Developers: [
    { label: "Docs", href: "/docs/" },
    { label: "Integrations", href: "/integrations/" },
    { label: "Agent skill", href: SKILL_URL },
    { label: "Claude Code plugin", href: SKILL_REPO },
    { label: "Open-source detectors", href: GITHUB },
    { label: "llms.txt", href: "https://score.kyde.com/llms.txt" },
  ],
  Industries: [
    { label: "Overview", href: "/industries/" },
    ...INDUSTRIES.filter((i) => i.page).map((i) => ({ label: i.name, href: `/industries/${i.slug}/` })),
  ],
  Learn: [
    { label: "All resources", href: "/resources/" },
    { label: "Behavioral Drift", href: "/behavioral-drift/" },
    { label: "Rogue AI Agents", href: "/rogue-ai-agents/" },
    { label: "Silent failure detection tools", href: "/silent-failure-detection-tools/" },
    { label: "Pause Claude Code tool calls", href: "/pause-claude-code-tool-calls/" },
    { label: "AI Agent Incidents", href: "/incidents/" },
    { label: "OpenTelemetry GenAI Conventions", href: "/blog/genai-semantic-conventions-drift/" },
    { label: "EU AI Act Compliance", href: "/eu-ai-act-compliance/" },
    { label: "AI Agent Governance", href: "/ai-agent-governance/" },
    { label: "Zero Trust for Agents", href: "/zero-trust-for-ai-agents/" },
    { label: "Shadow Agents", href: "/shadow-ai/" },
    { label: "Qualified Electronic Ledger", href: "/qualified-electronic-ledger/" },
    { label: "Glossary", href: "/glossary/" },
    { label: "FAQ", href: "/faq/" },
  ],
  Company: [
    { label: "About", href: "/company/" },
    { label: "Privacy & Imprint", href: "/legal/" },
  ],
};
