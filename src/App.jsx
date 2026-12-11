import { useState, useEffect } from "react";
import { Routes, Route, useNavigate } from "react-router";
import Intestazione from "./components/Intestazione";
import Footer from "./components/Footer";
import ModaleResidenza from "./components/ModaleResidenza";
import ModaleLimite from "./components/ModaleLimite";
import Home from "./pages/Home";
import PaginaMeteo from "./pages/PaginaMeteo";
import NonTrovata from "./pages/NonTrovata";

const LIMITE_PREFERITI = 5;

/* legge un valore da localStorage, se manca usa quello di partenza */
const leggiSalvato = (chiave, partenza) => {
  const salvato = localStorage.getItem(chiave);
  return salvato ? JSON.parse(salvato) : partenza;
};

function App() {
  const [preferiti, setPreferiti] = useState(() =>
    leggiSalvato("metecode-preferiti", []),
  );
  const [residenza, setResidenza] = useState(() =>
    leggiSalvato("metecode-residenza", null),
  );
  const [inAttesa, setInAttesa] = useState(null); // città da aggiungere quando i preferiti sono pieni
  const [tema, setTema] = useState("sereno");
  const [scuro, setScuro] = useState(() =>
    leggiSalvato("metecode-scuro", false),
  );
  const navigate = useNavigate();

  useEffect(() => {
    localStorage.setItem("metecode-preferiti", JSON.stringify(preferiti));
  }, [preferiti]);

  useEffect(() => {
    localStorage.setItem("metecode-residenza", JSON.stringify(residenza));
  }, [residenza]);

  useEffect(() => {
    localStorage.setItem("metecode-scuro", JSON.stringify(scuro));
  }, [scuro]);

  const isPreferito = (id) => preferiti.some((p) => p.id === id);

  const aggiungiPreferito = (luogo) => {
    if (isPreferito(luogo.id)) return;
    if (preferiti.length >= LIMITE_PREFERITI) {
      setInAttesa(luogo);
      return;
    }
    setPreferiti([...preferiti, luogo]);
  };

  /* togliere la residenza la svuota e fa riaprire la modale */
  const rimuoviPreferito = (id) => {
    setPreferiti(preferiti.filter((p) => p.id !== id));
    if (residenza && residenza.id === id) setResidenza(null);
  };

  /* il cuoricino aggiunge o toglie */
  const cambiaPreferito = (luogo) => {
    if (isPreferito(luogo.id)) rimuoviPreferito(luogo.id);
    else aggiungiPreferito(luogo);
  };

  /* toglie il preferito scelto e mette al suo posto la città in attesa */
  const sostituisciPreferito = (idDaTogliere) => {
    setPreferiti([...preferiti.filter((p) => p.id !== idDaTogliere), inAttesa]);
    setInAttesa(null);
  };

  const confermaResidenza = (luogo) => {
    setResidenza(luogo);
    if (!isPreferito(luogo.id)) setPreferiti([luogo, ...preferiti]);
    navigate(`/meteo/${encodeURIComponent(luogo.nome)}`);
  };

  return (
    <div
      className={`app tema-${tema} ${scuro ? "scuro" : ""} d-flex flex-column min-vh-100`}
    >
      <Intestazione
        preferiti={preferiti}
        residenza={residenza}
        onRimuovi={rimuoviPreferito}
        scuro={scuro}
        onCambiaScuro= {() =>setScuro(!scuro)} 
      />

      {/* pagine */}
      <main className="flex-grow-1 px-3 px-md-4 pb-4">
        <Routes>
          <Route path="/" element={<Home residenza={residenza} />} />
          <Route
            path="/meteo/:citta"
            element={
              <PaginaMeteo
                isPreferito={isPreferito}
                onCambiaPreferito={cambiaPreferito}
                onCambiaTema={setTema}
              />
            }
          />
          <Route path="*" element={<NonTrovata />} />
        </Routes>
      </main>

      <Footer />

      {/* modali */}
      <ModaleResidenza
        show={residenza === null}
        onConferma={confermaResidenza}
      />
      <ModaleLimite
        citta={inAttesa}
        preferiti={preferiti}
        residenza={residenza}
        limite={LIMITE_PREFERITI}
        onScegli={sostituisciPreferito}
        onAnnulla={() => setInAttesa(null)}
      />
    </div>
  );
}

export default App;
