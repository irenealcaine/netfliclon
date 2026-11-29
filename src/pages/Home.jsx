import React from 'react'
import { useState } from 'react'
import Main from '../components/Main'
import Row from '../components/Row'
import requests from '../Requests'

const Home = () => {
  const [tab, setTab] = useState('movies')

  return (
    <div>
      <Main type={tab === 'series' ? 'tv' : 'movie'} />

      <div className='flex gap-6 px-4 pt-6'>
        <button
          onClick={() => setTab('movies')}
          className={`text-lg font-bold cursor-pointer ${tab === 'movies' ? 'text-white border-b-2 border-red-600' : 'text-gray-400 hover:text-white'}`}
        >
          Películas
        </button>
        <button
          onClick={() => setTab('series')}
          className={`text-lg font-bold cursor-pointer ${tab === 'series' ? 'text-white border-b-2 border-red-600' : 'text-gray-400 hover:text-white'}`}
        >
          Series
        </button>
      </div>

      {tab === 'movies' ? (
        <>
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
        </>
      ) : (
        <>
          <Row rowID='s1' title='Novedades' type='tv' fetchURL={requests.requestSeriesOnTheAir} />
          <Row rowID='s2' title='Populares' type='tv' fetchURL={requests.requestSeriesPopular} />
          <Row rowID='s3' title='Tendencias' type='tv' fetchURL={requests.requestSeriesTrending} />
          <Row rowID='s4' title='Mejor valoradas' type='tv' fetchURL={requests.requestSeriesTopRated} />
          <Row rowID='s5' title='Acción' type='tv' fetchURL={requests.requestSeriesAction} />
          <Row rowID='s6' title='Comedia' type='tv' fetchURL={requests.requestSeriesComedy} />
          <Row rowID='s7' title='Drama' type='tv' fetchURL={requests.requestSeriesDrama} />
          <Row rowID='s8' title='Misterio' type='tv' fetchURL={requests.requestSeriesMystery} />
          <Row rowID='s9' title='Ciencia ficción' type='tv' fetchURL={requests.requestSeriesSciFi} />
          <Row rowID='s10' title='Animación' type='tv' fetchURL={requests.requestSeriesAnimation} />
          <Row rowID='s11' title='Crimen' type='tv' fetchURL={requests.requestSeriesCrime} />
          <Row rowID='s12' title='Las más votadas' type='tv' fetchURL={requests.requestSeriesMostVoted} />
        </>
      )}
    </div>
  )
}

export default Home
