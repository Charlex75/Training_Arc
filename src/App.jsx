import useTema from "./hooks/useTema";
import Cabecera from "./components/Cabecera";

export default function App() {
  const [tema, alternarTema] = useTema();

  return (
    <>
      <Cabecera tema={tema} alternarTema={alternarTema} />

      <main id="inicio">
        <h1 className="font-titulo text-acento-600 text-4xl">
          Arco de Entrenamiento
        </h1>

        <p>
          Proyecto montado. Aquí empieza la Fase 1.
        </p>
      </main>
    </>
  );
}
