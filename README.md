# Taxonomía de Aprendizaje LOMLOE (España)

Una taxonomía abierta y estructurada como **grafo** de **lo que se aprende en la
escuela española** — descompuesto en «micro-topics» de grano fino, conectados por
un grafo de prerrequisitos y alineados con el currículo estatal de la **LOMLOE**.

> **Versión:** `es-v1` · **Topics:** 139 · **Prerrequisitos:** 168 · **Áreas/materias:** 16 · **Etapas:** Infantil · Primaria · ESO

## Independiente de comunidad autónoma

En España, el Estado fija las **enseñanzas mínimas** (Reales Decretos de
currículo), comunes a **todas** las comunidades autónomas; cada comunidad completa
después su currículo propio. Esta taxonomía se construye **solo** sobre esas
enseñanzas mínimas estatales, de modo que es válida en cualquier comunidad:

| Etapa | Norma estatal | Topics |
|---|---|---:|
| Educación Infantil (2.º ciclo, 3–6 años) | RD 95/2022 | 24 |
| Educación Primaria (6–12 años) | RD 157/2022 | 65 |
| Educación Secundaria Obligatoria (12–16 años) | RD 217/2022 | 50 |

## Qué es esto

La mayoría de los datos curriculares son o bien una lista plana de criterios o
bien están encerrados dentro de un producto. Este dataset es un **grafo conectado
del aprendizaje**:

- **139 micro-topics** — una única idea enseñable (p. ej. *«Fracciones»*,
  *«Conciencia fonológica»*, *«Ecuaciones y sistemas»*), cada una con una
  descripción en lenguaje llano, criterios de **evidencia** de dominio, un tipo
  (conceptual / procedimental / representacional / lengua / meta), su área,
  dominio, etapa, ciclo, tramo de edad y las **competencias clave** que desarrolla.
- **168 dependencias de prerrequisito** — un grafo dirigido acíclico (DAG):
  *«el topic X depende del prerrequisito Y»*, cada arista etiquetada como
  `hard`/`soft` y, cuando aplica, con una **razón**. Las cadenas atraviesan las
  etapas (p. ej. *contar* en Infantil → *números hasta 100* → *fracciones* →
  *números racionales* en ESO).
- **Alineación curricular** — cada micro-topic enlaza con las **competencias
  específicas** (CE) y los **saberes básicos** (SB) del Real Decreto del que se
  destiló.
- **Clusters por dominio** — resúmenes por (asignatura, dominio, tramo de edad).

### Áreas y materias

| Etapa | Áreas / materias |
|---|---|
| **Infantil** | Crecimiento en Armonía · Descubrimiento y Exploración del Entorno · Comunicación y Representación de la Realidad |
| **Primaria** | Conocimiento del Medio · Lengua Castellana y Literatura · Matemáticas · Lengua Extranjera · Educación Artística · Educación Física · Educación en Valores Cívicos y Éticos |
| **ESO** | Matemáticas · Biología y Geología · Física y Química · Geografía e Historia · Lengua Castellana y Literatura · Lengua Extranjera · Tecnología y Digitalización · Educación Plástica, Visual y Audiovisual · Música · Educación Física · Educación en Valores Cívicos y Éticos |

## Ficheros

Todos los datos viven en [`data/`](data/) como JSON UTF-8. Los JSON Schemas están
en [`schema/`](schema/) y los recuentos + checksums SHA-256 en
[`manifest.json`](data/manifest.json).

| Fichero | Qué contiene |
|---|---|
| [`data/topics.json`](data/topics.json) | Los micro-topics (**nodos** del grafo). |
| [`data/dependencies.json`](data/dependencies.json) | **Aristas** de prerrequisito (`topicId` depende de `prerequisiteId`). |
| [`data/curriculum-standards.json`](data/curriculum-standards.json) | El currículo LOMLOE: competencias específicas, saberes básicos y competencias clave. |
| [`data/clusters.json`](data/clusters.json) | Resúmenes por dominio. |
| [`data/manifest.json`](data/manifest.json) | Recuentos, desglose por asignatura/etapa y checksums. |

### Un topic

