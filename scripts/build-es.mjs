#!/usr/bin/env node
/**
 * build-es.mjs — genera el dataset de la taxonomía española a partir de la
 * fuente curada en `scripts/es-source/`.
 *
 * La fuente son las enseñanzas mínimas LOMLOE (nivel estatal, común a todas las
 * comunidades autónomas): áreas/materias, competencias específicas y saberes
 * básicos, más los micro-topics derivados de ellos. Este script las expande en:
 *
 *   data/curriculum-standards.json  — el currículo es-lomloe (Infantil/Primaria/ESO)
 *   data/topics.json                — micro-topics (nodos del grafo)
 *   data/dependencies.json          — prerrequisitos (aristas)
 *   data/clusters.json              — resúmenes por (asignatura, dominio, edad)
 *   data/manifest.json              — recuentos + checksums SHA-256
 *
 * Determinista: los IDs `mt_…` se derivan por hash del slug estable de cada
 * topic, de modo que reconstruir no cambia identificadores.
 *
 *   node scripts/build-es.mjs
 */

import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import { COMPETENCIAS_CLAVE, CICLOS } from './es-source/common.mjs';
import infantil from './es-source/infantil.mjs';
import primaria from './es-source/primaria.mjs';
import eso from './es-source/eso.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const DATA = resolve(ROOT, 'data');
const VERSION = 'es-v1';

const STAGES = [infantil, primaria, eso];

// --- identificadores deterministas -----------------------------------------
const B62 = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
function mtId(slug) {
  const h = createHash('sha256').update('mt:' + slug).digest();
  let n = 0n;
  for (let i = 0; i < 8; i++) n = (n << 8n) | BigInt(h[i]);
  let s = '';
  for (let i = 0; i < 10; i++) {
    s = B62[Number(n % 62n)] + s;
    n /= 62n;
  }
  return 'mt_' + s;
}

const fail = (msg) => {
  console.error(`✗ build: ${msg}`);
  process.exit(1);
};

// --- 1) currículo (estándares) ---------------------------------------------
const curricula = [];
const validStandardKeys = new Set();

for (const stage of STAGES) {
  const c = stage.curriculum;
  const entries = [];
  for (const area of stage.areas) {
    for (const ce of area.competencias ?? []) {
      const code = `${area.code}.CE.${ce.n}`;
      entries.push({
        key: `${c.slug}:${code}`,
        code,
        data: {
          title: `${area.name} — competencia específica ${ce.n}`,
          area: area.name,
          tipo: 'competencia específica',
          descripcion: ce.desc,
          competenciasClave: ce.claves ?? [],
        },
      });
    }
    for (const sb of area.saberes ?? []) {
      const code = `${area.code}.SB.${sb.bloque}`;
      entries.push({
        key: `${c.slug}:${code}`,
        code,
        data: {
          title: sb.name,
          area: area.name,
          tipo: 'saber básico',
          bloque: sb.bloque,
          descripcion: sb.desc,
        },
      });
    }
  }
  for (const e of entries) {
    if (validStandardKeys.has(e.key)) fail(`clave de estándar duplicada: ${e.key}`);
    validStandardKeys.add(e.key);
  }
  curricula.push({
    slug: c.slug,
    country: 'ES',
    name: c.name,
    version: c.version,
    sourceUrl: c.sourceUrl ?? null,
    textIncluded: true,
    license: c.license,
    topicCount: entries.length,
    topics: entries,
  });
}

// --- 2) topics --------------------------------------------------------------
const topics = [];
const slugToId = new Map();
const edgesRaw = []; // { fromSlug, toSlug, strength, reason }

