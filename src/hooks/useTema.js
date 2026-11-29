import { useEffect, useState } from "react";

// Tema inicial: el guardado o, si no hay, la preferencia del sistema
function temaInicial() {
  try {
    const guardado = localStorage.getItem("tema");
    if (guardado === "claro" || guardado === "oscuro") return guardado;
  } catch {
    // Sin localStorage, se decide por la preferencia del sistema
  }
  return matchMedia("(prefers-color-scheme: dark)").matches ? "oscuro" : "claro";
}

// Pone o quita la clase "dark" en <html>, que es lo que activa las variantes dark:
// (gracias al @custom-variant de index.css)
export default function useTema() {
  const [tema, setTema] = useState(temaInicial);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", tema === "oscuro");
    try {
      localStorage.setItem("tema", tema);
    } catch {
      // Si no se puede guardar, el tema solo dura esta visita
    }
  }, [tema]);

  const alternar = () => setTema((t) => (t === "oscuro" ? "claro" : "oscuro"));

  return [tema, alternar];
}
