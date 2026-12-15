# Relaunch-Review kyde.com (vor Upload)

**Prüfstand:** 14.12.2026 (Branch `design/contract-society`, ungestagte Änderungen inkl. `SiteRail.astro`, entferntem Cookie-Banner und aktualisiertem `dist/` auf `http://localhost:4341/`).
**Geprüft:** 135 gebaute HTML-Seiten (statische Link-, Anker-, Bild-, Sitemap- und Hausregel-Prüfung) sowie Live-Prüfung mit Headless Chrome / Playwright auf **1360 × 900** (Desktop), **768 × 1024** (Tablet) und **390 × 844** (Mobil) auf `/`, `/pricing/`, `/integrations/`, `/research/`, `/control/`, `/company/`, `/pause-claude-code-tool-calls/`, `/agent-identity-for-fintech/`, `/claude-code-agent-security/`, `/score/`, `/drift/`, `/docs/` und `/docs/score/quickstart/`.

## Kurzurteil

**Upload-reif nach Behebung der 4 kritischen Punkte (ca. 30–60 Min. Arbeit).**

Was sehr gut funktioniert:
- **Gestaltung und Ruhe:** Die neue Startseite, `SiteRail`, Newsreader-Überschriften, Schibsted-Fließtext, warmes Papier (`#F4F3F1`) und der dunkle Footer wirken über Startseite, Produkt-/Pricing-Seiten und Docs hinweg deutlich geschlossener als zuvor.
- **Technik-Grundlage:** 0 kaputte interne Links, 0 kaputte interne Anker, 0 fehlende Bilder oder fehlende `alt`-Attribute über alle 135 Seiten; 0 horizontaler Überlauf (`scrollWidth <= innerWidth`) auf Desktop (1360 px), Tablet (768 px) und Mobil (390 px).
- **Cookie-Banner:** Sauber entfernt; passt zur datensparsamen Positionierung.

---

## Durchgang 1: UX, UI, Text & Aussagen

### Kritisch (vor Upload beheben)

1. **Mobile/Tablet Sticky-Navigation scrollt auf `/` und ~70 Unterseiten weg**
   - **Datei:** `src/styles/global.css:129, 137`, `src/components/SiteRail.astro:133`, `src/styles/lab.css:5`
   - **Befund:** `SiteRail.astro:133` setzt unter `1000 px` `position: sticky; top: 0`. Auf allen Seiten, die `lab.css` **nicht** importieren (darunter die neue Startseite `/`, `/company/`, `/score/`, `/legal/`, alle Blog-/Glossar-/Branchen-Seiten), gilt weiterhin `html, body { overflow-x: hidden; }` aus `global.css:129, 137`. `overflow-x: hidden` bricht `position: sticky` in Chrome/Safari. Live-Messung bei 600 px Scroll: `/@mobile` und `/@tablet` -> `y = -600 px` (`sticks: false`), `/company/@mobile` -> `y = -600 px`; nur `/pricing/` (mit `lab.css:5` `overflow-x: clip`) klebt korrekt bei `y = 0`. Mobile Nutzer verlieren auf der Startseite sofort Menü und „Start free →“-Taste.
   - **Vorschlag:** In `src/styles/global.css:129, 137` `overflow-x: hidden` durch `overflow-x: clip` ersetzen und die doppelte Sonderregel in `src/styles/lab.css:5` entfernen.

2. **Entwurfsseiten und ~2,8 MB ungenutzte Dateien landen in `dist/` und `sitemap-0.xml`**
   - **Datei:** `src/pages/home-cs.astro`, `src/pages/home-cs-acne.astro`, `src/pages/home-cs-illu.astro`, `src/pages/home-ledger.astro`, `public/_prev-dash.html`, `public/_prev-login.html`, `public/cs/`, `public/.DS_Store`, `public/docs/.htmlvalidate.json`, `astro.config.mjs:85`
   - **Befund:** Alle vier Entwurfsseiten (`home-cs*`, `home-ledger`, letztere mit Kommentar `Delete before go-live`) werden nach `dist/` gebaut und stehen trotz `noindex` in `dist/sitemap-0.xml` (4 URLs — führt zu Fehlern in der Google Search Console: „Eingereichte URL mit noindex markiert“). Zudem landen `public/_prev-dash.html` (enthält „test@example.com“), `public/_prev-login.html`, `.DS_Store`, `docs/.htmlvalidate.json` und 17 ungenutzte Bildvarianten in `public/cs/` (~2,8 MB; auf `/` wird nur `foedus-paint.webp` genutzt) im Live-Deployment.
   - **Vorschlag:** Vor dem Upload `src/pages/home-cs*.astro`, `src/pages/home-ledger.astro`, `public/_prev-*.html`, `public/.DS_Store`, `public/docs/.htmlvalidate.json` sowie die ungenutzten `public/cs/*.webp`-Dateien löschen (oder außerhalb von `src/pages/` und `public/` archivieren).

