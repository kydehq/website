# Konsistenz-Review kyde.com — Durchgang 2 (1440, 1024, 390 px)

**Prüfstand:** 15.12.2026, lokale Vorschau `http://localhost:4341/` (inkl. hellem Footer, `/company/` und `/de/ueber-kyde/`, sowie Umsetzung Runde 1).
**Methodik:** Unabhängige Live-Vermessung mit Headless Chrome / Playwright über **28 repräsentative Seiten** aller Seitentypen bei **1440 × 900**, **1024 × 900** und **390 × 844** + visuelle Prüfung der Screenshots + statische Quellcode- und Hausregel-Prüfung. Nur gelesen, nichts geändert.

## Kurzurteil & Abgleich mit Runde 1

- **Runde 1 sauber umgesetzt:** Mobile Sticky-Leiste klebt jetzt auf allen geprüften Seiten (`/`, `/pricing/`, `/company/`, `/de/ueber-kyde/`, `/legal/` → überall `y = 0` nach 600 px Scroll), `sitemap-0.xml` frei von Entwürfen (105 URLs, inkl. `/de/ueber-kyde/`), `Works with`-Raster symmetrisch (6/3/2), Kontrast in `SiteRail` und Footer gut, Copy-Button auf `/` sauber, Trennlinie über `#start` da, `0` horizontaler Überlauf (`scrollWidth <= innerWidth`) über alle 28 Seiten × 3 Viewports.
- **Neuer heller Footer (`Footer.astro`):** Sehr großer Gewinn — ruhiger, lesbar, Logo dunkel (`#1C1A1B`), harmonisches 6-Spalten-Raster (1440 px) und 2×3-Raster (1024 px) neben der `SiteRail`, sauber bei 390 px.
- **Was die eigene Bestandsaufnahme (`2026-12-15-konsistenz-audit.md`) übersehen hat:**
  1. **Altes `.bg-grid`-Punkteraster** liegt noch über allen ~65 Artikel-, Glossar-, Blog-, Whitepaper- und Rechtsseiten (`global.css:436` blendet es nur in `.page-hero` aus).
  2. **Ursache der 250–346 px Leerräume** (auch mobil `y = 209–292 px` über H1!): `global.css:518` legt `padding-top/bottom: var(--kx-sec) !important` (`173 px` bei 1440 px) auf *jede* Nicht-`.page-hero`-Sektion — Hero-Unterkante + Body-Oberkante addieren sich auf bis zu **346 px Leere**.
  3. **Eingerückte Abschnitte auf Rechtsseiten:** Auf `/legal/` (`legal.astro:90`) und `LegalDoc.astro:35` hat `global.css:550` den Box-Rahmen entfernt, das `px-8`/`px-6` aber stehen gelassen → `0. Imprint` steht 32 px eingerückt im Raum.
  4. **Abgeschnittene Tabelle bei 390 px auf `/control/`:** `.dash-table` (`control.astro:156`) hat keinen `overflow-x: auto`-Wrapper und wird rechts abgeschnitten (`right = 402 px` bei `390 px`).
  5. **Linke Kante weicht auch zwischen `/` und `Footer` / `SiteRail` ab** (1440 px: `/` `272 px` vs. Footer/Unterseiten `279 px`; 1024 px: `/` `272 px` vs. Footer `256 px`; 390 px: `/` & Rail `16 px` vs. Footer & Unterseiten `21 px`).
  6. **Hausregel-Fund im Glossar-Template:** `GlossaryEntry.astro:62` zeigt auf jeder Glossarseite `Last verified July 2026` (verbotenes Wort `verified`).

---

## Priorisierte Befunde

### Hoch (sichtbare Konsistenzbrüche über viele Seiten)

