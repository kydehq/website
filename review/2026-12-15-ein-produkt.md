# Kyde als ein Produkt: gehostet oder im eigenen Netz

Stand: 15.12.2026, Website-Agent. Ausgangspunkt ist Joergs Satz vom 15.12.:

> „Wir brauchen zwischen On-Prem und Telemetrie nicht so hart zu trennen. Am Ende ist das dasselbe Produkt für den Kunden, nur dass er beim On-Prem die volle Kontrolle erhält. Mein Ziel ist es, langfristig nach außen alles als eins wirken zu lassen, mit unterschiedlichen Ausprägungen und vielleicht Vor- und Nachteilen.“

## Heute auf kyde.com

- Zwei Produktnamen nebeneinander: „Kyde Score“ (92 Nennungen) und „Kyde Control“ (56), dazu „Kyde Gateway“ (25).
- Eigene Seiten `/score/` und `/control/`, getrennte Docs-Bereiche, Control als eigene Spalte in Pricing.
- Übergaben im Text wie „That is Kyde Control“ oder „Stopping a call takes Kyde Control“: Der Leser muss das Produkt wechseln, um mehr zu bekommen.

## Vorschlag: ein Kyde, zwei Arten es zu betreiben

| | Gehostet | Im eigenen Netz |
|---|---|---|
| Was Kyde tut | dieselben Verträge, dieselbe Bewertung, dieselben Detektoren | dieselben Verträge, dieselbe Bewertung, dieselben Detektoren |
| Wo es läuft | score.kyde.com (EU) | beim Kunden, im Datenpfad der KI |
| Anhalten | in Claude Code per Hook (ab Pro), sonst Warnung | jede Aktion im Datenpfad: stoppen, Quarantäne |
| Daten und Schlüssel | Metadaten bei Kyde, Inhalte bleiben beim Kunden | alles beim Kunden, auch Ledger und Signaturschlüssel |
| Start | sofort, kostenlos | Einrichtung mit uns |

Eine Botschaft für beide Spalten: Jede Aufgabe läuft unter ihrem Vertrag, jeder Vertrag unter der Charter des Kunden. Der Betriebsort ist eine Wahl mit Vor- und Nachteilen, kein zweites Produkt.

## Schritte

1. **Vor dem Upload, klein:** Übergabesätze umformulieren, sodass „im eigenen Netz“ als Ausprägung erscheint („Run Kyde in your own network and it stops any action in the path“). Die Produktnamen bleiben. Etwa 10 Stellen.
2. **Nach dem Upload:**
   - `/score/` und `/control/` zu einer Produktseite mit der Tabelle oben zusammenführen.
   - Pricing als ein Produkt mit Betriebsart.
   - Docs-Navigation unter einem Dach.
   - Namen klären.
   - Mit CoS, weil es die Aussagenliste betrifft (D-073, Aussage 4, „kein On-Prem“ vom 08.12.).

## Offene Fragen an Joerg

- Hebt das die Regel „kein On-Prem“ vom 08.12. (Footer, Meta-Beschreibung, llms.txt) auf? Ist „im eigenen Netz“ als Ausprägung erlaubt?
- Sollen die Namen „Score“ und „Control“ bleiben, als Ausprägungen eines Kyde, oder später ganz in „Kyde“ aufgehen?