3. **`/docs/`-Startseite widerspricht dem Produkt: „Alerts on band change: coming soon.“**
   - **Datei:** `src/content/docs/docs/index.md:10`
   - **Befund:** In der ersten Tabelle auf `/docs/` steht bei Kyde Score noch: `Alerts on band change: coming soon.` Das widerspricht `src/content/docs/docs/score/quickstart.mdx:16` („Kyde posts to it on every band change“), der Startseite und `public-claims.md` (Aussagen 4 und 15).
   - **Vorschlag:** Satz aktualisieren, z. B.: `Hosted, free to start. Send OpenTelemetry, get a 0 to 100 score per agent, task contract checks, and alerts by email, Slack, or webhook.`

4. **„Works with“-Raster auf `/` hat 6 Karten in einem 7-Spalten-Grid (150 px Lücke rechts)**
   - **Datei:** `src/pages/index.astro:35-42, 258-259`
   - **Befund:** `harnesses` wurde auf 6 Einträge gekürzt, `.lg-with ul` nutzt aber weiterhin `grid-template-columns: repeat(7, minmax(0, 1fr))` (und `repeat(4, …)` unter 1280 px). Live-Messung bei 1360 px: 6 Karten + 150 px leere 7. Spalte unter einer durchgezogenen schwarzen Oberlinie (sichtbar im Screenshot). Zwischen 1001 px und 1280 px entsteht ein unruhiges 4+2-Raster.
   - **Vorschlag:** `.lg-with ul` auf `repeat(6, minmax(0, 1fr))` setzen und im `@media (max-width: 1280px)` auf `repeat(3, minmax(0, 1fr))` ändern (ergibt 6 / 3×2 / 2×3 sauber ohne Lücke).

---

### Hoch (Aussagen, Kontrast, Hausregeln, sichtbare Layout-Fehler)

5. **Aussagen gegen `public-claims.md` nachschärfen**
   - **Datei:** `src/pages/index.astro:152`, `src/pages/pricing.astro:56, 85`, `src/pages/research.astro:18, 74`
   - **Befund:**
     - `index.astro:152`: „Three silent failures Kyde stops at runtime.“ über *Drift / Loop / Hijack*. Nach `public-claims.md` (Aussagen 4, 11, 24, 25) warnt Kyde Score bei Drift, Loop und Hijack und pausiert per Claude-Code-Hook (ab Pro) Aufrufe außerhalb des bestätigten Vertrags; das Stoppen von Drift/Loop/Hijack ist Kyde Control (Gateway). Die Überschrift verkürzt das zu stark und widerspricht der eigenen Beschreibung direkt darunter („Kyde flags the repetition“).
     - `pricing.astro:56, 85`: Listet „EU AI Act Art. 12 evidence export“ als „Included as they ship“ / „Roadmap“, während `index.astro:24` live „Export as OSCAL 1.1.3“ bewirbt (`public-claims.md` Aussage 29, live seit Score v0.11.45). Für Besucher wirkt das wie ein Widerspruch zwischen Startseite und Preisseite.
     - `research.astro:18, 74`: `const DRAFT = true` rendert öffentlich sichtbar: `Draft. Numbers from the open detector repo, not yet confirmed for publication.` (enthält zudem ein `X, not Y`-Muster).
   - **Vorschlag:**
     - `index.astro:152`: z. B. „Three silent failures Kyde catches at runtime.“ (oder „catches and pauses“).
     - `pricing.astro:56, 85`: OSCAL-Export (live) klar vom geplanten EU-AI-Act-Art.-12-Paket trennen oder in der Matrix entsprechend kennzeichnen.
     - `research.astro:18, 74`: Prüfen, ob die Zahlen inzwischen freigegeben sind (`DRAFT = false`), oder den Hinweis klar ohne „Draft.“-Baustellenton formulieren.

