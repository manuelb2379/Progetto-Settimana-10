import { useState, Fragment } from "react";
import { Table, Button } from "react-bootstrap";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";
import IconaMeteo from "./IconaMeteo";
import { categoriaMeteo, etichetteMeteo, oraLocale } from "../utils/meteo";

const RIGHE_24_ORE = 8; // una previsione ogni 3 ore, 8 fanno un giorno

/* nome del giorno nel fuso del luogo, tipo "sabato 12 dicembre" */
const giornoEsteso = (secondi, fuso) =>
  new Date((secondi + fuso) * 1000).toLocaleDateString("it-IT", {
    weekday: "long",
    day: "numeric",
    month: "long",
    timeZone: "UTC",
  });

function TabellaPrevisioni({ previsioni }) {
  const [aperta, setAperta] = useState(false);

  const fuso = previsioni.city.timezone;
  const righe = aperta
    ? previsioni.list
    : previsioni.list.slice(0, RIGHE_24_ORE);

  return (
    <section className="sfondo-card rounded-4 p-3">
      <h2 className="fs-6 fw-semibold mb-3">Previsioni ogni 3 ore</h2>

      {/* tabella delle previsioni */}
      <Table
        responsive
        hover
        className="tabella-previsioni small text-nowrap align-middle mb-0"
      >
        <thead>
          <tr>
            <th scope="col">Ora</th>
            <th scope="col">Meteo</th>
            <th scope="col">Temperatura</th>
            <th scope="col">Pioggia</th>
            <th scope="col">Vento</th>
          </tr>
        </thead>
        <tbody>
          {righe.map((p, indice) => {
            const giorno = giornoEsteso(p.dt, fuso);
            const nuovoGiorno =
              indice === 0 ||
              giorno !== giornoEsteso(righe[indice - 1].dt, fuso);
            const categoria = categoriaMeteo(p.weather[0].id);

            return (
              <Fragment key={p.dt}>
                {nuovoGiorno && (
                  <tr>
                    <th
                      colSpan={5}
                      scope="rowgroup"
                      className="text-capitalize testo-accento pt-3"
                    >
                      {giorno}
                    </th>
                  </tr>
                )}
                <tr>
                  <td>{oraLocale(p.dt, fuso)}</td>
                  <td>
                    <span className="d-flex align-items-center gap-2">
                      <IconaMeteo
                        categoria={categoria}
                        notte={p.sys.pod === "n"}
                        className="fs-4 lh-1"
                      />
                      {etichetteMeteo[categoria]}
                    </span>
                  </td>
                  <td>{Math.round(p.main.temp)} °C</td>
                  <td>{Math.round(p.pop * 100)} %</td>
                  <td>{Math.round(p.wind.speed * 3.6)} km/h</td>
                </tr>
              </Fragment>
            );
          })}
        </tbody>
      </Table>

      {/* freccia per aprire e chiudere i prossimi giorni */}
      <Button
        variant="link"
        className="d-flex align-items-center gap-1 mx-auto mt-2 text-decoration-none testo-accento"
        onClick={() => setAperta(!aperta)}
        aria-expanded={aperta}
      >
        {aperta ? "Mostra solo le prossime 24 ore" : "Mostra i prossimi giorni"}
        {aperta ? (
          <FaChevronUp aria-hidden="true" />
        ) : (
          <FaChevronDown aria-hidden="true" />
        )}
      </Button>
    </section>
  );
}

export default TabellaPrevisioni;
