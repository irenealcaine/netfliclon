import React from 'react'
import { useState } from 'react'
import Main from '../components/Main'
import Row from '../components/Row'
import requests from '../Requests'

const movieRows = [
  { id: 'upcoming', title: 'Novedades', url: requests.requestUpcoming },
  { id: 'popular', title: 'Populares', url: requests.requestPopular },
  { id: 'trending', title: 'Tendencias', url: requests.requestTrending },
  { id: 'top', title: 'Mejor valoradas', url: requests.requestTopRated },
  { id: 'action', title: 'Acción', url: requests.requestAction },
  { id: 'comedy', title: 'Comedia', url: requests.requestComedy },
  { id: 'horror', title: 'Terror', url: requests.requestHorror },
  { id: 'scifi', title: 'Ciencia ficción', url: requests.requestSciFi },
  { id: 'animation', title: 'Animación', url: requests.requestAnimation },
  { id: 'romance', title: 'Romance', url: requests.requestRomance },
  { id: 'crime', title: 'Crimen y suspenso', url: requests.requestCrime },
  { id: 'voted', title: 'Las más votadas', url: requests.requestMostVoted },
]

const seriesRows = [
  { id: 'ontheair', title: 'Novedades', url: requests.requestSeriesOnTheAir },
  { id: 'popular', title: 'Populares', url: requests.requestSeriesPopular },
  { id: 'trending', title: 'Tendencias', url: requests.requestSeriesTrending },
  { id: 'top', title: 'Mejor valoradas', url: requests.requestSeriesTopRated },
  { id: 'action', title: 'Acción', url: requests.requestSeriesAction },
  { id: 'comedy', title: 'Comedia', url: requests.requestSeriesComedy },
  { id: 'drama', title: 'Drama', url: requests.requestSeriesDrama },
  { id: 'mystery', title: 'Misterio', url: requests.requestSeriesMystery },
  { id: 'scifi', title: 'Ciencia ficción', url: requests.requestSeriesSciFi },
  { id: 'animation', title: 'Animación', url: requests.requestSeriesAnimation },
  { id: 'crime', title: 'Crimen', url: requests.requestSeriesCrime },
  { id: 'voted', title: 'Las más votadas', url: requests.requestSeriesMostVoted },
]

const Home = () => {
  const [tab, setTab] = useState('movies')

  const rows = tab === 'series' ? seriesRows : movieRows
  const type = tab === 'series' ? 'tv' : 'movie'

  return (
    <div>
      <Main type={type} />

      <div className='flex gap-6 px-4 md:px-12 pt-6'>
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

      {rows.map((row) => (
        <Row key={row.id} title={row.title} fetchURL={row.url} type={type} />
      ))}
    </div>
  )
}

export default Home
