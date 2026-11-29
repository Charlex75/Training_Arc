import Contenedor from "./Contenedor";
import { ENTRENAMIENTOS } from "../datos/entrenamientos";

// La primera cifra sale de la lista: si añades o quitas entrenamientos, se actualiza sola
const DATOS = [
  { cifra: String(ENTRENAMIENTOS.length), texto: "entrenamientos imposibles" },
  { cifra: "0", texto: "pruebas científicas" },
  { cifra: "100 %", texto: "poder de la amistad" },
];

export default function Portada() {
  return (
    <section
      id="inicio"
      aria-labelledby="titulo-portada"
      className="
        scroll-mt-20
        py-seccion
      "
    >
      <Contenedor
        className="
          grid items-center gap-12
          md:grid-cols-2
          lg:gap-16
        "
      >
        {/* Columna de texto */}
        <div className="motion-safe:animate-entrada">
          {/* Antetítulo */}
          <p
            className="
              mb-5
              text-xs font-semibold
              uppercase tracking-widest
              text-acento-700
              dark:text-verde-luminoso
              sm:text-sm
            "
          >
            Temporada 1 · Episodio 1
          </p>

          {/* Título principal */}
          <h1
            id="titulo-portada"
            className="
              max-w-2xl
              text-4xl leading-tight
              text-tinta
              dark:text-tinta-oscura
              md:text-5xl
              lg:text-6xl
            "
          >
            Tu arco de entrenamiento empieza hoy
          </h1>

          {/* Descripción */}
          <p
            className="
              mt-6 max-w-prose
              text-base leading-relaxed
              text-tinta
              dark:text-tinta-oscura
              sm:text-lg
            "
          >
            Entrenamientos que no deberían funcionar,
            pero funcionan. Porque esto es anime
            (o un videojuego) y aquí la física es opcional.
          </p>

          {/* Botones de acción */}
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#entrenamientos"
              className="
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
              Ver entrenamientos
            </a>

            <a
              href="#planes"
              className="
                inline-flex min-h-11
                items-center justify-center
                rounded-boton
                border-2 border-acento-700
                px-6 py-3
                font-semibold text-acento-700
                transition-colors
                hover:bg-verde-200
                dark:border-verde-luminoso
                dark:text-verde-luminoso
                dark:hover:bg-verde-oscuro
              "
            >
              Elegir plan
            </a>
          </div>

          {/* Cifras de la portada */}
          <dl
            className="
              mt-10 grid grid-cols-3
              gap-3 border-t-2 border-azul-300
              pt-6
              dark:border-azul-oscuro
            "
          >
            {DATOS.map((dato) => (
              <div
                key={dato.texto}
                className="flex flex-col-reverse gap-2"
              >
                <dt
                  className="
                    text-xs leading-snug
                    text-tinta
                    dark:text-tinta-oscura
                    sm:text-sm
                  "
                >
                  {dato.texto}
                </dt>

                <dd
                  className="
                    font-etiqueta
                    text-2xl text-acento-700
                    dark:text-verde-luminoso
                    sm:text-3xl
                    lg:text-4xl
                  "
                >
                  {dato.cifra}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Viñeta manga provisional */}
        <div
          aria-hidden="true"
          className="
            relative isolate
            aspect-square
            overflow-hidden
            rounded-vineta
            border-4 border-slate-950
            bg-verde-200
            dark:border-azul-luminoso
            dark:bg-verde-oscuro
            sm:aspect-4/3
          "
        >
          {/* Franjas diagonales decorativas */}
          <div
            className="
              absolute inset-0
              bg-[repeating-linear-gradient(135deg,transparent_0px,transparent_18px,rgba(15,23,42,0.08)_19px,rgba(15,23,42,0.08)_21px)]
              dark:bg-[repeating-linear-gradient(135deg,transparent_0px,transparent_18px,rgba(255,255,255,0.06)_19px,rgba(255,255,255,0.06)_21px)]
            "
          />

          {/* Círculo central */}
          <div
            className="
              absolute left-1/2 top-1/2
              size-[75%]
              -translate-x-1/2 -translate-y-1/2
              rounded-full
              border-4 border-slate-950
              bg-azul-200
              dark:border-azul-luminoso
              dark:bg-azul-oscuro
            "
          />

          {/* Onomatopeya */}
          <div
            className="
              absolute inset-0
              flex items-center justify-center
              p-4
            "
          >
            <p
              className="
                motion-safe:animate-golpe
                -rotate-6
                font-titulo
                text-5xl
                text-slate-950
                dark:text-azul-luminoso
                sm:text-6xl
                lg:text-7xl
              "
            >
              ¡DOOON!
            </p>
          </div>
        </div>
      </Contenedor>
    </section>
  );
}
