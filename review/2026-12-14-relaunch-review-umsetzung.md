# Umsetzung Relaunch-Review (Gemini, t4g)

Stand: 14.12.2026, Website-Agent. Review: `review/2026-12-13-relaunch-review.md`. Alles lokal, nichts committet, live mit Joergs Upload.

## Umgesetzt

| Nr. | Punkt | Änderung |
|---|---|---|
| K1 | Navigation scrollt mobil weg | `global.css`: `overflow-x: clip` statt `hidden` auf html und body; Sonderregeln in `lab.css` und `lab-console.css` gelöscht. Geprüft bei 390 und 768 px auf `/`, `/company/`, `/pricing/`, `/score/`, `/glossary/`: Leiste bleibt oben. |
| K2 (Teil) | Entwürfe in der Sitemap | `astro.config.mjs`: `/home-cs*` und `/home-ledger` aus der Sitemap genommen. Löschen der Dateien wartet auf Joerg (siehe unten). |
| K3 | Docs „Alerts … coming soon“ | `docs/index.md`: „Alerts by email and webhook when an agent changes band.“ |
| K4 | Works-with-Raster | 6 Spalten, unter 1280 px 3, mobil 2. |
| H6 | Kontrast | `--ink-3` `#8C8486` → `#6F6A6C` (Navigation, Home); Footer-Überschriften `white/30` → `white/60`, Copyright `white/25` → `white/55`. |
| H7 | Linie über `#start` fehlt | Reset `main > section { border… 0 !important }` gilt nicht mehr für `main.lg-main`. Abgleich aller berechneten Stile der Home vorher/nachher: nur diese Linie ändert sich. |
| H8 | Hausregeln Kernseiten | hold → pause (Pricing, Claude-Code-Security, Silent-Failure-Liste); run → task (Docs Score, Docs-Start, Score, Company, Control, Integrations, Silent-Failure-Liste, Fintech-Badge); salted hash → one-way fingerprint; „chain verified“ → „chain intact“; „KYDE“ → „Kyde“ (Company, Base-Fallback, Docs Webhooks); Docs „Verify the signature“ → „Check the signature“; `&mdash;` auf `/score/` raus; Pricing „stop, not just hold“ → „stop and quarantine in your network“. |
| M9 | Fig. 1 → Fig. 3 | `Fig.astro` nimmt `num`, Home zeigt Fig. 2. Zufalls-ID durch feste ID ersetzt (gleiches HTML bei jedem Build). |
| M10 | Pfeil schneidet „bounds every task“ | Beschriftung unter den Bogen verschoben. |
| M11 | Fehlende Trenner | `·` in den Labels von Integrations, Control (2), Pause-Seite, Silent-Failure-Liste. |
| M12 | Footer ohne Terms | `links={labFooterLinks}` auf 9 Seiten entfernt, überall derselbe Footer. |
| M13 / Code 5 | Copy-Button | Neue Komponente `CopyCode.astro` für `pre[data-copy]`, auf Home, Fintech und Claude-Code-Security. Doppeltes Skript entfernt. |
| M14 | „charter“ unerklärt | Home Säule I: „Every contract sits under your charter, the rules for all your agents.“ |
| M15 | Barrierefreiheit | Scrollspy setzt `aria-current="location"`; Menü öffnen setzt den Fokus auf den ersten Link; doppeltes „Start free“ im offenen Menü ausgeblendet; Kontaktformular: `aria-labelledby`, Fokus ins Formular, beim Schließen zurück zum Auslöser. |
| M16 (Teil) | Runde Ecken in den Docs | Suche, Menü-Taste, „On this page“ eckig. |
| M17 (Teil) | theme-color | `#F4F3F1`. |
| K18 | Foedus-Animation läuft unsichtbar | startet erst, wenn die Tafel ins Bild kommt. |
| K19 | Reveal beim Drucken | `@media print` zeigt alle Abschnitte. |
| Code 3 | Doppelte Font-Imports | auf 10 Seiten entfernt (Base lädt sie). |
| Code 7 | Scrollspy-Lookups | Ziele werden gesucht, bis alle da sind, danach wiederverwendet. |
| Code 8 | `active`-Props an LabNav | entfernt. |

## Bewusst nicht umgesetzt

- **H5 Überschrift „Three silent failures Kyde stops at runtime.“** bleibt: Joergs Wahl, „Kyde stoppt“ ist nach D-073 erlaubt.
- **Code 1 Zusammenführen der Schichten in `global.css`**: Probe gemacht. Die alten Regeln vollständig von der Home fernzuhalten ändert Überschriftengröße, Strichstärken und Textbreiten der freigegebenen Home. Nach dem Upload als eigene Aufgabe mit Bildvergleich.
- **Code 2 Totes Nav-CSS in `lab.css`**: wird noch von den home-cs-Entwürfen genutzt. Löschen zusammen mit den Entwürfen.
- **Code 4 ungenutzte Fig-Varianten**: ebenfalls nur von den Entwürfen genutzt.
- **Code 6 WebMcpTools**: bleibt, Prüfung nach dem Relaunch.
- **Research (`run` in Studien, `DRAFT`-Hinweis)**: kommt mit dem neuen Research-Auftrag KYDE-565 neu.
- **Altseiten (Blog, Glossar, Gateway-Doku)**: `X, not Y`, `—`, `safe`/`verified` als eigener Nachlauf.

## Offen, braucht Entscheidung

1. **Entwürfe löschen** (`src/pages/home-cs*.astro`, `home-ledger.astro`, `lab-draft/*`, ungenutzte `public/cs/*`): Joerg.
2. **`public/_prev-*.html`** landen im Upload (enthalten `test@example.com`). Nicht von mir, nicht angefasst. Vor dem Upload entfernen oder ausschließen: Joerg.
3. **Pricing: OSCAL-Export** ist live (Aussage 29), die Matrix nennt nur „EU AI Act export: Roadmap“. CoS 14.12.: klärt den Plan mit dem Release, bis dahin Pricing-Text unverändert.
4. **Fintech „not a guarantee that an agent is safe“**: Wort `safe` (D-039). CoS 14.12. (Joerg): so lassen, Rechtliches am Ende.
5. **Datenschutz `/legal/`**: Beispiel „Join the waitlist“ für Umami-Ereignisse ist veraltet. Rechtstext, Änderung nur mit Freigabe: Joerg.
6. **SiteRail auch in den Docs?** (M16, Rückweg zu Pricing und Sign in): Joerg.
