# Projektplan – History Explorer

Dieser Plan führt von der Idee zu einem überprüfbaren MVP und skizziert den Ausbau danach. Die Zeitangaben sind Schätzungen für ein kleines Team; der Engpass ist die Recherche und Prüfung der Inhalte, nicht die Technik.

---

## Leitentscheidungen

| # | Entscheidung | Begründung |
|---|---|---|
| E1 | Zielgruppe: alle Neugierigen, ähnlich dem Publikum eines Museums – Jugendliche bis Ältere | Geschichte soll für jedes Alter etwas bieten; Tiefe in Schichten statt einer festen Altersstufe |
| E2 | Personen sind der Einstieg; Alltagseinträge sind der Hintergrund, auf den sie verweisen | Biographien zeigen viele Seiten einer Zeit zugleich und sind anschaulicher als Themenübersichten |
| E3 | Schlaglichter statt Vollständigkeit | Blickwinkel zeigen, die sonst zu kurz kommen; kein Ersatz für Geschichtsunterricht |
| E4 | Reale und erfundene Personen; erfundene immer gekennzeichnet, jede Station belegt | Reale zeigen, wie es war; erfundene füllen Lücken, wo kein Leben gut dokumentiert ist |
| E5 | Region offen, Schwerpunkt Mitteleuropa | Lebenswege führen über Grenzen; Recherche und Quellen sind hier am besten erreichbar |
| E6 | MVP = ein Brennpunkt in voller Tiefe: die Revolution 1848/49 | Personen verweisen aufeinander statt nebeneinanderzustehen; hervorragende, oft gemeinfreie Quellenlage; Inhaltsproduktion ist der Engpass |
| E6a | Drei Ebenen: Person (Eingang) → Brennpunkt (das große Bild) → Alltag (Hintergrund) | Das persönliche Schlaglicht wird in ein größeres historisches Bild eingebettet |
| E6b | Erleben statt nur informieren: Szenen, Stimmen, Bilder, Ton, Entscheidungen des Lesers | Geschichte soll lebendig sein und den Leser hineinziehen; Belegstatus bleibt über den Schalter „Was ist belegt?“ sichtbar |
| E7 | Belegstatus pro Aussage ist Pflicht; jede Person ist nach Art eingeordnet | Glaubwürdigkeit; berühmt heißt nicht typisch |
| E8 | Inhalte als Dateien im Repo, statische Website | Versionierung, Review, kein Server |
| E9 | Inhalte als OER (CC BY-SA 4.0) | Freie Nutzung in Museen, Schulen, Bildungsarbeit; Mitwirkung Dritter |
| E10 | Kein Login, kein Tracking | Datenschutz |

## Brennpunkt des MVP: Die Revolution 1848/49

Ein Brennpunkt ist wie eine Ausstellung zu einem Ereignis. Man betritt ihn über eine Person – zuerst Richard Wagner – und trifft dort andere, die dieselbe Zeit ganz anders erlebten.

**Bausteine**

| Baustein | Inhalt |
|---|---|
| Szene | Erzählter Einstieg: Dresden, Mai 1849 – als Nacherzählung gekennzeichnet |
| Die Revolution wandert | Karte Europas, Februar 1848 bis Juli 1849, mit Zeitregler |
| Ein Tag, viele Augen | 18. März 1848 in Berlin aus mehreren Perspektiven |
| Die Zeitung von morgen | Dasselbe Ereignis in Zeitungen verschiedener Richtungen (Neue Rheinische Zeitung, Kreuzzeitung, Illustrirte Zeitung, Kladderadatsch) |
| Das Netz | Wer kannte wen: Dresden, Köln, Baden, Frankfurt, Wien |
| Wo stehst du? | Der Leser bezieht Stellung zu Forderungen der Zeit und sieht, wer genauso dachte und was daraus wurde |
| Was danach kam | Gefängnis, Exil, Auswanderung, Karriere; was von 1848 bleibt |
| Was ist belegt? | Schalter, der in jeder Szene zeigt, was aus Quellen stammt und was ausgemalt ist |

**Personen (Auswahl, ungeprüft)**

