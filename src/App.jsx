import useTema from "./hooks/useTema";
import Cabecera from "./components/Cabecera";
import Franja from "./components/Franja";
import Portada from "./components/Portada";
import Ruleta from "./components/Ruleta";
import Planes from "./components/Planes";
import Pie from "./components/Pie";

export default function App() {
  const [tema, alternarTema] = useTema();

  return (
    <>
      <Cabecera tema={tema} alternarTema={alternarTema} />

      {/* Las secciones alternan franjas azules y verdes */}
      <main>
        <Franja paleta="azul">
          <Portada />
        </Franja>

        <Franja paleta="verde">
          <Ruleta />
        </Franja>

        <Franja paleta="azul">
          <Planes />
        </Franja>
      </main>

      <Franja paleta="verde">
        <Pie />
      </Franja>
    </>
  );
}
