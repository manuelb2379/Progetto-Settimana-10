# Metecode

![React](https://img.shields.io/badge/React-61DAFB?logo=react&logoColor=white&labelColor=555)
![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white&labelColor=555)
![React Router](https://img.shields.io/badge/React%20Router-8-CA4245?logo=reactrouter&logoColor=white&labelColor=555)
![React Bootstrap](https://img.shields.io/badge/React%20Bootstrap-41E0FD?logo=reactbootstrap&logoColor=white&labelColor=555)
![Bootstrap](https://img.shields.io/badge/Bootstrap-7952B3?logo=bootstrap&logoColor=white&labelColor=555)
![React Icons](https://img.shields.io/badge/React%20Icons-E91E63?labelColor=555)
![OpenWeatherMap](https://img.shields.io/badge/OpenWeatherMap-API-EB6E4B?labelColor=555)

Sito meteo realizzato in React. I dati arrivano dalle API di OpenWeatherMap: si cerca un comune o una città
e si vedono il meteo attuale, l'andamento delle prossime ore e le previsioni dei prossimi 5 giorni.
La città di residenza e i preferiti restano salvati nel browser.

## Funzionalità

Legenda: ✅ fatto · ❌ non fatto

### Base – Richieste del professore

- ✅ Ricerca di una città dalla barra in alto
- ✅ Preferiti dinamici: si aggiungono e si tolgono dalla pagina
- ✅ Sistema a componenti con card, tabella e sidebar
- ✅ Avviso "città non trovata" e pagina 404
- ✅ Nome della città come parametro nell'URL (`/meteo/:citta`) e pagina 404 per gli indirizzi che non esistono

### Scelte di sviluppo

- ✅ Solo componenti a funzione con gli hook, niente classi
- ✅ `BrowserRouter` in `main.jsx`, `Routes` e `Route` in `App.jsx`
- ✅ Un solo file CSS, il resto con le classi utility di Bootstrap
- ✅ Fetch con `async/await` e `try/catch` dentro `useEffect`
- ✅ Footer con il simbolo ©, il nome Metecode e l'anno che si aggiorna da solo
- ❌ Layout responsive su tre breakpoint: 576px, 768px e desktop

### Aggiunte personali (non richieste dalla traccia)

**Residenza**
- ✅ Alla prima apertura una modale chiede il comune di residenza e lo controlla con l'API
- ✅ La modale non si chiude senza conferma, e la residenza entra subito nei preferiti
- ✅ La home (`/`) porta direttamente al meteo della residenza
- ✅ Se la residenza viene tolta dai preferiti, la modale si riapre

**Preferiti**
- ✅ Cuore nella sidebar per aggiungere la città, X in alto per toglierla
- ✅ Salvati in `localStorage`, restano dopo il refresh
- ✅ Massimo 5: al sesto una modale chiede quale sostituire (la residenza non si può scegliere)

**Ricerca**
- ✅ Nessuna richiesta a ogni lettera: la ricerca parte solo con Invio o con il click sulla lente
- ✅ Città sbagliata dalla barra: compare un alert e si resta sulla pagina
- ✅ Città sbagliata scritta a mano nell'URL: messaggio dentro la pagina meteo
- ✅ Messaggio con il testo cercato: `Comune o città non trovata per "...", riprova.`

**Card e tabella**
- ✅ 4 card (vento, probabilità di pioggia, temperatura, umidità) con il valore di adesso e la previsione accanto
- ✅ Previsione con il suo orario ("alle 18:00") e una freccia su, giù o "=" per l'andamento
- ✅ Tabella delle previsioni ogni 3 ore: prime 24 ore, con un bottone che la espande a tutti i 5 giorni
- ✅ Una riga con il nome del giorno separa un giorno dall'altro
- ✅ Sidebar con città, temperatura, alba e tramonto nel fuso orario del luogo

**Temi**
- ✅ Colori che cambiano col meteo: azzurro chiaro col sereno, sempre più scuro col brutto tempo, quasi bianco con la neve
- ✅ 6 categorie: Sereno, Nubi sparse, Nuvoloso, Pioggia, Pioggia forte, Neve
- ✅ Simbolo rosso di attenzione con pioggia forte e neve

## Struttura del progetto

    src/
    ├── api/
    │   └── openweather.js        → cercaLuogo e caricaMeteo, le chiamate a OpenWeatherMap
    ├── components/
    │   ├── CardMeteo.jsx         → card di un valore con la previsione e la freccia
    │   ├── BarraRicerca.jsx      → campo di ricerca con la lente
    │   ├── Footer.jsx            → anno automatico, © e nome
    │   ├── IconaMeteo.jsx        → icona giusta per ogni categoria
    │   ├── Intestazione.jsx      → data, ricerca e preferiti
    │   ├── ModaleLimite.jsx      → scelta del preferito da sostituire
    │   ├── ModaleResidenza.jsx   → richiesta del comune alla prima apertura
    │   ├── Preferiti.jsx         → elenco dei preferiti con la X
    │   ├── Sidebar.jsx           → città, temperatura, alba, tramonto e cuore
    │   └── TabellaPrevisioni.jsx → previsioni ogni 3 ore espandibili
    ├── pages/
    │   ├── Home.jsx              → redirect alla residenza
    │   ├── NonTrovata.jsx        → pagina 404
    │   └── PaginaMeteo.jsx       → legge la città dall'URL, fa la fetch e mostra tutto
    ├── utils/
    │   └── meteo.js              → categorie, etichette e orari nel fuso del luogo
    ├── App.jsx                   → stato condiviso (preferiti, residenza, tema), rotte e modali
    ├── index.css                 → colori dei temi e poche regole personalizzate
    └── main.jsx                  → avvio, BrowserRouter e import di Bootstrap e CSS
    .env                          → key di OpenWeatherMap (non caricato su GitHub)
    .env.example                  → esempio del .env senza la key vera
    .gitignore
    index.html
    package-lock.json
    package.json
    README.md
    vite.config.js

- **App.jsx**: tiene lo stato che serve a più pagine (preferiti, residenza, tema) e lo salva in `localStorage`.
  Mette la classe `tema-<categoria>` sul contenitore principale, così i colori cambiano col meteo.
- **PaginaMeteo.jsx**: prende la città da `useParams`, chiede i dati all'API e li passa a card, tabella e sidebar.
- **openweather.js**: unico file che legge la key dal `.env` e parla con OpenWeatherMap.
- **meteo.js**: trasforma il codice meteo dell'API in una delle 6 categorie e converte gli orari nel fuso del luogo.

## Rotte

| Indirizzo | Pagina |
|---|---|
| `/` | redirect al meteo della città di residenza |
| `/meteo/:citta` | meteo della città indicata |
| `*` | pagina 404, compreso `/meteo` senza città |

## Librerie esterne

- [React Router](https://reactrouter.com/) per le rotte e il parametro della città nell'URL
- [React Bootstrap](https://react-bootstrap.github.io/) per griglia, card, tabella, modali, form e alert
- [Bootstrap 5.3](https://getbootstrap.com/) per le classi utility
- [React Icons](https://react-icons.github.io/react-icons/) con il set `wi` per il meteo e `fa` per lente, cuore, X, casetta e frecce

## API utilizzate

**[OpenWeatherMap](https://openweathermap.org/api)** (richiede una key gratuita), sempre con `units=metric` e `lang=it`

| Richiesta | Restituisce |
|---|---|
| `/geo/1.0/direct?q={città}` | nome, coordinate e paese della città cercata |
| `/data/2.5/weather?lat={lat}&lon={lon}` | meteo attuale, alba e tramonto |
| `/data/2.5/forecast?lat={lat}&lon={lon}` | previsioni ogni 3 ore per 5 giorni (40 valori) |

## Come avviarlo

1. Installare le dipendenze:

```bash
npm install
```

2. Copiare `.env.example` in un nuovo file `.env` nella cartella principale, accanto a `package.json`,
   e inserire la propria key:

```
VITE_OWM_KEY=la-tua-key-di-openweathermap
```

   La key si richiede gratis con la registrazione su [openweathermap.org](https://home.openweathermap.org/users/sign_up).
   Una key nuova può richiedere qualche ora prima di funzionare. Il file `.env` è nel `.gitignore` e non viene
   caricato su GitHub.

3. Avviare il server di sviluppo:

```bash
npm run dev
```

   Se il `.env` viene modificato con il server acceso, bisogna fermarlo e riavviarlo.

## Da fare

- ❌ Layout responsive su tre breakpoint
- ❌ Test completi di tutte le funzionalità

## Realizzato da

| Persona | Ruolo |
|---|---|
| Manuel Burgalassi | README, React, JSX, CSS |