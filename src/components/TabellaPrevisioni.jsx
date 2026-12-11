import { useState, Fragment } from "react";
import { Table, Button } from "react-bootstrap";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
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
  const [indice, setIndice] = useState(0);

  const fuso = previsioni.city.timezone;

  /* raggruppa le previsioni per giorno, ogni giorno ha il nome e le sue righe */
  const giorni = [];
  previsioni.list.forEach((p) => {
    const giorno = giornoEsteso(p.dt, fuso);
    const ultimo = giorni[giorni.length - 1];
    if (ultimo && ultimo.giorno === giorno) ultimo.righe.push(p);
    else giorni.push({ giorno, righe: [p] });
  });

  const giornoAperto = giorni[indice];
  const primo = indice === 0;
  const ultimo = indice === giorni.length - 1;

  return (
    <section className="sfondo-card rounded-4 p-3">
      <h2 className="fs-6 fw-semibold mb-3">Previsioni ogni 3 ore</h2>
      <p className="text-capitalize fw-semibold testo-accento mb-3">
        {giornoAperto.giorno}
      </p>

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
          {giornoAperto.righe.map((p) => {
            const categoria = categoriaMeteo(p.weather[0].id);

            return (
              <tr key={p.dt}>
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
            );
          })}
        </tbody>
      </Table>

      {/* bottoni per cambiare giorno */}
      <div className="d-flex justify-content-between mt-2">
        <Button
          variant="link"
          className="d-flex align-items-center gap-1 text-decoration-none testo-accento"
          onClick={() => setIndice(indice - 1)}
          disabled={primo}
        >
          <FaChevronLeft aria-hidden="true" />
          Giorno precedente
        </Button>
        <Button
          variant="link"
          className="d-flex align-items-center gap-1 text-decoration-none testo-accento"
          onClick={() => setIndice(indice + 1)}
          disabled={ultimo}
        >
          Giorno successivo
          <FaChevronRight aria-hidden="true" />
        </Button>
      </div>
    </section>
  );
}

export default TabellaPrevisioni;