6. **WCAG-AA-Kontrast (4,5:1) in linker Navigation, Labels und Footer verfehlt**
   - **Datei:** `src/components/SiteRail.astro:108, 113, 124, 146`, `src/pages/index.astro:215, 246, 256, 277, 298`, `src/components/Footer.astro:57, 84`
   - **Befund:**
     - `--ink-3: #8C8486` auf `--paper: #F4F3F1` erreicht nur **3,29:1** (auf `#F8F7F5`: **3,41:1**). Betroffen sind alle inaktiven Navigationslinks (`Home`, `Pricing`, `Research`, `Docs`, alle Seitenanker, `Sign in` mit 12 px) sowie alle Mono-Kicker und Legenden auf `/`.
     - Im dunklen Footer (`#1E1E1E`) erreichen die Gruppenüberschriften (`text-white/30`, `Footer.astro:57`) nur **2,73:1** und die Copyright-Zeile (`text-white/25`, `Footer.astro:84`) nur **2,27:1** — auf Laptop-Displays kaum lesbar.
   - **Vorschlag:** `--ink-3` auf mindestens `#6A6466` abdunkeln (**5,1:1** auf `#F4F3F1`; `global.css` hat bereits `--color-ink-2: #6F6A6C` mit 4,79:1). Im Footer `text-white/30` und `text-white/25` mindestens auf `text-white/55`–`text-white/60` anheben (ab 5,5:1).

7. **Globale Reset-Regel löscht die Trennlinie über `#start` auf der Startseite**
   - **Datei:** `src/styles/global.css:509`, `src/pages/index.astro:88, 245`
   - **Befund:** `index.astro:245` gibt `.lg-row` (`section#start`) eine feine Oberlinie (`border-top: 1px solid var(--rule)`). Weil `<main class="lg-main">` nicht `.kx` trägt, greift `global.css:509` (`main > section { border-top-width: 0 !important; }`) und setzt die Linie auf `0px` (live gemessen: `borderTop: "0px"`). Dadurch schwebt der Block „AGENT SELF-ONBOARDING“ ohne visuelle Trennung unter dem Einstieg.
   - **Vorschlag:** Den gesamten Übersetzungs-Block in `global.css` über `:not(.lg-main)` bzw. `:not(:has(.lg))` von der neuen Startseite fernhalten (siehe auch Durchgang 2, Punkt 1).