1. **Doppelte `var(--kx-sec)`-Polsterung + altes `.bg-grid`-Punkteraster auf allen Artikel-, Glossar-, Blog-, Whitepaper- und Rechtsseiten**
   - **Dateien:** `src/styles/global.css:436, 518-519`, `src/pages/legal.astro:76-90`, `src/components/LegalDoc.astro:24-35`, `src/components/GlossaryEntry.astro:56-77`, `src/pages/agent-loop-detection.astro:71-100`, `src/pages/blog/*.astro`, `src/pages/whitepapers/machine-first-governance.astro:18-55`
   - **Befund:**
     - `.bg-grid` ist nur in `.page-hero` ausgeblendet (`global.css:436`). Auf allen Nicht-`.page-hero`-Seiten erscheint oben weiterhin das alte 28-px-Punkteraster (sichtbar auf `/agent-loop-detection/`, `/legal/`, `/shadow-ai-trilogy/`).
     - `global.css:518` zwingt `padding-top: var(--kx-sec) !important; padding-bottom: var(--kx-sec) !important` (`173 px` bei 1440 px, `96 px` bei 390 px) auf *beide* Sektionen. Messwerte: H1 startet erst bei `y = 217–300 px` (1440 px) bzw. **`y = 209–292 px`** (390 px, fast ein Drittel des Handy-Screens leer!), und zwischen H1 und erstem Absatz klaffen 219–380 px Leerraum.
     - Auf `/legal/` (`legal.astro:90`, `px-8`) und `LegalDoc.astro:35` (`px-6 md:px-10`) bleibt das horizontale Box-Padding stehen, obwohl `global.css:550` den Rahmen entfernt hat — die Abschnitte (`0. Imprint`, `1. Server Log Files`) hängen 32 px rechts der H1-Kante.
   - **Vorschlag:**
     - `.bg-grid { display: none; }` global setzen (Zeile 436).
     - Erste Sektion jeder Altseite (`main:not(.kx):not(.lg-main) > section:first-child > .max-w-7xl`) einheitlich auf `padding-top: var(--kx-hero-top) !important; padding-bottom: clamp(28px, 3.5vw, 48px) !important;` setzen; die direkt folgende Inhaltssektion (`+ section > .max-w-7xl`) auf `padding-top: clamp(28px, 3.5vw, 48px) !important;`.
     - In `legal.astro:90` und `LegalDoc.astro:35` horizontales Padding entfernen (`px-0`).

2. **Acht H1-Größen (42–86,4 px) — Startseite hat kleinere H1 als Unterseiten**
   - **Dateien:** `src/pages/index.astro:237` (`63.36 px`), `src/styles/global.css:521, 523, 586` (`86.4 px` / `63.36 px`), `src/styles/lab.css:258` (`86.4 px`), `src/pages/pricing.astro:234` (`69.12 px`), `src/pages/integrations.astro:119` (`73.6 px`), `src/pages/company.astro:38` (`73.6 px`), `src/pages/pause-claude-code-tool-calls.astro:201` (`67.2 px`), `src/components/industries/IndustryPage.astro` (`70.56 px`)
   - **Befund:** Bei 1440 px messen wir 8 verschiedene H1-Größen (`86.4`, `80.64`, `73.6`, `70.56`, `69.12`, `67.2`, `63.36`, `42 px`). Ausgerechnet die Startseite `/` (`63.36 px`) ist kleiner als `/control/`, `/score/`, `/resources/` (`86.4 px`) und `/company/` (`73.6 px`). Bei 390 px springt H1 entsprechend zwischen `35.2 px` und `48 px`.
   - **Vorschlag:** Auf genau **zwei** Marketing-Stufen (plus Docs `42 px`) reduzieren:
     - **Seitentitel (`--kx-h1-page: clamp(2.5rem, 4.6vw, 4.25rem)` → `68 px` bei 1440 px, `47 px` bei 1024 px, `40 px` bei 390 px):** `/` und alle Produkt-, Übersichts-, Branchen- und About-Seiten (entspricht exakt der freigegebenen Startseite!).
     - **Artikeltitel (`--kx-h1-article: clamp(2rem, 3.4vw, 3.25rem)` → `52 px` bei 1440 px, `35 px` bei 1024 px, `32 px` bei 390 px):** Blog, Glossar, Ratgeber, Whitepaper, Rechtliches, FAQ.

