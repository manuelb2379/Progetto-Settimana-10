import BarraRicerca from "./BarraRicerca";
import Preferiti from "./Preferiti";
import { FaMoon, FaSun } from "react-icons/fa";

function Intestazione({
  preferiti,
  residenza,
  onRimuovi,
  scuro,
  onCambiaScuro,
}) {
  const oggi = new Date();
  const meseAnno = oggi.toLocaleDateString("it-IT", {
    month: "long",
    year: "numeric",
  });
  const giorno = oggi.toLocaleDateString("it-IT", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <header className="d-flex flex-column flex-md-row flex-md-wrap align-items-md-center gap-3 gap-md-4 p-3 p-md-4 mb-4 sfondo-scuro sticky-top">
      {/* data di oggi */}
      <div>
        <p className="fs-4 fw-bold mb-0">{meseAnno}</p>
        <p className="small testo-tenue mb-0">{giorno}</p>
      </div>

      <BarraRicerca />
      <Preferiti
        preferiti={preferiti}
        residenza={residenza}
        onRimuovi={onRimuovi}
      />
      <button
        type="button"
        className="d-flex p-2 border-0 rounded-circle sfondo-card fs-5 align-self-start align-self-md-center ms-md-auto"
        onClick={onCambiaScuro}
        aria-label={scuro ? "Passa al tema chiaro" : "Passa al tema scuro"}
      >
        {scuro ? <FaSun /> : <FaMoon />}
      </button>
    </header>
  );
}

export default Intestazione;
