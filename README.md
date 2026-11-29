# Arco de Entrenamiento

Misión M5 · Tailwind CSS v4 — Web Development I.

Landing page de un gimnasio ficticio especializado en los entrenamientos más absurdos del anime y los videojuegos: sentadillas con un Larvitar de 72 kg, suplex a una locomotora o escalada en un pilar untado de aceite. Ejercicios que no deberían funcionar, pero funcionan porque es ficción y aquí la física es opcional.

La idea salió de algo real: por mi cumpleaños me regalaban una suscripción anual a un gimnasio. Quería hacer algo de gimnasios, y lo más divertido que se me ocurrió fue reunir los «arcos de entrenamiento» imposibles de las series y juegos que conozco.

## Cómo probarlo

```bash
npm install
npm run dev
```

## Qué hace

- **Cabecera fija** con navegación, menú desplegable en móvil (se cierra con Escape o al elegir un enlace) y botón de **modo claro u oscuro**. El tema se guarda y se aplica antes de que cargue React, para que no haya un destello claro al recargar.
- **Portada** con animación de entrada y una viñeta manga con la onomatopeya «¡DOOON!», que entra con un golpe (bonus de animación).
- **Ruleta 3D de entrenamientos**:
  - las tarjetas están colocadas en cilindro y la ruleta gira para traer al frente la elegida;
  - se maneja con flechas, con las flechas del teclado, deslizando con el dedo, con los puntos o haciendo clic en una tarjeta lateral;
  - con «reducir movimiento» activado cambia sin animarse, y un lector de pantalla anuncia cada cambio.
- **Planes de precio** en rejilla, con el plan destacado marcado con un sello de texto y no solo con color.
- **Pie de contacto** con llamada a la acción final y datos de contacto ficticios.
- Las secciones alternan **franjas azules y verdes** en los dos temas.

## Sistema de diseño

Todo está en `src/index.css`, sin `tailwind.config.js`:

- **`@theme`**:
  - tres paletas (`acento`, `azul`, `verde`) y colores con nombre propio para cada tema (`papel`, `tinta`, `superficie` y sus versiones oscuras);
  - tres fuentes: `font-titulo` (Hoshiko Satsuki) para los títulos principales, `font-etiqueta` (Neuropol) para los títulos de las tarjetas y `font-texto` para el texto normal;
  - espaciados con `clamp()` (`margen`, `seccion`), radios y las animaciones `entrada` y `golpe` con sus `@keyframes`.
- **`@custom-variant dark`** para activar el modo oscuro con la clase `dark` en `<html>`.
- **`@layer base`** para el fondo, los títulos y un foco visible con teclado en toda la página.
- **Contraste**: todas las combinaciones de texto, iconos y foco están medidas con la fórmula de WCAG y aprueban AA en los dos temas.

## Estructura

```
src/
├── main.jsx
├── App.jsx                 → orden de las secciones y franjas de color
├── index.css               → @theme, modo oscuro, fuentes y capa base
├── hooks/useTema.js        → tema claro u oscuro, guardado en localStorage
├── datos/                  → navegacion.js, entrenamientos.js, planes.js
├── fonts/                  → Hoshiko Satsuki y Neuropol
└── components/
    ├── Cabecera.jsx        → navegación, menú móvil y botón de tema
    ├── Portada.jsx
    ├── Ruleta.jsx          → ruleta 3D de entrenamientos
    ├── Planes.jsx
    ├── Pie.jsx             → contacto
    ├── Contenedor.jsx      → ancho máximo y margen lateral, reutilizado en todas las secciones
    └── Franja.jsx          → fondo azul o verde de cada sección
```

## Uso de IA

He usado **Claude Code** durante toda la misión, con el método de siempre: Claude dividió el desarrollo en fases, me daba las instrucciones de cada una y revisaba lo que yo hacía. Esta vez, sin embargo, **Claude ha participado más que en las misiones anteriores**, porque cambiamos el reparto. En esta misión casi toda la nota está en el CSS, así que decidí hacerlo yo entero:

> «Creo que para esta la de que tu me hagas el css va a ser que no.»

A cambio, la parte de JavaScript y el montaje del proyecto los hizo Claude.

