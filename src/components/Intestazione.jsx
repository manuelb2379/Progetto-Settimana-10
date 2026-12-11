import BarraRicerca from "./BarraRicerca";
import Preferiti from "./Preferiti";

function Intestazione({ preferiti, residenza, onRimuovi }) {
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
   <header className="d-flex flex-column flex-md-row flex-md-wrap align-items-md-center gap-3 gap-md-4 p-3 p-md-4">
      {/* data di oggi */}
      <div>
        <p className="fs-4 fw-bold mb-0">{meseAnno}</p>
        <p className="small testo-tenue mb-0">{giorno}</p>
      </div>

      <BarraRicerca />
      <Preferiti preferiti={preferiti} residenza={residenza} onRimuovi={onRimuovi} />
    </header>
  );
}

export default Intestazione
