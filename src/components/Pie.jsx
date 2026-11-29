import Contenedor from "./Contenedor";

// Datos ficticios para el proyecto académico.
// El dominio .test no permite enviar correos reales.
const CORREO = "inscripciones@arco-entrenamiento.test";

export default function Pie() {
  return (
    <footer
      id="contacto"
      aria-labelledby="titulo-contacto"
      className="
        scroll-mt-20
        py-seccion
        text-tinta
        dark:text-tinta-oscura
      "
    >
      <Contenedor>
        {/* ==================================
            LLAMADA FINAL
        ================================== */}

        <div
          className="
            mx-auto mb-16
            max-w-4xl
            rounded-vineta
            border-4 border-slate-950
            bg-superficie
            px-6 py-12
            text-center
            shadow-[8px_8px_0_0_#0f172a]

            dark:border-azul-luminoso
            dark:bg-superficie-oscura
            dark:shadow-[8px_8px_0_0_#7bbace]

            md:px-12 md:py-16
          "
        >
          {/* Antetítulo */}
          <p
            className="
              mb-4
              text-xs font-semibold
              uppercase tracking-widest
              text-acento-700
              dark:text-verde-luminoso
            "
          >
            El siguiente episodio depende de ti
          </p>

          {/* Título */}
          <h2
            id="titulo-contacto"
            className="
              text-4xl leading-tight
              text-tinta
              dark:text-tinta-oscura
              md:text-5xl
              lg:text-6xl
            "
          >
            ¿Listo para tu arco?
          </h2>

          {/* Descripción */}
          <p
            className="
              mx-auto mt-6
              max-w-prose
              text-base leading-relaxed
              text-tinta
              dark:text-tinta-oscura
              md:text-lg
            "
          >
            Escríbenos y te asignamos entrenador.
            Si no contestamos en 24 horas,
            estamos en un flashback.
          </p>

          {/* Botón principal */}
          <a
            href={`mailto:${CORREO}`}
            className="
              mt-8
              inline-flex min-h-11
              items-center justify-center
              rounded-boton
              bg-acento-700
              px-6 py-3
              font-semibold text-white
              transition-colors
              hover:bg-azul-700

              dark:bg-verde-luminoso
              dark:text-papel-oscuro
              dark:hover:bg-verde-300
            "
          >
            Quiero empezar mi arco
          </a>
        </div>

        {/* ==================================
            COLUMNAS DE INFORMACIÓN
        ================================== */}

        <div
          className="
            grid grid-cols-1 gap-10
            md:grid-cols-3
            md:gap-8
          "
        >
          {/* MARCA */}
          <div>
            <p
              className="
                mb-4
                font-titulo
                text-2xl leading-tight
                text-acento-700
                dark:text-verde-luminoso
              "
            >
              Arco de Entrenamiento
            </p>

            <p
              className="
                max-w-xs
                text-sm leading-relaxed
                text-tinta
                dark:text-tinta-oscura
              "
            >
              Entrenamientos que no deberían
              funcionar, pero funcionan.
            </p>
          </div>

          {/* CONTACTO */}
          <div>
            <h3
              className="
                mb-4
                font-etiqueta
                text-lg
                text-tinta
                dark:text-tinta-oscura
              "
            >
              Contacto
            </h3>

            <address
              className="
                space-y-3
                text-sm not-italic
                leading-relaxed
              "
            >
              <p>Cascada de Entrenamiento, s/n</p>

              <p>
                Monte de los Ermitaños,
                Dimensión 7
              </p>

              <p>
                <a
                  href={`mailto:${CORREO}`}
                  className="
                    break-all
                    font-medium
                    text-acento-700
                    underline underline-offset-4
                    transition-colors
                    hover:text-azul-700
                    dark:text-verde-luminoso
                    dark:hover:text-azul-luminoso
                  "
                >
                  {CORREO}
                </a>
              </p>

              <p>
                Teléfono: grita tu ataque especial
                bien fuerte
              </p>
            </address>
          </div>

          {/* HORARIO */}
          <div>
            <h3
              className="
                mb-4
                font-etiqueta
                text-lg
                text-tinta
                dark:text-tinta-oscura
              "
            >
              Horario
            </h3>

            <dl className="space-y-4 text-sm">
              <div
                className="
                  flex flex-col gap-1
                  sm:flex-row
                  sm:justify-between
                  sm:gap-4
                  md:flex-col
                "
              >
                <dt className="font-semibold">
                  Lunes a viernes
                </dt>

                <dd className="leading-relaxed">
                  De 6:00 al final del episodio
                </dd>
              </div>

              <div
                className="
                  flex flex-col gap-1
                  sm:flex-row
                  sm:justify-between
                  sm:gap-4
                  md:flex-col
                "
              >
                <dt className="font-semibold">
                  Sábados
                </dt>

                <dd className="leading-relaxed">
                  Arco de torneo
                </dd>
              </div>

              <div
                className="
                  flex flex-col gap-1
                  sm:flex-row
                  sm:justify-between
                  sm:gap-4
                  md:flex-col
                "
              >
                <dt className="font-semibold">
                  Domingos
                </dt>

                <dd className="leading-relaxed">
                  Cerrado por capítulo de relleno
                </dd>
              </div>
            </dl>
          </div>
        </div>

        {/* ==================================
            LÍNEA FINAL
        ================================== */}

        <div
          className="
            mt-14
            flex flex-col gap-4
            border-t-2 border-verde-300
            pt-6
            text-sm
            dark:border-verde-luminoso

            md:flex-row
            md:items-center
            md:justify-between
          "
        >
          <p className="max-w-2xl leading-relaxed">
            © 2026 Arco de Entrenamiento ·
            Gimnasio ficticio, proyecto académico.
            Los personajes, series y videojuegos
            pertenecen a sus autores.
          </p>

          <a
            href="#inicio"
            className="
              shrink-0
              font-semibold
              text-acento-700
              underline underline-offset-4
              transition-colors
              hover:text-azul-700

              dark:text-verde-luminoso
              dark:hover:text-azul-luminoso
            "
          >
            Volver arriba ↑
          </a>
        </div>
      </Contenedor>
    </footer>
  );
}