8. **Verstöße gegen Hausregeln (Begriffe, verbotene Wörter, `KYDE`, `—`, `X, not Y`) auf Kernseiten und Docs**
   - **Dateien (Kernseiten, die im Relaunch im Vordergrund stehen):**
     - **Alte Begriffe (`hold/held` statt `paused action`, `run` statt `task`, `salted hash` statt `one-way fingerprint`):**
       - `src/pages/pricing.astro:43, 61, 83, 99` (`Hold calls`, `Hold a call`, `What does "hold" mean?`, `not just hold`)
       - `src/pages/agent-identity-for-fintech.astro:68, 77-78` (`Steps held`, `412 runs`)
       - `src/pages/claude-code-agent-security.astro:32, 39, 63` (`holds the step`, `Holding steps`, `Held by Kyde`)
       - `src/pages/integrations.astro:58, 104` (`real runs` — während Zeilen 46–49 bereits korrekt `real tasks` schreiben!)
       - `src/data/research.ts:103` (erscheint direkt auf der Startseite `/` als Study 02: `Errors over the course of a run`!), `src/pages/research.astro:27, 58, 100, 194` (`Runs analysed`, `Run length`, `every run`)
       - `src/pages/silent-failure-detection-tools.astro:73-75, 143` (3× `salted hash`, 2× `holds a call`, 8× `run`)
       - `src/pages/company.astro:26`, `src/pages/control.astro:155`, `src/pages/score.astro:17, 45, 82` (`every run`, `in one run`, `30 runs`)
       - `src/content/docs/docs/index.md:6` sowie `src/content/docs/docs/score/{index.md,quickstart.mdx,agents.md,api.md,webhooks.md}` (`every run`, `30 runs`, `first run`)
     - **Verbotene Wörter (`verified`, `safe`):**
       - `src/pages/control.astro:135`: Dashboard-Mock zeigt `● chain verified` -> ändern in z. B. `● chain intact` oder `● hash chain valid`.
       - `src/pages/agent-identity-for-fintech.astro:44`: `The badge is not a guarantee that an agent is safe.` (Verneinung, enthält aber das Wort `safe` — besser: `The badge is not a guarantee of future behavior.` oder `does not guarantee how the agent will act next.`).
       - Auf Altseiten (`zero-trust-for-ai-agents`, `ai-agent-governance`, `docs/user-manual`, Blogposts) gibt es 76 weitere Treffer über 35 Seiten — im Nachgang bereinigen.
     - **Großschreibung `KYDE` statt `Kyde`:**
       - `src/pages/company.astro:39` (`[KYDE]`)
       - `src/pages/agent-identity-for-fintech.astro:71` (lädt das alte `/kyde-logo.svg` mit Großbuchstaben `KYDE` im Kasten statt `<KydeLogo />`)
       - `src/layouts/Base.astro:44` (OG-Image-Fallback-Alt: `"KYDE"`)
       - `src/content/docs/docs/score/webhooks.md` (`KYDE Score`)
       - `public/llms.txt:223, 275` (`KYDE` im Text und Namenshinweis `KYDE as the wordmark`)
     - **Lange Gedankenstriche (`—`):**
       - `src/pages/score.astro:45, 114` (3× `&mdash;`)
       - `public/llms.txt` (27× `—`)
       - `src/content/docs/docs/{control/index.md,quickstart.md,user-manual.md,deployment.md,reference.md}` (insgesamt > 300× `—`, Schwerpunkt Gateway-Doku)
     - **`X, not Y`-Kontrastsätze auf Kernseiten:**
       - `src/pages/pricing.astro:61` (`For AI you must stop, not just hold.`)
       - `src/pages/control.astro:56, 107, 186` (`stops at the line, not inside your systems`, `ends at the line, not inside your systems`, `written as the call passes, not reconstructed afterwards`)
       - `src/pages/company.astro:50` (`stop an agent, not only see it`)
       - `src/pages/drift.astro` (`agent behavior on a model, not model quality`)
       - `src/pages/research.astro:74, 119` (`open detector repo, not yet confirmed`, `as a cause, not a phenomenon`)
       - `src/content/docs/docs/score/{quickstart.mdx:120,agents.md,limits.md}` (`setup, not an integration`, `any agent …, not only Claude Code`, `one key per team, not per agent`)
       - `public/llms.txt:99, 136-137, 275`
   - **Vorschlag:** Vor dem Upload zuerst alle Kernseiten (`/`, `/pricing/`, `/integrations/`, `/research/`, `/control/`, `/company/`, `/agent-identity-for-fintech/`, `/claude-code-agent-security/`, `/score/`, `/docs/index.md`, `/docs/score/*`, `Base.astro`, `public/llms.txt`) bereinigen; die historischen Blog-/SEO-Altseiten (insgesamt 146 `X, not Y`- und 76 Wort-Treffer) als eigenen Nachlauf einplanen.

---

### Mittel (Konsistenz, UI-Politur, Barrierefreiheit, Klarheit)

9. **Abbildungsnummerierung auf `/` springt von `Fig. 1` direkt auf `Fig. 3`**
   - **Datei:** `src/pages/index.astro:159, 172`, `src/components/cs/Fig.astro:94`
   - **Befund:** In `§ 2` steht `Fig. 1 · Foedus`, direkt darunter in `§ 3` rendert `<Fig kind="cusum" dark />` vertikal links `Fig. 3 · CUSUM`. Eine `Fig. 2` existiert auf der Seite nicht (und das Diagramm in `§ 1` trägt gar keine Nummer).
   - **Vorschlag:** Entweder `Fig.astro` die Nummer per Prop übergeben (damit `/` sauber `Fig. 1`, `Fig. 2`, `Fig. 3` oder `Fig. 1`, `Fig. 2` zählt), oder die fest codierte Nummer aus dem SVG entfernen und einheitlich im `<figcaption>` führen.

10. **SVG-Pfeil im Architektur-Diagramm schneidet Text „BOUNDS EVERY TASK“**
    - **Datei:** `src/pages/index.astro:130, 138`
    - **Befund:** Im Screenshot `§ 1` läuft der obere Bogen (`M150 110 C 330 110, 440 160, 430 250`) direkt quer durch die Buchstaben `BOUNDS` von `<text x="330" y="140">bounds every task</text>`.
    - **Vorschlag:** Label z. B. auf `x="355" y="116"` (außerhalb des Bogens) oder `x="305" y="152"` (unterhalb des Bogens) verschieben.

