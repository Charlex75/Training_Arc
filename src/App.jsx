import useTema from "./hooks/useTema";
import Cabecera from "./components/Cabecera";
import Portada from "./components/Portada";
import Ruleta from "./components/Ruleta";
import Planes from "./components/Planes";

export default function App() {
  const [tema, alternarTema] = useTema();

  return (
    <>
      <Cabecera tema={tema} alternarTema={alternarTema} />

      <main>
        <Portada />
        <Ruleta />
        <Planes />
      </main>
    </>
  );
}
