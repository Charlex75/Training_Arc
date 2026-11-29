import { useRef, useState } from "react";
import Contenedor from "./Contenedor";
import { ENTRENAMIENTOS, TIPOS } from "../datos/entrenamientos";

// ESQUELETO CON LA LÓGICA HECHA: las clases las pones tú (busca los "ESTILO:").
//
// Cómo funciona la ruleta 3D:
// - Cada tarjeta se gira (rotateY) un ángulo distinto y se empuja hacia fuera (translateZ)
//   la distancia --radio. Así quedan colocadas en círculo, como las caras de un cilindro.
// - El anillo que las contiene gira entero para traer al frente la tarjeta activa.
// - --radio es una variable CSS que defines TÚ con Tailwind, para poder cambiarla por tamaño
//   de pantalla. Los transform van en style porque dependen de cuántas tarjetas haya.

const TOTAL = ENTRENAMIENTOS.length;
const ANGULO = 360 / TOTAL;
const UMBRAL_DESLIZAR = 50; // píxeles que hay que arrastrar para que cuente como deslizar

// Módulo que también funciona con negativos: modulo(-1) === TOTAL - 1
const modulo = (n) => ((n % TOTAL) + TOTAL) % TOTAL;

export default function Ruleta() {
  // "giro" cuenta pasos acumulados (puede ser -3 o 27). Si guardáramos solo el índice,
  // al pasar de la última a la primera la ruleta daría una vuelta entera hacia atrás.
  const [giro, setGiro] = useState(0);
  const activa = modulo(giro);
  const actual = ENTRENAMIENTOS[activa];

  const anterior = () => setGiro((g) => g - 1);
  const siguiente = () => setGiro((g) => g + 1);

  // Ir a una tarjeta concreta por el camino más corto
  const irA = (indice) =>
    setGiro((g) => {
      let pasos = indice - modulo(g);
      if (pasos > TOTAL / 2) pasos -= TOTAL;
      if (pasos < -TOTAL / 2) pasos += TOTAL;
      return g + pasos;
    });

  // Flechas del teclado cuando el foco está dentro de la ruleta
  const alPulsarTecla = (e) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      anterior();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      siguiente();
    }
  };

  // Deslizar con el dedo o arrastrar con el ratón
  const inicioX = useRef(null);
  const haDeslizado = useRef(false);

  const alEmpezar = (e) => {
    inicioX.current = e.clientX;
    haDeslizado.current = false;
  };

  const alTerminar = (e) => {
    if (inicioX.current === null) return;
    const recorrido = e.clientX - inicioX.current;
    inicioX.current = null;

    if (Math.abs(recorrido) < UMBRAL_DESLIZAR) return;
    haDeslizado.current = true; // para que el clic que viene después no cuente
    if (recorrido < 0) siguiente();
    else anterior();
  };

  const alCancelar = () => {
    inicioX.current = null;
  };

  // Clic en una tarjeta lateral: la trae al frente
  const alHacerClic = (indice) => {
    if (haDeslizado.current) return;
    if (indice !== activa) irA(indice);
  };

  return (
    // ESTILO: separación de sección (py-seccion), fondo de la sección y scroll-mt-20
    <section id="entrenamientos" aria-labelledby="titulo-entrenamientos">
      <Contenedor>
        {/* Cabecera de la sección. ESTILO: centrada, título con su tamaño */}
        <div>
          <h2 id="titulo-entrenamientos">Entrenamientos</h2>
          <p>Gira la ruleta y elige tu arco. Ninguno está avalado por la ciencia.</p>
        </div>

        {/* Región de la ruleta: las flechas del teclado funcionan dentro de ella */}
        <div
          role="region"
          aria-roledescription="carrusel"
          aria-label="Ruleta de entrenamientos"
          onKeyDown={alPulsarTecla}
        >
          {/* ESCENA: la "cámara". ESTILO:
              - perspective-[1200px] (o similar): sin esto no hay efecto 3D
              - una altura fija (h-…) porque todo lo de dentro va en absolute
              - la variable del radio: [--radio:200px] md:[--radio:340px]… (pruébala)
              - touch-pan-y: deja hacer scroll vertical pero captura el deslizamiento lateral
              - select-none para que al arrastrar no se seleccione texto */}
          <div
            onPointerDown={alEmpezar}
            onPointerUp={alTerminar}
            onPointerCancel={alCancelar}
            onPointerLeave={alCancelar}
          >
            {/* ANILLO: gira entero. ESTILO:
                - relative, size-full y transform-3d (sin esto las tarjetas se aplastan)
                - transition-transform con duración y curva (duration-700 ease-out…)
                - motion-reduce:transition-none: gira, pero sin animación */}
            <div
              style={{
                transform: `translateZ(calc(var(--radio) * -1)) rotateY(${-giro * ANGULO}deg)`,
              }}
            >
              {ENTRENAMIENTOS.map((entrenamiento, indice) => {
                const esActiva = indice === activa;

                return (
                  // TARJETA. ESTILO:
                  // - absolute y centrada en el anillo (inset-0 m-auto con un ancho y alto fijos)
                  // - backface-hidden: oculta las tarjetas que quedan de espaldas
                  // - data-[activa=false]:opacity-… para apagar las laterales
                  // - el aspecto de viñeta manga: borde, fondo, sombra, dark:
                  <article
                    key={entrenamiento.id}
                    data-activa={esActiva}
                    aria-roledescription="entrenamiento"
                    aria-label={`${indice + 1} de ${TOTAL}`}
                    aria-hidden={!esActiva}
                    onClick={() => alHacerClic(indice)}
                    style={{ transform: `rotateY(${indice * ANGULO}deg) translateZ(var(--radio))` }}
                  >
                    <Tarjeta entrenamiento={entrenamiento} />
                  </article>
                );
              })}
            </div>
          </div>

          {/* CONTROLES. ESTILO: en fila y centrados; las flechas de 44 × 44 px */}
          <div>
            <button type="button" onClick={anterior} aria-label="Entrenamiento anterior">
              <IconoFlecha direccion="izquierda" />
            </button>

            {/* Puntos para saltar a uno concreto.
                ESTILO: en fila; el activo distinto con aria-[current=true]:… */}
            <ul>
              {ENTRENAMIENTOS.map((entrenamiento, indice) => (
                <li key={entrenamiento.id}>
                  <button
                    type="button"
                    onClick={() => irA(indice)}
                    aria-label={`Ir a ${entrenamiento.nombre}`}
                    aria-current={indice === activa}
                  />
                </li>
              ))}
            </ul>

            <button type="button" onClick={siguiente} aria-label="Entrenamiento siguiente">
              <IconoFlecha direccion="derecha" />
            </button>
          </div>

          {/* Anuncio para lectores de pantalla cada vez que cambia la tarjeta */}
          <p aria-live="polite" className="sr-only">
            Entrenamiento {activa + 1} de {TOTAL}: {actual.nombre}
          </p>
        </div>
      </Contenedor>
    </section>
  );
}

