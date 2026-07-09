# Procedencia y licencias

Esta taxonomía tiene tres capas, con procedencias distintas.

## 1. La estructura del grafo y el texto redactado en el proyecto

Los micro-topics, el grafo de prerrequisitos y todo el texto redactado en este
proyecto (nombres, descripciones, evidencias, `assessmentPrompt`, razones de las
dependencias y resúmenes de los clusters) son obra original del proyecto
`os-taxonomy-es`, publicada bajo **ODbL 1.0** (la base de datos) y
**CC BY-SA 4.0** (el contenido textual). Ver [README](README.md#licencia).

El **formato de datos** y la **arquitectura multi-currículo** se inspiran en la
[Marble Skill Taxonomy](https://withmarble.com) (© Generative Spark, Inc.,
ODbL 1.0 + CC BY-SA 4.0); este proyecto es una reconstrucción independiente,
centrada en el sistema educativo español, y **no** reutiliza sus datos.

## 2. El currículo LOMLOE (`data/curriculum-standards.json`)

Los estándares —áreas y materias, competencias específicas, saberes básicos y
las 8 competencias clave del Perfil de salida— proceden de las **enseñanzas
mínimas** fijadas por el Estado en la LOMLOE. Estas enseñanzas mínimas son
**comunes a todas las comunidades autónomas**: constituyen la parte del currículo
que el Estado fija con carácter básico (aproximadamente el 50–60 %), sobre la que
cada comunidad autónoma completa su currículo propio. Por eso este dataset es
**independiente de comunidad autónoma**.

Fuentes (Boletín Oficial del Estado):

| Slug | Etapa | Norma | Referencia BOE |
|---|---|---|---|
| `es-lomloe-infantil` | Educación Infantil (2.º ciclo) | Real Decreto 95/2022, de 1 de febrero | [BOE-A-2022-1654](https://www.boe.es/eli/es/rd/2022/02/01/95) |
| `es-lomloe-primaria` | Educación Primaria | Real Decreto 157/2022, de 1 de marzo | [BOE-A-2022-3296](https://www.boe.es/eli/es/rd/2022/03/01/157) |
| `es-lomloe-eso` | Educación Secundaria Obligatoria | Real Decreto 217/2022, de 29 de marzo | [BOE-A-2022-4975](https://www.boe.es/eli/es/rd/2022/03/29/217) |

**Licencia de las normas:** los textos legales publicados en el BOE son
**información del sector público reutilizable** (Ley 37/2007 y condiciones de
reutilización del BOE): pueden reutilizarse, también con fines comerciales,
citando la fuente y sin alterar su sentido.

> ⚠️ **Nota importante sobre la exactitud.** Las descripciones de competencias
> específicas y saberes básicos de este dataset están **estructuradas y resumidas
> a partir** de los Reales Decretos citados; **no** son transcripciones verbatim
> del texto oficial. Para el texto legal exacto y vigente, consulta siempre el
> BOE. Los `code`/`key` de cada estándar son identificadores internos del
> proyecto (`ÁREA.CE.n`, `ÁREA.SB.bloque`), no códigos oficiales del BOE.

## 3. Lo que no procede de fuentes externas

No se incluye ningún dato personal de alumnado ni embeddings semánticos (ver
[CHANGELOG.md](CHANGELOG.md)).

## Regenerar el dataset

La fuente curada vive en [`scripts/es-source/`](scripts/es-source/). Para
reconstruir todos los ficheros de `data/` de forma determinista:

```bash
npm run build      # node scripts/build-es.mjs
npm run validate   # node scripts/validate.mjs
```