11. **Fehlende Trennzeichen in Kicker-/Hero-Labels auf Unterseiten**
    - **Datei:** `src/pages/integrations.astro:74`, `src/pages/control.astro:54, 78`, `src/pages/pause-claude-code-tool-calls.astro:92`
    - **Befund:** Nach dem Entfernen früherer Trennstriche laufen zwei Begriffe ohne Trenner ineinander: `INTEGRATIONS CHECKED 14 DECEMBER 2026`, `KYDE CONTROL THE GATEWAY`, `ONE LINE POINT THE BASE URL AT THE GATEWAY`, `GUIDE CLAUDE CODE HOOKS`. Wirkt wie ein fehlendes Satzzeichen.
    - **Vorschlag:** Einheitlich `·` setzen (wie auf `/` in `§ 4 · Kyde Research`): z. B. `Integrations · Checked 14 December 2026`, `Kyde Control · The gateway`, `One line · Point the base URL at the gateway`, `Guide · Claude Code hooks`.

12. **Footer verliert auf 10 Seiten den Link „Terms“ wegen altem `links={labFooterLinks}`-Prop**
    - **Datei:** `src/components/Footer.astro:8-11, 33`, `src/pages/pricing.astro:229`, `src/pages/integrations.astro:114`, `src/pages/research.astro`, `src/pages/control.astro`, `src/pages/pause-claude-code-tool-calls.astro:196`, `src/pages/agent-identity-for-fintech.astro:132`, `src/pages/claude-code-agent-security.astro:112`, `src/pages/drift.astro`, `src/pages/silent-failure-detection-tools.astro`
    - **Befund:** `Footer.astro:8-11` ergänzt `labFooterLinks` automatisch um `Terms` (`/terms/`) und auf deutschen Seiten um `Impressum` / `Datenschutz`. Weil die genannten Seiten jedoch noch explizit `<Footer links={labFooterLinks} />` übergeben, überschreiben sie `shown` und schneiden `Terms` im Footer ab.
    - **Vorschlag:** `links={labFooterLinks}` (und den zugehörigen Import) auf allen Seiten entfernen, sodass überall `<Footer />` den identischen Satz Links rendert.

13. **Fehlender Copy-Button beim Haupt-Onboarding-Befehl auf `/`**
    - **Datei:** `src/pages/index.astro:92`
    - **Befund:** Der wichtigste Handlungsaufruf der Startseite (`Set up score.kyde.com/skill.md`) ist ein reines `<pre><code>` ohne Kopieren-Taste, obwohl `/agent-identity-for-fintech/` und `/claude-code-agent-security/` denselben Satz mit Copy-Button anbieten (Nielsen-Heuristik: Konsistenz & Effizienz der Nutzung).
    - **Vorschlag:** Eine kleine wiederverwendbare Copy-Button-Komponente für `Set up score.kyde.com/skill.md` auf `/`, `/agent-identity-for-fintech/` und `/claude-code-agent-security/` einsetzen.

14. **Unbekannter Begriff „your charter“ auf `/` ohne Erklärung**
    - **Datei:** `src/pages/index.astro:23`
    - **Befund:** In Säule I steht: `Every contract sits under your charter.` Der Begriff „charter“ wird auf der gesamten Startseite nicht erklärt (im gesamten Repo taucht er sonst nur einmal in `pause-claude-code-tool-calls.astro:169` auf). Erstbesucher wissen nicht, ob damit eine Richtlinie, eine Rechtsform oder ein Feature gemeint ist.
    - **Vorschlag:** Entweder kurz in einem Halbsatz auflösen (z. B. `under your organization-wide limits`) oder weglassen und auf die Detailseite verschieben.

15. **Tastatur- und Screenreader-Barrierefreiheit in Navigation und Modal**
    - **Datei:** `src/components/SiteRail.astro:49, 61, 73-78, 96`, `src/components/DemoModal.astro:147-175`
    - **Befund:**
      - `SiteRail.astro:96`: Scrollspy setzt nur die visuelle Klasse `.is-on`, aber kein `aria-current="location"` für Screenreader.
      - `SiteRail.astro:73-78`: Beim Öffnen des mobilen Menüs bleibt der Tastaturfokus auf `.sr-burger` statt auf den ersten Menülink zu springen; außerdem ist „Start free →“ bei geöffnetem Menü doppelt sichtbar (in der Leiste oben und unten im Panel).
      - `DemoModal.astro:147-175`: Live-Messung `focus_moves_into_modal: false`. Beim Öffnen springt der Fokus nicht ins Dialogfeld, Tab wandert in die Seite dahinter, und beim Schließen kehrt der Fokus nicht zum Auslöser zurück. Außerdem fehlt `aria-labelledby="demo-title"`.
    - **Vorschlag:** Im Scrollspy `aria-current="location"` mitführen; beim Öffnen von `#sr-menu` Fokus auf den ersten Link setzen und `.sr-menu-side .sr-key` ausblenden (steht bereits direkt oben in der Leiste); im `DemoModal` `aria-labelledby="demo-title"`, Fokus auf `#demo-firstname` beim Öffnen und Rücksprung auf `document.activeElement` beim Schließen ergänzen.