3. **Drei linke Kanten (besonders `/company/` +80 px und `/` vs. Footer bei 1024/390 px)**
   - **Dateien:** `src/pages/company.astro:36`, `src/pages/de/ueber-kyde.astro:35`, `src/pages/index.astro:226, 325`, `src/components/Footer.astro:75`, `src/components/SiteRail.astro:133`
   - **Befund:**
     - `/company/` und `/de/ueber-kyde/` nutzen `max-width: 1080px; margin: 0 auto;` → bei 1440 px `x = 359 px` statt `279 px` (+80 px Sprung nach rechts).
     - Startseite `/` nutzt festes `margin-left: 72px` (Desktop) und `16px` (Mobil), während `.kx .wrap`, `.max-w-7xl` und `Footer.astro` `--kx-pad: clamp(20px, 5.5vw, 80px)` nutzen → bei 1440 px `272 vs. 279 px`, bei 1024 px **`272 vs. 256 px`** (sichtbare 16-px-Stufe zwischen Home-Inhalt und Footer!), bei 390 px **`16 vs. 21 px`** (und `SiteRail` mobil hat `16 px`, Unterseiten `21 px`).
   - **Vorschlag:** Eine gemeinsame Seitenkante über `--kx-pad: clamp(16px, 5.5vw, 72px)` definieren und überall verwenden: `.lg-main` (`margin-left: var(--kx-pad); margin-right: var(--kx-pad)`), `.ab-wrap` (`max-width: var(--kx-max)` statt `1080px`), `Footer.astro` (`padding-inline: var(--kx-pad)`), `SiteRail.astro` mobil (`padding: 14px var(--kx-pad)`). Dann fluchten Rail, Home, About, alle Unterseiten und Footer bei 1440, 1024 und 390 px auf den Pixel genau.

4. **Absatzbreiten bis `1082 px` auf `.kx`-Seiten (über 100 Zeichen/Zeile)**
   - **Dateien:** `src/styles/global.css:556`, `src/pages/pricing.astro`, `src/pages/research.astro`, `src/pages/drift.astro`, `src/pages/silent-failure-detection-tools.astro`, `src/pages/control.astro`, `src/pages/integrations.astro`, `src/pages/pause-claude-code-tool-calls.astro`
   - **Befund:** `global.css:556` begrenzt Absätze nur für `main:not(.kx) p` auf `62ch`. Auf den `.kx`-Seiten laufen Fließtext-Absätze bei 1440 px auf **`1082 px`** (`/pricing/`, `/research/`, `/drift/`, `/silent-failure-detection-tools/`), **`919 px`** (`/control/`) und **`792–819 px`** (`/integrations/`, `/pause-claude-code-tool-calls/`).
   - **Vorschlag:** In `lab.css` für Fließtext-Container/Absätze (`.kx p:not(.mono):not(.label):not(.plan-price):not(.ctas)`) einheitlich `max-width: 65ch` setzen (Ausnahmen nur dort, wo Grid-Spalten es ohnehin begrenzen).

5. **Mobile Tabelle auf `/control/` abgeschnitten (`390 px`)**
   - **Datei:** `src/pages/control.astro:142, 156, 416, 431`
   - **Befund:** `<table class="dash-table">` liegt direkt in `.dash-main` ohne `overflow-x: auto`. Bei 390 px misst sie `363 px` bis `x = 402 px` und wird rechts abgeschnitten (`clipped: True`). Die anderen breiten Tabellen (`/silent-failure-detection-tools/` `.sf-scroll`, `/agent-loop-detection/` `.loop-table-wrap`) haben bereits saubere Scroll-Wrapper.
   - **Vorschlag:** `<table class="dash-table">` in `<div style="overflow-x:auto">` (bzw. `.dash-table-wrap { overflow-x: auto; }`) kapseln.

---

### Mittel (Kicker, Komponenten, Details, Hausregeln)

