import Contenedor from "./Contenedor";
import { PLANES } from "../datos/planes";

export default function Planes() {
  return (
    <section
      id="planes"
      aria-labelledby="titulo-planes"
      className="
        scroll-mt-20
        py-seccion
      "
    >
      <Contenedor>
        {/* Cabecera de la sección */}
        <div className="mb-12 text-center">
          <p
            className="
              mb-3 text-xs font-semibold
              uppercase tracking-widest
              text-acento-700
              dark:text-verde-luminoso
            "
          >
            Tu próxima transformación
          </p>

          <h2
            id="titulo-planes"
            className="
              text-3xl
              text-tinta
              dark:text-tinta-oscura
              md:text-4xl
              lg:text-5xl
            "
          >
            Elige tu temporada
          </h2>

          <p
            className="
              mx-auto mt-4 max-w-prose
              text-base leading-relaxed
              text-tinta
              dark:text-tinta-oscura
            "
          >
            Sin permanencia. Si abandonas, al menos
            que sea con un flashback dramático.
          </p>
        </div>

        {/* Rejilla de planes */}
        <ul
          className="
            grid grid-cols-1
            items-stretch gap-8
            lg:grid-cols-3
          "
        >
          {PLANES.map((plan) => (
            <li key={plan.id} className="h-full">
              <Plan plan={plan} />
            </li>
          ))}
        </ul>
      </Contenedor>
    </section>
  );
}

// ==========================================
// TARJETA DE PLAN
// ==========================================

function Plan({ plan }) {
  const {
    nombre,
    precio,
    lema,
    destacado,
    ventajas,
  } = plan;

  return (
    <article
      data-destacado={destacado}
      className="
        relative
        flex h-full flex-col
        rounded-vineta
        border-4 border-slate-950
        bg-superficie
        p-6
        text-tinta
        shadow-[6px_6px_0_0_#0f172a]

        data-[destacado=true]:border-[6px]
        data-[destacado=true]:bg-verde-100
        data-[destacado=true]:shadow-[9px_9px_0_0_#246761]

        dark:border-azul-luminoso
        dark:bg-superficie-oscura
        dark:text-tinta-oscura
        dark:shadow-[6px_6px_0_0_#7bbace]

        dark:data-[destacado=true]:border-verde-luminoso
        dark:data-[destacado=true]:bg-verde-oscuro
        dark:data-[destacado=true]:shadow-[9px_9px_0_0_#b9ead6]
      "
    >
      {/* Sello del plan destacado */}
      {destacado && (
        <p
          className="
            mb-5 w-fit
            -rotate-3
            rounded-vineta
            bg-acento-700
            px-4 py-2
            font-etiqueta
            text-xs text-white
            shadow-[3px_3px_0_0_#0f172a]
            dark:bg-verde-luminoso
            dark:text-papel-oscuro
            dark:shadow-[3px_3px_0_0_#111e27]
          "
        >
          ¡El más elegido!
        </p>
      )}

      {/* Nombre del plan */}
      <h3
        className="
          font-etiqueta
          text-2xl leading-tight
          md:text-3xl
        "
      >
        {nombre}
      </h3>

      {/* Lema */}
      <p
        className="
          mt-3 min-h-12
          text-sm leading-relaxed
          text-tinta
          dark:text-tinta-oscura
        "
      >
        {lema}
      </p>

      {/* Precio mensual */}
      <p
        className="
          mt-7 mb-7
          flex items-baseline gap-2
          border-b-2 border-azul-200
          pb-6
          dark:border-azul-oscuro
        "
      >
        <span
          className="
            font-etiqueta
            text-5xl
            text-acento-700
            dark:text-verde-luminoso
          "
        >
          {precio} €
        </span>

        <span
          className="
            text-sm
            text-tinta
            dark:text-tinta-oscura
          "
        >
          /mes
        </span>
      </p>

      {/* Ventajas del plan */}
      <ul className="mb-8 flex flex-col gap-4">
        {ventajas.map((ventaja) => (
          <li
            key={ventaja.texto}
            data-incluido={ventaja.incluido}
            className="
              flex items-start gap-2
              text-sm leading-relaxed

              text-tinta
              dark:text-tinta-oscura

              data-[incluido=false]:text-slate-600
              dark:data-[incluido=false]:text-slate-300
            "
          >
            {/* Icono */}
            <span
              className="
                mt-0.5 shrink-0
                text-acento-700
                dark:text-verde-luminoso
                data-[incluido=false]:text-slate-600
                dark:data-[incluido=false]:text-slate-300
              "
              data-incluido={ventaja.incluido}
            >
              {ventaja.incluido
                ? <IconoSi />
                : <IconoNo />}
            </span>

            {/* Estado accesible */}
            <span className="sr-only">
              {ventaja.incluido
                ? "Incluido:"
                : "No incluido:"}
            </span>

            {/* Texto de la ventaja */}
            <span
              className="
                data-[incluido=false]:line-through
              "
              data-incluido={ventaja.incluido}
            >
              {ventaja.texto}
            </span>
          </li>
        ))}
      </ul>

      {/* Botón alineado abajo: lleva al contacto del pie */}
      <a
        href="#contacto"
        className={`
          mt-auto
          inline-flex min-h-11 w-full
          items-center justify-center
          rounded-boton
          px-5 py-3
          text-center
          font-semibold
          transition-colors

          ${
            destacado
              ? `
                bg-acento-700
                text-white
                hover:bg-azul-700
                dark:bg-verde-luminoso
                dark:text-papel-oscuro
                dark:hover:bg-verde-300
              `
              : `
                border-2 border-acento-700
                text-acento-700
                hover:bg-verde-200
                dark:border-verde-luminoso
                dark:text-verde-luminoso
                dark:hover:bg-verde-oscuro
              `
          }
        `}
      >
        Empezar con {nombre}
      </a>
    </article>
  );
}

// ==========================================
// ICONOS
// ==========================================

function IconoSi() {
  return (
    <svg
      aria-hidden="true"
      className="size-5 shrink-0"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 12l5 5L20 7" />
    </svg>
  );
}

function IconoNo() {
  return (
    <svg
      aria-hidden="true"
      className="size-5 shrink-0"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
    >
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}
