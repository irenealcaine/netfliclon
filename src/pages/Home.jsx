import React from 'react'
import { useSearchParams } from 'react-router-dom'
import Main from '../components/Main'
import Row from '../components/Row'
import MyList from '../components/MyList'
import getRequests from '../Requests'
import { useLanguage } from '../context/LanguageContext'

const Home = () => {
  const [searchParams, setSearchParams] = useSearchParams()
  const { language } = useLanguage()
  const requests = getRequests(language)
  const tab = searchParams.get('tab') === 'series' ? 'series' : 'movies'

  const movieRows = [
    { id: 'upcoming', title: 'Novedades', url: requests.requestUpcoming },
    { id: 'nowplaying', title: 'En cartelera', url: requests.requestNowPlaying },
    { id: 'popular', title: 'Populares', url: requests.requestPopular },
    { id: 'trending', title: 'Tendencias', url: requests.requestTrending },
    { id: 'top', title: 'Mejor valoradas', url: requests.requestTopRated },
    { id: 'action', title: 'Acción', url: requests.requestAction, genre: true },
    { id: 'comedy', title: 'Comedia', url: requests.requestComedy, genre: true },
    { id: 'horror', title: 'Terror', url: requests.requestHorror, genre: true },
    { id: 'scifi', title: 'Ciencia ficción', url: requests.requestSciFi, genre: true },
    { id: 'animation', title: 'Animación', url: requests.requestAnimation, genre: true },
    { id: 'romance', title: 'Romance', url: requests.requestRomance, genre: true },
    { id: 'crime', title: 'Crimen y suspenso', url: requests.requestCrime, genre: true },
    { id: 'voted', title: 'Las más votadas', url: requests.requestMostVoted },
  ]

  const seriesRows = [
    { id: 'ontheair', title: 'Novedades', url: requests.requestSeriesOnTheAir },
    { id: 'airingtoday', title: 'En emisión hoy', url: requests.requestSeriesAiringToday },
    { id: 'popular', title: 'Populares', url: requests.requestSeriesPopular },
    { id: 'trending', title: 'Tendencias', url: requests.requestSeriesTrending },
    { id: 'trendingday', title: 'Tendencias del día', url: requests.requestSeriesTrendingDay },
    { id: 'top', title: 'Mejor valoradas', url: requests.requestSeriesTopRated },
    { id: 'action', title: 'Acción', url: requests.requestSeriesAction, genre: true },
    { id: 'comedy', title: 'Comedia', url: requests.requestSeriesComedy, genre: true },
    { id: 'drama', title: 'Drama', url: requests.requestSeriesDrama, genre: true },
    { id: 'mystery', title: 'Misterio', url: requests.requestSeriesMystery, genre: true },
    { id: 'scifi', title: 'Ciencia ficción', url: requests.requestSeriesSciFi, genre: true },
    { id: 'animation', title: 'Animación', url: requests.requestSeriesAnimation, genre: true },
    { id: 'crime', title: 'Crimen', url: requests.requestSeriesCrime, genre: true },
    { id: 'voted', title: 'Las más votadas', url: requests.requestSeriesMostVoted },
  ]

  const rows = tab === 'series' ? seriesRows : movieRows
  const type = tab === 'series' ? 'tv' : 'movie'
  const chips = rows.filter((row) => row.genre)

  const changeTab = (value) => {
    if (value === 'movies') {
      setSearchParams({}, { replace: true })
    } else {
      setSearchParams({ tab: value }, { replace: true })
    }
  }

  const scrollToRow = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div>
      <Main type={type} />

      <MyList />

      <div className='flex gap-6 px-4 md:px-12 pt-6'>
        <button
          onClick={() => changeTab('movies')}
          className={`text-lg font-bold cursor-pointer ${tab === 'movies' ? 'text-white border-b-2 border-red-600' : 'text-gray-400 hover:text-white'}`}
        >
          Películas
        </button>
        <button
          onClick={() => changeTab('series')}
          className={`text-lg font-bold cursor-pointer ${tab === 'series' ? 'text-white border-b-2 border-red-600' : 'text-gray-400 hover:text-white'}`}
        >
          Series
        </button>
      </div>

      <div className='flex gap-2 px-4 md:px-12 pt-4 overflow-x-auto scrollbar-hide'>
        {chips.map((chip) => (
          <button
            key={chip.id}
            onClick={() => scrollToRow(chip.id)}
            className='shrink-0 bg-white/10 hover:bg-white/20 text-white px-4 py-1.5 rounded-full text-sm transition cursor-pointer'
          >
            {chip.title}
          </button>
        ))}
      </div>

      <div className='mt-4'>
        <Row id='trending-all' title='Tendencias generales' fetchURL={requests.requestTrendingAll} />
      </div>

      <div className='mt-4'>
        {rows.map((row) => (
          <Row key={row.id} id={row.id} title={row.title} fetchURL={row.url} type={type} lazy />
        ))}
      </div>
    </div>
  )
}

export default Home
