import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { MdArrowBack, MdSearchOff } from 'react-icons/md'
import Movie from '../components/Movie'
import { useLanguage } from '../context/LanguageContext'

const currentYear = new Date().getFullYear()
const YEARS = Array.from({ length: currentYear - 1899 }, (_, i) => currentYear - i)

const SORT_OPTIONS = [
  { value: 'popularity.desc', label: 'Populares' },
  { value: 'vote_average.desc', label: 'Mejor valoradas' },
  { value: 'release_date.desc', label: 'Más recientes' },
  { value: 'vote_count.desc', label: 'Más votadas' },
]

const RATING_OPTIONS = [
  { value: 0, label: 'Todas las notas' },
  { value: 5, label: '5 o más' },
  { value: 6, label: '6 o más' },
  { value: 7, label: '7 o más' },
  { value: 8, label: '8 o más' },
  { value: 9, label: '9 o más' },
]

const Explore = () => {
  const [type, setType] = useState('movie')
  const [genres, setGenres] = useState([])
  const [genreId, setGenreId] = useState('')
  const [year, setYear] = useState('')
  const [rating, setRating] = useState(0)
  const [sortBy, setSortBy] = useState('popularity.desc')
  const [results, setResults] = useState([])
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [totalResults, setTotalResults] = useState(0)
  const [loading, setLoading] = useState(true)
  const [loadingMore, setLoadingMore] = useState(false)

  const key = process.env.REACT_APP_API_KEY
  const media = type === 'tv' ? 'tv' : 'movie'
  const { language } = useLanguage()

  useEffect(() => {
    let active = true
    axios.get(`https://api.themoviedb.org/3/genre/${media}/list?api_key=${key}&language=${language}`)
      .then((res) => {
        if (active) setGenres(res.data.genres || [])
      })
      .catch(() => {
        if (active) setGenres([])
      })
    return () => { active = false }
  }, [media, key, language])

  const changeType = (value) => {
    if (value === type) return
    setType(value)
    setGenreId('')
    setYear('')
    setRating(0)
  }

  const buildUrl = (pageNum) => {
    const params = new URLSearchParams()
    params.set('api_key', key)
    params.set('language', language)
    params.set('sort_by', sortBy)
    params.set('page', String(pageNum))
    if (genreId) params.set('with_genres', genreId)
    if (year) params.set(media === 'movie' ? 'primary_release_year' : 'first_air_date_year', year)
    if (rating) params.set('vote_average.gte', String(rating))
    return `https://api.themoviedb.org/3/discover/${media}?${params.toString()}`
  }

  useEffect(() => {
    let active = true
    setLoading(true)
    axios.get(buildUrl(1))
      .then((res) => {
        if (!active) return
        setResults((res.data.results || []).filter((item) => item.backdrop_path))
        setPage(1)
        setTotalPages(res.data.total_pages || 1)
        setTotalResults(res.data.total_results || 0)
      })
      .catch(() => {
        if (active) setResults([])
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => { active = false }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [media, genreId, year, rating, sortBy, key, language])

  const loadMore = () => {
    const next = page + 1
    setLoadingMore(true)
    axios.get(buildUrl(next))
      .then((res) => {
        setResults((prev) => [...prev, ...(res.data.results || []).filter((item) => item.backdrop_path)])
        setPage(next)
      })
      .catch(() => {})
      .finally(() => setLoadingMore(false))
  }

  const selectClass = 'bg-gray-800/80 border border-gray-700 rounded px-3 py-2 text-sm text-white focus:outline-none focus:border-red-600 cursor-pointer'

  return (
    <div className='min-h-screen text-white pt-24'>
      <div className='px-4 md:px-12'>
        <Link to='/' className='inline-flex items-center gap-2 text-gray-400 hover:text-white mb-6 transition'>
          <MdArrowBack /> Volver
        </Link>
        <h1 className='text-2xl md:text-4xl font-bold mb-6'>Explorar</h1>

        <div className='flex gap-2 mb-4'>
          <button
            onClick={() => changeType('movie')}
            className={`px-4 py-2 rounded-full font-semibold transition cursor-pointer ${type === 'movie' ? 'bg-red-600 text-white' : 'bg-white/10 text-gray-300 hover:bg-white/20'}`}
          >
            Películas
          </button>
          <button
            onClick={() => changeType('tv')}
            className={`px-4 py-2 rounded-full font-semibold transition cursor-pointer ${type === 'tv' ? 'bg-red-600 text-white' : 'bg-white/10 text-gray-300 hover:bg-white/20'}`}
          >
            Series
          </button>
        </div>

        <div className='flex flex-wrap gap-3'>
          <select value={genreId} onChange={(e) => setGenreId(e.target.value)} className={selectClass}>
            <option value=''>Todos los géneros</option>
            {genres.map((g) => (
              <option key={g.id} value={g.id}>{g.name}</option>
            ))}
          </select>

          <select value={year} onChange={(e) => setYear(e.target.value)} className={selectClass}>
            <option value=''>Todos los años</option>
            {YEARS.map((y) => (
              <option key={y} value={y}>{y}</option>
            ))}
          </select>

          <select value={rating} onChange={(e) => setRating(Number(e.target.value))} className={selectClass}>
            {RATING_OPTIONS.map((r) => (
              <option key={r.value} value={r.value}>{r.label}</option>
            ))}
          </select>

          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className={selectClass}>
            {SORT_OPTIONS.map((s) => (
              <option key={s.value} value={s.value}>{s.label}</option>
            ))}
          </select>
        </div>

        {!loading && (
          <p className='text-gray-400 text-sm mt-4'>{totalResults} resultados</p>
        )}

        <div className='mt-6'>
          {loading ? (
            <div className='flex flex-wrap gap-4'>
              {Array.from({ length: 10 }).map((_, i) => (
                <div key={i} className='w-[160px] md:w-[240px] h-[90px] md:h-[135px] bg-gray-800/70 animate-pulse rounded' />
              ))}
            </div>
          ) : results.length === 0 ? (
            <div className='flex flex-col items-center justify-center text-gray-400 py-20'>
              <MdSearchOff size={48} />
              <p className='mt-4'>No se encontraron resultados con estos filtros</p>
            </div>
          ) : (
            <>
              <div className='flex flex-wrap'>
                {results.map((item) => (
                  <Movie key={item.id} item={item} type={type} />
                ))}
              </div>

              {page < totalPages && (
                <div className='flex justify-center mt-6'>
                  <button
                    onClick={loadMore}
                    disabled={loadingMore}
                    className='bg-red-600 hover:bg-red-700 text-white px-8 py-2 rounded-full font-semibold transition cursor-pointer disabled:opacity-60'
                  >
                    {loadingMore ? 'Cargando...' : 'Cargar más'}
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export default Explore
