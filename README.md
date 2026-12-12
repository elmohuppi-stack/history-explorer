# History Explorer

**Eine interaktive Reise durch den Alltag der Menschen – von der Antike bis heute.**

Geschichtsunterricht vermittelt oft, *was wann passiert ist*. History Explorer zeigt, **wie Menschen tatsächlich gelebt haben**: wie sie wohnten, was sie aßen, wie sie arbeiteten – und wie sich das über Jahrhunderte verändert hat.

> Status: Konzeptphase · siehe [PLAN.md](PLAN.md)

[![Inhalte prüfen](https://github.com/elmohuppi-stack/history-explorer/actions/workflows/validate.yml/badge.svg)](https://github.com/elmohuppi-stack/history-explorer/actions/workflows/validate.yml)

---

## Idee

Statt eines Zeitstrahls aus Jahreszahlen und Herrschern bietet History Explorer eine erkundbare Wissenswelt mit drei verknüpften Perspektiven:

| Perspektive | Frage |
|---|---|
| **Zeit** | Was hat sich wann verändert? |
| **Raum** | Wie sah die Welt damals aus – Städte, Häuser, Wege? |
| **Mensch** | Wie lebten Bauern, Handwerkerinnen, Kaufleute, Kinder, Arme und Reiche? |

Das Kernstück ist der **Themenvergleich**: Ein Thema (z. B. Wohnen) wird über mehrere Zeitschnitte nebeneinandergestellt – Veränderung wird unmittelbar sichtbar.

## Zielgruppe

- **Primär:** Schülerinnen und Schüler der Sekundarstufe I (Klasse 6–10) und ihre Lehrkräfte
- **Sekundär:** Geschichtsinteressierte Erwachsene, Museen, Familien

## Funktionen

### MVP (Version 0.1)

- **Zeitreise** – Zeitschnitt wählen, Lebenswelt dieser Zeit erkunden
- **Themenvergleich** – ein Thema über alle Zeitschnitte per Schieberegler oder Nebeneinander-Ansicht vergleichen
- **Ein Tag im Leben** – einen fiktiven, aber belegten Menschen durch seinen Alltag begleiten
- **Belegstatus** – jede Aussage ist gekennzeichnet als *archäologisch/schriftlich belegt*, *wissenschaftliche Rekonstruktion* oder *künstlerische Interpretation*
- **Deep-Links** – jede Ansicht (Zeit + Thema + Gruppe) hat eine teilbare URL für den Unterricht

**Inhaltlicher Umfang des MVP:**

| Dimension | Umfang |
|---|---|
| Region | Mitteleuropa |
| Zeitschnitte | um 100 · um 1200 · um 1850 · um 1960 |
| Themen | Wohnen · Ernährung · Arbeit |
| Gruppen | 2–3 pro Zeitschnitt (Stadt/Land, arm/reich) |

### Später

Historische Karten, weitere Regionen und Epochen, Kleidung, Technik, Mobilität, Medizin, Militär, Religion, Quellenarbeit, isometrische Stadtansichten, 3D-Rekonstruktionen, Lernmissionen und Simulationen. Details in [PLAN.md](PLAN.md).

## Grundsätze

1. **Nicht eine Geschichte erzählen.** Epochenbegriffe wie „Mittelalter" gelten für eine Region, nicht für die Welt.
2. **Nicht alle Menschen lebten gleich.** Jeder Inhalt ist einer sozialen Gruppe zugeordnet.
3. **Rekonstruktion ist nicht Tatsache.** Belegstatus und Quelle sind Pflichtfelder.
4. **Kein geradliniger Fortschritt.** Verbesserungen und Verschlechterungen werden gleichermaßen gezeigt.
5. **Zahlen sind Spannen.** Werte immer mit Zeitraum, Bandbreite und Quelle; Preise in Arbeitszeit statt Währung.

## Architektur

Inhalte und Darstellung sind strikt getrennt. Jeder Inhalt ist ein Punkt im Würfel **Zeit × Region × Thema × Gruppe**; alle Ansichten sind Schnitte durch diesen Würfel.

```
content/              Inhalte als JSON, eine Datei pro Objekt, Dateiname = id
  topics/             Themen (Wohnen, Ernährung, Arbeit …)
  regions/            Regionen, verschachtelbar (Europa → Mitteleuropa)
  groups/             Bevölkerungsgruppen
  timeslices/         Zeitschnitte mit regionalen Epochenbegriffen
  entries/            Einträge (Thema × Zeitschnitt × Region × Gruppe)
  days/               „Ein Tag im Leben"
  sources/            Quellenverzeichnis
  media/              Metadaten zu Bildern (Lizenz, Alt-Text, Belegstatus)
    files/            Bilddateien
schema/               JSON Schemas (Draft 2020-12)
scripts/validate.mjs  Prüft Schemas und Querverweise
src/                  Web-App (folgt)
docs/                 Redaktionsleitfaden, Stilguide, Didaktik (folgt)
```

### Datenmodell

| Schema | Zweck | Wichtigste Regeln |
|---|---|---|
| `common` | Gemeinsame Bausteine | Texte mehrsprachig (`de` Pflicht); Jahre negativ = v. Chr., kein Jahr 0 |
| `topic`, `region`, `group` | Stammdaten | Regionen mit `parent` verschachtelbar |
| `timeslice` | Zeitschnitt | Epochenbegriff **pro Region**, Ankerjahr innerhalb der Spanne |
| `entry` | Eintrag | Jede Aussage mit Belegstatus und mind. einer Quelle; Kennzahlen als Spanne mit Einheit |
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
| Zeitstrahl, Vergleich | SVG + TypeScript | – |
| Diagramme | ECharts oder D3 | – |
| Bilder | WebP/AVIF, SVG | – |
| Karten | – | MapLibre GL, PostGIS |
| 3D | – | Three.js |
| Hosting | Statisch, EU-Hosting | – |

### Nicht-funktionale Anforderungen

- **Datenschutz:** kein Tracking, kein Login, keine externen CDNs oder Fonts, Hosting in der EU
- **Barrierefreiheit:** WCAG 2.1 AA / BITV 2.0
- **Geräte:** Touch-first, läuft auf Schul-iPads und älteren Laptops; Kernfunktionen ohne WebGL
- **Offline:** PWA mit herunterladbaren Inhaltspaketen
- **Mehrsprachigkeit:** im Datenmodell vorgesehen, MVP nur Deutsch

## Mitmachen

Gesucht werden insbesondere:

- Historikerinnen und Historiker für Recherche und Fachprüfung
- Lehrkräfte für Didaktik und Praxistests
- Illustratorinnen und Illustratoren
- Entwicklerinnen und Entwickler

Inhalte werden per Pull Request eingereicht und durchlaufen eine fachliche Prüfung (siehe `docs/redaktion.md`, folgt).

## Lizenz

- **Inhalte** (`content/`, `docs/`, README, PLAN): [CC BY-SA 4.0](LICENSE-CONTENT.md) – Open Educational Resource
- **Code** (`scripts/`, `schema/`, `src/`): [MIT](LICENSE)
- **Bilder Dritter:** jeweils die in `content/media/*.json` angegebene Lizenz
