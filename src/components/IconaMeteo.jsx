import { WiDaySunny, WiNightClear, WiDayCloudy, WiNightAltCloudy, WiCloudy, WiRain, WiStormShowers, WiSnow } from 'react-icons/wi'

/* icona della categoria, di notte sereno e nubi sparse mostrano la luna */
function IconaMeteo({ categoria, notte, className }) {
  let icona = <WiSnow />

  if (categoria === 'sereno') icona = notte ? <WiNightClear /> : <WiDaySunny />
  if (categoria === 'nubi-sparse') icona = notte ? <WiNightAltCloudy /> : <WiDayCloudy />
  if (categoria === 'nuvoloso') icona = <WiCloudy />
  if (categoria === 'pioggia') icona = <WiRain />
  if (categoria === 'pioggia-forte') icona = <WiStormShowers />

  return <span className={className} aria-hidden="true">{icona}</span>
}

export default IconaMeteo