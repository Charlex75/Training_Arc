// ESQUELETO SIN ESTILOS: estructura y textos de la portada. Las clases las pones tú.
// Los textos son provisionales: cámbialos si se te ocurre algo mejor.

const DATOS = [
  { cifra: "+8", texto: "entrenamientos imposibles" },
  { cifra: "0", texto: "pruebas científicas" },
  { cifra: "100 %", texto: "poder de la amistad" },
];

export default function Portada() {
  return (
    // ESTILO: separación vertical con py-seccion. El id lo usa el logo de la cabecera.
    <section id="inicio" aria-labelledby="titulo-portada">
      {/* ESTILO: contenedor con ancho máximo y px-margen.
          Rejilla: una columna en móvil y dos desde md (texto | imagen) */}
      <div>
        {/* Columna de texto. ESTILO: aquí va bien tu animación de entrada (bonus) */}
        <div>
          {/* Antetítulo pequeño. ESTILO: letra pequeña, mayúsculas, color de acento */}
          <p>Temporada 1 · Episodio 1</p>

          {/* ESTILO: el título más grande de la página; crece con md: y lg: */}
          <h1 id="titulo-portada">Tu arco de entrenamiento empieza hoy</h1>

          <p>
            Entrenamientos que no deberían funcionar, pero funcionan. Porque esto es anime y aquí la
            física es opcional.
          </p>

          {/* Llamadas a la acción. ESTILO: en fila con flex y flex-wrap para que bajen en móvil.
              Son enlaces con aspecto de botón: mínimo 44 px de alto */}
          <div>
            <a href="#entrenamientos">Ver entrenamientos</a>
            <a href="#planes">Elegir plan</a>
          </div>

          {/* Cifras. ESTILO: las tres en fila (flex o grid-cols-3) */}
          <dl>
            {DATOS.map((dato) => (
              // ESTILO: dt y dd en orden inverso visual: la cifra grande encima.
              // Pista: flex flex-col-reverse en este div
              <div key={dato.texto}>
                <dt>{dato.texto}</dt>
                <dd>{dato.cifra}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Columna de la imagen. Cuando tengas una imagen generada, cambia este bloque por:
            <img src={tuImagen} alt="Descripción de lo que se ve" />
            ESTILO: proporción fija (aspect-*), object-cover y bordes de viñeta manga */}
        <div aria-hidden="true">
          <p>¡DOOON!</p>
        </div>
      </div>
    </section>
  );
}
