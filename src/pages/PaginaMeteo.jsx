import { useState, useEffect } from "react";
import { useParams, Link } from "react-router";
import { Row, Col, Spinner, Alert } from "react-bootstrap";
import {
  WiStrongWind,
  WiRaindrops,
  WiThermometer,
  WiHumidity,
} from "react-icons/wi";
import { cercaLuogo, caricaMeteo } from "../api/openweather";
import { categoriaMeteo, messaggioNonTrovata, oraLocale } from "../utils/meteo";
import CardMeteo from "../components/CardMeteo";
import TabellaPrevisioni from "../components/TabellaPrevisioni";
import Sidebar from "../components/Sidebar";

function PaginaMeteo({ isPreferito, onCambiaPreferito, onCambiaTema }) {
  const { citta } = useParams();
  const [risultato, setRisultato] = useState(null); // citta, stato, luogo, meteo

  useEffect(() => {
    let annullato = false; // l'utente ha cambiato città prima della risposta

    const carica = async () => {
      try {
        const trovato = await cercaLuogo(citta);
        if (annullato) return;

        if (!trovato) {
          setRisultato({ citta, stato: "non-trovata" });
          return;
        }

        const meteo = await caricaMeteo(trovato.lat, trovato.lon);
        if (annullato) return;

        setRisultato({ citta, stato: "pronto", luogo: trovato, meteo });
        onCambiaTema(categoriaMeteo(meteo.attuale.weather[0].id));
      } catch (err) {
        console.error(err);
        if (!annullato) setRisultato({ citta, stato: "errore" });
      }
    };

    carica();
    return () => {
      annullato = true;
    };
  }, [citta, onCambiaTema]);

  /* finché il risultato non è di questa città stiamo caricando */
  if (!risultato || risultato.citta !== citta) {
    return (
      <div className="d-flex flex-column align-items-center gap-3 py-5 px-3 text-center">
        <Spinner animation="border" role="status" className="testo-accento" />
        <p>Carico il meteo di {citta}</p>
      </div>
    );
  }

  if (risultato.stato === "non-trovata") {
    return (
      <div className="d-flex flex-column align-items-center gap-3 py-5 px-3 text-center">
        <Alert variant="warning">{messaggioNonTrovata(citta)}</Alert>
        <Link to="/">Torna alla home</Link>
      </div>
    );
  }

  if (risultato.stato === "errore") {
    return (
      <div className="d-flex flex-column align-items-center gap-3 py-5 px-3 text-center">
        <Alert variant="danger">
          Non riesco a caricare il meteo, controlla la connessione e riprova.
        </Alert>
      </div>
    );
  }

  const { luogo, meteo } = risultato;
  const { attuale, previsioni } = meteo;
  const fuso = attuale.timezone;
  const prossima = previsioni.list[0];
  const seguente = previsioni.list[1];

  /* valore di adesso e della prossima previsione, il vento arriva in m/s e diventa km/h */
  const card = [
    {
      titolo: "Vento",
      icona: <WiStrongWind />,
      valore: attuale.wind.speed * 3.6,
      valoreDopo: prossima.wind.speed * 3.6,
      oraDopo: oraLocale(prossima.dt, fuso),
      unita: " km/h",
      decimali: 1,
    },
    {
      titolo: "Probabilità di pioggia",
      icona: <WiRaindrops />,
      valore: prossima.pop * 100,
      valoreDopo: seguente.pop * 100,
      oraDopo: oraLocale(seguente.dt, fuso),
      unita: " %",
      decimali: 0,
    },
    {
      titolo: "Temperatura",
      icona: <WiThermometer />,
      valore: attuale.main.temp,
      valoreDopo: prossima.main.temp,
      oraDopo: oraLocale(prossima.dt, fuso),
      unita: " °C",
      decimali: 1,
    },
    {
      titolo: "Umidità",
      icona: <WiHumidity />,
      valore: attuale.main.humidity,
      valoreDopo: prossima.main.humidity,
      oraDopo: oraLocale(prossima.dt, fuso),
      unita: " %",
      decimali: 0,
    },
  ];

  return (
    <Row className="g-4">
      <Col xs={12} lg={8} className="order-2 order-lg-1">
        {/* card dei valori */}
        <Row className="g-3 mb-4">
          {card.map((c) => (
            <Col xs={12} sm={6} key={c.titolo}>
              <CardMeteo {...c} />
            </Col>
          ))}
        </Row>

        <TabellaPrevisioni previsioni={previsioni} />
      </Col>

      <Col xs={12} lg={4} className="order-1 order-lg-2">
        <Sidebar
          luogo={luogo}
          attuale={attuale}
          preferito={isPreferito(luogo.id)}
          onCambiaPreferito={() => onCambiaPreferito(luogo)}
        />
      </Col>
    </Row>
  );
}

export default PaginaMeteo;
