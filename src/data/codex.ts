// Codex moves to Tested with the Score release that reads its telemetry
// (CoS 15.12.2026). Flip to true only when the CoS reports that release.
export const CODEX_TESTED = false;

// Name rule and content sentence from the CoS (15.12.): after the release an
// unset otel.environment (Codex default "dev") maps to "codex". Only
// a profile per agent is recommended (t4r 15.12., Codex 0.177.4), not the
// deprecated -c flag and not a project config.toml (otel is ignored there).
export const CODEX_SETUP =
  "Give each agent its own profile, ~/.codex/<agent>.config.toml with otel.environment set to the agent's name, and start it with codex -p <agent>. A config.toml in the project folder does not work for this. Without it every Codex agent is called codex, and all of them score as one agent. Codex sends full commands with its telemetry. Kyde keeps the tool name, timing and a one-way fingerprint of the arguments, and drops the commands and output on arrival. Kyde alerts on Codex; it does not pause its actions.";
