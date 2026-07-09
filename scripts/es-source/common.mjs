// common.mjs — elementos transversales del currículo LOMLOE (nivel estatal).
//
// Las competencias clave del «Perfil de salida» son comunes a todas las etapas
// y a todas las comunidades autónomas (enseñanzas mínimas). Se enumeran aquí una
// sola vez y se referencian desde cada área/materia.

/** Las 8 competencias clave del Perfil de salida (LOMLOE). */
export const COMPETENCIAS_CLAVE = {
  CCL: 'Competencia en comunicación lingüística',
  CP: 'Competencia plurilingüe',
  STEM: 'Competencia matemática y competencia en ciencia, tecnología e ingeniería',
  CD: 'Competencia digital',
  CPSAA: 'Competencia personal, social y de aprender a aprender',
  CC: 'Competencia ciudadana',
  CE: 'Competencia emprendedora',
  CCEC: 'Competencia en conciencia y expresión culturales',
};

/** Etapas y su tramo de edad de referencia (2.º ciclo de Infantil en adelante). */
export const ETAPAS = {
  INFANTIL: { nombre: 'Educación Infantil (2.º ciclo)', edadInicio: 3, edadFin: 6 },
  PRIMARIA: { nombre: 'Educación Primaria', edadInicio: 6, edadFin: 12 },
  ESO: { nombre: 'Educación Secundaria Obligatoria', edadInicio: 12, edadFin: 16 },
};

/**
 * Ciclos y su tramo de edad. En Primaria la LOMLOE ordena el currículo en tres
 * ciclos de dos cursos. En ESO no hay ciclos formales; se usa el tramo 1.º–3.º
 * y el curso 4.º por separado a efectos de secuenciación.
 */
export const CICLOS = {
  'INF-2': { etapa: 'INFANTIL', nombre: '2.º ciclo de Infantil', edadInicio: 3, edadFin: 6, cursos: [1, 2, 3] },
  'PRI-1': { etapa: 'PRIMARIA', nombre: 'Primer ciclo de Primaria', edadInicio: 6, edadFin: 8, cursos: [1, 2] },
  'PRI-2': { etapa: 'PRIMARIA', nombre: 'Segundo ciclo de Primaria', edadInicio: 8, edadFin: 10, cursos: [3, 4] },
  'PRI-3': { etapa: 'PRIMARIA', nombre: 'Tercer ciclo de Primaria', edadInicio: 10, edadFin: 12, cursos: [5, 6] },
  'ESO-12': { etapa: 'ESO', nombre: '1.º–3.º de ESO', edadInicio: 12, edadFin: 15, cursos: [1, 2, 3] },
  'ESO-4': { etapa: 'ESO', nombre: '4.º de ESO', edadInicio: 15, edadFin: 16, cursos: [4] },
};

/**
 * Tipos de micro-topic (heredados de la taxonomía original, en el enum del esquema):
 *   CONCEPTUAL       — una idea que se comprende.
 *   PROCEDURAL       — un procedimiento o destreza que se ejecuta.
 *   REPRESENTATIONAL — una forma de representar (gráfica, simbólica, notación).
 *   LANGUAGE         — vocabulario/uso de la lengua.
 *   META             — aprender a aprender, regulación, actitudes.
 */
export const TIPOS = ['CONCEPTUAL', 'PROCEDURAL', 'REPRESENTATIONAL', 'LANGUAGE', 'META'];
