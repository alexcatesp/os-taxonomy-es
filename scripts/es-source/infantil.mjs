// infantil.mjs — 2.º ciclo de Educación Infantil (3–6 años).
// Fuente: Real Decreto 95/2022, de 1 de febrero (enseñanzas mínimas de Infantil).
// Áreas, competencias específicas (CE) y saberes básicos (SB) estructurados a
// partir del RD; los micro-topics son la descomposición en ideas enseñables.
//
// NOTA: descripciones redactadas de forma sintética; el texto oficial verbatim
// debe consultarse en el BOE (ver PROVENANCE.md).

const OGL = 'Información del sector público reutilizable (LOMLOE / BOE). Ver PROVENANCE.md.';

export default {
  etapa: 'INFANTIL',
  defaultCiclo: 'INF-2',
  curriculum: {
    slug: 'es-lomloe-infantil',
    name: 'LOMLOE — Enseñanzas mínimas de Educación Infantil (2.º ciclo)',
    version: 'RD 95/2022',
    sourceUrl: 'https://www.boe.es/eli/es/rd/2022/02/01/95',
    license: OGL,
  },
  areas: [
    {
      code: 'CA',
      subject: 'Crecimiento en Armonía',
      name: 'Crecimiento en Armonía',
      competencias: [
        { n: 1, desc: 'Progresar en el conocimiento y control de su cuerpo y de sus posibilidades motrices, ajustando la acción a la situación.', claves: ['CPSAA', 'STEM'] },
        { n: 2, desc: 'Reconocer, manifestar y regular progresivamente sus emociones, expresando necesidades y sentimientos.', claves: ['CPSAA', 'CE'] },
        { n: 3, desc: 'Adoptar modelos, normas y hábitos de vida saludable y de cuidado personal.', claves: ['CPSAA', 'CC'] },
        { n: 4, desc: 'Establecer interacciones sociales en igualdad, valorando la diversidad y desarrollando actitudes de ayuda y cooperación.', claves: ['CC', 'CPSAA'] },
        { n: 5, desc: 'Desarrollar la iniciativa y la autonomía en el juego y en las actividades de la vida cotidiana.', claves: ['CE', 'CPSAA'] },
      ],
      saberes: [
        { bloque: 'A', name: 'El cuerpo y el control progresivo del mismo', desc: 'Esquema corporal, movimiento, equilibrio, coordinación y su ajuste al espacio y a los objetos.' },
        { bloque: 'B', name: 'Desarrollo y equilibrio afectivos', desc: 'Identificación, expresión y regulación de emociones y necesidades básicas.' },
        { bloque: 'C', name: 'Hábitos de vida saludable para el autocuidado y el cuidado del entorno', desc: 'Alimentación, higiene, descanso y seguridad; cuidado del entorno inmediato.' },
        { bloque: 'D', name: 'Interacción social en igualdad', desc: 'Convivencia, normas, juego compartido, resolución pacífica de conflictos y valoración de la diversidad.' },
      ],
      topics: [
        {
          slug: 'inf-ca-esquema-corporal', type: 'CONCEPTUAL', domain: 'El cuerpo y el movimiento',
          name: 'Conocer las partes del cuerpo', ce: [1], sb: ['A'], claves: ['CPSAA'],
          description: 'Identificar y nombrar las principales partes del propio cuerpo y sus funciones básicas.',
          evidence: ['Señala y nombra partes del cuerpo en sí mismo y en otros', 'Localiza partes del cuerpo en un dibujo o muñeco'],
          assessment: 'Si le pides a {{name}} que se toque los codos o los tobillos, ¿los localiza?',
        },
        {
          slug: 'inf-ca-motricidad-gruesa', type: 'PROCEDURAL', domain: 'El cuerpo y el movimiento',
          name: 'Coordinar movimientos globales', ce: [1], sb: ['A'], claves: ['CPSAA'],
          description: 'Desplazarse, correr, saltar y mantener el equilibrio ajustando el movimiento al espacio y a los obstáculos.',
          evidence: ['Salta con los pies juntos y a la pata coja', 'Mantiene el equilibrio sobre una línea'],
          prereq: [['inf-ca-esquema-corporal', { strength: 'soft', reason: 'Conocer el cuerpo apoya el control motor' }]],
        },
        {
          slug: 'inf-ca-motricidad-fina', type: 'PROCEDURAL', domain: 'El cuerpo y el movimiento',
          name: 'Desarrollar la motricidad fina', ce: [1, 5], sb: ['A'], claves: ['CPSAA'],
          description: 'Manipular objetos pequeños con precisión: pinza, recorte, ensartado y trazo controlado.',
          evidence: ['Usa la pinza digital para coger objetos pequeños', 'Realiza trazos siguiendo un recorrido'],
          prereq: ['inf-ca-esquema-corporal'],
        },
        {
          slug: 'inf-ca-emociones-basicas', type: 'CONCEPTUAL', domain: 'Emociones y afectividad',
          name: 'Identificar emociones básicas', ce: [2], sb: ['B'], claves: ['CPSAA'],
          description: 'Reconocer y nombrar emociones básicas (alegría, tristeza, miedo, enfado) en sí mismo y en los demás.',
          evidence: ['Nombra cómo se siente en una situación dada', 'Reconoce la emoción de un personaje por su expresión'],
        },
        {
          slug: 'inf-ca-regulacion-emocional', type: 'META', domain: 'Emociones y afectividad',
          name: 'Regular emociones y necesidades', ce: [2], sb: ['B'], claves: ['CPSAA', 'CE'],
          description: 'Empezar a gestionar la frustración y expresar necesidades con estrategias sencillas de calma.',
          evidence: ['Pide ayuda cuando la necesita', 'Usa una estrategia de calma ante el enfado'],
          prereq: ['inf-ca-emociones-basicas'],
        },
        {
          slug: 'inf-ca-habitos-higiene', type: 'PROCEDURAL', domain: 'Vida saludable',
          name: 'Hábitos de higiene y autocuidado', ce: [3], sb: ['C'], claves: ['CPSAA', 'CC'],
          description: 'Adquirir rutinas de higiene, alimentación y descanso con progresiva autonomía.',
          evidence: ['Se lava las manos antes de comer', 'Recoge y ordena sus cosas'],
        },
        {
          slug: 'inf-ca-autonomia-cotidiana', type: 'META', domain: 'Autonomía',
          name: 'Autonomía en la vida cotidiana', ce: [5], sb: ['C', 'D'], claves: ['CE', 'CPSAA'],
          description: 'Realizar por iniciativa propia tareas cotidianas como vestirse, recoger o resolver pequeños retos.',
          evidence: ['Se pone y quita prendas sencillas', 'Toma pequeñas decisiones en el juego'],
          prereq: [['inf-ca-motricidad-fina', { strength: 'soft' }], ['inf-ca-habitos-higiene', { strength: 'soft' }]],
        },
        {
          slug: 'inf-ca-convivencia', type: 'META', domain: 'Convivencia',
          name: 'Convivir y cooperar en igualdad', ce: [4], sb: ['D'], claves: ['CC', 'CPSAA'],
          description: 'Compartir, esperar turnos y resolver conflictos de forma pacífica valorando la diversidad.',
          evidence: ['Respeta turnos en un juego', 'Ayuda a un compañero sin que se lo pidan'],
          prereq: [['inf-ca-regulacion-emocional', { strength: 'soft', reason: 'La regulación emocional facilita la convivencia' }]],
        },
      ],
    },
    {
      code: 'DEE',
      subject: 'Descubrimiento y Exploración del Entorno',
      name: 'Descubrimiento y Exploración del Entorno',
      competencias: [
        { n: 1, desc: 'Identificar características de materiales, objetos y colecciones mediante la exploración manipulativa y sensorial.', claves: ['STEM', 'CPSAA'] },
        { n: 2, desc: 'Desarrollar destrezas lógico-matemáticas iniciales: cuantificar, ordenar, clasificar, reconocer patrones y ubicarse en el espacio.', claves: ['STEM'] },
        { n: 3, desc: 'Reconocer elementos del medio natural y mostrar actitudes de respeto, cuidado y responsabilidad.', claves: ['STEM', 'CC'] },
      ],
      saberes: [
        { bloque: 'A', name: 'Diálogo corporal con el entorno. Exploración de objetos y materiales', desc: 'Exploración sensorial y manipulativa; propiedades de objetos y materiales.' },
        { bloque: 'B', name: 'Experimentación e indagación: pensamiento científico y lógico-matemático', desc: 'Curiosidad, hipótesis sencillas, cuantificación, medida, formas y patrones.' },
        { bloque: 'C', name: 'Indagación en el medio físico y natural. Cuidado y respeto por la naturaleza', desc: 'Seres vivos, fenómenos naturales y actitudes de conservación.' },
      ],
      topics: [
        {
          slug: 'inf-dee-explorar-materiales', type: 'PROCEDURAL', domain: 'Exploración sensorial',
          name: 'Explorar objetos y materiales', ce: [1], sb: ['A'], claves: ['STEM'],
          description: 'Descubrir propiedades de objetos y materiales (textura, tamaño, color, peso) mediante los sentidos.',
          evidence: ['Describe si un objeto es áspero o suave', 'Agrupa objetos por una propiedad'],
        },
        {
          slug: 'inf-dee-clasificar', type: 'CONCEPTUAL', domain: 'Lógica y clasificación',
          name: 'Clasificar y ordenar colecciones', ce: [2], sb: ['B'], claves: ['STEM'],
          description: 'Agrupar objetos por un atributo y hacer series u ordenaciones sencillas (por tamaño, color).',
          evidence: ['Clasifica por color y por tamaño', 'Ordena tres objetos de menor a mayor'],
          prereq: ['inf-dee-explorar-materiales'],
        },
        {
          slug: 'inf-dee-conteo', type: 'PROCEDURAL', domain: 'Cuantificación',
          name: 'Contar colecciones pequeñas', ce: [2], sb: ['B'], claves: ['STEM'],
          description: 'Recitar la serie numérica y contar objetos hasta 10 con correspondencia uno a uno.',
          evidence: ['Cuenta hasta 10 sin saltarse números', 'Asigna un número a cada objeto al contar'],
          prereq: [['inf-dee-clasificar', { strength: 'soft' }]],
        },
        {
          slug: 'inf-dee-cantidad', type: 'CONCEPTUAL', domain: 'Cuantificación',
          name: 'Comparar cantidades', ce: [2], sb: ['B'], claves: ['STEM'],
          description: 'Usar cuantificadores (muchos/pocos, más/menos, igual) para comparar colecciones.',
          evidence: ['Dice qué grupo tiene más', 'Usa «igual» para colecciones equivalentes'],
          prereq: ['inf-dee-conteo'],
        },
        {
          slug: 'inf-dee-formas', type: 'CONCEPTUAL', domain: 'Formas y espacio',
          name: 'Reconocer formas y ubicación espacial', ce: [2], sb: ['B'], claves: ['STEM'],
          description: 'Identificar formas básicas (círculo, cuadrado, triángulo) y nociones espaciales (dentro/fuera, arriba/abajo).',
          evidence: ['Nombra el círculo y el cuadrado', 'Coloca un objeto «encima» o «debajo» a petición'],
          prereq: [['inf-dee-explorar-materiales', { strength: 'soft' }]],
        },
        {
          slug: 'inf-dee-patrones', type: 'CONCEPTUAL', domain: 'Formas y espacio',
          name: 'Reconocer y continuar patrones', ce: [2], sb: ['B'], claves: ['STEM'],
          description: 'Identificar una regularidad sencilla y continuar una serie de repetición (ABAB).',
          evidence: ['Continúa un patrón de dos colores', 'Detecta el error en un patrón'],
          prereq: ['inf-dee-clasificar'],
        },
        {
          slug: 'inf-dee-seres-vivos', type: 'CONCEPTUAL', domain: 'Medio natural',
          name: 'Conocer seres vivos del entorno', ce: [3], sb: ['C'], claves: ['STEM', 'CC'],
          description: 'Observar animales y plantas cercanos, sus necesidades y diferencias con lo no vivo.',
          evidence: ['Distingue seres vivos de objetos', 'Explica que las plantas necesitan agua'],
        },
        {
          slug: 'inf-dee-cuidado-naturaleza', type: 'META', domain: 'Medio natural',
          name: 'Cuidar y respetar la naturaleza', ce: [3], sb: ['C'], claves: ['CC', 'STEM'],
          description: 'Adoptar hábitos de respeto y cuidado del medio: reciclar, no malgastar agua, cuidar plantas.',
          evidence: ['Separa residuos en el aula', 'Explica por qué no hay que malgastar agua'],
          prereq: [['inf-dee-seres-vivos', { strength: 'soft' }]],
        },
      ],
    },
    {
      code: 'CRR',
      subject: 'Comunicación y Representación de la Realidad',
      name: 'Comunicación y Representación de la Realidad',
      competencias: [
        { n: 1, desc: 'Interactuar en situaciones cotidianas usando el lenguaje verbal y no verbal con intención comunicativa.', claves: ['CCL', 'CPSAA'] },
        { n: 2, desc: 'Interpretar y comprender mensajes y representaciones apoyándose en distintos lenguajes.', claves: ['CCL', 'CP'] },
        { n: 3, desc: 'Producir mensajes de forma personal y creativa mediante distintos lenguajes (oral, escrito, artístico, corporal).', claves: ['CCL', 'CCEC'] },
        { n: 4, desc: 'Mostrar interés por los textos escritos iniciándose en su uso como fuente de información y disfrute.', claves: ['CCL', 'CCEC'] },
      ],
      saberes: [
        { bloque: 'A', name: 'Intención e interacción comunicativas', desc: 'Comunicación verbal y no verbal con distintas intenciones en la vida cotidiana.' },
        { bloque: 'B', name: 'Comunicación verbal oral', desc: 'Comprensión y expresión oral, vocabulario y conversación.' },
        { bloque: 'C', name: 'Aproximación al lenguaje escrito', desc: 'Conciencia fonológica, primeras grafías y funciones del texto escrito.' },
        { bloque: 'D', name: 'Aproximación a la educación literaria', desc: 'Escucha y disfrute de cuentos, poesías y textos de tradición cultural.' },
        { bloque: 'E', name: 'El lenguaje y la expresión artísticos', desc: 'Lenguajes plástico, musical y corporal como medios de representación.' },
      ],
      topics: [
        {
          slug: 'inf-crr-expresion-oral', type: 'LANGUAGE', domain: 'Lenguaje oral',
          name: 'Expresarse oralmente', ce: [1, 3], sb: ['A', 'B'], claves: ['CCL'],
          description: 'Comunicar ideas, deseos y vivencias mediante frases cada vez más completas.',
          evidence: ['Cuenta algo que le ha pasado con varias frases', 'Se hace entender al pedir algo'],
        },
        {
          slug: 'inf-crr-vocabulario', type: 'LANGUAGE', domain: 'Lenguaje oral',
          name: 'Ampliar el vocabulario', ce: [1, 2], sb: ['B'], claves: ['CCL'],
          description: 'Incorporar palabras nuevas de campos semánticos cercanos y usarlas al hablar.',
          evidence: ['Nombra objetos, acciones y cualidades', 'Usa palabras nuevas en contexto'],
          prereq: [['inf-crr-expresion-oral', { strength: 'soft' }]],
        },
        {
          slug: 'inf-crr-escucha-comprension', type: 'LANGUAGE', domain: 'Lenguaje oral',
          name: 'Comprender mensajes orales', ce: [2], sb: ['A', 'B'], claves: ['CCL'],
          description: 'Escuchar y comprender instrucciones, relatos y explicaciones sencillas.',
          evidence: ['Sigue una consigna de dos pasos', 'Responde a preguntas sobre un cuento oído'],
        },
        {
          slug: 'inf-crr-conciencia-fonologica', type: 'CONCEPTUAL', domain: 'Lenguaje escrito',
          name: 'Conciencia fonológica', ce: [4], sb: ['C'], claves: ['CCL'],
          description: 'Reconocer sonidos, sílabas y rimas dentro de las palabras habladas.',
          evidence: ['Segmenta una palabra en sílabas', 'Identifica palabras que riman'],
          prereq: ['inf-crr-vocabulario'],
        },
        {
          slug: 'inf-crr-aproximacion-escritura', type: 'PROCEDURAL', domain: 'Lenguaje escrito',
          name: 'Aproximación a la lectoescritura', ce: [4], sb: ['C'], claves: ['CCL'],
          description: 'Reconocer que la escritura representa el lenguaje; identificar el propio nombre y letras familiares.',
          evidence: ['Reconoce su nombre escrito', 'Distingue letras de dibujos'],
          prereq: [['inf-crr-conciencia-fonologica', { strength: 'hard', reason: 'La conciencia fonológica sostiene el inicio lector' }]],
        },
        {
          slug: 'inf-crr-cuentos', type: 'CONCEPTUAL', domain: 'Educación literaria',
          name: 'Disfrutar de cuentos y poesías', ce: [2, 4], sb: ['D'], claves: ['CCEC', 'CCL'],
          description: 'Escuchar, comprender y disfrutar textos literarios de tradición oral y escrita.',
          evidence: ['Anticipa qué pasará en un cuento conocido', 'Recita una poesía o retahíla corta'],
          prereq: [['inf-crr-escucha-comprension', { strength: 'soft' }]],
        },
        {
          slug: 'inf-crr-expresion-plastica', type: 'REPRESENTATIONAL', domain: 'Lenguajes artísticos',
          name: 'Expresión plástica', ce: [3], sb: ['E'], claves: ['CCEC'],
          description: 'Representar ideas y emociones mediante dibujo, color, modelado y collage.',
          evidence: ['Crea una composición con intención', 'Usa colores y materiales variados'],
        },
        {
          slug: 'inf-crr-expresion-musical', type: 'REPRESENTATIONAL', domain: 'Lenguajes artísticos',
          name: 'Expresión musical y corporal', ce: [3], sb: ['E'], claves: ['CCEC'],
          description: 'Explorar el ritmo, la voz, los sonidos y el movimiento como medios de expresión.',
          evidence: ['Sigue un ritmo con el cuerpo o instrumentos', 'Canta canciones sencillas'],
        },
      ],
    },
  ],
};