16. **Konsistenz-Bruch auf `/docs/` (Starlight): keine Rücklinks zu Marketing-Seiten + runde Elemente**
    - **Datei:** `src/components/starlight/SiteTitleKyde.astro`, `src/styles/starlight-kyde.css:167-173`
    - **Befund:** In den Docs gibt es außer dem Logo-Link (`/`) keinen Weg zu `Pricing`, `Research`, `Start free →` oder `Sign in`. Zudem sind auf `/docs/` Suchfeld, Mobile-Menü-Kreisbutton und `On this page`-Taste abgerundet, obwohl `starlight-kyde.css:167` vorgibt: `Square corners everywhere — KYDE uses no rounded UI`.
    - **Vorschlag:** Mindestens `Pricing` und `Sign in` (oder `Start free →`) über Starlight-Header-Slot ergänzen und `border-radius: 0` auf `site-search button`, `starlight-menu-button button` und `mobile-starlight-toc summary` anwenden.

17. **Altlasten in Metadaten und Datenschutztext**
    - **Datei:** `src/pages/legal.astro:36`, `src/layouts/Base.astro:110`
    - **Befund:** `legal.astro:36` nennt noch `Join the waitlist` als Beispiel für Umami-Event-Tracking (Warteliste gibt es seit D-071 nicht mehr). `Base.astro:110` sendet `<meta name="theme-color" content="#F7F5F2" />` (alte Papierfarbe statt `#F4F3F1`).
    - **Vorschlag:** `Join the waitlist` in `legal.astro:36` streichen (z. B. `Start free or Sign in`) und `theme-color` auf `#F4F3F1` aktualisieren.

---

### Klein

18. **Startanimation von `FoedusPlate` läuft unsichtbar ab, bevor der Nutzer zu `§ 2` scrollt**
    - **Datei:** `src/components/cs/FoedusPlate.astro:72-81`
    - **Befund:** Das Skript fügt `.fp-run` (3,2 s Einblend- und Zeichenanimation) direkt beim Laden der Seite hinzu. Da `§ 2` weit unter dem sichtbaren Bereich liegt, ist die Animation bei Ankunft des Lesers meist längst vorbei.
    - **Vorschlag:** `.fp-run` erst per `IntersectionObserver` starten, sobald `[data-fp]` sichtbar wird (oder Animation komplett auf die dezente SVG-Ruhe reduzieren).

19. **Scroll-Reveal (`opacity: 0`) auf allen Folge-Sektionen riskiert weiße Seiten bei Druck/PDF/Anker-Sprüngen**
    - **Datei:** `src/layouts/Base.astro:190-215`, `src/styles/global.css:183-194`
    - **Befund:** Jede `main section` außer der ersten wird per JS auf `opacity: 0` gesetzt, bis sie ins Blickfeld scrollt (im Full-Page-Screenshot bleiben alle Sektionen unter `#start` unsichtbar; beim Drucken über den Browser fehlen ungescrollte Abschnitte). Zwei Landingpages (`agent-identity-for-fintech.astro:156`, `claude-code-agent-security.astro:136`) hebeln die Regel bereits lokal aus.
    - **Vorschlag:** Mindestens `@media print { .reveal { opacity: 1 !important; transform: none !important; } }` ergänzen — noch besser: Scroll-Reveal für die ruhige, dokumentarische Relaunch-Ästhetik ganz streichen.

---

## Durchgang 2: Code & Vereinfachung („as simple as possible, but not simpler“)

### Hoch

