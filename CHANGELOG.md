# Changelog

Todos los cambios relevantes de la Taxonomía de Aprendizaje LOMLOE se documentan
aquí. Las versiones del dataset se numeran de forma independiente del campo
`version` de la taxonomía (actualmente `es-v1`).

## [1.0.0] — 2026-07-09

Reconstrucción completa para el sistema educativo español (LOMLOE, nivel estatal,
independiente de comunidad autónoma). El formato de datos se inspira en la Marble
Skill Taxonomy; los datos son originales de este proyecto.

### Incluido
- **139 micro-topics** en 16 áreas/materias de Infantil, Primaria y ESO (`data/topics.json`).
- **168 dependencias de prerrequisito** con fuerza `hard`/`soft` y razones, encadenadas a través de las etapas (`data/dependencies.json`).
- **3 currículos / 182 estándares** (competencias específicas + saberes básicos) con 344 enlaces topic↔estándar, más las 8 competencias clave del Perfil de salida (`data/curriculum-standards.json`).
- **103 clusters** por (asignatura, dominio, edad) (`data/clusters.json`).
- JSON Schemas actualizados (etapa, ciclo, curso, competencias clave), un generador determinista (`scripts/build-es.mjs`) y un validador sin dependencias (`scripts/validate.mjs`).

### Fuentes del currículo
- **RD 95/2022** (Educación Infantil), **RD 157/2022** (Educación Primaria), **RD 217/2022** (ESO). Texto **estructurado y resumido** a partir de los Reales Decretos; el texto legal verbatim debe consultarse en el BOE. Ver [PROVENANCE.md](PROVENANCE.md).

### Excluido
- Texto legal verbatim de los Reales Decretos.
- Currículos autonómicos (este dataset cubre solo el nivel estatal).
- Embeddings semánticos y cualquier dato de alumnado.

### Notas de alcance
- Esta primera versión prioriza la **cobertura en anchura**: todas las áreas y
  materias de las tres etapas están representadas con sus dominios principales.
  Las próximas versiones aumentarán la **profundidad** (más micro-topics por
  saber básico) y afinarán el texto contra el BOE.