6. **Vier verschiedene Kicker-/Breadcrumb-Formen + falsche Kicker auf Rechtsseiten & Whitepaper**
   - **Dateien:** `src/pages/legal.astro:78`, `src/components/LegalDoc.astro:26`, `src/components/GlossaryEntry.astro:59-64`, `src/pages/whitepapers/machine-first-governance.astro:31-34`, `src/pages/agent-identity-for-fintech.astro:62-63`, `src/pages/claude-code-agent-security.astro:54`
   - **Befund:**
     - Produktseiten: `12px` Mono Uppercase (`PRICING`, `KYDE CONTROL · THE GATEWAY`) — ruhig und sauber.
     - `/legal/` (`Legal & Privacy`) und `LegalDoc.astro`: `14px` Sans-Serif SemiBold, nicht Mono, nicht Uppercase (in `global.css:347` schaltet `.uppercase` auf `text-transform: none`!).
     - Artikel/Glossar: `↑ Resources / Technical` mit zusätzlicher voller Querlinie drunter (und bei `GlossaryEntry.astro:62` steht **`Last verified July 2026`** — verbotenes Wort `verified`!).
     - `/whitepapers/machine-first-governance/`: gelb-braunes Status-Kästchen mit Punkt und **`KYDE Whitepaper`** (Großschreibung `KYDE` + altes Kästchen-Design).
   - **Vorschlag:** Eine gemeinsame Kicker-Klasse `.hero-label` (`12px` Mono Uppercase, `letter-spacing: .08em`, `#6F6A6C`) auf Rechtsseiten (`legal.astro:78`, `LegalDoc.astro:26`) anwenden; Breadcrumbs auf Artikeln im selben `12px` Mono-Stil ohne doppelte Trennlinie; im Whitepaper das `KYDE Whitepaper`-Kästchen entfernen; in `GlossaryEntry.astro:62` `Last verified` → `Checked`.

7. **Komponenten-Streuung bei Buttons, Codeblöcken und Fließtext-Schrift**
   - **Dateien:** `src/pages/index.astro:251, 302`, `src/styles/lab.css:27-34, 84-87`, `src/pages/company.astro:40`, `src/pages/de/ueber-kyde.astro:39`, `src/pages/score.astro:73-83`, `src/pages/agent-loop-detection.astro:286`
   - **Befund:**
     - **Buttons:** Vier Stile nebeneinander — großer schwarzer Block (`16px`, `14px 22px` auf `/pricing/`, `/control/`, `/integrations/`), kleiner schwarzer Rail-Button (`12px`, `6px 10px`), kleiner grauer Rahmen-Button auf `/` (`Read the method`, `All research`, `12px`, `6px 11px`), und unterstrichener Mono-Link (`15px`, `border-bottom: 1px` auf `/control/`, `/score/`, `/industries/`).
     - **Codeblöcke:** Fünf unterschiedliche Flächen (`#1C1A1B` auf `/`, `#2A2A2A` auf Fintech/Security, `#EAE8E5` auf Control/Pause/Silent-Failure, `#F4F3F1` auf Loop, transparent ohne Fläche auf `/score/`, Glossar, Whitepaper; Copy-Button nur auf 3 Seiten).
     - **Fließtext-Schrift:** `/company/` und `/de/ueber-kyde/` setzen den Fließtext komplett in **Newsreader Serif** (`1.15–1.35 rem`), alle anderen Unterseiten nutzen **Schibsted Grotesk Sans**. Auf einer kurzen Manifest-Seite (`/company/`) ist Serif vertretbar (wie die Präambel der Home), sollte dann aber bewusst als einzige Ausnahme neben `/` gelten (und den doppelten `<style>`-Block zwischen `company.astro` und `de/ueber-kyde.astro` teilen).
   - **Vorschlag:**
     - Buttons auf zwei klare Rollen ziehen: **Primär** = schwarz (`.btn-ink`), **Sekundär** = einheitlich entweder feiner Ink-Rahmen (wie `Talk to us →` im Footer und `Read the method` auf `/`) **oder** unterstrichener Mono-Link (`.link-u`).
     - Codeblöcke auf zwei Rollen ziehen: **dunkel (`#1C1A1B`) mit `CopyCode`** für den Agent-Onboarding-Befehl (`Set up score.kyde.com/skill.md`), **hell (`#EAE8E5`)** für Code-Snippets (auch auf `/score/`, `/agent-loop-detection/`, Glossar, Whitepaper via `pre` in `global.css`).