| Person | Art | Perspektive auf 1848/49 |
|---|---|---|
| Richard Wagner | außergewöhnlich | Hofkapellmeister, Artikel in den Volksblättern, Maiaufstand in Dresden, Flucht |
| Michail Bakunin | außergewöhnlich | Russischer Revolutionär, Anführer in Dresden, gefasst und ausgeliefert |
| Gottfried Semper | außergewöhnlich | Architekt, baut Barrikaden, flieht |
| Otto von Bismarck | außergewöhnlich | Konservativer Gutsbesitzer gegen die Revolution |
| Robert Blum | außergewöhnlich | Abgeordneter der Paulskirche, 1848 in Wien erschossen |
| Louise Otto-Peters | Zeitzeuge | Rechte für Frauen und Arbeiterinnen, Frauen-Zeitung |
| Carl Schurz | Zeitzeuge | Student, Kämpfer in Baden, Flucht aus Rastatt, Auswanderung |
| Mathilde Franziska Anneke | Zeitzeuge | Kämpft 1849 in der Pfalz, später Frauenrechtlerin in den USA |
| Geselle auf der Berliner Barrikade | erfunden | Wer am 18. März kämpfte und starb |
| Dienstmagd in Dresden | erfunden | Revolution vor dem Fenster, Dienst geht weiter |
| Bauernfamilie im Odenwald | erfunden | Feudallasten, Grundbücher, Auswanderung |

Weitere Kandidaten und Brennpunkte im Personenpool: [docs/personen.md](docs/personen.md). Ötzi, Glikl und Bräker bleiben für spätere Brennpunkte oder als einzelne Lebenswege.

## Nicht-Ziele des MVP

- Keine Vollständigkeit nach Epochen oder Weltregionen; außer 1848/49 kein weiterer Brennpunkt
- Keine genauen historischen Grenzkarten (nur eine schematische Karte für den Brennpunkt)
- Kein Video, keine 3D-Rekonstruktionen, keine Simulationen
- Keine Benutzerkonten
- Zeitraum 1914–1945 bewusst ausgeklammert – wird später mit eigener Konzeption ergänzt und als „in Arbeit“ kenntlich gemacht

---

## Phase 0 – Klärung und Grundlagen (4 Wochen)

**Ziel:** Entscheidungen festhalten, Rahmen für Inhalte schaffen, Partner finden.

- [x] Vision neu gefasst: Personen als Einstieg, Zielgruppe alle Neugierigen
- [x] Personenpool angelegt ([docs/personen.md](docs/personen.md))
- [x] Brennpunkt des MVP gewählt: Revolution 1848/49
- [ ] Personen des Brennpunkts festlegen (6–8, darunter erfundene einfache Leute)
- [ ] Leitentscheidungen in `docs/entscheidungen.md` festhalten
- [ ] Redaktionsleitfaden v1: Textebenen (Blick, Geschichte, Hintergrund, Quellen), Länge, Belegstufen, Zitierweise, Umgang mit erfundenen Figuren und sensiblen Themen
- [ ] Bildstrategie: offene Bestände (Wikimedia Commons, Europeana, Museen), Auftragsillustration, KI-Bilder mit Kennzeichnung – Stil und Budget
- [ ] Quellenlage prüfen: digitalisierte Zeitungen 1848/49, gemeinfreie Bilder (Illustrirte Zeitung, Flugblätter, Karikaturen), Selbstzeugnisse, Standardwerke zur Revolution
- [ ] Ton und Musik: frei lizenzierte Aufnahmen, Geräusche, Sprecher für Zitate
- [ ] Mögliche Partner: Museen, Geschichtsdidaktik, Landeszentralen für politische Bildung
- [ ] Fördermöglichkeiten sichten (OER-Programme, Stiftungen, Kulturförderung)

**Ergebnis:** `docs/entscheidungen.md`, `docs/redaktion.md`, Bildstrategie, Quellenliste je Person

## Phase 1 – Prototyp und Test (6 Wochen)

**Ziel:** Prüfen, ob der Zugang über Personen in einen Brennpunkt bei einem gemischten Publikum funktioniert und ob er mitreißt, bevor Inhalte in die Breite gehen.

- [x] Erste Mockups (Startseite, Ein Leben, Gleichzeitig) – Ergebnis: Aufbau tragfähig, aber zu nüchtern
- [ ] Mockups Brennpunkt 1848/49: Szene, wandernde Revolution, viele Augen, Zeitungen, Netz, Wo stehst du?
- [ ] Nutzungsszenarien schreiben (siehe Anhang)
- [ ] Klickbarer Prototyp des Brennpunkts mit Wagner als Eingang, mit Bildern und Ton
- [ ] Test mit 8–12 Personen unterschiedlichen Alters (Jugendliche, Erwachsene, Ältere)
- [ ] Auswertung, Prototyp überarbeiten

**Ergebnis:** getesteter Prototyp, Testprotokoll, priorisierte Änderungen

