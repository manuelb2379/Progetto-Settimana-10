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
     <header className="d-flex flex-wrap align-items-center gap-3 gap-md-4 p-3 p-md-4 mb-4 sfondo-scuro sticky-md-top">
      {/* data di oggi */}
      <div>
        <p className="fs-4 fw-bold mb-0">{meseAnno}</p>
        <p className="small testo-tenue mb-0">{giorno}</p>
      </div>

      {/* bottone chiaro scuro, accanto alla data e in fondo da desktop */}
      <button
        type="button"
        className="d-flex p-2 border-0 rounded-circle sfondo-card fs-5 ms-auto order-lg-last"
        onClick={onCambiaScuro}
        aria-label={scuro ? "Passa al tema chiaro" : "Passa al tema scuro"}
      >
        {scuro ? <FaSun /> : <FaMoon />}
      </button>

      <BarraRicerca />
      <Preferiti
        preferiti={preferiti}
        residenza={residenza}
        onRimuovi={onRimuovi}
      />
    </header>
  );
}

export default Intestazione;
