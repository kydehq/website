// Add-on packages (Joerg via CoS, 16.12.2026). Teased, not built: each is
// built with the first team that asks for it, so the pages say "Available on
// request" and never present them as something Kyde does today. Announced in
// public-claims.md. Basis for prediction:
// 01-kyde-company/01_product/concepts/2026-12-16-vorhersage-ausbaustufe.md;
// local content check: D-099.
export const PACKAGES = [
  {
    key: "predictive-maintenance",
    name: "Predictive maintenance",
    line: "Kyde warns when an agent or one of its tools slowly gets worse, before it fails. For example, the errors of an MCP server rise over several days, or an agent needs more calls every week for the same work.",
  },
  {
    key: "local-content",
    name: "Local content check",
    line: "A small, fixed model runs on your machine and checks the content of a task. Only the result leaves your machine.",
  },
  {
    key: "sandbox",
    name: "Learning before go-live",
    line: "Your agent learns its baseline in a sandbox, so Kyde knows its normal behavior from its first day in production.",
  },
];
export const PACKAGES_NOTE = "We build each package together with the first team that asks for it.";