for (const stage of STAGES) {
  for (const area of stage.areas) {
    const ceNums = new Set((area.competencias ?? []).map((c) => c.n));
    const sbBloques = new Set((area.saberes ?? []).map((s) => s.bloque));
    for (const t of area.topics ?? []) {
      if (slugToId.has(t.slug)) fail(`slug de topic duplicado: ${t.slug}`);
      const id = mtId(t.slug);
      slugToId.set(t.slug, id);

      const cicloKey = t.ciclo ?? stage.defaultCiclo;
      const ciclo = CICLOS[cicloKey];
      if (!ciclo) fail(`topic ${t.slug}: ciclo desconocido ${cicloKey}`);

      // referencias a estándares: competencias específicas + saberes del área
      const standards = [];
      for (const n of t.ce ?? []) {
        if (!ceNums.has(n)) fail(`topic ${t.slug}: competencia específica ${n} inexistente en ${area.code}`);
        standards.push(`${stage.curriculum.slug}:${area.code}.CE.${n}`);
      }
      for (const b of t.sb ?? []) {
        if (!sbBloques.has(b)) fail(`topic ${t.slug}: saber básico ${b} inexistente en ${area.code}`);
        standards.push(`${stage.curriculum.slug}:${area.code}.SB.${b}`);
      }

      for (const p of t.prereq ?? []) {
        const [toSlug, meta] = Array.isArray(p) ? p : [p, {}];
        edgesRaw.push({
          fromSlug: t.slug,
          toSlug,
          strength: meta.strength ?? 'hard',
          reason: meta.reason ?? null,
        });
      }

      topics.push({
        id,
        type: t.type,
        subject: area.subject,
        domain: t.domain ?? null,
        name: t.name,
        description: t.description,
        etapa: stage.etapa,
        ciclo: cicloKey,
        cursoInicio: t.cursoInicio ?? ciclo.cursos[0],
        cursoFin: t.cursoFin ?? ciclo.cursos[ciclo.cursos.length - 1],
        ageRangeStart: t.ageStart ?? ciclo.edadInicio,
        ageRangeEnd: t.ageEnd ?? ciclo.edadFin,
        centrality: null, // se rellena tras construir el grafo
        competenciasClave: t.claves ?? [],
        evidence: t.evidence ?? [],
        assessmentPrompt: t.assessment ?? null,
        standards,
      });
    }
  }
}

// --- 3) dependencies --------------------------------------------------------
const dependencies = [];
const seenEdge = new Set();
for (const e of edgesRaw) {
  const topicId = slugToId.get(e.fromSlug);
  const prerequisiteId = slugToId.get(e.toSlug);
  if (!prerequisiteId) fail(`dependencia de ${e.fromSlug}: prerrequisito desconocido ${e.toSlug}`);
  if (topicId === prerequisiteId) fail(`auto-dependencia en ${e.fromSlug}`);
  const sig = `${topicId}->${prerequisiteId}`;
  if (seenEdge.has(sig)) continue;
  seenEdge.add(sig);
  dependencies.push({ topicId, prerequisiteId, strength: e.strength, reason: e.reason });
}

// detección de ciclos en el DAG (Kahn)
(() => {
  const outAdj = new Map();
  const indeg = new Map();
  for (const t of topics) {
    outAdj.set(t.id, []);
    indeg.set(t.id, 0);
  }
  for (const d of dependencies) {
    // arista de prerrequisito -> topic (el prerrequisito «desbloquea» el topic)
    outAdj.get(d.prerequisiteId).push(d.topicId);
    indeg.set(d.topicId, indeg.get(d.topicId) + 1);
  }
  const queue = [...indeg].filter(([, v]) => v === 0).map(([k]) => k);
  let visited = 0;
  while (queue.length) {
    const u = queue.shift();
    visited++;
    for (const v of outAdj.get(u)) {
      indeg.set(v, indeg.get(v) - 1);
      if (indeg.get(v) === 0) queue.push(v);
    }
  }
  if (visited !== topics.length) fail(`el grafo de prerrequisitos contiene un ciclo (${topics.length - visited} nodos implicados)`);
})();

// --- 4) centralidad (grado normalizado) ------------------------------------
const degree = new Map(topics.map((t) => [t.id, 0]));
for (const d of dependencies) {
  degree.set(d.topicId, degree.get(d.topicId) + 1);
  degree.set(d.prerequisiteId, degree.get(d.prerequisiteId) + 1);
}
const maxDeg = Math.max(1, ...degree.values());
for (const t of topics) t.centrality = Math.round((degree.get(t.id) / maxDeg) * 1000) / 1000;

