# Projektplan – History Explorer

Dieser Plan führt von der Idee zu einem überprüfbaren MVP und skizziert den Ausbau danach. Die Zeitangaben gehen von einem kleinen Kernteam aus (1–2 Entwickler:innen, 1 Redakteur:in, fachliche Beratung auf Honorarbasis) und sind Schätzungen.

---

## Leitentscheidungen

| # | Entscheidung | Begründung |
|---|---|---|
| E1 | Primärzielgruppe Sek I (Klasse 6–10) | Bestimmt Sprache, Textlänge, Funktionen; gute Texte für 12-Jährige funktionieren auch für Erwachsene |
| E2 | MVP = ein vollständiger Durchstich, nicht die Breite | Inhaltsproduktion ist der Engpass, nicht die Technik |
| E3 | Belegstatus pro Aussage ist Pflicht | Glaubwürdigkeit; Quellenkritik ist Lehrplankompetenz |
| E4 | Inhalte als Dateien im Repo, statische Website | Versionierung, Review, kein Server, DSGVO-freundlich |
| E5 | Inhalte als OER (CC BY-SA 4.0) | Schuleinsatz, Förderfähigkeit, Mitwirkung Dritter |
| E6 | Kein Login, kein Tracking im MVP | Datenschutz an Schulen |

## Nicht-Ziele des MVP

- Keine historischen Karten
- Keine 3D-Rekonstruktionen
- Keine Simulationen oder Spiele
- Keine Regionen außerhalb Mitteleuropas
- Keine Benutzerkonten, keine Lernstandserfassung
- Zeitraum 1914–1945 bewusst ausgeklammert – wird in Phase 4 mit eigener didaktischer Konzeption ergänzt und auf der Startseite als „in Arbeit" kenntlich gemacht

---

## Phase 0 – Klärung und Grundlagen (4 Wochen)

**Ziel:** Entscheidungen festhalten, Partner finden, Rahmen für Inhalte schaffen.

- [ ] Leitentscheidungen E1–E6 bestätigen oder anpassen
- [ ] Lehrplananalyse: Geschichte Sek I in 2–3 Bundesländern, Bezug zu Zeitschnitten und Kompetenzen
- [ ] Gespräche mit möglichen Partnern: Geschichtsdidaktik (Uni), Freilichtmuseum, Landeszentrale für politische Bildung
- [ ] Fördermöglichkeiten sichten (BMBF, Länderprogramme OER, Stiftungen)
- [ ] Bildstrategie festlegen: offene Bestände (Wikimedia Commons, Europeana, Museen), Auftragsillustration, KI-Bilder mit Kennzeichnung – Stil und Budget
- [ ] Redaktionsleitfaden v1: Textniveau, Länge, Belegstufen, Zitierweise, Umgang mit sensiblen Themen

**Ergebnis:** `docs/entscheidungen.md`, `docs/redaktion.md`, Partnerliste, Bildstrategie

## Phase 1 – Prototyp und Nutzertest (6 Wochen)

**Ziel:** Bevor Code und Inhalte in die Breite gehen, prüfen, ob das Konzept bei Schüler:innen funktioniert.

- [ ] User Stories für MVP schreiben (siehe Anhang)
- [ ] Klickbarer Prototyp (Figma oder Papier) für Zeitreise, Themenvergleich, Tag im Leben
- [ ] Ein vollständiger Beispielinhalt: *Wohnen um 1200, Bauern*, inkl. Quellen und Bild
- [ ] Test mit 5–10 Schüler:innen und 2–3 Lehrkräften
- [ ] Auswertung, Prototyp überarbeiten

**Ergebnis:** getesteter Prototyp, Testprotokoll, priorisierte Änderungen

**Erfolgskriterium:** Mindestens 7 von 10 Schüler:innen können nach 15 Minuten drei Unterschiede beim Wohnen zwischen zwei Zeitschnitten benennen und begründen.

## Phase 2 – Technisches Fundament (4 Wochen, parallel zu Phase 3)

**Ziel:** Datenmodell und App-Gerüst, in das Inhalte einfließen können.

- [x] JSON Schemas: `common`, `entry`, `source`, `media`, `timeslice`, `region`, `group`, `topic`, `day-in-life`
- [x] Prüfskript `npm run validate` (Schema, Querverweise, Freigaberegeln)
- [x] Beispielinhalte für alle Schemas
- [x] Prüfskript in CI einbinden (GitHub Actions bei jedem Push und Pull Request)
- [ ] Projekt aufsetzen: Astro + TypeScript + Vue-Inseln
- [ ] Routing nach Würfel-Logik: `/zeit/1200/wohnen?gruppe=bauern`
- [ ] Komponenten: Zeitleiste, Themenkarte, Vergleichsansicht, Belegstatus-Badge, Quellenliste, Zahlenvisualisierung mit Spanne
- [ ] Barrierefreiheit von Anfang an: Tastatur, Screenreader, Kontraste
- [ ] PWA-Grundgerüst, EU-Hosting, Deployment-Pipeline

**Ergebnis:** lauffähige App mit Beispielinhalten, automatische Prüfung

## Phase 3 – Inhaltsproduktion MVP (10–12 Wochen)

**Ziel:** Alle Inhalte des MVP-Umfangs, fachlich geprüft.

Umfang: 4 Zeitschnitte × 3 Themen × 2–3 Gruppen ≈ **30 Einträge** + **4 Tagesabläufe** (einer pro Zeitschnitt).

