# Codex auf „Tested“ umschalten

Vorbereitet am 15.12.2026 (CoS für Joerg). Umschalten erst, wenn der CoS den Score-Release meldet.

## Schritte

1. `src/data/codex.ts`: `CODEX_TESTED = true`. Damit stehen Codex auf `/integrations/` unter Tested (mit Setup-Hinweis) und im Works-with-Streifen der Home als Tested. Probe-Build am 15.12. gemacht.
2. Docs-Quickstart `src/content/docs/docs/score/quickstart.mdx`: Tab „Codex“ nach „Claude Code“ einfügen, Satz „Codex, … are coming soon“ ohne Codex. Variablen und Exporter-Art aus dem Release übernehmen (nicht raten).
3. `public/llms.txt` und `src/data/content-index.ts`: Codex von „coming soon“ nach „tested“.
4. `public-claims.md` Aussage 14: Codex unter Tested, Verlaufszeile mit Release-Version.
5. Build, HTML-Check, `qa:i18n`, Linkcheck.

## Setup-Hinweis (Text auf der Seite)

Wortlaut steht in `src/data/codex.ts` (`CODEX_SETUP`), inklusive „Kyde alerts on Codex; it does not pause its actions.“

## Entwurf Quickstart-Tab „Codex“

Quelle: Kunden-Anleitung von t4r, `/Users/home/Code/02-Kyde/04-kyde-score-start/docs/frameworks/codex.md` (Nachprüfung 14.12., Codex 0.177.4). Beim Release gleicht der CoS mit t3n ab.

```mdx
  <TabItem label="Codex">
    Codex sends its tool calls as OpenTelemetry logs. Put the exporter and your key into `~/.codex/config.toml` once:

    ```toml
    [otel]
    log_user_prompt = false
    tool_result = { max_bytes = 0 }
    exporter = { otlp-http = { endpoint = "https://score.kyde.com/v1/logs", protocol = "binary", headers = { "x-kyde-key" = "<KEY>" } } }
    ```

    Then give each agent a profile with its name, for example `~/.codex/invoice-agent.config.toml`:

    ```toml
    [otel]
    environment = "invoice-agent"   # the agent's name in Kyde
    ```

    Start it with `codex -p invoice-agent`, or `codex exec -p invoice-agent "..."`. A `config.toml` in the project folder does not set the name. Without a profile, all Codex agents under one key are called codex and score as one agent. Set only `exporter`, not `trace_exporter`: Kyde reads Codex from its logs. Codex sends full commands with its telemetry. Kyde keeps the tool name, timing and a one-way fingerprint of the arguments, and drops the commands and output on arrival. Kyde alerts on Codex, including loops; it does not pause Codex actions.
  </TabItem>
```

## Geklärt (CoS 15.12.)

- Name ohne `otel.environment`: nach dem Release „codex“ (t3n mappt „dev“ und fehlend auf „codex“, mit Hinweis).
- Kein `-c` empfehlen. t4r 15.12. (Codex 0.177.4, `kyde-testagent-codex/env-layers.sh`): Exporter einmal in `~/.codex/config.toml`, je Agent ein Profil `~/.codex/<agent>.config.toml` mit `environment`, Start mit `codex -p <agent>`. Projekt-`config.toml` geht nicht (otel wird ignoriert). Eigenes `CODEX_HOME` je Agent geht, braucht aber je Agent einen Login, nicht empfehlen. Heute ohne Einstellung „dev“, nach dem Release „codex“.
- Inhalt auf der Leitung, Satz für Seite und Aussage 14 (CoS-Vorschlag, „salted hash“ nach Glossar als „one-way fingerprint“): „Codex sends full commands with its telemetry. Kyde keeps the tool name, timing and a one-way fingerprint of the arguments, and drops the commands and output on arrival.“

## Offen beim Release

- Ob der Setup-Skill (`score.kyde.com/skill.md`) Codex selbst einrichtet.
- Quickstart-Tab erst mit dem Release von `feat/codex-ingest` live (bis dahin verwirft Score Codex-Daten).