// PENDIENTE (cuando la lista de entrenamientos sea definitiva y estén las fotos):
// - Tamaños máximo y mínimo de las imágenes dentro de la tarjeta.
// - Revisar el tamaño del texto en las tarjetas con descripciones largas.
// - Reajustar la altura de la tarjeta, la de la escena y el --radio.
// (Borrar este comentario al terminarlo.)

// Contenido de una tarjeta
function Tarjeta({ entrenamiento }) {
  const { nombre, descripcion, personaje, serie, tipo, dificultad, imagen } = entrenamiento;

  return (
    // ESTILO: flex flex-col para colocar las partes; mt-auto en el pie para pegarlo abajo
    <>
      {/* HUECO DE LA IMAGEN: siempre ocupa su sitio, haya foto o no, para que todas las
          tarjetas midan lo mismo. Cuando añadas "imagen" a un entrenamiento, sale la foto;
          mientras tanto se ve el marcador.
          ESTILO del <figure>: proporción fija (aspect-4/3 o aspect-video), w-full, overflow-hidden
          y borde de viñeta. ESTILO del <img>: size-full object-cover */}
      <figure>
        {imagen ? (
          <img src={imagen.src} alt={imagen.alt} draggable="false" />
        ) : (
          // Marcador provisional. ESTILO: size-full, centrado (grid place-items-center),
          // fondo de tu paleta y la onomatopeya grande con font-titulo
          <div aria-hidden="true">
            <span>¡FOTO PRONTO!</span>
          </div>
        )}
      </figure>

      {/* Etiqueta del tipo. ESTILO: un color por tipo con data-[tipo=canon]:…,
          data-[tipo=running-gag]:… y data-[tipo=tropo]:… (¡cuidado con el contraste!) */}
      <p data-tipo={tipo}>{TIPOS[tipo]}</p>

      {/* Sale con font-etiqueta (Neuropol) por ser h3 */}
      <h3>{nombre}</h3>

      <p>{descripcion}</p>

      {/* Pie de la tarjeta: la "fuente" */}
      <footer>
        <p>
          {personaje && <>Entrenador: {personaje} · </>}
          <cite>{serie}</cite>
        </p>

        {/* Las estrellas se ven; el lector de pantalla lee el texto oculto */}
        <p>
          <span aria-hidden="true">
            {"★".repeat(dificultad)}
            {"☆".repeat(5 - dificultad)}
          </span>
          <span className="sr-only">Dificultad {dificultad} de 5</span>
        </p>
      </footer>
    </>
  );
}

function IconoFlecha({ direccion }) {
  return (
    <svg
      aria-hidden="true"
      className="size-6"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={direccion === "izquierda" ? "M15 18l-6-6 6-6" : "M9 6l6 6-6 6"} />
    </svg>
  );
}