```json
{
  "id": "mt_HHxeFzUudK",
  "type": "CONCEPTUAL",
  "subject": "Matemáticas",
  "domain": "Sentido numérico",
  "name": "Fracciones",
  "description": "Interpretar la fracción como parte de un todo y representarla y compararla.",
  "etapa": "PRIMARIA",
  "ciclo": "PRI-2",
  "cursoInicio": 3,
  "cursoFin": 4,
  "ageRangeStart": 8,
  "ageRangeEnd": 10,
  "centrality": 0.6,
  "competenciasClave": ["STEM"],
  "evidence": [
    "Representa fracciones sencillas",
    "Compara fracciones con igual denominador"
  ],
  "standards": ["es-lomloe-primaria:MAT.CE.4", "es-lomloe-primaria:MAT.CE.5", "es-lomloe-primaria:MAT.SB.A"]
}
```

- `id` — identificador estable (`mt_…`), determinista (hash del slug de origen).
- `etapa` / `ciclo` / `cursoInicio` / `cursoFin` — ubicación en el sistema
  educativo (`INF-2`, `PRI-1..3`, `ESO-12`, `ESO-4`).
- `competenciasClave` — las competencias del Perfil de salida que se desarrollan
  (`CCL`, `CP`, `STEM`, `CD`, `CPSAA`, `CC`, `CE`, `CCEC`).
- `standards` — claves de `curriculum-standards.json` con el formato
  `"<currículo>:<ÁREA>.<CE|SB>.<n|bloque>"` (competencia específica o saber básico).

### Una dependencia

```json
{ "topicId": "mt_HHxeFzUudK", "prerequisiteId": "mt_Wt35fnHuNZ", "strength": "soft",
  "reason": null }
```

`topicId` **depende de** `prerequisiteId`. Invierte la arista para obtener «desbloquea».

## Cómo usarlo

Datos puros — sin runtime, sin dependencias. Carga el JSON y listo.

```js
import topics from './data/topics.json' with { type: 'json' };
import deps from './data/dependencies.json' with { type: 'json' };

const byId = new Map(topics.topics.map(t => [t.id, t]));
const prereqs = deps.dependencies
  .filter(d => d.topicId === 'mt_HHxeFzUudK')      // Fracciones
  .map(d => byId.get(d.prerequisiteId).name);
```

### Regenerar y validar

La fuente curada (las enseñanzas mínimas LOMLOE) vive en
[`scripts/es-source/`](scripts/es-source/). El dataset de `data/` se genera desde
ahí de forma determinista:

```bash
npm run build      # genera data/*.json a partir de scripts/es-source/
npm run validate   # estructura + integridad referencial + DAG + checksums
```

## Licencia

Este dataset es **multi-licencia** — léelo antes de usarlo o redistribuirlo.

| Capa | Licencia |
|---|---|
| **La base de datos** — la colección, estructura, IDs y relaciones topic↔topic y topic↔estándar | [**ODbL 1.0**](LICENSE) — uso libre, también comercial, con **atribución** y **compartir-igual** (las *bases de datos* derivadas siguen abiertas bajo ODbL). |
| **El texto redactado en el proyecto** — `name`/`description`/`evidence`/`assessmentPrompt` de los topics, `reason` de las dependencias y `summary` de los clusters | [**CC BY-SA 4.0**](LICENSE-CONTENT) — atribución + compartir-igual. |
| **`curriculum-standards.json`** — estructurado a partir de los Reales Decretos LOMLOE | Información del sector público **reutilizable** (BOE). Ver [**PROVENANCE.md**](PROVENANCE.md). |

### Atribución

> Taxonomía de Aprendizaje LOMLOE (es-v1) · https://github.com/alexcatesp/os-taxonomy-es · bajo ODbL 1.0 (base de datos) y CC BY-SA 4.0 (contenido). Currículo estructurado a partir de la LOMLOE (BOE). Formato inspirado en la Marble Skill Taxonomy (© Generative Spark, Inc.).

Consulta [PROVENANCE.md](PROVENANCE.md) para las referencias del BOE y
[CITATION.cff](CITATION.cff) para la cita formal.

## Qué *no* está aquí

Excluido deliberadamente: el texto legal **verbatim** de los Reales Decretos (se
incluyen descripciones resumidas y estructuradas; consulta el BOE para el texto
oficial), los currículos propios de cada comunidad autónoma (esto cubre solo el
nivel estatal), embeddings semánticos y cualquier dato de alumnado.