// --- 5) clusters ------------------------------------------------------------
const clusterMap = new Map();
for (const t of topics) {
  if (!t.domain) continue;
  const key = `${t.subject}||${t.domain}||${t.ageRangeStart}`;
  if (!clusterMap.has(key)) {
    clusterMap.set(key, {
      subject: t.subject,
      domain: t.domain,
      ageRangeStart: t.ageRangeStart,
      ageRangeEnd: t.ageRangeEnd,
      etapa: t.etapa,
      names: [],
    });
  }
  clusterMap.get(key).names.push(t.name);
}
const clusters = [...clusterMap.values()]
  .sort((a, b) => a.ageRangeStart - b.ageRangeStart || a.subject.localeCompare(b.subject) || a.domain.localeCompare(b.domain))
  .map((c) => ({
    subject: c.subject,
    domain: c.domain,
    ageRangeStart: c.ageRangeStart,
    summary:
      `${c.subject} · ${c.domain} (${c.ageRangeStart}–${c.ageRangeEnd} años). ` +
      `En este tramo el alumnado trabaja: ${c.names.join('; ')}.`,
  }));

// --- validación de referencias a estándares --------------------------------
for (const t of topics) {
  for (const k of t.standards) {
    if (!validStandardKeys.has(k)) fail(`topic ${t.id} referencia estándar inexistente ${k}`);
  }
}

// --- 6) escritura -----------------------------------------------------------
const generatedAt = new Date().toISOString();

const topicsDoc = { version: VERSION, topicCount: topics.length, topics };
const depsDoc = {
  version: VERSION,
  note: 'topicId depende de prerequisiteId. Invierte la arista para obtener «desbloquea».',
  edgeCount: dependencies.length,
  dependencies,
};
const standardsDoc = {
  note: 'Estándares estructurados a partir de las enseñanzas mínimas LOMLOE (nivel estatal, común a todas las CCAA). Ver PROVENANCE.md.',
  codesOnlySources: [],
  competenciasClave: COMPETENCIAS_CLAVE,
  curriculumCount: curricula.length,
  curricula,
};
const clustersDoc = { version: VERSION, clusterCount: clusters.length, clusters };

const write = (name, obj) => {
  const json = JSON.stringify(obj, null, 2) + '\n';
  writeFileSync(resolve(DATA, name), json);
  return json;
};

const files = {
  'topics.json': write('topics.json', topicsDoc),
  'dependencies.json': write('dependencies.json', depsDoc),
  'curriculum-standards.json': write('curriculum-standards.json', standardsDoc),
  'clusters.json': write('clusters.json', clustersDoc),
};

// --- 7) manifest ------------------------------------------------------------
const topicsBySubject = {};
for (const t of topics) topicsBySubject[t.subject] = (topicsBySubject[t.subject] ?? 0) + 1;
const topicsByEtapa = {};
for (const t of topics) topicsByEtapa[t.etapa] = (topicsByEtapa[t.etapa] ?? 0) + 1;

const manifest = {
  dataset: 'Taxonomía de Aprendizaje LOMLOE (España)',
  taxonomyVersion: VERSION,
  generatedAt,
  educationSystem: {
    country: 'ES',
    framework: 'LOMLOE — enseñanzas mínimas (nivel estatal, independiente de comunidad autónoma)',
    realesDecretos: ['RD 95/2022 (Infantil)', 'RD 157/2022 (Primaria)', 'RD 217/2022 (ESO)'],
  },
  counts: {
    topics: topics.length,
    topicsBySubject: Object.fromEntries(Object.entries(topicsBySubject).sort()),
    topicsByEtapa,
    dependencies: dependencies.length,
    curricula: curricula.length,
    curriculumStandards: validStandardKeys.size,
    topicStandardLinks: topics.reduce((n, t) => n + t.standards.length, 0),
    clusters: clusters.length,
  },
  files: Object.fromEntries(
    Object.entries(files).map(([name, json]) => [
      name,
      { bytes: Buffer.byteLength(json), sha256: createHash('sha256').update(json).digest('hex') },
    ]),
  ),
  excluded: ['embeddings', 'datos por alumno (PII)'],
};
writeFileSync(resolve(DATA, 'manifest.json'), JSON.stringify(manifest, null, 2) + '\n');

console.log(
  `✓ build es-v1 — ${topics.length} topics, ${dependencies.length} dependencias, ` +
    `${validStandardKeys.size} estándares (${curricula.length} currículos), ${clusters.length} clusters.`,
);