1. **5 übereinanderliegende Rebrand-Schichten und 48 `!important`-Zeilen in `global.css`**
   - **Datei:** `src/styles/global.css:336-618`
   - **Befund:** Die Datei trägt fünf historische Übersetzungsschichten hintereinander („September 2026 rebrand“ → „Accents, second pass“ → „The measure“ → „Less furniture“ → „Contract Society pass“ → „Relaunch type“). Spätere Zeilen heben frühere Zeilen derselben Datei wieder auf (z. B. `.page-hero` wird in L435–444 rosé + Eckklammern, dann in L583–585 wieder Papier + `display: none !important`; `.kicker-num` erst schwarze Box in L430, dann transparent in L588; `.site-nav` in L590–591 existiert gar nicht mehr). Insgesamt 48 Zeilen mit `!important`. Zusätzlich matcht `main:not(.kx)` unbeabsichtigt auf der neuen Startseite (`<main class="lg-main">`), was dort den Border-Bug (`L509`) und den `!important`-Gegenhack in `index.astro:266` erzeugt.
   - **Vorschlag:** Die fünf Schichten in `global.css` auf **einen** sauberen Zielzustand zusammenführen (alle aufgehobenen Zwischenzustände streichen) und Legacy-Übersetzungsregeln sauber auf Altseiten beschränken (z. B. `main:not(.kx):not(.lg-main)` oder eine eigene Klasse `.legacy-main`), sodass `index.astro` komplett unberührt bleibt und die `!important`-Kaskaden deutlich schrumpfen.

2. **Totes CSS nach der `SiteRail`-Umstellung in `lab.css`, `global.css` und `starlight-kyde.css`**
   - **Datei:** `src/styles/lab.css:20-23, 37-51, 61, 80-81, 166-185, 249-253`, `src/styles/global.css:590-591`, `src/styles/starlight-kyde.css:59-90, 117-122`
   - **Befund:**
     - Seit `LabNav` und `Navbar` nur noch `<SiteRail />` rendern, sind rund 50 Zeilen CSS in `lab.css` für `.lab-nav`, `.nav-row`, `.nav-main`, `.nav-side`, `.nav-burger`, `.nav-menu`, `.on-paper` komplett tot (kein einziges Template rendert diese Klassen mehr). Gleiches gilt für `.site-nav` in `global.css:590-591`.
     - In `lab.css` werden `.brackets` (L20–23) und `.dots-band` (L61) definiert und in L251–253 sofort wieder auf `display: none` gestellt; ebenso stehen leere `<div class="dots-band">` und `<div class="brackets">` noch in 9 Astro-Seiten.
     - In `starlight-kyde.css:59-90` liegen 32 Zeilen totes `:root[data-theme='dark']` (Theme-Umschalter wurde abgeschafft, `ThemeProviderKyde.astro` setzt fest `light`), und L117–122 stylen `.kyde-title-logo img`, obwohl `SiteTitleKyde.astro` inzwischen das Inline-SVG `<KydeLogo />` rendert.
   - **Vorschlag:** Alle toten Nav-, Dark-Theme-, `img`-Logo-, `.dots-band`- und `.brackets`-Regeln löschen.

### Mittel

3. **Redundante Font-Imports und tote Klassen in `index.astro` und Unterseiten**
   - **Datei:** `src/pages/index.astro:15-18, 166, 218, 304, 324, 334`, `src/pages/pricing.astro:15-16`, `src/pages/integrations.astro:23-24`, `src/pages/research.astro:13-14`, `src/pages/control.astro:16-17`, `src/pages/drift.astro:19-20`, `src/pages/pause-claude-code-tool-calls.astro:15-16`, `src/pages/agent-identity-for-fintech.astro:32-33`, `src/pages/claude-code-agent-security.astro:22-23`
   - **Befund:** `Base.astro:5-9` importiert bereits Schibsted Grotesk, IBM Plex Mono (400/500) und Newsreader (regular/italic) global für jede Seite; die wiederholten `@fontsource`-Imports auf 9 Einzelseiten sind überflüssig. In `index.astro` sind außerdem `.lg-btn-ink` (L304) ungenutzt, `.lg-feature-r` (L166) ohne CSS-Regel, `--rail: 200px` (L218) doppelt zu `SiteRail.astro:106` und `@media (max-width: 1000px)` zweimal direkt nacheinander notiert (L324 und L334).
   - **Vorschlag:** Doppelte Font-Imports entfernen, tote Klassen und den zweiten Media-Query-Block in `index.astro` zusammenführen.

