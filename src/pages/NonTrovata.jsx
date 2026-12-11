import { Link } from "react-router";
import { WiCloudy, WiDaySunny } from "react-icons/wi";

function NonTrovata() {
  return (
    <div className="d-flex flex-column align-items-center gap-3 py-5 px-3 text-center">
      <p className="display-1 fw-bold lh-1 mb-0 testo-accento">
        <WiDaySunny /> 404 <WiCloudy />
      </p>
      <h1 className="fs-2 mb-0">Pagina non trovata</h1>
      <p className="mb-0">L'indirizzo che hai scritto non esiste</p>
      <Link to="/" className="btn btn-primary">
        Torna alla home
      </Link>
    </div>
  );
}

export default NonTrovata;
