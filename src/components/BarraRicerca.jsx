import { useState } from "react";
import { useNavigate } from "react-router";
import { Form, InputGroup, Button } from "react-bootstrap";
import { FaSearch, FaHistory, FaTimes } from "react-icons/fa";
import { cercaLuogo } from "../api/openweather";
import { messaggioNonTrovata } from "../utils/meteo";

function BarraRicerca() {
  const [testo, setTesto] = useState("");
  const [inCerca, setInCerca] = useState(false);
  const navigate = useNavigate();
  const [ricerche, setRicerche] = useState(
    JSON.parse(localStorage.getItem("metecode-ricerche")) || [],
  );
  const [aperto, setAperto] = useState(false);

  /* aggiorna lo stato e il localStorage insieme */
  const salvaRicerche = (nuove) => {
    setRicerche(nuove);
    localStorage.setItem("metecode-ricerche", JSON.stringify(nuove));
  };

  const aggiungiRicerca = (nome) => {
    const altre = ricerche.filter((r) => r !== nome);
    salvaRicerche([nome, ...altre].slice(0, 5));
  };

  const rimuoviRicerca = (e, nome) => {
    e.preventDefault();
    salvaRicerche(ricerche.filter((r) => r !== nome));
  };

  const cancellaTutte = (e) => {
    e.preventDefault();
    salvaRicerche([]);
  };

  /* click su una ricerca recente */
  const apriRicerca = (nome) => {
    aggiungiRicerca(nome);
    setAperto(false);
    navigate(`meteo/${encodeURIComponent(nome)}`);
  };

  /* parte solo con invio o click sulla lente */
  const cerca = async (e) => {
    e.preventDefault();
    const nome = testo.trim();
    if (nome === "") return;

    setInCerca(true);

    try {
      const luogo = await cercaLuogo(nome);
      if (luogo) {
        aggiungiRicerca(luogo.nome);
        setAperto(false);
        navigate(`/meteo/${encodeURIComponent(luogo.nome)}`);
        setTesto("");
      } else {
        alert(messaggioNonTrovata(nome));
      }
    } catch (err) {
      console.error(err);
      alert("Errore di connessione, riprova tra poco.");
    } finally {
      setInCerca(false);
    }
  };

  return (
    <div className="ricerca position-relative">
      <Form onSubmit={cerca} role="search">
        <InputGroup className="rounded-pill overflow-hidden sfondo-card">
          <Button
            type="submit"
            variant="light"
            className="border-0 bg-transparent"
            disabled={inCerca}
            aria-label="Cerca"
          >
            <FaSearch />
          </Button>
          <Form.Control
            type="search"
            className="border-0 bg-transparent shadow-none"
            placeholder="Cerca un comune o una città"
            aria-label="Nome del comune o della città"
            value={testo}
            onChange={(e) => setTesto(e.target.value)}
            onFocus={() => setAperto(true)}
            onClick={() => setAperto(true)}
            onBlur={() => setAperto(false)}
          />
        </InputGroup>
      </Form>
      {aperto && ricerche.length > 0 && (
        <div className="sfondo-card position-absolute top-100 start-0 w-100 mt-2 py-2 rounded-4 shadow z-3">
          <p className="small fw-semibold opacity-75 px-3 mb-1">
            Ricerche recenti
          </p>

          {ricerche.map((nome) => (
            <div key={nome} className="d-flex align-items-center px-3">
              <Button
                variant="link"
                className="preferito-link text-decoration-none text-start flex-grow-1 px-0 d-flex align-items-center gap-2"
                onMouseDown={() => apriRicerca(nome)}
              >
                <FaHistory /> {nome}
              </Button>
              <Button
                variant="link"
                className="preferito-rimuovi p-1"
                aria-label={`Rimuovi ${nome} dalle ricerche recenti`}
                onMouseDown={(e) => rimuoviRicerca(e, nome)}
              >
                <FaTimes />
              </Button>
            </div>
          ))}

          <div className="text-end border-top mt-1 pt-1 px-3">
            <Button
              variant="link"
              size="sm"
              className="preferito-rimuovi text-decoration-none px-0"
              onMouseDown={cancellaTutte}
            >
              Cancella tutte
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

export default BarraRicerca;
