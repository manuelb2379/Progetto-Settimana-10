import { useState, useEffect } from "react";
import { Row, Col } from "react-bootstrap";
import {
  WiSunrise,
  WiSunset,
  WiStormWarning,
  WiThermometer,
} from "react-icons/wi";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import IconaMeteo from "./IconaMeteo";
import {
  categoriaMeteo,
  etichetteMeteo,
  serveAttenzione,
  nomePaese,
  oraLocale,
  tempoRelativo,
} from "../utils/meteo";

function Sidebar({ luogo, attuale, preferito, onCambiaPreferito }) {
  const [adesso, setAdesso] = useState(Date.now());

  /* aggiorna ora e tempi relativi ogni 30 secondi */
  useEffect(() => {
    const timer = setInterval(() => setAdesso(Date.now()), 30000);
    return () => clearInterval(timer);
  }, []);

  const fuso = attuale.timezone;
  const categoria = categoriaMeteo(attuale.weather[0].id);
  const notte = attuale.weather[0].icon.endsWith("n");
  const { sunrise, sunset } = attuale.sys;
  const reale = Math.round(attuale.main.temp);
  const percepita = Math.round(attuale.main.feels_like);
  const differenza = percepita - reale;

  /* confronto tra percepita e reale, tipo "2° in meno" */
  let confronto = "come quella reale";
  if (differenza > 0) confronto = `${differenza}° in più`;
  if (differenza < 0) confronto = `${-differenza}° in meno`;

  return (
    <aside className="sfondo-sidebar d-flex flex-column gap-3 h-100 p-4 rounded-4">
      {/* città e ora del luogo */}
      <div className="d-flex justify-content-between align-items-start gap-3">
        <div>
          <div className="d-flex align-items-center gap-2">
            <h1 className="fs-2 mb-0">{luogo.nome}</h1>
            <button
              type="button"
              className="d-flex p-2 border-0 rounded-circle bg-danger-subtle fs-5 testo-attenzione"
              onClick={onCambiaPreferito}
              aria-pressed={preferito}
              aria-label={
                preferito ? "Togli dai preferiti" : "Aggiungi ai preferiti"
              }
            >
              {preferito ? <FaHeart /> : <FaRegHeart />}
            </button>
          </div>
          <p className="mb-0 fs-5 opacity-75">{nomePaese(luogo.paese)}</p>
        </div>
        <span className="fs-4 fw-medium">
          {oraLocale(Math.floor(adesso / 1000), fuso)}
        </span>
      </div>

      {/* meteo di adesso */}
      <div className="d-flex flex-lg-column justify-content-between justify-content-lg-center align-items-center text-lg-center">
        <div>
          <p className="display-5 fw-bold mb-0">{reale} °C</p>
          <p className="mb-0 fs-5">{etichetteMeteo[categoria]}</p>
        </div>
        <IconaMeteo
          categoria={categoria}
          notte={notte}
          className="icona-sidebar lh-1 opacity-75 mt-lg-2"
        />
      </div>

      {serveAttenzione(categoria) && (
        <p
          className="d-flex align-items-center gap-1 mb-0 py-1 px-3 rounded-3 bg-white fw-bold testo-attenzione"
          role="alert"
        >
          <WiStormWarning size="2em" aria-hidden="true" />
          Attenzione:{" "}
          {categoria === "neve" ? "neve in arrivo" : "pioggia forte"}
        </p>
      )}

      {/* alba e tramonto */}
      <h2 className="fs-4 mt-2 mb-0">Alba e tramonto</h2>
      <Row className="g-3">
        <Col xs={12} sm={6} lg={12}>
          <div className="d-flex align-items-center gap-3 py-2 px-3 rounded-4 bg-white bg-opacity-25">
            <WiSunrise size="2.5em" aria-hidden="true" />
            <div>
              <p className="mb-0">Alba</p>
              <p className="mb-0 fs-4 fw-bold">{oraLocale(sunrise, fuso)}</p>
            </div>
            <span className="ms-auto small">
              {tempoRelativo(sunrise, adesso)}
            </span>
          </div>
        </Col>

        <Col xs={12} sm={6} lg={12}>
          <div className="d-flex align-items-center gap-3 py-2 px-3 rounded-4 bg-white bg-opacity-25">
            <WiSunset size="2.5em" aria-hidden="true" />
            <div>
              <p className="mb-0">Tramonto</p>
              <p className="mb-0 fs-4 fw-bold">{oraLocale(sunset, fuso)}</p>
            </div>
            <span className="ms-auto small">
              {tempoRelativo(sunset, adesso)}
            </span>
          </div>
        </Col>
      </Row>

      {/* temperatura percepita */}
      <h2 className="fs-4 mt-2 mb-0">Temperatura percepita</h2>
      <div className="d-flex align-items-center gap-3 py-2 px-3 rounded-4 bg-white bg-opacity-25">
        <WiThermometer size="2.5em" aria-hidden="true" />
        <div>
          <p className="mb-0">Percepita</p>
          <p className="mb-0 fs-4 fw-bold">{percepita} °C</p>
        </div>
        <span className="ms-auto small">{confronto}</span>
      </div>
    </aside>
  );
}

export default Sidebar;
