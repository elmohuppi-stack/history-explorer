# History Explorer

**Geschichte durch die Augen der Menschen, die sie erlebt haben.**

Die meisten Darstellungen erzählen, *was wann passiert ist*. History Explorer zeigt, **wie Menschen tatsächlich gelebt und gedacht haben**: wie sie wohnten, was sie aßen, wie sie arbeiteten, was sie wussten und was nicht. Der Zugang sind Lebensgeschichten – berühmte und unbekannte, reale und erfundene.

> Status: Konzeptphase · siehe [PLAN.md](PLAN.md) · Personenpool in [docs/personen.md](docs/personen.md)

[![Inhalte prüfen](https://github.com/elmohuppi-stack/history-explorer/actions/workflows/validate.yml/badge.svg)](https://github.com/elmohuppi-stack/history-explorer/actions/workflows/validate.yml)

---

## Idee

Biographien machen Geschichte anschaulich, weil sich an einem Menschen viele Seiten seiner Zeit zugleich zeigen. Richard Wagner war Komponist – aber auch Teilnehmer am Dresdner Maiaufstand 1849, wurde steckbrieflich gesucht und floh in die Schweiz. Wie wohnte er, wovon lebte er, wie lange brauchte ein Brief?

History Explorer ist **kein vollständiger Geschichtsunterricht**, sondern eine Sammlung von **Schlaglichtern**: Blickwinkel, die in Schule, Büchern und Dokumentationen oft zu kurz kommen.

Das persönliche Schlaglicht ist der Eingang zum größeren Bild. Wagners Flucht führt in die **Revolution von 1848/49**: Dort treffen wir Bakunin und Semper auf den Dresdner Barrikaden, Bismarck auf seinem Gut, Marx in seiner Kölner Redaktion, einen Gesellen auf der Berliner Barrikade und eine Dienstmagd hinter dem Fenster – und lesen, was die Zeitungen der verschiedenen Lager darüber schrieben.

```
Person  ──►  Brennpunkt  ──►  Alltag
(Eingang)    (das große Bild)  (Hintergrund)
```

### Erleben statt nur informieren

Geschichte soll lebendig sein und den Leser hineinziehen: erzählte Szenen, Stimmen aus Briefen und Zeitungen, Bilder der Zeit, Ton, und Momente, in denen der Leser selbst Stellung bezieht. Was davon belegt und was ausgemalt ist, zeigt jederzeit ein Schalter **„Was ist belegt?“**.

### Zielgruppe

**Alle, die neugierig sind** – ähnlich wie das Publikum eines Museums: Jugendliche, Erwachsene, Ältere, Familien. Schulen sind ein möglicher Einsatzort, aber nicht der Maßstab. Für jedes Alter soll etwas dabei sein.

### Tiefe in Schichten

Wie in einer guten Ausstellung kann jede Person und jedes Thema unterschiedlich tief erkundet werden:

1. **Auf einen Blick** – ein Bild, ein Satz
2. **Die Geschichte** – für Neugierige
3. **Hintergrund** – Alltag, Zusammenhänge, Zeitgenossen
4. **Quellen und Belege** – für alle, die es genau wissen wollen

## Formate

| Format | Frage |
|---|---|
| **Brennpunkt** | Wie erlebten ganz verschiedene Menschen dasselbe große Ereignis? |
| **Die Zeitung von morgen** | Wie berichteten Zeitungen verschiedener Lager über dasselbe Ereignis? |
| **Wo stehst du?** | Welche Forderung der Zeit würdest du unterstützen – und wer dachte damals genauso? |
| **Ein Leben** | Welchen Weg nahm dieser Mensch – und was zeigt jede Station über seine Zeit? |
| **Alltag** | Wie wohnte, aß und arbeitete man an diesem Ort zu dieser Zeit? |
| **Was wussten sie damals?** | Was kannte und glaubte man – und was wusste noch niemand? |
| **Gleichzeitig** | Wer lebte zur selben Zeit, wie erlebten andere Menschen dieselbe Welt? |
| **Mit eigenen Worten** | Was steht in Briefen, Tagebüchern, Steckbriefen, Gerichtsakten? |
| **Was kostete das?** | Wie lange musste man für Brot, Kerzen oder eine Reise arbeiten? |

Das Kernstück ist der **Brennpunkt**: Über eine Person betritt man ein großes Ereignis und sieht es durch viele Augen. Von jeder Station einer Biographie führen Wege in den Alltag, das Wissen und die Zeitgenossen dieser Zeit.

### Personen

- **Real und erfunden.** Reale Personen zeigen, wie es tatsächlich war. Erfundene Figuren zeigen, wie es typischerweise war; sie sind immer als erfunden gekennzeichnet, jede ihrer Stationen ist belegt.
- **Berühmt und unbekannt.** Bekannte Personen mit unbekannten Seiten stehen neben Menschen, die nicht Geschichte geschrieben, sondern in ihr gelebt haben – oft mit eigener Stimme in Tagebüchern und Erinnerungen.
- **Region offen, Schwerpunkt Mitteleuropa.** Lebenswege dürfen über Grenzen führen.

Erster Brennpunkt: **Die Revolution 1848/49**, mit Richard Wagner als Eingang. Weitere Personen und spätere Brennpunkte: [docs/personen.md](docs/personen.md).

## Grundsätze

1. **Blickwinkel vor Vollständigkeit.** Jede Person, jedes Thema muss etwas zeigen, das sonst zu kurz kommt.
2. **Nicht alle Menschen lebten gleich.** Jeder Inhalt ist einer sozialen Gruppe und einem Ort zugeordnet.
3. **Berühmt heißt nicht typisch.** Jede Person ist eingeordnet: repräsentativ, außergewöhnlich, Zeitzeuge, nur überliefert oder erfunden.
4. **Rekonstruktion ist nicht Tatsache.** Belegstatus und Quelle sind Pflichtfelder.
5. **Kein geradliniger Fortschritt.** Verbesserungen und Verschlechterungen werden gleichermaßen gezeigt.
6. **Zahlen sind Spannen.** Werte immer mit Zeitraum, Bandbreite und Quelle; Preise in Arbeitszeit statt Währung.
7. **Epochenbegriffe gelten für eine Region**, nicht für die Welt.

## Architektur

Inhalte und Darstellung sind strikt getrennt. **Personen** sind der Einstieg, **Brennpunkte** bündeln ein großes Ereignis mit Karte, Perspektiven, Zeitungen und Forderungen. Stationen und Brennpunkte verweisen auf **Alltagseinträge**, die im Würfel **Zeit × Region × Thema × Gruppe** liegen und von mehreren Personen genutzt werden können. Jede Ansicht hat eine teilbare Adresse.

```
content/              Inhalte als JSON, eine Datei pro Objekt, Dateiname = id
  events/             Brennpunkte, z. B. Revolution 1848/49 (folgt)
  persons/            Personen mit Lebensstationen (folgt)
  topics/             Themen (Wohnen, Ernährung, Arbeit …)
  regions/            Regionen, verschachtelbar (Europa → Mitteleuropa)
  groups/             Bevölkerungsgruppen
  timeslices/         Zeitschnitte mit regionalen Epochenbegriffen
  entries/            Alltagseinträge (Thema × Zeitschnitt × Region × Gruppe)
  days/               „Ein Tag im Leben“
  sources/            Quellenverzeichnis
  media/              Metadaten zu Bildern (Lizenz, Alt-Text, Belegstatus)
    files/            Bilddateien
schema/               JSON Schemas (Draft 2020-12)
scripts/validate.mjs  Prüft Schemas und Querverweise
src/                  Web-App (folgt)
docs/                 Personenpool, Redaktionsleitfaden, Stilguide (teilweise folgt)
```

### Datenmodell

| Schema | Zweck | Wichtigste Regeln |
|---|---|---|
| `common` | Gemeinsame Bausteine | Texte mehrsprachig (`de` Pflicht); Jahre negativ = v. Chr., kein Jahr 0 |
| `event` *(folgt)* | Brennpunkt | Zeitraum, Orte und Ereignisse, Perspektiven, Zeitungsausschnitte, Forderungen; jede Aussage belegt |
| `person` *(folgt)* | Person mit Lebensstationen | Art der Person Pflicht (repräsentativ, außergewöhnlich, Zeitzeuge, überliefert, erfunden); jede Station belegt und mit Ort und Zeit |
| `topic`, `region`, `group` | Stammdaten | Regionen mit `parent` verschachtelbar |
| `timeslice` | Zeitschnitt | Epochenbegriff **pro Region**, Ankerjahr innerhalb der Spanne |
| `entry` | Alltagseintrag | Jede Aussage mit Belegstatus und mind. einer Quelle; Kennzahlen als Spanne mit Einheit |
| `day-in-life` | Tagesablauf | `fictional: true` ist Pflicht; jede Station belegt |
| `source` | Quelle | Websites brauchen `url` und `accessed`; `verified` nach Prüfung am Original |
| `media` | Bild/Modell | Alt-Text und Lizenz Pflicht; KI-Bilder immer `artistic`; Rekonstruktionen brauchen Quellen |

**Belegstatus** (`evidence`): `archaeological`, `written`, `pictorial` (belegt) · `reconstruction` (wissenschaftlich erschlossen) · `artistic` (künstlerische Interpretation)

**Redaktionsstatus** (`status`): `draft` → `review` → `approved`

### Beispiel-Eintrag

Gekürzt; vollständig in [content/entries/housing-ce-1200-peasants.json](content/entries/housing-ce-1200-peasants.json).

```json
{
  "id": "housing-ce-1200-peasants",
  "status": "draft",
  "topic": "housing",
  "region": "central-europe",
  "timeslice": "ce-1200",
  "period": { "start": 1150, "end": 1250, "fuzzy": true },
  "group": "peasants",
  "setting": "rural",
  "title": { "de": "Wohnen auf dem Dorf um 1200" },
  "summary": {
    "standard": { "de": "Die meisten Menschen lebten auf dem Land …" },
    "simple": { "de": "Die meisten Menschen wohnten auf dem Dorf …" }
  },
  "statements": [
    {
      "text": { "de": "In manchen Regionen lebten Menschen und Vieh unter einem Dach (Wohnstallhaus)." },
      "evidence": "archaeological",
      "sources": ["roesener-1985-bauern"]
    }
  ],
  "metrics": [
    {
      "key": "household_size", "min": 4, "max": 8, "unit": "persons", "per": "household",
      "evidence": "reconstruction", "sources": ["goetz-1986-leben"]
    }
  ],
  "media": ["dorfhaus-1200"]
}
```

### Inhalte prüfen

```bash
npm install
```

```bash
npm run validate
```

Das Skript prüft alle Dateien gegen die Schemas und zusätzlich:

- `id` stimmt mit dem Dateinamen überein und ist eindeutig
- alle Verweise (Thema, Region, Gruppe, Zeitschnitt, Quellen, Medien, Einträge) existieren
- Zeitspannen sind gültig; der Zeitraum eines Eintrags schließt das Ankerjahr seines Zeitschnitts ein
- Kennzahlen: `min ≤ typical ≤ max`
- `approved` nur mit `reviewedBy` und ausschließlich verifizierten Quellen
- Warnungen bei fehlenden Bilddateien und ungenutzten Medien

Bei Fehlern endet es mit Exit-Code 1 und ist damit für die CI geeignet.

> Die Beispielinhalte sind Entwürfe (`draft`). Quellenangaben sind noch nicht am Original geprüft, die Kennzahl ist ein Platzhalter.

### Technik

| Komponente | MVP | Später |
|---|---|---|
| Frontend | Astro (statisch) mit Vue-Inseln | – |
| Inhalte | JSON/Markdown im Repo + JSON Schema | Headless-CMS (Directus) |
| Lebensweg, Zeitleiste, Vergleich | SVG + TypeScript | – |
| Diagramme | ECharts oder D3 | – |
| Bilder | WebP/AVIF, SVG | – |
| Karten | schematische Karte mit Zeitregler (SVG) | MapLibre GL, historische Karten |
| Ton | Geräusche, Musik, gelesene Zitate (abschaltbar, mit Untertiteln) | – |
| 3D | – | Three.js |
| Hosting | Statisch, EU-Hosting | – |

### Nicht-funktionale Anforderungen

- **Datenschutz:** kein Tracking, kein Login, keine externen CDNs oder Fonts, Hosting in der EU
- **Barrierefreiheit:** WCAG 2.1 AA / BITV 2.0
- **Geräte:** Touch-first, läuft auf Tablets, Smartphones und älteren Laptops; Kernfunktionen ohne WebGL
- **Offline:** PWA mit herunterladbaren Inhaltspaketen
- **Mehrsprachigkeit:** im Datenmodell vorgesehen, MVP nur Deutsch

## Mitmachen

Gesucht werden insbesondere:

- Historikerinnen und Historiker für Recherche und Fachprüfung
- Menschen aus Museen und Vermittlung
- Illustratorinnen und Illustratoren
- Entwicklerinnen und Entwickler

Inhalte werden per Pull Request eingereicht und durchlaufen eine fachliche Prüfung (siehe `docs/redaktion.md`, folgt).

## Lizenz

- **Inhalte** (`content/`, `docs/`, README, PLAN): [CC BY-SA 4.0](LICENSE-CONTENT.md) – Open Educational Resource
- **Code** (`scripts/`, `schema/`, `src/`): [MIT](LICENSE)
- **Bilder Dritter:** jeweils die in `content/media/*.json` angegebene Lizenz
