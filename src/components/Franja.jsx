// Franja de color a todo el ancho para una sección.
// Las secciones van alternando la paleta azul y la verde (ver App.jsx).
// Contraste medido de todo el texto que va encima: 6:1 o más en los dos temas.

function clasesDePaleta(paleta) {
  switch (paleta) {
    case "verde":
      return "bg-verde-100 dark:bg-verde-oscuro";
    case "azul":
      return "bg-azul-100 dark:bg-azul-oscuro";
    default:
      return "";
  }
}

export default function Franja({ paleta, children }) {
  return <div className={clasesDePaleta(paleta)}>{children}</div>;
}
