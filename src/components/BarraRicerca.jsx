import { useState } from "react";
import { useNavigate } from "react-router";
import { Form, InputGroup, Button } from "react-bootstrap";
import { FaSearch } from "react-icons/fa";
import { cercaLuogo } from "../api/openweather";
import { messaggioNonTrovata } from "../utils/meteo";

function BarraRicerca() {
  const [testo, setTesto] = useState("");
  const [inCerca, setInCerca] = useState(false);
  const navigate = useNavigate();

  /* parte solo con invio o click sulla lente */
  const cerca = async (e) => {
    e.preventDefault();
    const nome = testo.trim();
    if (nome === "") return;

    setInCerca(true);

    try {
      const luogo = await cercaLuogo(nome);
      if (luogo) {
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
    <div className="ricerca">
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
          />
        </InputGroup>
      </Form>
    </div>
  );
}

export default BarraRicerca
