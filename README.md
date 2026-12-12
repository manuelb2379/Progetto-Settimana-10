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
La città di residenza, i preferiti e il tema chiaro o scuro restano salvati nel browser.

**Sito online:** [progetto-settimana-10.netlify.app](https://progetto-settimana-10.netlify.app)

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
- ✅ Layout responsive su tre breakpoint: 576px, 768px e desktop (992px)

### Aggiunte personali (non richieste dalla traccia)

**Residenza**

- ✅ Alla prima apertura una modale chiede il comune di residenza e lo controlla con l'API
- ✅ La modale non si chiude senza conferma, e la residenza entra subito nei preferiti
- ✅ Dopo la conferma si apre subito la pagina meteo della residenza
- ✅ La home (`/`) porta direttamente al meteo della residenza
- ✅ Se la residenza viene tolta dai preferiti, la modale si riapre

**Preferiti**

- ✅ Cuore su un cerchio rosa pastello nella sidebar per aggiungere la città, X nel badge per toglierla
- ✅ Salvati in `localStorage`, restano dopo il refresh
- ✅ Massimo 5: al sesto una modale chiede quale sostituire (la residenza non si può scegliere)

**Ricerca**

- ✅ Nessuna richiesta a ogni lettera: la ricerca parte solo con Invio o con il click sulla lente
- ✅ Città inesistente dalla barra: finestra di avviso del browser e si resta sulla pagina
- ✅ Messaggio con il testo cercato: `Nessun risultato trovato per "...", ci dispiace, controlla la città inserita e riprova.`
- ✅ Città inesistente scritta a mano nell'URL: pagina 404, con l'indirizzo che resta quello scritto

**Card e tabella**

- ✅ 4 card (vento, probabilità di pioggia, temperatura, umidità) con il valore di adesso e la previsione accanto
- ✅ Previsione con il suo orario ("alle 18:00") e una freccia su, giù o "=" per l'andamento
- ✅ Tabella delle previsioni ogni 3 ore, un giorno alla volta: si parte da oggi e si scorre con i bottoni "Giorno precedente" e "Giorno successivo"
- ✅ Bottoni disattivati sul primo e sull'ultimo giorno disponibile

**Sidebar**

- ✅ Città, paese, ora del luogo e cuore dei preferiti
- ✅ Temperatura, tipo di tempo e icona del meteo: in riga su telefono e tablet, in colonna e centrati da desktop
- ✅ Avviso rosso di attenzione con pioggia forte e neve
- ✅ Alba e tramonto nel fuso orario del luogo, con il tempo che manca o che è passato ("tra 2 ore")
- ✅ Temperatura percepita confrontata con quella reale ("2° in meno")

**Grafica e temi**

- ✅ Pagina bianca, con card, tabella, badge e sidebar che cambiano colore col meteo: azzurro chiaro col sereno, sempre più scuro col brutto tempo, quasi bianco con la neve
- ✅ 6 categorie: Sereno, Nubi sparse, Nuvoloso, Pioggia, Pioggia forte, Neve
- ✅ Intestazione e footer blu scuro, intestazione fissa in alto a ogni larghezza
- ✅ Tema chiaro e scuro con un bottone nell'intestazione (luna e sole), la scelta resta salvata
- ✅ Nel tema scuro la pagina diventa blu notte e il contenuto un po' più scuro, header e footer restano uguali
- ✅ Pagina 404 con le icone di una nuvola e di un sole ai lati del numero
- ✅ Intestazione e footer blu scuro, intestazione fissa in alto da 768px in su
- ✅ Footer con lo spazio per il badge di Netlify sul telefono

## Layout responsive

| Parte           | Telefono (fino a 575px)                                    | Da 576px e tablet (fino a 991px) | Desktop (da 992px)                           |
| --------------- | ---------------------------------------------------------- | -------------------------------- | -------------------------------------------- |
| Intestazione    | data e bottone del tema in alto, ricerca e preferiti sotto | come il telefono                 | tutto su una riga, bottone del tema a destra |
| Sidebar         | in alto, larga quanto la pagina                            | in alto, larga quanto la pagina  | a destra, un terzo della pagina              |
| Card dei valori | una per riga                                               | due per riga                     | due per riga                                 |
| Tabella         | in fondo, scorre di lato se non ci sta                     | in fondo                         | sotto le card                                |

## Struttura del progetto

public/
└── \_redirects → fa aprire index.html per ogni indirizzo, serve a Netlify per le rotte
src/
├── api/
│ └── openweather.js → cercaLuogo e caricaMeteo, le chiamate a OpenWeatherMap
├── components/
│ ├── BarraRicerca.jsx → campo di ricerca con la lente
│ ├── CardMeteo.jsx → card di un valore con la previsione e la freccia
│ ├── Footer.jsx → anno automatico, © e nome
│ ├── IconaMeteo.jsx → icona giusta per ogni categoria
│ ├── Intestazione.jsx → data, ricerca, preferiti e bottone del tema
│ ├── ModaleLimite.jsx → scelta del preferito da sostituire
│ ├── ModaleResidenza.jsx → richiesta del comune alla prima apertura
│ ├── Preferiti.jsx → elenco dei preferiti con la X
│ ├── Sidebar.jsx → città, temperatura, alba, tramonto, percepita e cuore
│ └── TabellaPrevisioni.jsx → previsioni ogni 3 ore, un giorno alla volta
├── pages/
│ ├── Home.jsx → redirect alla residenza
│ ├── NonTrovata.jsx → pagina 404
│ └── PaginaMeteo.jsx → legge la città dall'URL, fa la fetch e mostra tutto
├── utils/
│ └── meteo.js → categorie, etichette, messaggi e orari nel fuso del luogo
├── App.jsx → stato condiviso (preferiti, residenza, tema), rotte e modali
├── index.css → colori dei temi e poche regole personalizzate
└── main.jsx → avvio, BrowserRouter e import di Bootstrap e CSS
.env → key di OpenWeatherMap (non caricato su GitHub)
.env.example → esempio del .env senza la key vera
.gitignore
index.html
package-lock.json
package.json
README.md
vite.config.js

- **App.jsx**: tiene lo stato che serve a più pagine (preferiti, residenza, tema del meteo, tema chiaro o scuro)
  e lo salva in `localStorage`. Mette sul contenitore principale la classe `tema-<categoria>` e, se serve, la classe `scuro`.
- **PaginaMeteo.jsx**: prende la città da `useParams` e chiede i dati all'API. Se la città non esiste mostra la 404,
  altrimenti passa i dati a card, tabella e sidebar.
- **openweather.js**: unico file che legge la key dal `.env` e parla con OpenWeatherMap.
- **meteo.js**: trasforma il codice meteo dell'API in una delle 6 categorie e converte gli orari nel fuso del luogo.

## Rotte

| Indirizzo       | Pagina                                                        |
| --------------- | ------------------------------------------------------------- |
| `/`             | redirect al meteo della città di residenza                    |
| `/meteo/:citta` | meteo della città indicata, pagina 404 se la città non esiste |
| `*`             | pagina 404, compreso `/meteo` senza città                     |

## Librerie esterne

- [React Router](https://reactrouter.com/) per le rotte e il parametro della città nell'URL
- [React Bootstrap](https://react-bootstrap.github.io/) per griglia, card, tabella, modali e form
- [Bootstrap 5.3](https://getbootstrap.com/) per le classi utility
- [React Icons](https://react-icons.github.io/react-icons/) con il set `wi` per il meteo e `fa` per lente, cuore, X, casetta, frecce, luna e sole

## API utilizzate

**[OpenWeatherMap](https://openweathermap.org/api)** (richiede una key gratuita), sempre con `units=metric` e `lang=it`

| Richiesta                                | Restituisce                                           |
| ---------------------------------------- | ----------------------------------------------------- |
| `/geo/1.0/direct?q={città}`              | nome, coordinate e paese della città cercata          |
| `/data/2.5/weather?lat={lat}&lon={lon}`  | meteo attuale, temperatura percepita, alba e tramonto |
| `/data/2.5/forecast?lat={lat}&lon={lon}` | previsioni ogni 3 ore per 5 giorni (40 valori)        |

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

## Pubblicazione

Il sito è pubblicato su [Netlify](https://www.netlify.com/), collegato al repository GitHub:
ogni push sul branch `main` rifà la build e aggiorna il sito da solo.

- **Build:** Netlify esegue `npm run build` sui suoi server e pubblica la cartella `dist`
- **Key:** `VITE_OWM_KEY` è salvata nelle variabili d'ambiente di Netlify, perché il `.env` non è su GitHub
- **Rotte:** il file `public/_redirects` (`/*    /index.html   200`) manda `index.html` per ogni indirizzo,
  così `/meteo/Roma` funziona anche aprendolo da un link o ricaricando la pagina
- **Badge:** con il piano gratuito Netlify aggiunge il riquadro "Powered by Netlify" in basso a destra;
  sul telefono il footer ha uno spazio in più in fondo (classe `spazio-badge`) per non farsi coprire la scritta

La key di una variabile `VITE_` finisce dentro il JavaScript pubblicato: per una key gratuita di un progetto
del corso va bene, ma chi apre gli strumenti per sviluppatori la può leggere.

## Realizzato da

| Persona           | Ruolo                   |
| ----------------- | ----------------------- |
| Manuel Burgalassi | README, React, JSX, CSS |
