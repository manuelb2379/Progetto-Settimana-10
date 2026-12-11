import { Card } from "react-bootstrap";
import { WiDirectionUp, WiDirectionDown } from "react-icons/wi";

/* numero con la virgola all'italiana */
const formatta = (numero, decimali) =>
  numero.toLocaleString("it-IT", {
    minimumFractionDigits: decimali,
    maximumFractionDigits: decimali,
  });

function CardMeteo({
  titolo,
  icona,
  valore,
  valoreDopo,
  oraDopo,
  unita,
  decimali,
}) {
  const arrotonda = (n) => Math.round(n * 10 ** decimali) / 10 ** decimali;
  const differenza = arrotonda(valoreDopo) - arrotonda(valore);
  const direzione = differenza > 0 ? "su" : differenza < 0 ? "giu" : "uguale";
  const testoDirezione = {
    su: "in aumento",
    giu: "in calo",
    uguale: "stabile",
  };

  return (
    <Card className="h-100 border-0 rounded-4 sfondo-card">
      <Card.Body className="d-flex align-items-center gap-3">
        <span className="fs-1 lh-1 testo-accento" aria-hidden="true">
          {icona}
        </span>

        <div className="flex-grow-1">
          <Card.Title as="h2" className="mb-0 small fw-medium testo-tenue">
            {titolo}
          </Card.Title>
          <p className="mb-0 fs-4 fw-bold">
            {formatta(valore, decimali)}
            {unita}
          </p>
        </div>

        {/* previsione delle ore successive */}
        <div className="d-flex flex-column align-items-end small">
          <span className="testo-tenue">alle {oraDopo}</span>
          <span
            className={`d-flex align-items-center fw-semibold tendenza-${direzione}`}
          >
            {formatta(valoreDopo, decimali)}
            {unita}
            {direzione === "su" && (
              <WiDirectionUp size="1.6em" aria-hidden="true" />
            )}
            {direzione === "giu" && (
              <WiDirectionDown size="1.6em" aria-hidden="true" />
            )}
            {direzione === "uguale" && <span aria-hidden="true"> =</span>}
            <span className="visually-hidden">{testoDirezione[direzione]}</span>
          </span>
        </div>
      </Card.Body>
    </Card>
  );
}

export default CardMeteo;
