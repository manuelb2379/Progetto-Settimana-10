import { Navigate } from 'react-router'

function Home({ residenza }) {
  if (!residenza) return null // si aspetta la scelta nella modale

  return <Navigate to={`/meteo/${encodeURIComponent(residenza.nome)}`} replace />
}

export default Home