import Contenedor from "./Contenedor";
import { PLANES } from "../datos/planes";

// ESQUELETO SIN ESTILOS: las clases las pones tú (busca los "ESTILO:").

export default function Planes() {
  return (
    // ESTILO: py-seccion, scroll-mt-20 y el fondo de la paleta que elijas para esta sección
    <section id="planes" aria-labelledby="titulo-planes">
      <Contenedor>
        {/* Cabecera de la sección. ESTILO: centrada, como la de la ruleta */}
        <div>
          <h2 id="titulo-planes">Elige tu temporada</h2>
          <p>Sin permanencia. Si abandonas, al menos que sea con un flashback dramático.</p>
        </div>

        {/* REJILLA DE PLANES. ESTILO:
            - grid de 1 columna en móvil y 3 desde md (o lg si a 768 px se ve apretado)
            - gap-… e items-stretch (por defecto) para que las tres tarjetas midan lo mismo */}
        <ul>
          {PLANES.map((plan) => (
            <li key={plan.id}>
              <Plan plan={plan} />
            </li>
          ))}
        </ul>
      </Contenedor>
    </section>
  );
}

function Plan({ plan }) {
  const { nombre, precio, lema, destacado, ventajas } = plan;

  return (
    // TARJETA DEL PLAN. ESTILO:
    // - h-full flex flex-col: para que el botón quede abajo con mt-auto
    // - viñeta manga: borde, fondo, sombra dura, dark:
    // - el destacado distinto con data-[destacado=true]:… (borde más grueso, otro color,
    //   un poco más grande con md:scale-105…). ¡No solo con color! Ya lleva la etiqueta de texto
    <article data-destacado={destacado}>
      {/* Etiqueta del plan recomendado. ESTILO: tipo «sello», p. ej. rotada (-rotate-3) */}
      {destacado && <p>¡El más elegido!</p>}

      {/* Sale con font-etiqueta (Neuropol) por ser h3 */}
      <h3>{nombre}</h3>
      <p>{lema}</p>

      {/* PRECIO. ESTILO: la cifra muy grande y "/mes" pequeño al lado (flex items-baseline) */}
      <p>
        <span>{precio} €</span>
        <span>/mes</span>
      </p>

      {/* VENTAJAS. ESTILO: lista en columna con separación; cada li en flex con el icono.
          Las no incluidas apagadas y tachadas: data-[incluido=false]:line-through + opacidad */}
      <ul>
        {ventajas.map((ventaja) => (
          <li key={ventaja.texto} data-incluido={ventaja.incluido}>
            {ventaja.incluido ? <IconoSi /> : <IconoNo />}
            {/* El lector de pantalla no ve el tachado ni el icono: se lo decimos con texto */}
            <span className="sr-only">{ventaja.incluido ? "Incluido:" : "No incluido:"}</span>
            {ventaja.texto}
          </li>
        ))}
      </ul>

      {/* LLAMADA A LA ACCIÓN. ESTILO: enlace con aspecto de botón, ancho completo (w-full),
          mínimo 44 px; relleno en el destacado y solo borde en los demás.
          Apunta a la llamada final de la fase 6 */}
      <a href="#apuntarse">Empezar con {nombre}</a>
    </article>
  );
}

function IconoSi() {
  return (
    <svg aria-hidden="true" className="size-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12l5 5L20 7" />
    </svg>
  );
}

function IconoNo() {
  return (
    <svg aria-hidden="true" className="size-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}