8. **Verbleibende runde Elemente (`/shadow-ai-trilogy/` und `/docs/`)**
   - **Dateien:** `src/pages/shadow-ai-trilogy.astro` (6 runde Schritt-/Icon-Kreise, `24–40 px`), `src/styles/starlight-kyde.css:167-173` (`19` Elemente mit `1–4 px` Radius auf `/docs/score/quickstart/`: `<kbd>`, `.expressive-code .frame`, Copy-Buttons)
   - **Befund:** Runde Elemente sind auf dem Marketing-Teil bis auf `/shadow-ai-trilogy/` beseitigt; in den Docs runden Starlight/Expressive-Code die Code-Rahmen, Copy-Buttons und `<kbd>` noch leicht ab.
   - **Vorschlag:** In `starlight-kyde.css` `border-radius: 0` auf `.expressive-code .frame, .expressive-code .header, .expressive-code .copy button, kbd` ergänzen; auf `/shadow-ai-trilogy/` die 6 `rounded-full`-Kreise eckig setzen.

9. **Verbleibende kleine Hausregel-Reste auf Kern-/Listen-Seiten & Docs**
   - **Dateien:**
     - `src/pages/silent-failure-detection-tools.astro:106` (`pause a run`, `Holding an action at runtime` in der Braintrust-Zeile) und `:225` (`X, not Y`: `not found it there, not that it does not exist`)
     - `src/pages/control.astro:53, 104, 183` (3× `X, not Y`: `stops at the line, not inside your systems`, `ends at the line, not inside your systems`, `written as the call passes, not reconstructed afterwards`)
     - `src/content/docs/docs/score/quickstart.mdx:107`, `agents.md:18`, `limits.md:16` (3× `X, not Y`: `setup, not an integration`, `not only Claude Code`, `one key per team, not per agent`)
     - `src/components/GlossaryEntry.astro:62` (`Last verified July 2026` → verbotenes Wort `verified`)
     - `src/pages/whitepapers/machine-first-governance.astro:33` (`KYDE Whitepaper` → `Kyde`)
   - **Vorschlag:** Diese 9 Stellen kurz glätten (die historischen Blogposts/Gateway-Doku bleiben wie geplant im eigenen Nachlauf).

### Klein (Feinschliff bei 1024 px & Details)

10. **1024 px Startseite: Trennung „AGENT SELF- / ONBOARDING“ + asymmetrische Seitenränder**
    - **Datei:** `src/pages/index.astro:89, 226, 249`
    - **Befund:** Bei 1024 px (nur 23 px über dem Rail-Umbruch) bleiben neben der 200-px-Rail noch 824 px. Durch `margin-left: 72px; margin-right: 40px` wirkt die Spalte asymmetrisch, und `AGENT SELF-ONBOARDING` bricht unglücklich nach dem Bindestrich in zwei Zeilen.
    - **Vorschlag:** Mit `--kx-pad` links/rechts (Punkt 3) wird der Abstand symmetrisch und schmaler (`56 px` bei 1024 px); `.lg-onboard` mit `grid-template-columns: auto 1.3fr 1.6fr` oder `white-space: nowrap` auf `.lg-onboard > .lg-cap` hält das Label einzeilig.

11. **Sprachumschalter `DE`/`EN` in `SiteRail` optisch identisch zu `Sign in`**
    - **Datei:** `src/components/SiteRail.astro:45-46, 113`
    - **Befund:** Auf zweisprachigen Seiten (`/company/`, `/de/ueber-kyde/`, `/agent-loop-detection/`) klebt `DE` direkt unter `Sign in` in derselben Mono-Farbe und -Größe (12 px) ohne visuelle Trennung.
    - **Vorschlag:** Kleinen oberen Abstand oder feine Trennlinie (z. B. `margin-top: 8px`) zwischen Account-Aktion (`Sign in`) und Sprachumschalter (`DE`/`EN`) setzen.

