// ⚠️ LISTA PROVISIONAL para poder maquetar la ruleta.
// Sustitúyela por tu lista definitiva manteniendo los mismos campos:
//   id          texto único, sin espacios (se usa como key)
//   nombre      nombre del entrenamiento
//   descripcion una o dos frases
//   personaje   quién lo hace (puede ser "" si es un tropo general)
//   serie       anime o videojuego de origen
//   tipo        "canon" | "running-gag" | "tropo"
//   dificultad  número del 1 al 5
//   imagen      (opcional) ruta importada de la imagen y su texto alternativo en "alt"
//
// Funciona con cualquier cantidad, pero entre 8 y 10 es lo que mejor queda en la ruleta.

export const ENTRENAMIENTOS = [
  {
    id: "larvitar",
    nombre: "Sentadillas con Larvitar",
    descripcion: "72 kg de Pokémon roca en brazos, con los brazos estirados y sonriendo.",
    personaje: "Ash Ketchum",
    serie: "Pokémon",
    tipo: "running-gag",
    dificultad: 4,
  },
  {
    id: "mantis",
    nombre: "Shadowboxing contra una mantis",
    descripcion: "Tu rival mide lo mismo que tú, tiene guadañas y solo existe en tu cabeza.",
    personaje: "Baki Hanma",
    serie: "Baki",
    tipo: "canon",
    dificultad: 5,
  },
  {
    id: "columna-aceite",
    nombre: "Escalada en columna untada de aceite",
    descripcion: "Sin cuerdas, sin agarre y con la única ayuda de saber respirar bien.",
    personaje: "Joseph Joestar",
    serie: "JoJo's Bizarre Adventure",
    tipo: "canon",
    dificultad: 5,
  },
  {
    id: "tostada",
    nombre: "Sprint con tostada en la boca",
    descripcion: "Llegas tarde a clase. Corre, no sueltes la tostada y prepárate para chocar con alguien.",
    personaje: "",
    serie: "Anime escolar",
    tipo: "tropo",
    dificultad: 2,
  },
  {
    id: "impactrueno",
    nombre: "Resistencia eléctrica",
    descripcion: "Un impactrueno al día, el pelo de punta durante tres segundos y como nuevo.",
    personaje: "Ash Ketchum",
    serie: "Pokémon",
    tipo: "running-gag",
    dificultad: 3,
  },
  {
    id: "pesas-tobillos",
    nombre: "Pesas de tobillo con cráter",
    descripcion: "Llévalas siempre. Al soltarlas, el suelo tiene que hundirse.",
    personaje: "Rock Lee",
    serie: "Naruto",
    tipo: "canon",
    dificultad: 4,
  },
  {
    id: "pose-jojo",
    nombre: "Estiramientos en pose JoJo",
    descripcion: "Aguanta 60 segundos en una postura que la anatomía humana no contempla.",
    personaje: "",
    serie: "JoJo's Bizarre Adventure",
    tipo: "tropo",
    dificultad: 3,
  },
  {
    id: "zoro",
    nombre: "Orientación avanzada",
    descripcion: "Objetivo: llegar al gimnasio. Tienes tres espadas y ningún sentido de la orientación.",
    personaje: "Roronoa Zoro",
    serie: "One Piece",
    tipo: "running-gag",
    dificultad: 5,
  },
  {
    id: "dedos-cronos",
    nombre: "Apertura de dedos titánicos",
    descripcion:
      "Un titán te aprieta en su puño. Ábrele los dedos a pura fuerza de voluntad y bíceps.",
    personaje: "Kratos",
    serie: "God of War III",
    tipo: "canon",
    dificultad: 5,
  },
];

// Texto visible de cada tipo
export const TIPOS = {
  canon: "Canon",
  "running-gag": "Running gag",
  tropo: "Tropo",
};
