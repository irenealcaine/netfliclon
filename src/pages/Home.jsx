import React from 'react'
import { useSearchParams } from 'react-router-dom'
import Main from '../components/Main'
import Row from '../components/Row'
import MyList from '../components/MyList'
import getRequests from '../Requests'
import { useLanguage } from '../context/LanguageContext'

const Home = () => {
  const [searchParams, setSearchParams] = useSearchParams()
  const { language, t } = useLanguage()
  const requests = getRequests(language)
  const tab = searchParams.get('tab') === 'series' ? 'series' : 'movies'

  const movieRows = [
    { id: 'upcoming', title: t('row.newReleases'), url: requests.requestUpcoming },
    { id: 'nowplaying', title: t('row.nowPlaying'), url: requests.requestNowPlaying },
    { id: 'popular', title: t('row.popular'), url: requests.requestPopular },
    { id: 'trending', title: t('row.trending'), url: requests.requestTrending },
    { id: 'top', title: t('row.topRated'), url: requests.requestTopRated },
    { id: 'action', title: t('genre.action'), url: requests.requestAction, genre: true },
    { id: 'comedy', title: t('genre.comedy'), url: requests.requestComedy, genre: true },
    { id: 'horror', title: t('genre.horror'), url: requests.requestHorror, genre: true },
    { id: 'scifi', title: t('genre.scifi'), url: requests.requestSciFi, genre: true },
    { id: 'animation', title: t('genre.animation'), url: requests.requestAnimation, genre: true },
    { id: 'romance', title: t('genre.romance'), url: requests.requestRomance, genre: true },
    { id: 'crime', title: t('genre.crimeThriller'), url: requests.requestCrime, genre: true },
    { id: 'voted', title: t('row.mostVoted'), url: requests.requestMostVoted },
  ]

  const seriesRows = [
    { id: 'ontheair', title: t('row.newReleases'), url: requests.requestSeriesOnTheAir },
    { id: 'airingtoday', title: t('row.airingToday'), url: requests.requestSeriesAiringToday },
    { id: 'popular', title: t('row.popular'), url: requests.requestSeriesPopular },
    { id: 'trending', title: t('row.trending'), url: requests.requestSeriesTrending },
    { id: 'trendingday', title: t('row.trendingToday'), url: requests.requestSeriesTrendingDay },
    { id: 'top', title: t('row.topRated'), url: requests.requestSeriesTopRated },
    { id: 'action', title: t('genre.action'), url: requests.requestSeriesAction, genre: true },
    { id: 'comedy', title: t('genre.comedy'), url: requests.requestSeriesComedy, genre: true },
    { id: 'drama', title: t('genre.drama'), url: requests.requestSeriesDrama, genre: true },
    { id: 'mystery', title: t('genre.mystery'), url: requests.requestSeriesMystery, genre: true },
    { id: 'scifi', title: t('genre.scifi'), url: requests.requestSeriesSciFi, genre: true },
    { id: 'animation', title: t('genre.animation'), url: requests.requestSeriesAnimation, genre: true },
    { id: 'crime', title: t('genre.crime'), url: requests.requestSeriesCrime, genre: true },
    { id: 'voted', title: t('row.mostVoted'), url: requests.requestSeriesMostVoted },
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
          aria-pressed={tab === 'movies'}
          className={`text-lg font-bold cursor-pointer ${tab === 'movies' ? 'text-white border-b-2 border-red-600' : 'text-gray-400 hover:text-white'}`}
        >
          {t('tab.movies')}
        </button>
        <button
          onClick={() => changeTab('series')}
          aria-pressed={tab === 'series'}
          className={`text-lg font-bold cursor-pointer ${tab === 'series' ? 'text-white border-b-2 border-red-600' : 'text-gray-400 hover:text-white'}`}
        >
          {t('tab.series')}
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
        <Row id='trending-all' title={t('row.trendingGeneral')} fetchURL={requests.requestTrendingAll} />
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
