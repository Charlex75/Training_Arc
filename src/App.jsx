import useTema from "./hooks/useTema";
import Cabecera from "./components/Cabecera";
import Portada from "./components/Portada";

export default function App() {
  const [tema, alternarTema] = useTema();

  return (
    <>
      <Cabecera tema={tema} alternarTema={alternarTema} />

      <main>
        <Portada />
      </main>
    </>
  );
}
