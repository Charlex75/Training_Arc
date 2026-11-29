// Planes de precio. Los textos son provisionales: cámbialos a tu gusto.
//   id          texto único (se usa como key)
//   nombre      nombre del plan
//   precio      euros al mes (número)
//   lema        frase corta debajo del nombre
//   destacado   true solo en UNO: el plan recomendado
//   ventajas    lista de { texto, incluido }; las no incluidas se ven tachadas

export const PLANES = [
  {
    id: "relleno",
    nombre: "Relleno",
    precio: 9,
    lema: "Para quien entrena entre episodio y episodio.",
    destacado: false,
    ventajas: [
      { texto: "3 entrenamientos absurdos a la semana", incluido: true },
      { texto: "Acceso a la sala de pesas normales", incluido: true },
      { texto: "Entrenador con monólogo motivacional", incluido: false },
      { texto: "Música épica al levantarte tras caer", incluido: false },
    ],
  },
  {
    id: "arco-completo",
    nombre: "Arco completo",
    precio: 29,
    lema: "Del primer golpe a la transformación final.",
    destacado: true,
    ventajas: [
      { texto: "Todos los entrenamientos de la ruleta", incluido: true },
      { texto: "Acceso a la sala de pesas normales", incluido: true },
      { texto: "Entrenador con monólogo motivacional", incluido: true },
      { texto: "Música épica al levantarte tras caer", incluido: false },
    ],
  },
  {
    id: "temporada-final",
    nombre: "Temporada final",
    precio: 59,
    lema: "Para quien ya ha superado su límite tres veces.",
    destacado: false,
    ventajas: [
      { texto: "Todos los entrenamientos de la ruleta", incluido: true },
      { texto: "Acceso a la sala de gravedad aumentada", incluido: true },
      { texto: "Entrenador con monólogo motivacional", incluido: true },
      { texto: "Música épica al levantarte tras caer", incluido: true },
    ],
  },
];
