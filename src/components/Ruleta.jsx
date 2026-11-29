import { useRef, useState } from "react";
import Contenedor from "./Contenedor";
import { ENTRENAMIENTOS } from "../datos/entrenamientos";

// ==========================================
// CONFIGURACIÓN DE LA RULETA
// ==========================================

const TOTAL = ENTRENAMIENTOS.length;
const ANGULO = 360 / TOTAL;
const UMBRAL_DESLIZAR = 50;

// Módulo que funciona también con negativos
const modulo = (n) => ((n % TOTAL) + TOTAL) % TOTAL;

export default function Ruleta() {
  const [giro, setGiro] = useState(0);

  const activa = modulo(giro);
  const actual = ENTRENAMIENTOS[activa];

  // ========================================
  // NAVEGACIÓN
  // ========================================

  const anterior = () => setGiro((g) => g - 1);
  const siguiente = () => setGiro((g) => g + 1);

  // Ir a una tarjeta por el camino más corto
  const irA = (indice) =>
    setGiro((g) => {
      let pasos = indice - modulo(g);

      if (pasos > TOTAL / 2) pasos -= TOTAL;
      if (pasos < -TOTAL / 2) pasos += TOTAL;

      return g + pasos;
    });

  // Navegación con las flechas del teclado
  const alPulsarTecla = (e) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      anterior();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      siguiente();
    }
  };

  // ========================================
  // CONTROL TÁCTIL Y ARRASTRE
  // ========================================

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

    if (Math.abs(recorrido) < UMBRAL_DESLIZAR) {
      return;
    }

    haDeslizado.current = true;

    if (recorrido < 0) {
      siguiente();
    } else {
      anterior();
    }
  };

  const alCancelar = () => {
    inicioX.current = null;
  };

  // Clic en una tarjeta lateral
  const alHacerClic = (indice) => {
    if (haDeslizado.current) return;

    if (indice !== activa) {
      irA(indice);
    }
  };

  return (
    // ======================================
    // SECCIÓN PRINCIPAL
    // (el fondo verde lo pone la Franja de App.jsx)
    // ======================================

    <section
      id="entrenamientos"
      aria-labelledby="titulo-entrenamientos"
      className="
        scroll-mt-20
        overflow-hidden
        py-seccion
      "
    >
      <Contenedor>
        {/* CABECERA DE LA SECCIÓN */}

        <div className="mb-10 text-center">
          <p
            className="
              mb-3
              text-xs font-semibold
              uppercase tracking-widest
              text-acento-700
              dark:text-verde-luminoso
            "
          >
            Selección de entrenamiento
          </p>

          <h2
            id="titulo-entrenamientos"
            className="
              text-3xl
              text-tinta
              dark:text-tinta-oscura
              md:text-4xl
              lg:text-5xl
            "
          >
            Entrenamientos
          </h2>

          <p
            className="
              mx-auto mt-4
              max-w-prose
              text-base leading-relaxed
              text-tinta
              dark:text-tinta-oscura
            "
          >
            Gira la ruleta y elige tu arco.
            Ninguno está avalado por la ciencia.
          </p>
        </div>

        {/* ==================================
            REGIÓN DEL CARRUSEL
        ================================== */}

        <div
          role="region"
          aria-roledescription="carrusel"
          aria-label="Ruleta de entrenamientos"
          onKeyDown={alPulsarTecla}
        >
          {/* ESCENA 3D
              Radio con 11 tarjetas ≈ ancho de la tarjeta × 1.7
              (w-60 = 240 px → 410 px; w-64 = 256 px → 435 px) */}

          <div
            className="
              relative
              h-[27rem]
              perspective-[1200px]
              [--radio:410px]
              touch-pan-y
              select-none
              md:h-[30rem]
              md:[--radio:435px]
            "
            onPointerDown={alEmpezar}
            onPointerUp={alTerminar}
            onPointerCancel={alCancelar}
            onPointerLeave={alCancelar}
          >
            {/* ANILLO GIRATORIO */}

            <div
              className="
                relative size-full
                transform-3d
                transition-transform
                duration-700 ease-out
                motion-reduce:transition-none
              "
              style={{
                transform: `translateZ(calc(var(--radio) * -1)) rotateY(${-giro * ANGULO}deg)`,
              }}
            >
              {ENTRENAMIENTOS.map(
                (entrenamiento, indice) => {
                  const esActiva = indice === activa;

                  return (
                    // TARJETA 3D
                    <article
                      key={entrenamiento.id}
                      data-activa={esActiva}
                      aria-roledescription="entrenamiento"
                      aria-label={`${indice + 1} de ${TOTAL}`}
                      aria-hidden={!esActiva}
                      onClick={() =>
                        alHacerClic(indice)
                      }
                      className="
                        absolute inset-0 m-auto
                        flex h-80 w-60 flex-col
                        overflow-hidden
                        backface-hidden
                        cursor-pointer
                        rounded-vineta
                        border-4 border-slate-950
                        bg-superficie
                        p-4
                        text-tinta
                        shadow-[6px_6px_0_0_#0f172a]
                        transition-opacity
                        duration-300
                        data-[activa=false]:opacity-50
                        dark:border-azul-luminoso
                        dark:bg-superficie-oscura
                        dark:text-tinta-oscura
                        dark:shadow-[6px_6px_0_0_#7bbace]
                        md:h-88 md:w-64
                      "
                      style={{
                        transform: `rotateY(${indice * ANGULO}deg) translateZ(var(--radio))`,
                      }}
                    >
                      <Tarjeta
                        entrenamiento={entrenamiento}
                      />
                    </article>
                  );
                }
              )}
            </div>
          </div>

          {/* ==================================
              CONTROLES
          ================================== */}

          <div
            className="
              mt-6 flex
              items-center justify-center
              gap-3
              sm:gap-5
            "
          >
            {/* FLECHA ANTERIOR */}

            <button
              type="button"
              onClick={anterior}
              aria-label="Entrenamiento anterior"
              className="
                grid size-11 shrink-0
                place-items-center
                rounded-boton
                border-2 border-acento-700
                bg-superficie
                text-acento-700
                transition-colors
                hover:bg-verde-200
                dark:border-verde-luminoso
                dark:bg-superficie-oscura
                dark:text-verde-luminoso
                dark:hover:bg-azul-oscuro
              "
            >
              <IconoFlecha direccion="izquierda" />
            </button>

            {/* INDICADORES DE TARJETAS */}

            <ul
              className="
                flex flex-wrap
                items-center justify-center
                gap-2
              "
            >
              {ENTRENAMIENTOS.map(
                (entrenamiento, indice) => (
                  <li key={entrenamiento.id}>
                    <button
                      type="button"
                      onClick={() => irA(indice)}
                      aria-label={`Ir a ${entrenamiento.nombre}`}
                      aria-current={indice === activa}
                      className="
                        h-3 w-3
                        rounded-full
                        bg-azul-300
                        transition-all
                        duration-300
                        hover:bg-acento-600
                        aria-[current=true]:w-7
                        aria-[current=true]:rounded-boton
                        aria-[current=true]:bg-acento-700
                        dark:bg-azul-700
                        dark:hover:bg-verde-400
                        dark:aria-[current=true]:bg-verde-luminoso
                        motion-reduce:transition-none
                      "
                    />
                  </li>
                )
              )}
            </ul>

            {/* FLECHA SIGUIENTE */}

            <button
              type="button"
              onClick={siguiente}
              aria-label="Entrenamiento siguiente"
              className="
                grid size-11 shrink-0
                place-items-center
                rounded-boton
                border-2 border-acento-700
                bg-superficie
                text-acento-700
                transition-colors
                hover:bg-verde-200
                dark:border-verde-luminoso
                dark:bg-superficie-oscura
                dark:text-verde-luminoso
                dark:hover:bg-azul-oscuro
              "
            >
              <IconoFlecha direccion="derecha" />
            </button>
          </div>

          {/* ANUNCIO PARA LECTORES DE PANTALLA */}

          <p aria-live="polite" className="sr-only">
            Entrenamiento {activa + 1} de {TOTAL}:{" "}
            {actual.nombre}
          </p>
        </div>
      </Contenedor>
    </section>
  );
}

// PENDIENTE (con la lista definitiva):
// - Revisar el tamaño del texto en las tarjetas con descripciones largas.
// - Ajustar el tamaño de la tarjeta (se sentía pequeña) y, con él, la altura
//   de la escena y el --radio (≈ ancho de la tarjeta × 1.7 con 11 tarjetas).
// (Borrar este comentario al terminarlo.)

// ==========================================
// CONTENIDO DE LAS TARJETAS
// ==========================================

function Tarjeta({ entrenamiento }) {
  const {
    nombre,
    categoria,
    descripcion,
    entrenador,
    rol,
    serie,
  } = entrenamiento;

  return (
    <>
      {/* Etiqueta de la categoría */}

      <p
        className="
          mb-3 w-fit
          rounded-vineta
          border border-slate-900
          bg-azul-200
          px-2 py-1
          text-xs font-semibold
          text-slate-950
          dark:border-transparent
          dark:bg-azul-oscuro
          dark:text-tinta-oscura
        "
      >
        {categoria}
      </p>

      {/* Nombre */}

      <h3
        className="
          mb-3
          font-etiqueta
          text-base leading-snug
          md:text-lg
        "
      >
        {nombre}
      </h3>

      {/* Descripción */}

      <p
        className="
          text-sm leading-relaxed
          text-tinta
          dark:text-tinta-oscura
        "
      >
        {descripcion}
      </p>

      {/* Pie de tarjeta: quién lo imparte y de dónde sale */}

      <footer
        className="
          mt-auto
          border-t border-azul-300
          pt-3
          dark:border-azul-oscuro
        "
      >
        <p className="text-xs leading-relaxed">
          {rol}: {entrenador}
        </p>

        <p className="mt-1 text-xs leading-relaxed">
          <cite>{serie}</cite>
        </p>
      </footer>
    </>
  );
}

// ==========================================
// ICONOS DE NAVEGACIÓN
// ==========================================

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
      <path
        d={
          direccion === "izquierda"
            ? "M15 18l-6-6 6-6"
            : "M9 6l6 6-6 6"
        }
      />
    </svg>
  );
}
