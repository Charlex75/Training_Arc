// Entrenamientos de la ruleta.
//   id          texto único, sin espacios ni tildes (se usa como key)
//   nombre      nombre del entrenamiento
//   categoria   grupo muscular o disciplina (sale como etiqueta)
//   descripcion una o dos frases
//   entrenador  quién lo imparte
//   rol         (opcional) "Entrenadora" si hace falta; por defecto "Entrenador"
//   serie       anime o videojuego de origen

const LISTA = [
  {
    id: "larvitar",
    nombre: "Sentadillas con Larvitar",
    categoria: "Fuerza",
    descripcion:
      "Trabaja el tren inferior con 72 kg de Pokémon. No incluye Poké Ball para facilitar el transporte.",
    entrenador: "Ash Ketchum",
    serie: "Pokémon",
  },
  {
    id: "kratos",
    nombre: "Aperturas titánicas",
    categoria: "Pecho y hombros",
    descripcion:
      "Separa los dedos de un titán que intenta aplastarte. La resistencia aumenta según su nivel de cabreo.",
    entrenador: "Kratos",
    serie: "God of War III",
  },
  {
    id: "mantis",
    nombre: "Shadowboxing entomológico",
    categoria: "Combate",
    descripcion:
      "Enfréntate a una mantis religiosa imaginaria de 100 kg. Las lesiones también deberían ser imaginarias.",
    entrenador: "Baki Hanma",
    serie: "Baki",
  },
  {
    id: "helicoptero",
    nombre: "Jalón de helicóptero",
    categoria: "Espalda",
    descripcion: "Sustituimos la máquina de poleas por un helicóptero en pleno despegue.",
    entrenador: "Biscuit Oliva",
    serie: "Baki",
  },
  {
    id: "garp",
    nombre: "Boxeo naval",
    categoria: "Combate",
    descripcion:
      "Golpea el casco de un buque de guerra hasta abollar el acero. Prohibido utilizar haki.",
    entrenador: "Monkey D. Garp",
    serie: "One Piece",
  },
  {
    id: "roca",
    nombre: "Boxeo geológico",
    categoria: "Fuerza",
    descripcion:
      "Desplaza rocas volcánicas mediante puñetazos. Los sacos convencionales son para principiantes.",
    entrenador: "Chris Redfield",
    serie: "Resident Evil 5",
  },
  {
    id: "raiden",
    nombre: "Judo antitanques",
    categoria: "Fuerza explosiva",
    descripcion: "Aprende a proyectar armamento militar bípedo de varias toneladas.",
    entrenador: "Raiden",
    serie: "Metal Gear Rising: Revengeance",
  },
  {
    id: "sabin",
    nombre: "Suplex ferroviario",
    categoria: "Lucha libre",
    descripcion:
      "Perfecciona tu técnica de proyección utilizando locomotoras. También aceptamos trenes fantasma.",
    entrenador: "Sabin",
    serie: "Final Fantasy VI",
  },
  {
    id: "pilar",
    nombre: "Escalada lubricada",
    categoria: "Escalada",
    descripcion:
      "Escala un pilar de 24 metros completamente cubierto de aceite. Magnesio no permitido.",
    entrenador: "Lisa Lisa",
    rol: "Entrenadora",
    serie: "JoJo's Bizarre Adventure",
  },
  {
    id: "pickle",
    nombre: "Grappling jurásico",
    categoria: "Combate",
    descripcion:
      "Lucha cuerpo a cuerpo contra dinosaurios. Tu compañero de entrenamiento también puede ser tu desayuno.",
    entrenador: "Pickle",
    serie: "Baki",
  },
  {
    id: "tortuga",
    nombre: "Lanzamiento olímpico de tortuga",
    categoria: "Fuerza rotacional",
    descripcion: "Agarra una tortuga gigante por la cola, gira y lánzala lo más lejos posible.",
    entrenador: "Mario",
    serie: "Super Mario 64",
  },
];

// "Entrenador" por defecto si la entrada no indica otro rol
export const ENTRENAMIENTOS = LISTA.map((e) => ({ ...e, rol: e.rol ?? "Entrenador" }));