12. **Footer-Links: „Privacy & Imprint“ doppelt sich auf `/de/*` indirekt mit „Impressum“ + „Datenschutz“**
    - **Datei:** `src/components/Footer.astro:14-23`
    - **Befund:** Auf deutschen Seiten (`/de/ueber-kyde/`, `/de/impressum/`) stehen in der Spalte `COMPANY` fünf Einträge gemischt auf Englisch und Deutsch: `About`, `Privacy & Imprint`, `Terms`, `Impressum`, `Datenschutz`.
    - **Vorschlag:** Auf `isGerman` `Privacy & Imprint` durch `Impressum` und `Datenschutz` ersetzen (statt zusätzlich anzuhängen) und `About` auf `/de/ueber-kyde/` zeigen lassen.

---

## Bewertung des Vorschlags „zwei Vorlagen“ — und das Einfachste, das reicht

**Bewertung deines Vorschlags (`2026-12-15-konsistenz-audit.md`):**
Die **Zweiteilung** (*Seitentitel* vs. *Artikel*) ist inhaltlich goldrichtig — sie deckt exakt die zwei natürlichen Register von kyde.com ab. **Aber:** Neue Astro-Layout-Vorlagen einzuführen und Dutzende Seiten darauf umzubauen wäre vor dem Upload unnötig riskant und zu viel Umbau.

**Das Einfachste, das reicht (6 gezielte Änderungen, 0 Seiten-Migrationen):**
1. **Ein gemeinsames Rand-Token `--kx-pad: clamp(16px, 5.5vw, 72px)`** für `.lg-main`, `.ab-wrap` (`max-width: var(--kx-max)` statt `1080px`), `.kx .wrap`, `.max-w-7xl`, `Footer.astro` und `SiteRail.astro` (mobil) → **eine einzige linke Kante** bei 1440, 1024 und 390 px.
2. **Zwei H1-Variablen (`--kx-h1-page` und `--kx-h1-article`)** statt acht verstreuter Größen → `.lg-h1`, `.page-hero h1`, `.hero-title`, `.p-title`, `.ig-title`, `.m-title`, `.d-title`, `.ab-h1` auf `--kx-h1-page`; alle Artikel-/Rechts-/Glossar-H1s auf `--kx-h1-article`.
3. **4 Zeilen in `global.css` gegen Punkteraster & Leerraum:** `.bg-grid { display: none; }` global + kompaktes Top-/Bottom-Padding für `main:not(.kx):not(.lg-main) > section:first-child > .max-w-7xl` und `+ section > .max-w-7xl` + `px-0` auf rahmenlosen Legal-Blöcken → behebt sofort ~65 Artikel-, Glossar-, Blog- und Rechtsseiten auf Desktop **und** Mobil.
4. **Textbreite `max-width: 65ch`** für Fließtext-Absätze in `lab.css` → beendet die 1082-px-Zeilen auf `/pricing/`, `/research/`, `/drift/` und `/silent-failure-detection-tools/`.
5. **Kicker + Code + Tabelle:** `.hero-label` auf `legal.astro` / `LegalDoc.astro`; `KYDE Whitepaper`-Box raus; `Last verified` → `Checked` in `GlossaryEntry.astro`; `<div class="dash-table-wrap">` (`overflow-x: auto`) um `.dash-table` in `control.astro`; `border-radius: 0` für Expressive-Code/`<kbd>` in `starlight-kyde.css` und `/shadow-ai-trilogy/`.
6. **Erst nach dem Upload:** `global.css`-Schichten zusammenführen und alte Astro-Artikel ggf. konsolidieren.

Damit erreichst du **95 % der Wirkung der „zwei Vorlagen“ in unter einer Stunde** — ohne eine einzige freigegebene Seite umzubauen.
