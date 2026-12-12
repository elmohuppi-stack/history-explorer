#!/usr/bin/env node
// Prüft alle Inhalte in content/ gegen die JSON Schemas in schema/
// und kontrolliert Querverweise, die ein Schema allein nicht prüfen kann.
//
// Aufruf: npm run validate
// Exit-Code 1 bei Fehlern, 0 wenn nur Warnungen oder alles in Ordnung.

import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join, basename, relative } from "node:path";
import { fileURLToPath } from "node:url";
import Ajv2020 from "ajv/dist/2020.js";
import addFormats from "ajv-formats";

const root = join(fileURLToPath(import.meta.url), "..", "..");
const schemaDir = join(root, "schema");
const contentDir = join(root, "content");

// Ordner in content/ → Schema-Datei
const collections = {
  topics: "topic",
  regions: "region",
  groups: "group",
  timeslices: "timeslice",
  sources: "source",
  media: "media",
  entries: "entry",
  days: "day-in-life",
};

const errors = [];
const warnings = [];
const err = (file, msg) => errors.push(`${file}: ${msg}`);
const warn = (file, msg) => warnings.push(`${file}: ${msg}`);

// --- Schemas laden ---
const ajv = new Ajv2020({ allErrors: true, strict: true, strictRequired: false, allowUnionTypes: true });
addFormats(ajv);
for (const f of readdirSync(schemaDir).filter((f) => f.endsWith(".schema.json"))) {
  const schema = JSON.parse(readFileSync(join(schemaDir, f), "utf8"));
  ajv.addSchema(schema, f);
}

// --- Inhalte laden und gegen Schema prüfen ---
const data = {}; // collection → Map(id → { doc, file })
for (const [dir, schemaName] of Object.entries(collections)) {
  data[dir] = new Map();
  const path = join(contentDir, dir);
  if (!existsSync(path)) continue;
  const validate = ajv.getSchema(`${schemaName}.schema.json`);
  for (const f of readdirSync(path).filter((f) => f.endsWith(".json"))) {
    const file = relative(root, join(path, f));
    let doc;
    try {
      doc = JSON.parse(readFileSync(join(path, f), "utf8"));
    } catch (e) {
      err(file, `kein gültiges JSON (${e.message})`);
      continue;
    }
    if (!validate(doc)) {
      for (const e of validate.errors) {
        err(file, `${e.instancePath || "/"} ${e.message}${e.params?.allowedValues ? ` (${e.params.allowedValues.join(", ")})` : ""}`);
      }
      continue;
    }
    if (doc.id !== basename(f, ".json")) {
      err(file, `id "${doc.id}" stimmt nicht mit dem Dateinamen überein`);
    }
    if (data[dir].has(doc.id)) err(file, `id "${doc.id}" ist doppelt`);
    data[dir].set(doc.id, { doc, file });
  }
}

// --- Querverweise ---
const ref = (file, dir, id, what) => {
  if (id !== undefined && !data[dir].has(id)) err(file, `${what} "${id}" existiert nicht in content/${dir}/`);
};
const refs = (file, dir, ids = [], what) => ids.forEach((id) => ref(file, dir, id, what));

const checkRange = (file, r, what) => {
  if (r && r.start > r.end) err(file, `${what}: start (${r.start}) liegt nach end (${r.end})`);
};
const checkMetric = (file, m, i) => {
  if (m.min > m.max) err(file, `metrics[${i}] "${m.key}": min > max`);
  if (m.typical !== undefined && (m.typical < m.min || m.typical > m.max)) {
    err(file, `metrics[${i}] "${m.key}": typical liegt außerhalb von min–max`);
  }
  refs(file, "sources", m.sources, "Quelle");
};

// Prüft bei Freigabe, dass alle Quellen am Original verifiziert sind
const checkApproved = (file, doc, sourceIds) => {
  if (doc.status !== "approved") return;
  for (const id of new Set(sourceIds)) {
    const s = data.sources.get(id);
    if (s && !s.doc.verified) err(file, `Status approved, aber Quelle "${id}" ist nicht verifiziert`);
  }
};

for (const { doc, file } of data.regions.values()) ref(file, "regions", doc.parent, "Elternregion");

for (const { doc, file } of data.timeslices.values()) {
  checkRange(file, doc.range, "range");
  if (doc.anchorYear < doc.range.start || doc.anchorYear > doc.range.end) {
    err(file, "anchorYear liegt außerhalb von range");
  }
  doc.epochs.forEach((e) => ref(file, "regions", e.region, "Region"));
}

for (const { doc, file } of data.media.values()) {
  refs(file, "sources", doc.sources, "Quelle");
  if (!existsSync(join(contentDir, "media", "files", doc.file))) {
    warn(file, `Bilddatei content/media/files/${doc.file} fehlt`);
  }
}

const usedMedia = new Set();
for (const { doc, file } of data.entries.values()) {
  ref(file, "topics", doc.topic, "Thema");
  ref(file, "regions", doc.region, "Region");
  ref(file, "groups", doc.group, "Gruppe");
  ref(file, "timeslices", doc.timeslice, "Zeitschnitt");
  refs(file, "media", doc.media, "Medium");
  refs(file, "entries", doc.related, "Eintrag");
  doc.media?.forEach((m) => usedMedia.add(m));
  checkRange(file, doc.period, "period");
  const ts = data.timeslices.get(doc.timeslice)?.doc;
  if (ts && (ts.anchorYear < doc.period.start || ts.anchorYear > doc.period.end)) {
    err(file, `period schließt den Ankerpunkt ${ts.anchorYear} des Zeitschnitts nicht ein`);
  }
  doc.statements.forEach((s) => refs(file, "sources", s.sources, "Quelle"));
  doc.metrics?.forEach((m, i) => checkMetric(file, m, i));
  if (doc.status === "approved" && !doc.reviewedBy?.length) err(file, "Status approved ohne reviewedBy");
  checkApproved(file, doc, [
    ...doc.statements.flatMap((s) => s.sources),
    ...(doc.metrics ?? []).flatMap((m) => m.sources),
  ]);
}

for (const { doc, file } of data.days.values()) {
  ref(file, "regions", doc.region, "Region");
  ref(file, "groups", doc.group, "Gruppe");
  ref(file, "timeslices", doc.timeslice, "Zeitschnitt");
  doc.stations.forEach((st) => {
    refs(file, "sources", st.sources, "Quelle");
    refs(file, "topics", st.topics, "Thema");
    refs(file, "entries", st.entries, "Eintrag");
    refs(file, "media", st.media, "Medium");
    st.media?.forEach((m) => usedMedia.add(m));
  });
  checkApproved(file, doc, doc.stations.flatMap((st) => st.sources));
}

for (const { doc, file } of data.media.values()) {
  if (!usedMedia.has(doc.id)) warn(file, "Medium wird von keinem Eintrag verwendet");
}

// --- Ausgabe ---
const counts = Object.entries(data).map(([k, v]) => `${v.size} ${k}`).join(", ");
console.log(`Geprüft: ${counts}`);
for (const w of warnings) console.log(`  ⚠ ${w}`);
for (const e of errors) console.log(`  ✗ ${e}`);
console.log(errors.length ? `\n${errors.length} Fehler, ${warnings.length} Warnungen` : `\nOK (${warnings.length} Warnungen)`);
process.exit(errors.length ? 1 : 0);
