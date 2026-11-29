import { useEffect, useState } from "react";
import { ENLACES } from "../datos/navegacion";

// ESQUELETO SIN ESTILOS: toda la lógica está hecha; las clases las pones tú.
// Cada comentario "ESTILO:" marca un sitio donde te toca a ti.
export default function Cabecera({ tema, alternarTema }) {
  const [menuAbierto, setMenuAbierto] = useState(false);
  const oscuro = tema === "oscuro";

  // Cerrar el menú móvil con la tecla Escape
  useEffect(() => {
    if (!menuAbierto) return;

    const alPulsar = (e) => {
      if (e.key === "Escape") setMenuAbierto(false);
    };
    document.addEventListener("keydown", alPulsar);
    return () => document.removeEventListener("keydown", alPulsar);
  }, [menuAbierto]);

  const cerrarMenu = () => setMenuAbierto(false);

  return (
    // ESTILO: cabecera fija arriba (sticky), fondo, borde inferior, dark:
    <header>
      {/* ESTILO: fila con el logo a la izquierda y el resto a la derecha (flex) */}
      <div>
        {/* ESTILO: logo con font-titulo */}
        <a href="#inicio">Arco de Entrenamiento</a>

        {/* Navegación de escritorio. ESTILO: oculta en móvil, visible desde md */}
        <nav aria-label="Principal">
          {/* ESTILO: enlaces en fila con separación */}
          <ul>
            {ENLACES.map((enlace) => (
              <li key={enlace.href}>
                <a href={enlace.href}>{enlace.texto}</a>
              </li>
            ))}
          </ul>
        </nav>

        {/* ESTILO: los dos botones en fila */}
        <div>
          {/* Botón de tema. ESTILO: mínimo 44 × 44 px (size-11) y el icono centrado */}
          <button
            type="button"
            onClick={alternarTema}
            aria-label={oscuro ? "Activar modo claro" : "Activar modo oscuro"}
          >
            {oscuro ? <IconoSol /> : <IconoLuna />}
          </button>

          {/* Botón del menú móvil. ESTILO: visible en móvil, oculto desde md; 44 × 44 px */}
          <button
            type="button"
            onClick={() => setMenuAbierto((abierto) => !abierto)}
            aria-expanded={menuAbierto}
            aria-controls="menu-movil"
          >
            <span className="sr-only">{menuAbierto ? "Cerrar menú" : "Abrir menú"}</span>
            {menuAbierto ? <IconoCerrar /> : <IconoMenu />}
          </button>
        </div>
      </div>

      {/* Menú desplegable del móvil: solo existe cuando está abierto.
          ESTILO: oculto desde md; enlaces en columna, grandes y fáciles de pulsar */}
      {menuAbierto && (
        <nav id="menu-movil" aria-label="Principal (móvil)">
          <ul>
            {ENLACES.map((enlace) => (
              <li key={enlace.href}>
                <a href={enlace.href} onClick={cerrarMenu}>
                  {enlace.texto}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}

// Iconos en SVG. Usan currentColor, así que toman el color del texto del botón.
// ESTILO: dales tamaño con className (por ejemplo size-6) si quieres otro.
function IconoSol() {
  return (
    <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </svg>
  );
}

function IconoLuna() {
  return (
    <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
      <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
    </svg>
  );
}

function IconoMenu() {
  return (
    <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="M4 6h16M4 12h16M4 18h16" />
    </svg>
  );
}

function IconoCerrar() {
  return (
    <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}
