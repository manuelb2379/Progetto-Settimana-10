const CHIAVE = import.meta.env.VITE_OWM_KEY;
const BASE = "https://api.openweathermap.org";

/* cerca un comune o una città, restituisce il primo risultato oppure null se non esiste */
export const cercaLuogo = async (nome) => {
  const url = `${BASE}/geo/1.0/direct?q=${encodeURIComponent(nome)}&limit=1&appid=${CHIAVE}`;
  const risposta = await fetch(url);
  if (!risposta.ok)
    throw new Error(`ricerca non riuscita, stato ${risposta.status}`);

  const dati = await risposta.json();
  if (dati.lenght === 0) return null;

  const luogo = dati[0];
  const nomeItaliano =
    luogo.local_names && luogo.local_names.it
      ? luogo.local_names.it
      : luogo.name;

  return {
    id: `${luogo.lat.toFixed(2)},${luogo.lon.toFixed(2)}`,
    nome: nomeItaliano,
    lat: luogo.lat,
    lon: luogo.lon,
    paese: luogo.country,
  };
};

/* meteo attuale e previsioni ogni 3 ore*/

export const caricaMeteo = async (lat, lon) => {
  const parametri = `lat=${lat}&lon=${lon}&units=metric&lang=it&appid=${CHIAVE}`;

  const [rispostaAttuale, rispostePrevisioni] = await Promise.all([
    fetch(`${BASE}/data/2.5/weather?${parametri}`),
    fetch(`${BASE}/data/2.5/forecast?${parametri}`),
  ]);

  if (!rispostaAttuale.ok || !rispostePrevisioni.ok) throw new Error ('meteo non disponibile')

  const attuale = await rispostaAttuale.json()
  const previsioni = await rispostePrevisioni.json()
  return { attuale, previsioni }
};