**Erfolgskriterium:** Mindestens drei Viertel der Testpersonen erkunden freiwillig länger als 15 Minuten, können danach zwei Personen nennen, die 1848/49 ganz unterschiedlich erlebten, und erklären, worin der Unterschied lag.

## Phase 2 – Technisches Fundament (4 Wochen, parallel zu Phase 3)

**Ziel:** Datenmodell und App-Gerüst, in das Inhalte einfließen können.

- [x] JSON Schemas: `common`, `entry`, `source`, `media`, `timeslice`, `region`, `group`, `topic`, `day-in-life`
- [x] Prüfskript `npm run validate` (Schema, Querverweise, Freigaberegeln)
- [x] Beispielinhalte für alle Schemas
- [x] Prüfskript in CI einbinden (GitHub Actions bei jedem Push und Pull Request)
- [ ] Schema `event` (Brennpunkt): Zeitraum, Orte, Ereignisse auf der Karte, Perspektiven, Zeitungsausschnitte, Forderungen, beteiligte Personen
- [ ] Schema `person`: Lebensdaten, Art der Person, Bereiche, Lebensstationen mit Ort, Zeit, Belegstatus, Quellen und Verweisen auf Alltagseinträge, Zitate, Zeitgenossen
- [ ] Prüfskript erweitern: Stationen chronologisch, Verweise gültig, erfundene Personen gekennzeichnet
- [ ] Zeitschnitte an den Personen ausrichten (bisher 100, 1200, 1850, 1960)
- [ ] Projekt aufsetzen: Astro + TypeScript + Vue-Inseln
- [ ] Routing: `/1848`, `/1848/berlin-18-maerz`, `/person/wagner`, `/zeit/1850/wohnen?gruppe=buergertum`
- [ ] Komponenten: Szene (Scrollytelling), Zeitkarte mit Regler, Perspektivwechsel, Zeitungsvergleich, Personennetz, Abstimmung, Lebensweg, Zitat mit Ton, Schalter „Was ist belegt?“, Quellenliste, Zahlenvisualisierung mit Spanne
- [ ] Ton: abschaltbar, startet nie von selbst, Untertitel für alles Gesprochene
- [ ] Barrierefreiheit von Anfang an: Tastatur, Screenreader, Kontraste, gut lesbare Schriftgrößen
- [ ] PWA-Grundgerüst, EU-Hosting, Deployment-Pipeline

**Ergebnis:** lauffähige App mit Beispielinhalten, automatische Prüfung

## Phase 3 – Inhaltsproduktion MVP (10–12 Wochen)

**Ziel:** Der Brennpunkt 1848/49 mit seinen Personen und den Alltagseinträgen, auf die sie verweisen, fachlich geprüft.

Umfang: 6–8 Personen mit Lebensweg rund um 1848/49, 10–15 Ereignisse auf der Karte, 1 Tag aus mehreren Perspektiven, 2–3 Zeitungsvergleiche, 4–6 Forderungen, 6–10 Alltagseinträge (Wohnen, Ernährung, Arbeit, Nachrichten und Reisen um 1850).

Workflow pro Inhalt:

1. Recherche und Entwurf
2. Fachliche Prüfung
3. Prüfung auf Verständlichkeit (Textebenen)
4. Bild
5. Freigabe per Pull Request

- [ ] Quellenverzeichnis aufbauen
- [ ] Szene und Lebensweg Richard Wagner (Eingang)
- [ ] Weitere Personen des Brennpunkts
- [ ] Karte: Ereignisse Februar 1848 bis Juli 1849
- [ ] 18. März 1848 aus mehreren Perspektiven
- [ ] Zeitungsvergleiche mit Originalausschnitten
- [ ] Forderungen und was daraus wurde
- [ ] Bilder, Ton, gelesene Zitate
- [ ] Kennzahlen (z. B. Wohnfläche, Anteil des Einkommens für Nahrung, Arbeitsstunden am Tag, Preise in Arbeitszeit)
- [ ] Glossar
- [ ] Begleitmaterial für Vermittlung (Museen, Schulen): je Person Leitfragen

**Ergebnis:** vollständiger, geprüfter MVP-Inhalt

## Phase 4 – Beta und Erprobung (6 Wochen)

- [ ] Beta-Release
- [ ] Erprobung mit unterschiedlichem Publikum: Museum oder Bibliothek, Schulklasse, Erwachsenenbildung
- [ ] Rückmeldungen über Fragebogen und Gespräche – ohne Tracking
- [ ] Barrierefreiheitsprüfung (extern oder mit Prüfwerkzeugen)
- [ ] Fehlerbehebung, Textüberarbeitung
- [ ] Release **v0.1**