4. **Überschriebene Regel und ungenutzte Varianten in `Fig.astro`**
   - **Datei:** `src/components/cs/Fig.astro:33-81, 116-117`
   - **Befund:** In L116–117 hat `.fig-s .lb { font-size: 15px; }` dieselbe Spezifität wie die nachfolgende Zeile `.fig .lb { font-size: 12.5px; }` und wird dadurch komplett wirkungslos überschrieben. Zudem pflegt die Komponente 4 nicht mehr verwendete Varianten (`hijack`, `loop`, `drift`, `run`) samt `Math.random()`-UID (nicht deterministisches Build-HTML bei jedem Build!).
   - **Vorschlag:** Regelreihenfolge bereinigen (bzw. ungenutzte 4 Varianten aus den verworfenen Entwürfen entfernen) und `uid` deterministisch statt über `Math.random()` vergeben (z. B. `id="tl-cusum"`).

5. **Doppeltes Copy-Button-Skript statt kleiner Komponente**
   - **Datei:** `src/pages/agent-identity-for-fintech.astro:134-151`, `src/pages/claude-code-agent-security.astro:114-131`
   - **Befund:** Identisches 18-Zeilen-`<script is:inline>` mit globalem `const ICON_COPY` zweimal kopiert — und auf `index.astro:92` fehlt es genau deshalb.
   - **Vorschlag:** Einmal als kleine Komponente (z. B. `CopyCode.astro`) kapseln und auf allen drei Seiten nutzen.

6. **Prüfen, ob `WebMcpTools.astro` (199 Zeilen) auf jeder Seite nötig ist**
   - **Datei:** `src/layouts/Base.astro:188`, `src/components/WebMcpTools.astro`
   - **Befund:** Lädt auf jeder einzelnen Seite ~200 Zeilen TypeScript für eine experimentelle Chrome-Origin-Trial-API (`modelContext`). Schadet der Performance kaum, trägt aber Code-Gewicht und alte Glossar-Texte (inkl. `—` in L55, 123, 150) mit sich.
   - **Vorschlag:** Entweder bewusst behalten (dann die `—` in den Tool-Antworten entfernen) oder nach dem Relaunch prüfen, ob `llms.txt` + `site-index.json` allein reichen.

### Klein

7. **Scrollspy in `SiteRail.astro` sucht DOM-Elemente bei jedem Scroll-Frame neu**
   - **Datei:** `src/components/SiteRail.astro:91-92`
   - **Befund:** `spy()` ruft `document.getElementById(...)` bei jedem `scroll`-Frame erneut auf, weil das Skript vor `<main>` läuft.
   - **Vorschlag:** `targets` einmalig bei `DOMContentLoaded` auflösen und im Handler wiederverwenden (sauberer und spart unnötige DOM-Lookups).

8. **Tote `active`-Props an `LabNav`**
   - **Datei:** `src/components/lab/LabNav.astro:3-6`, `src/pages/pricing.astro:114`, `src/pages/research.astro:48`, `src/pages/control.astro:47`
   - **Befund:** `LabNav` ignoriert `active="..."` inzwischen, da `SiteRail` die URL selbst liest; die Props in den Seiten haben keine Wirkung mehr.
   - **Vorschlag:** Bei Gelegenheit direkt `<SiteRail />` importieren und `LabNav.astro` (sowie die `active`-Props) entfernen.

---

## Kurze Checkliste (Priorität vor Upload morgen)

1. `global.css`: `overflow-x: hidden` → `overflow-x: clip` (fixt mobile/tablet Sticky-Nav auf `/` und ~70 Seiten).
2. `src/pages/home-cs*.astro`, `home-ledger.astro`, `public/_prev-*.html`, `.DS_Store`, `docs/.htmlvalidate.json` und ungenutzte `public/cs/*.webp` entfernen (saubere `sitemap-0.xml` & ~2,8 MB leichter).
3. `src/content/docs/docs/index.md:10`: „Alerts on band change: coming soon.“ korrigieren.
4. `src/pages/index.astro:258`: `repeat(7, ...)` → `repeat(6, ...)` (und `repeat(3, ...)` unter 1280 px).
5. `SiteRail.astro` & `Footer.astro`: Kontrast (`--ink-3` abdunkeln, Footer `white/30` und `white/25` aufhellen) + `global.css:509` von `main.lg-main` fernhalten (stellt Oberlinie über `#start` wieder her).
6. Kernseiten-Texte bereinigen: `index.astro:152` („stops“ → „catches“), `Fig. 1 → Fig. 3`, SVG-Textkollision in `§ 1`, fehlende `·`-Trenner in Hero-Labels, `<Footer />` ohne `links={labFooterLinks}` (holt `Terms` zurück), sowie Hausregeln (`hold`/`run`/`salted hash`/`KYDE`/`—`/`verified`) auf den Kernseiten & `/docs/score/*`.
