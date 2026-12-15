# UI-Konsistenz über alle Seiten: Bestandsaufnahme

Stand: 15.12.2026, Website-Agent. Lokaler Relaunch-Stand, Vorschau http://localhost:4341/.
Gemessen: 113 Seiten ohne Docs und Entwürfe, 98 echte Seiten plus 15 Weiterleitungen, bei 1440 px. Je Seite Kennzahlen (H1-Schrift und -Größe, Überschriften-Schriften, runde Elemente, Großbuchstaben-Überschriften, Hintergründe, Textbreite) und ein Bild des oberen Bildschirms.
Rohdaten: Scratchpad `audit.json` und `aud/*.png` (Sitzung), Bildübersicht `sheet0.jpg` bis `sheet8.jpg`.

## Was schon einheitlich ist

- Navigation (SiteRail) und Footer auf allen 98 Seiten.
- Überschriften überall Newsreader, keine Großbuchstaben-Überschriften, keine runden Bedienelemente (Ausnahme: 6 auf `/shadow-ai-trilogy/`), kein Violett, kein Rosé auf Violett.
- Papierhintergrund, Linien in Tinte, mobile Leiste klebt.

## Was nicht einheitlich ist

1. **Sieben verschiedene H1-Größen**: 63 px (69 Seiten), 86 px (11), 74 px (7), 71 px (6), 69 px (3), 81 px (1), 67 px (1). Ziel: zwei Stufen, Seitentitel und Artikeltitel.
2. **Start des Inhalts**: Produktseiten beginnen oben mit einem Kicker. Artikel beginnen tiefer mit einer Breadcrumb-Linie („↑ Resources / Security“). Rechtsseiten haben unter dem Titel rund 200 px Leerraum.
3. **Leerraum unter Artikel-Heros**: Auf Glossar-, Blog- und Ratgeberseiten (z. B. `/agent-loop-detection/`, `/ai-agent-kill-switch/`, `/rogue-ai-agents/`) beginnt der Text erst 250 bis 300 px unter dem Titel. Das kommt aus den alten Hero-Abständen.
4. **Linke Kante**: `/company/` und `/de/ueber-kyde/` sind zentriert und stehen weiter rechts als alle anderen Seiten.
5. **Kicker**: drei Formen. Mono in Großbuchstaben („INDUSTRIES · BANKING“), Breadcrumb mit Pfeil („↑ Resources / Security“), Tags in Kästchen („Complete Guide“, „Active Risk“).
6. **Textbreite**: zwischen 517 und 1128 px für den längsten Absatz. Artikel laufen oft auf 1082 px, das ist zu breit zum Lesen.
7. **Reste**: „KYDE Whitepaper“ (`/whitepapers/machine-first-governance/`), Research mit „Draft.“-Hinweis und „Errors over the course of a run“, Rechtsseiten mit „Stand: 6. November 2026“.
8. **Weiterleitungen**: 15 Seiten leiten per Meta-Refresh weiter (z. B. `/compare/*` auf `/silent-failure-detection-tools/`, `/platform/` auf `/control/`). Funktioniert, ist aber für Suchmaschinen schwächer als ein echter Redirect. Bei GitHub Pages geht es nicht anders.

## Vorschlag: ein Seitenraster, zwei Vorlagen

- **Seitentitel** (Produkt, Übersichten, About): Kicker in Mono, H1 in einer Größe, Einleitung 62 Zeichen breit, gleicher Abstand nach oben.
- **Artikel** (Blog, Glossar, Ratgeber, Rechtliches, Wissen): Breadcrumb als Kicker in derselben Mono-Form, H1 eine Stufe kleiner, Text 68 Zeichen breit, kein Leerraum unter dem Titel.
- Umsetzung über die gemeinsamen Komponenten und `global.css`, nicht Seite für Seite. Danach dieselbe Messung noch einmal, Ziel: zwei H1-Größen, eine linke Kante, eine Kicker-Form.

## Vor dem Upload sonst noch

