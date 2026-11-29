import { useEffect, useState } from "react";
import { ENLACES } from "../datos/navegacion";

export default function Cabecera({ tema, alternarTema }) {
  const [menuAbierto, setMenuAbierto] = useState(false);
  const oscuro = tema === "oscuro";

  // Cerrar el menú móvil con Escape
  useEffect(() => {
    if (!menuAbierto) return;

    const alPulsar = (e) => {
      if (e.key === "Escape") {
        setMenuAbierto(false);
      }
    };

    document.addEventListener("keydown", alPulsar);

    return () => {
      document.removeEventListener("keydown", alPulsar);
    };
  }, [menuAbierto]);

  const cerrarMenu = () => setMenuAbierto(false);

  return (
    // Cabecera sticky con fondo y borde en ambos temas
    <header
      className="
        sticky top-0 z-50
        border-b-2 border-azul-200
        bg-superficie
        dark:border-azul-oscuro
        dark:bg-superficie-oscura
      "
    >
      {/* Contenedor principal */}
      <div
        className="
          mx-auto max-w-6xl px-margen
          flex min-h-20 items-center justify-between
          gap-4
        "
      >
        {/* Logotipo */}
        <a
          href="#inicio"
          className="
            shrink-0 font-titulo
            text-xl text-acento-700
            hover:text-azul-700
            dark:text-verde-luminoso
            dark:hover:text-azul-luminoso
            sm:text-2xl
          "
        >
          Arco de Entrenamiento
        </a>

        {/* Elementos de la derecha */}
        <div className="flex items-center gap-3">
          {/* Navegación de escritorio */}
          <nav
            aria-label="Principal"
            className="hidden md:block"
          >
            <ul className="flex items-center gap-5">
              {ENLACES.map((enlace) => (
                <li key={enlace.href}>
                  <a
                    href={enlace.href}
                    className="
                      inline-flex min-h-11 items-center
                      text-sm text-tinta
                      transition-colors
                      hover:text-acento-700
                      dark:text-tinta-oscura
                      dark:hover:text-verde-luminoso
                    "
                  >
                    {enlace.texto}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Botón de tema */}
          <button
            type="button"
            onClick={alternarTema}
            aria-label={
              oscuro
                ? "Activar modo claro"
                : "Activar modo oscuro"
            }
            className="
              flex size-11 shrink-0
              items-center justify-center
              rounded-boton
              border border-azul-300
              bg-azul-100 text-azul-700
              transition-colors
              hover:bg-azul-200
              dark:border-azul-oscuro
              dark:bg-azul-oscuro
              dark:text-azul-luminoso
              dark:hover:bg-azul-700
            "
          >
            {oscuro ? <IconoSol /> : <IconoLuna />}
          </button>

          {/* Botón de menú móvil */}
          <button
            type="button"
            onClick={() =>
              setMenuAbierto((abierto) => !abierto)
            }
            aria-expanded={menuAbierto}
            aria-controls="menu-movil"
            className="
              flex size-11 shrink-0
              items-center justify-center
              rounded-boton
              border border-verde-300
              bg-verde-100 text-verde-700
              transition-colors
              hover:bg-verde-200
              dark:border-verde-oscuro
              dark:bg-verde-oscuro
              dark:text-verde-luminoso
              dark:hover:bg-verde-700
              md:hidden
            "
          >
            <span className="sr-only">
              {menuAbierto
                ? "Cerrar menú"
                : "Abrir menú"}
            </span>

            {menuAbierto
              ? <IconoCerrar />
              : <IconoMenu />}
          </button>
        </div>
      </div>

      {/* Menú desplegable para móvil */}
      {menuAbierto && (
        <nav
          id="menu-movil"
          aria-label="Principal (móvil)"
          className="
            border-t border-azul-200
            bg-azul-100
            dark:border-azul-oscuro
            dark:bg-superficie-oscura
            md:hidden
          "
        >
          <ul
            className="
              mx-auto max-w-6xl px-margen py-3
              flex flex-col gap-1
            "
          >
            {ENLACES.map((enlace) => (
              <li key={enlace.href}>
                <a
                  href={enlace.href}
                  onClick={cerrarMenu}
                  className="
                    flex min-h-11 items-center
                    rounded-boton px-4
                    text-tinta
                    transition-colors
                    hover:bg-verde-200
                    dark:text-tinta-oscura
                    dark:hover:bg-verde-oscuro
                  "
                >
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

// Iconos SVG
function IconoSol() {
  return (
    <svg
      aria-hidden="true"
      className="size-6"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </svg>
  );
}

function IconoLuna() {
  return (
    <svg
      aria-hidden="true"
      className="size-6"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinejoin="round"
    >
      <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
    </svg>
  );
}

function IconoMenu() {
  return (
    <svg
      aria-hidden="true"
      className="size-6"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    >
      <path d="M4 6h16M4 12h16M4 18h16" />
    </svg>
  );
}

function IconoCerrar() {
  return (
    <svg
      aria-hidden="true"
      className="size-6"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    >
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}