**La idea y las decisiones son mías:**
- el tema del gimnasio, primero solo con anime y después ampliado a videojuegos;
- la lista de entrenamientos con sus nombres, descripciones y entrenadores;
- la paleta de colores y las fuentes;
- las franjas que alternan azul y verde;
- quitar la sección de preguntas frecuentes porque hacía la página demasiado de plantilla;
- dejar las tarjetas sin imágenes.

**Qué hice yo:**
- **Todo el estilo con Tailwind**: el `@theme` con los colores, fuentes, espaciados y radios; el modo oscuro; las animaciones del bonus; el componente `Contenedor`; y todas las clases de la cabecera, la portada, la ruleta, los planes y el pie, con el responsive, Flexbox, Grid y las variantes `dark:`.
- **El contenido de los entrenamientos.**

**Qué hizo Claude directamente:**
- **Montar el proyecto**: Vite, React, Tailwind v4 con su plugin, oxlint y el `index.html`.
- **La estructura HTML, sin clases**, con comentarios de lo que me tocaba estilar en cada sitio, y **la lógica en JavaScript**. Todo bajo instruciones mias.
- **Correcciones sobre mi CSS**.
- **Este README**, a partir de lo que ocurrió en el proceso.

**Cómo usé las revisiones**: al terminar cada fase, Claude me revisaba el código y me señalaba fallos:
- CSS fuera de `@layer base`;
- colores sin contraste suficiente;
- un componente `Boton` que había copiado de un proyecto anterior y no se usaba;
- un botón que había convertido en un `<p>`, que se veía pulsable pero no se podía usar ni alcanzar con el teclado.

**Verificación:**
- Claude midió el contraste de cada combinación de colores con la fórmula de WCAG.
- Probó en el navegador el tema, el menú, la ruleta (botones, teclado, deslizamiento y puntos) y que no hubiera enlaces rotos ni scroll horizontal a 360 px.
- Pasó `npm run lint` y `npm run build`.

## Autopsia

1. **La idea: un gimnasio de entrenamientos imposibles.** En una landing la temática decide casi todo el diseño, y la rúbrica pide que no parezca una plantilla. Partí de algo real (me regalaban un gimnasio por mi cumpleaños) y le di la vuelta con los «arcos de entrenamiento» del anime. Descarté una landing de producto genérico, porque habría parecido una plantilla. Descarté también entregar una plantilla descargada como broma, porque la corrección la hace una IA que lee el código y lo habría tomado por código ajeno. A mitad del desarrollo amplié la temática a videojuegos, porque varios de los mejores entrenamientos venían de ahí (Kratos, Sabin, Chris Redfield). El coste es que algunos textos que decían «anime» hubo que cambiarlos después.

2. **Una ruleta 3D en lugar de una rejilla de tarjetas.** Quería que los entrenamientos se vieran como una ruleta y no como una lista. Las tarjetas se colocan en cilindro con `rotateY` y `translateZ`. Esos `transform` van en `style`, porque dependen del número de tarjetas, mientras que la perspectiva, el radio (`--radio`) y todo el aspecto van con clases de Tailwind. Descarté una rejilla normal, que era más sencilla, porque no tenía personalidad. El coste es la complejidad:
   - el radio hay que recalcularlo al cambiar el número de entrenamientos;
   - en móvil las tarjetas laterales se salen de la pantalla (se tapan con `overflow-hidden`);
   - hace falta trabajo extra de accesibilidad para que funcione con teclado, con lector de pantalla y sin animaciones.

   Esa lógica la escribió Claude. Mi parte fue el aspecto.

3. **Quitar las imágenes y las preguntas frecuentes.** Mi plan era poner en cada tarjeta una imagen de cómo sería que una persona normal hiciera ese entrenamiento. Los grandes modelos de generación de imágenes no permiten usar personajes o elementos con copyright, y el modelo que tengo en local mezclaba demasiado los elementos de la escena, así que descarté las imágenes. También quité la sección de preguntas frecuentes, porque es la típica sección de plantilla. El coste es que las tarjetas son solo texto, y todo el peso visual recae en el estilo manga: bordes gruesos, sombras duras y las fuentes.

## Créditos

- Fuentes **Hoshiko Satsuki** y **Neuropol**, descargadas de [dafont.com](https://www.dafont.com) con licencia de uso libre.
- Gimnasio ficticio con fines académicos. Los personajes, series y videojuegos mencionados pertenecen a sus autores.
