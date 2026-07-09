#!/usr/bin/env node
/**
 * validate.mjs — comprobación de integridad del dataset, sin dependencias.
 *
 * Verifica la estructura, la integridad referencial (cada arista y cada
 * referencia topic→estándar resuelve), la ausencia de ciclos en el grafo de
 * prerrequisitos, la coherencia de etapas/ciclos/competencias clave, los
 * recuentos declarados y los checksums SHA-256 del manifiesto. Sale con código
 * distinto de cero ante cualquier fallo.
 *
 *   node scripts/validate.mjs
 */

import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const DATA = resolve(dirname(fileURLToPath(import.meta.url)), '..', 'data');
const load = (name) => JSON.parse(readFileSync(resolve(DATA, name), 'utf8'));
const bytesOf = (name) => readFileSync(resolve(DATA, name));

const errors = [];
const check = (cond, msg) => {
  if (!cond) errors.push(msg);
};

const topics = load('topics.json');
const deps = load('dependencies.json');
const standards = load('curriculum-standards.json');
const clusters = load('clusters.json');
const manifest = load('manifest.json');

// --- recuentos declarados vs. realidad -------------------------------------
check(topics.topicCount === topics.topics.length, `topics: topicCount ${topics.topicCount} != ${topics.topics.length}`);
check(deps.edgeCount === deps.dependencies.length, `dependencies: edgeCount ${deps.edgeCount} != ${deps.dependencies.length}`);
check(standards.curriculumCount === standards.curricula.length, `curricula: curriculumCount != length`);
check(clusters.clusterCount === clusters.clusters.length, `clusters: clusterCount != length`);

// --- validez de campos de cada topic ---------------------------------------
const TYPES = new Set(['CONCEPTUAL', 'PROCEDURAL', 'REPRESENTATIONAL', 'LANGUAGE', 'META']);
const ETAPAS = new Set(['INFANTIL', 'PRIMARIA', 'ESO']);
const CLAVES = new Set(['CCL', 'CP', 'STEM', 'CD', 'CPSAA', 'CC', 'CE', 'CCEC']);
const topicIds = new Set();
for (const t of topics.topics) {
  check(typeof t.id === 'string' && t.id.startsWith('mt_'), `topic id mal formado: ${t.id}`);
  check(TYPES.has(t.type), `topic ${t.id}: tipo no válido ${t.type}`);
  check(ETAPAS.has(t.etapa), `topic ${t.id}: etapa no válida ${t.etapa}`);
  check(typeof t.description === 'string' && t.description.length > 0, `topic ${t.id}: descripción vacía`);
  check(Array.isArray(t.evidence), `topic ${t.id}: evidence no es un array`);
  for (const k of t.competenciasClave ?? []) check(CLAVES.has(k), `topic ${t.id}: competencia clave no válida ${k}`);
  if (t.cursoInicio != null && t.cursoFin != null) {
    check(t.cursoInicio <= t.cursoFin, `topic ${t.id}: cursoInicio > cursoFin`);
  }
  if (t.ageRangeStart != null && t.ageRangeEnd != null) {
    check(t.ageRangeStart <= t.ageRangeEnd, `topic ${t.id}: ageRangeStart > ageRangeEnd`);
  }
  if (topicIds.has(t.id)) errors.push(`id de topic duplicado: ${t.id}`);
  topicIds.add(t.id);
}

// --- competencias clave del Perfil de salida -------------------------------
check(standards.competenciasClave && typeof standards.competenciasClave === 'object', 'faltan las competencias clave en curriculum-standards.json');
for (const k of Object.keys(standards.competenciasClave ?? {})) {
  check(CLAVES.has(k), `competencia clave desconocida en el currículo: ${k}`);
}

// --- claves de estándares ---------------------------------------------------
const standardKeys = new Set();
const codesOnly = new Set(standards.codesOnlySources ?? []);
for (const c of standards.curricula) {
  const expectFullText = !codesOnly.has(c.slug);
  check(c.country === 'ES', `currículo ${c.slug}: country debería ser ES`);
  check(c.textIncluded === expectFullText, `currículo ${c.slug}: textIncluded ${c.textIncluded} no concuerda con codesOnlySources`);
  check(c.topicCount === c.topics.length, `currículo ${c.slug}: topicCount != length`);
  for (const s of c.topics) {
    check(s.key === `${c.slug}:${s.code}`, `clave de estándar incoherente: ${s.key}`);
    if (standardKeys.has(s.key)) errors.push(`clave de estándar duplicada: ${s.key}`);
    standardKeys.add(s.key);
    if (!expectFullText) check(!('data' in s), `la fuente codes-only ${c.slug} filtra texto en ${s.key}`);
  }
}

// --- integridad referencial: dependencias ----------------------------------
for (const d of deps.dependencies) {
  check(topicIds.has(d.topicId), `dependencia con topicId desconocido ${d.topicId}`);
  check(topicIds.has(d.prerequisiteId), `dependencia con prerequisiteId desconocido ${d.prerequisiteId}`);
  check(d.topicId !== d.prerequisiteId, `auto-dependencia en ${d.topicId}`);
  check(d.strength === 'hard' || d.strength === 'soft', `strength no válida ${d.strength}`);
}

// --- ausencia de ciclos en el grafo (orden topológico) ---------------------
{
  const outAdj = new Map([...topicIds].map((id) => [id, []]));
  const indeg = new Map([...topicIds].map((id) => [id, 0]));
  for (const d of deps.dependencies) {
    if (!outAdj.has(d.prerequisiteId) || !indeg.has(d.topicId)) continue;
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
  check(visited === topicIds.size, `el grafo de prerrequisitos contiene un ciclo (${topicIds.size - visited} nodos implicados)`);
}

// --- integridad referencial: topic → estándar ------------------------------
let danglingRefs = 0;
for (const t of topics.topics) {
  for (const key of t.standards) {
    if (!standardKeys.has(key)) {
      danglingRefs++;
      if (danglingRefs <= 5) errors.push(`topic ${t.id} referencia estándar inexistente ${key}`);
    }
  }
}
if (danglingRefs > 5) errors.push(`…y ${danglingRefs - 5} referencias a estándares desconocidos más`);

// --- checksums del manifiesto ----------------------------------------------
for (const [name, meta] of Object.entries(manifest.files ?? {})) {
  const actual = createHash('sha256').update(bytesOf(name)).digest('hex');
  check(actual === meta.sha256, `checksum incorrecto para ${name}`);
}

// --- informe ---------------------------------------------------------------
if (errors.length) {
  console.error(`✗ ${errors.length} problema(s):`);
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}
console.log(
  `✓ válido — ${topics.topics.length} topics, ${deps.dependencies.length} dependencias, ` +
    `${standardKeys.size} estándares, ${clusters.clusters.length} clusters. ` +
    `Integridad referencial + DAG + checksums OK.`,
);
