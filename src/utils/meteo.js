/* testo mostrato per ogni categoria */
export const etichetteMeteo = {
  'sereno': 'Sereno',
  'nubi-sparse': 'Nubi sparse',
  'nuvoloso': 'Nuvoloso',
  'pioggia': 'Pioggia',
  'pioggia-forte': 'Pioggia forte',
  'neve': 'Neve',
}

/* trasforma il codice meteo di openweather in una delle nostre sei categorie */
export const categoriaMeteo = (codice) => {
  if (codice === 800) return 'sereno'
  if (codice === 801 || codice === 802) return 'nubi-sparse'
  if (codice >= 803) return 'nuvoloso'
  if (codice >= 700) return 'nuvoloso' // nebbia e foschia
  if (codice >= 600) return 'neve'
  if (codice >= 300 && codice < 400) return 'pioggia' // pioviggine
  if (codice < 300) return 'pioggia-forte' // temporali
  if ([502, 503, 504, 522, 531].includes(codice)) return 'pioggia-forte'
  return 'pioggia'
}

/* categorie che mostrano il simbolo rosso */
export const serveAttenzione = (categoria) => categoria === 'pioggia-forte' || categoria === 'neve'

export const messaggioNonTrovata = (nome) =>  `Nessun risultato trovato per "${nome}", ci dispiace, controlla la città inserita e riprova.`

/* da codice a nome del paese, IT diventa Italia */
export const nomePaese = (codice) => {
  try {
    return new Intl.DisplayNames(['it'], { type: 'region' }).of(codice)
  } catch {
    return codice
  }
}

/* data del luogo, openweather dà i secondi unix e lo scarto del fuso in secondi */
const dataLocale = (secondi, fuso) => new Date((secondi + fuso) * 1000)

export const oraLocale = (secondi, fuso) =>
  dataLocale(secondi, fuso).toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit', timeZone: 'UTC' })

export const giornoLocale = (secondi, fuso) =>
  dataLocale(secondi, fuso).toLocaleDateString('it-IT', { day: '2-digit', month: '2-digit', timeZone: 'UTC' })

/* distanza da adesso a parole, tipo "tra 3 ore" o "2 ore fa" */
export const tempoRelativo = (secondi, adesso) => {
  const minuti = Math.round((secondi * 1000 - adesso) / 60000)
  const assoluti = Math.abs(minuti)
  let testo

  if (assoluti < 60) {
    testo = `${assoluti} ${assoluti === 1 ? 'minuto' : 'minuti'}`
  } else {
    const ore = Math.round(assoluti / 60)
    testo = `${ore} ${ore === 1 ? 'ora' : 'ore'}`
  }

  return minuti >= 0 ? `tra ${testo}` : `${testo} fa`
}