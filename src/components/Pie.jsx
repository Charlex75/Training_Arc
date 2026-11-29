import Contenedor from "./Contenedor";

// ESQUELETO SIN ESTILOS: las clases las pones tú (busca los "ESTILO:").
// Todos los datos de contacto son de broma. El dominio .test está reservado:
// nunca será una dirección real, así que no se le escribe a nadie por error.

const CORREO = "inscripciones@arco-entrenamiento.test";

export default function Pie() {
  return (
    // ESTILO: py-seccion y scroll-mt-20 (el menú y los botones de los planes llevan aquí)
    <footer id="contacto" aria-labelledby="titulo-contacto">
      <Contenedor>
        {/* LLAMADA FINAL. ESTILO: el bloque más llamativo del pie: viñeta grande,
            centrada, con sombra dura y el título enorme (es la última impresión) */}
        <div>
          <h2 id="titulo-contacto">¿Listo para tu arco?</h2>
          <p>
            Escríbenos y te asignamos entrenador. Si no contestamos en 24 horas, estamos en un
            flashback.
          </p>
          {/* ESTILO: enlace con aspecto de botón, como el principal de la portada */}
          <a href={`mailto:${CORREO}`}>Quiero empezar mi arco</a>
        </div>

        {/* COLUMNAS DE INFORMACIÓN. ESTILO: grid de 1 columna en móvil, 3 desde md */}
        <div>
          {/* Marca */}
          <div>
            <p>Arco de Entrenamiento</p>
            <p>Entrenamientos que no deberían funcionar, pero funcionan.</p>
          </div>

          {/* Contacto. <address> es la etiqueta semántica para los datos de contacto */}
          <div>
            <h3>Contacto</h3>
            <address>
              <p>Cascada de Entrenamiento, s/n</p>
              <p>Monte de los Ermitaños, Dimensión 7</p>
              <p>
                <a href={`mailto:${CORREO}`}>{CORREO}</a>
              </p>
              <p>Teléfono: grita tu ataque especial bien fuerte</p>
            </address>
          </div>

          {/* Horario. <dl>: pares de «cuándo» y «qué» */}
          <div>
            <h3>Horario</h3>
            <dl>
              <div>
                <dt>Lunes a viernes</dt>
                <dd>De 6:00 al final del episodio</dd>
              </div>
              <div>
                <dt>Sábados</dt>
                <dd>Arco de torneo</dd>
              </div>
              <div>
                <dt>Domingos</dt>
                <dd>Cerrado por capítulo de relleno</dd>
              </div>
            </dl>
          </div>
        </div>

        {/* LÍNEA FINAL. ESTILO: borde superior, texto pequeño; en móvil en columna y
            desde md en fila con justify-between */}
        <div>
          <p>
            © 2026 Arco de Entrenamiento · Gimnasio ficticio, proyecto académico. Los personajes y
            las series pertenecen a sus autores.
          </p>
          <a href="#inicio">Volver arriba ↑</a>
        </div>
      </Contenedor>
    </footer>
  );
}
