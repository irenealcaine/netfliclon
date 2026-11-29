import React from 'react'
import Main from '../components/Main'
import Row from '../components/Row'
import requests from '../Requests'

const Home = () => {
  return (
    <div>
      <Main />
      <Row rowID='1' title='Novedades' fetchURL={requests.requestUpcoming} />
      <Row rowID='2' title='Populares' fetchURL={requests.requestPopular} />
      <Row rowID='3' title='Tendencias' fetchURL={requests.requestTrending} />
      <Row rowID='4' title='Mejor valoradas' fetchURL={requests.requestTopRated} />
      <Row rowID='6' title='Acción' fetchURL={requests.requestAction} />
      <Row rowID='7' title='Comedia' fetchURL={requests.requestComedy} />
      <Row rowID='8' title='Terror' fetchURL={requests.requestHorror} />
      <Row rowID='9' title='Ciencia ficción' fetchURL={requests.requestSciFi} />
      <Row rowID='10' title='Animación' fetchURL={requests.requestAnimation} />
      <Row rowID='11' title='Romance' fetchURL={requests.requestRomance} />
      <Row rowID='12' title='Crimen y suspenso' fetchURL={requests.requestCrime} />
      <Row rowID='13' title='Las más votadas' fetchURL={requests.requestMostVoted} />
    </div>
  )
}

export default Home