| Zeitschnitt | Tag im Leben (Vorschlag) |
|---|---|
| um 100 | Handwerkerin in einer römischen Stadt am Rhein |
| um 1200 | Bauer in einem Dorf |
| um 1850 | Fabrikarbeiterkind im Ruhrgebiet |
| um 1960 | Familie in einer westdeutschen Neubausiedlung oder in der DDR |

Workflow pro Eintrag:

1. Recherche und Entwurf
2. Fachliche Prüfung
3. Didaktische Prüfung
4. Bild
5. Freigabe per Pull Request

- [ ] Quellenverzeichnis aufbauen
- [ ] Einträge Wohnen
- [ ] Einträge Ernährung
- [ ] Einträge Arbeit
- [ ] Tagesabläufe
- [ ] Kennzahlen pro Thema (z. B. Wohnfläche, Anteil Einkommen für Nahrung, Arbeitsstunden/Tag)
- [ ] Glossar
- [ ] Material für Lehrkräfte: je Zeitschnitt ein Arbeitsblatt mit Leitfragen

**Ergebnis:** vollständiger, geprüfter MVP-Inhalt

## Phase 4 – Beta und Pilotschulen (6 Wochen)

- [ ] Beta-Release
- [ ] Einsatz an 2–3 Pilotschulen im regulären Unterricht
- [ ] Feedback von Lehrkräften und Schüler:innen (Fragebogen, Gespräche – ohne Tracking)
- [ ] Barrierefreiheitsprüfung (extern oder mit Prüfwerkzeugen)
- [ ] Fehlerbehebung, Textüberarbeitung
- [ ] Release **v0.1**

**Ergebnis:** öffentliches MVP

---

## Ausbau nach dem MVP

Reihenfolge nach Nutzerfeedback anpassen.

| Stufe | Inhalt |
|---|---|
| **v0.2 – Breite** | Themen Kleidung, Technik & Mobilität; Zeitschnitte um 1500 und um 1750 |
| **v0.3 – Quellen** | Quellenarbeit als eigenes Feature: echte Quellen mit Leitfragen neben Rekonstruktionen |
| **v0.4 – Raum** | Historische Karten (MapLibre), Handelswege, Städte; Lizenz und Qualität der Grenzdaten klären |
| **v0.5 – Lücken schließen** | 1914–1945 mit eigener didaktischer Konzeption; Kolonialismus und Sklaverei |
| **v0.6 – Stadtansichten** | Isometrische Illustrationen mit Hotspots (z. B. Köln um 100, 1200, 1850, 1960) |
| **v0.7 – Welt** | Weitere Regionen (Mittelmeerraum, China, Westafrika); regionsabhängige Epochenbegriffe |
| **v1.0 – Erleben** | Erste Simulation (z. B. „Eine Nachricht durch die Geschichte schicken"), 3D-Rekonstruktion eines Gebäudes |
| **Später** | Weitere Sprachen, Headless-CMS für externe Redaktion, Lernpfade für Lehrkräfte |

---

## Risiken

| Risiko | Auswirkung | Gegenmaßnahme |
|---|---|---|
| Inhaltsproduktion dauert länger als geplant | Verzögerung | MVP-Umfang klein halten; Inhalte sind der Engpass, nicht die Technik |
| Fachliche Fehler | Verlust an Glaubwürdigkeit | Fachprüfung als Pflichtschritt; Belegstatus; Feedback-Funktion für Korrekturen |
| Bildrechte | Rechtliche Probleme | Nur offen lizenzierte oder eigene Bilder; Lizenz ist Pflichtfeld, im CI geprüft |
| Uneinheitlicher Bildstil | Wirkt unprofessionell | Stilguide; möglichst ein:e Illustrator:in |
| Vereinfachung sensibler Themen | Verharmlosung, Kritik | Eigene didaktische Konzeption; Beratung durch Fachleute |
| Schulen dürfen das Tool nicht nutzen | Keine Reichweite | Kein Tracking, kein Login, EU-Hosting, Datenschutzhinweis für Schulen |
| Finanzierung fehlt | Projekt stockt | Früh Förderanträge; OER-Lizenz als Voraussetzung |

---

## Anhang: User Stories MVP

**Schüler:in**
- Als Schüler:in möchte ich einen Zeitschnitt auswählen und auf einen Blick sehen, wie Menschen damals lebten.
- Als Schüler:in möchte ich ein Thema (z. B. Ernährung) über alle Zeitschnitte vergleichen, um Veränderungen zu erkennen.
- Als Schüler:in möchte ich zwischen arm und reich bzw. Stadt und Land wechseln, um Unterschiede innerhalb einer Zeit zu sehen.
- Als Schüler:in möchte ich einen Menschen durch seinen Tag begleiten, um mir den Alltag vorstellen zu können.
- Als Schüler:in möchte ich erkennen, ob eine Aussage belegt oder rekonstruiert ist.

**Lehrkraft**
- Als Lehrkraft möchte ich einen Link auf eine bestimmte Ansicht teilen, damit die Klasse direkt dort einsteigt.
- Als Lehrkraft möchte ich zu jedem Zeitschnitt Leitfragen und ein Arbeitsblatt herunterladen.
- Als Lehrkraft möchte ich die Ansicht im Beamer-Modus zeigen.
- Als Lehrkraft möchte ich die Quellen jeder Aussage einsehen können.

**Redaktion**
- Als Redakteur:in möchte ich, dass fehlende Quellen oder Lizenzen beim Einreichen automatisch gemeldet werden.
- Als Fachprüfer:in möchte ich Änderungen an Inhalten nachvollziehen können.