- Entwürfe löschen (`home-cs*`, `home-ledger`, `lab-draft`, ungenutzte `public/cs/*`), `_prev-*.html` entfernen oder ausschließen: Joerg.
- Relaunch-Branch mit `origin/main` zusammenführen (Hotfix 022b17fc, Codex-Commit d120c5a1).
- Gemini-Durchgang 2 über alle Seiten (Auftrag an t4g, Ergebnis `review/2026-12-15-konsistenz-review-gemini.md`).
- Abschluss: Build, HTML-Check, Links, i18n, Rechtschreibung, Mobil 390 px, Bildvergleich.

## Umgesetzt am 15.12. (nach Gemini-Runde 2, `2026-12-15-konsistenz-review-gemini.md`)

Gemeinsame Stellen statt neuer Vorlagen (Geminis Vorschlag „das Einfachste, das reicht“):

- **Eine Seitenkante:** `--kx-pad` für Rail (mobil), Home, About, alle Seiten und Footer. Nachmessung: 95 von 95 Seiten bei 272 px (1440).
- **Zwei Titelgrößen:** `--kx-h1-page` (= die Größe der Home) und `--kx-h1-article`, beide in der Serif-Einstellung der Home. Nachmessung: Seitentitel 63 px, Artikeltitel 49 px. Die Home bleibt unverändert.
- **Artikelanfang:** altes Punkteraster aus, Abstand oben wie bei den Produktseiten, Text direkt unter Titel und Metazeile. Kicker überall Mono, 12 px, Großbuchstaben.
- **About** links bündig wie alle Seiten. **Resources** ohne „Contact sales“ und ohne Leerraum. **Branchen-Übersicht** ohne Lücke unter dem Titel.
- **Textbreite** auf den neuen Seiten max. 65 Zeichen.
- **Control:** Tabelle scrollt mobil. **Docs und Shadow-AI-Trilogie:** keine runden Ecken mehr.
- **Footer DE:** Über Kyde, Terms, Impressum, Datenschutz. **Rail:** Sprachlink abgesetzt.
- **Entwürfe archiviert** (Joerg 15.12.): `review/archive-2026-12-15/` (home-cs*, home-ledger, ungenutzte Bilder, `_prev`-Dateien, lab-draft); dazu toter Nav-CSS entfernt.

## Inhalt (Joerg 15.12.: Branchen, Füllsprache, Widersprüche)

- **Branchen:** Die sechs Branchen passen inhaltlich. Der Rahmen war alt und ist angepasst: Titel „Task contracts for AI agents, by industry.“, Start kostenlos statt „Read only, as a design partner“ (Design Partner nur noch dort, wo etwas noch gebaut wird: Commerce, Physical AI), „Step 2 First days“ mit 30 Aufgaben über mindestens 3 Tage statt „Two weeks“, „task“ statt „run“.
- **Füllsprache:** rund 200 Sätze auf rund 70 Seiten (EN und DE) umgeschrieben: „X, not Y“, „not just“, „This is not X. It is Y.“, „nicht X, sondern Y“, „verify/verifiable“ bei eigenen Aussagen, „landscape/unlock“. „KYDE“ → „Kyde“. Lange Striche: sichtbar keine mehr; die Gateway-Handbücher per Skript (Doppelpunkt oder Klammer, Code und UI-Texte unberührt).
- **Glossar:** run → task, hold → pause auf allen Marketingseiten; DE Lauf → Aufgabe.
- **Bewusst gelassen:** Zitate und Gesetzestexte (NIST, DORA „secure access rights“, Boiler-Geschichte „safe“), Spaltenwerte „not on the pages listed“, Rechtstexte.

## Offen, Entscheidung Joerg

1. **Rechtstexte widersprechen dem Produkt:** Terms 3.x und `/legal/` 6.2a nennen Pausieren noch als Warteliste und „the hook only adds a warning, it does not stop the agent“; Pricing verkauft Pausieren ab Pro. Datenschutz nennt „Join the waitlist“. Vor dem Upload angleichen (Rechtliches, braucht Joergs Okay).
2. **`/audit/` und `/services/`** (KI-Worker-Angebot, „On-premise“) passen nicht zur Ausrichtung. `/ai-agent-insurance/` verweist mit „Start with an audit“ darauf. Vorschlag: beide Seiten aus dem Upload nehmen und den Kasten auf der Versicherungsseite durch den kostenlosen Start ersetzen.
3. **`/drift/`:** Der Satz „This measures agent behavior on a model, not model quality.“ kommt aus der Score-API (an CoS gemeldet).