**Ergebnis:** öffentliches MVP

---

## Ausbau nach dem MVP

Reihenfolge nach Rückmeldungen anpassen.

| Stufe | Inhalt |
|---|---|
| **v0.2 – Zweiter Brennpunkt** | z. B. Reformation und Bauernkrieg (Luther, Katharina von Bora, Thomas Platter, Bauern) oder Dreißigjähriger Krieg (Peter Hagendorf, Katharina Kepler) |
| **v0.3 – Einzelne Lebenswege** | Personen ohne eigenen Brennpunkt: Ötzi, Glikl bas Juda Leib, Ulrich Bräker, Hermann von Weinsberg |
| **v0.4 – Weitere Themen** | Kleidung, Gesundheit, Reisen und Nachrichten, Glaube |
| **v0.5 – Raum** | Historische Karten (MapLibre), Wege und Städte; Lizenz und Qualität der Grenzdaten klären |
| **v0.6 – Lücken schließen** | 1914–1945 mit eigener Konzeption; Kolonialismus und Sklaverei |
| **v0.7 – Welt** | Personen aus anderen Weltregionen; regionsabhängige Epochenbegriffe |
| **v1.0 – Erleben** | Stadtansichten mit Hotspots, erste Simulation, 3D-Rekonstruktion eines Gebäudes |
| **Später** | Weitere Sprachen, Headless-CMS für externe Redaktion |

---

## Risiken

| Risiko | Auswirkung | Gegenmaßnahme |
|---|---|---|
| Inhaltsproduktion dauert länger als geplant | Verzögerung | Wenige Personen im MVP; Alltagseinträge wiederverwenden |
| Fachliche Fehler | Verlust an Glaubwürdigkeit | Fachprüfung als Pflichtschritt; Belegstatus; Rückmeldefunktion für Korrekturen |
| Lebendiges Erzählen verwischt, was belegt ist | Glaubwürdigkeit | Szenen als Nacherzählung gekennzeichnet; Schalter „Was ist belegt?“ in jeder Szene |
| Medien (Bilder, Ton) teuer oder rechtlich unklar | Verzögerung, Rechtsprobleme | Gemeinfreie Bilder und Zeitungen von 1848/49 nutzen; Ton sparsam; Lizenz als Pflichtfeld |
| Erfundene Figuren werden für real gehalten | Irreführung | Kennzeichnung auf jeder Seite; Pflichtfeld im Schema, im CI geprüft |
| Einseitige Auswahl (nur Berühmte, nur Männer) | Verfehlt die Idee | Auswahlregeln im Personenpool; Lücken regelmäßig prüfen |
| Bildrechte | Rechtliche Probleme | Nur offen lizenzierte oder eigene Bilder; Lizenz ist Pflichtfeld, im CI geprüft |
| Uneinheitlicher Bildstil | Wirkt unprofessionell | Stilguide; möglichst eine Illustratorin oder ein Illustrator |
| Vereinfachung sensibler Themen | Verharmlosung, Kritik | Eigene Konzeption; Beratung durch Fachleute |
| Zu breites Publikum, für niemanden passend | Geringe Nutzung | Tiefe in Schichten; Tests mit gemischtem Publikum |
| Finanzierung fehlt | Projekt stockt | Früh Förderanträge; OER-Lizenz als Voraussetzung |

---

## Anhang: Nutzungsszenarien MVP

**Neugierige Besucher**
- Ich möchte eine Person auswählen und auf einen Blick sehen, wer sie war und wie sie lebte.
- Ich möchte einer Person durch ihr Leben folgen und an jeder Station mehr über den Alltag erfahren.
- Ich möchte sehen, wer zur selben Zeit lebte und wie andere dieselbe Welt erlebten.
- Ich möchte erfahren, was die Menschen damals wussten und was nicht.
- Ich möchte erkennen, ob eine Aussage belegt, rekonstruiert oder erfunden ist.
- Ich möchte selbst bestimmen, wie tief ich einsteige.

**Vermittlung (Museum, Schule, Erwachsenenbildung)**
- Ich möchte einen Link auf eine bestimmte Person oder Station teilen.
- Ich möchte die Ansicht auf einer Leinwand zeigen.
- Ich möchte Leitfragen zu jeder Person herunterladen.
- Ich möchte die Quellen jeder Aussage einsehen können.

**Redaktion**
- Ich möchte, dass fehlende Quellen oder Lizenzen beim Einreichen automatisch gemeldet werden.
- Ich möchte Änderungen an Inhalten nachvollziehen können.
