/*
 * ============================================================
 *  RUTAS DE LECTURA · Del chat al estante
 * ============================================================
 *  Este es el ÚNICO archivo que la biblioteca necesita editar.
 *  Para agregar una ruta: copia un bloque { ... } completo,
 *  pégalo antes del corchete final ] y cambia los textos.
 *  Ver la guía completa en README.md.
 * ============================================================
 */

window.CONFIG = {
  catalogo: {
    nombre: "ALUNA, el buscador de Bibliotecas UNAL",
    // {consulta} se reemplaza por el tema que escribe la persona.
    // Si el enlace deja de funcionar: busca algo en ALUNA desde el navegador,
    // copia la dirección de la página de resultados y pon {consulta} donde va el término.
    plantilla:
      "https://aluna.unal.edu.co/discovery/search?query=any,contains,{consulta}&vid=57UNDC_INST:57UNDC_INST_V1&lang=es",
  },
};

window.RUTAS = [
  {
    id: "termodinamica",
    tema: "Termodinámica",
    // Palabras con las que alguien podría buscar este tema
    palabrasClave: [
      "termodinamica", "entropia", "primera ley", "segunda ley",
      "calor", "energia interna", "ciclo de carnot", "entalpia",
    ],
    porQueElLibro:
      "La IA suele dar la fórmula; el libro muestra de dónde sale, sus supuestos y cuándo deja de valer.",
    titulos: [
      {
        titulo: "Termodinámica",
        autor: "Yunus A. Çengel y Michael A. Boles",
        editorial: "McGraw-Hill",
        capitulo: "Cap. 2 (energía y primera ley) y cap. 7 (entropía)",
        ubicacion: "Clasificación Dewey 536.7 · sala por confirmar con la biblioteca",
      },
      {
        titulo: "Calor y termodinámica",
        autor: "Mark W. Zemansky y Richard H. Dittman",
        editorial: "McGraw-Hill",
        capitulo: "Capítulos sobre la segunda ley y la entropía",
        ubicacion: "Clasificación Dewey 536.7 · sala por confirmar con la biblioteca",
      },
    ],
    preguntaVerificacion:
      "¿La respuesta de la IA dijo bajo qué supuestos vale la ecuación (sistema cerrado, proceso reversible…)? Compáralo con el libro.",
    aprobadaPor: "Pendiente: ruta de ejemplo hecha por el equipo estudiantil",
    fechaRevision: "Diciembre de 2026",
    esEjemplo: true,
  },
  {
    id: "paz-positiva",
    tema: "Paz positiva y violencia estructural",
    palabrasClave: [
      "paz positiva", "paz negativa", "violencia estructural", "galtung",
      "violencia cultural", "construccion de paz", "lederach", "paz",
    ],
    porQueElLibro:
      "Un resumen reduce a Galtung a una definición; el libro muestra cómo construye el concepto y con qué lo discute.",
    titulos: [
      {
        titulo: "Paz por medios pacíficos: paz y conflicto, desarrollo y civilización",
        autor: "Johan Galtung",
        editorial: "Gernika Gogoratuz / Bakeaz",
        capitulo: "Parte I: teoría de la paz",
        ubicacion: "Clasificación Dewey 303.66 · sala por confirmar con la biblioteca",
      },
      {
        titulo: "Construyendo la paz: reconciliación sostenible en sociedades divididas",
        autor: "John Paul Lederach",
        editorial: "Gernika Gogoratuz",
        capitulo: "Capítulo sobre reconciliación",
        ubicacion: "Clasificación Dewey 303.69 · sala por confirmar con la biblioteca",
      },
    ],
    preguntaVerificacion:
      "¿La IA citó la obra de donde sale la definición, o solo la parafraseó? Busca la definición en el texto original.",
    aprobadaPor: "Pendiente: ruta de ejemplo hecha por el equipo estudiantil",
    fechaRevision: "Diciembre de 2026",
    esEjemplo: true,
  },
];
