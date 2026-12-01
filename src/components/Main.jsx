import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { FaPlay, FaStar } from 'react-icons/fa'
import { AiOutlineInfoCircle } from 'react-icons/ai'
import getRequests from '../Requests'
import { useLanguage } from '../context/LanguageContext'
import WatchLaterButton from './WatchLaterButton'
import FavoriteButton from './FavoriteButton'
import placeholder from '../images/placeholder.jpg'

const FEATURED_COUNT = 6
const ROTATE_INTERVAL = 5000

const Main = ({ type = 'movie' }) => {
  const [featured, setFeatured] = useState([])
  const [index, setIndex] = useState(0)
  const [trailerKey, setTrailerKey] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const [genres, setGenres] = useState([])

  const key = process.env.REACT_APP_API_KEY
  const media = type === 'tv' ? 'tv' : 'movie'
  const { language, t } = useLanguage()
  const fetchURL = type === 'movie' ? getRequests(language).requestPopular : getRequests(language).requestSeriesPopular

  useEffect(() => {
    let active = true
    setLoading(true)
    setError(false)
    axios.get(fetchURL)
      .then((res) => {
        if (!active) return
        const withBackdrop = (res.data.results || []).filter((item) => item.backdrop_path)
        setFeatured(withBackdrop.slice(0, FEATURED_COUNT))
        setIndex(0)
      })
      .catch(() => {
        if (active) setError(true)
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => { active = false }
  }, [fetchURL])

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

  const movie = featured[index]
  const movieId = movie?.id

  useEffect(() => {
    if (!movieId) return
    let active = true
    setTrailerKey(null)
    axios.get(`https://api.themoviedb.org/3/${media}/${movieId}/videos?api_key=${key}&language=${language}`)
      .then((res) => {
        if (!active) return
        const trailer = (res.data.results || []).find((v) => v.type === 'Trailer' && v.site === 'YouTube')
        setTrailerKey(trailer ? trailer.key : null)
      })
      .catch(() => {
        if (active) setTrailerKey(null)
      })
    return () => { active = false }
  }, [movieId, media, key, language])

  useEffect(() => {
    if (featured.length <= 1) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const interval = setInterval(() => {
      setIndex((i) => (i + 1) % featured.length)
    }, ROTATE_INTERVAL)
    return () => clearInterval(interval)
  }, [featured.length])

  const truncateString = (str, num) => {
    if (str?.length > num) return str.slice(0, num) + '...'
    return str
  }

  const imageOnErrorHandler = (event) => {
    event.currentTarget.src = placeholder
  }

  if (loading) {
    return (
      <div className='relative w-full h-[75vh] min-h-[500px] bg-gray-900 animate-pulse'>
        <div className='absolute bottom-[15%] left-0 w-full p-4 md:p-12 space-y-4'>
          <div className='h-12 w-2/3 md:w-1/3 bg-gray-800 rounded animate-pulse' />
          <div className='h-4 w-1/4 bg-gray-800 rounded animate-pulse' />
          <div className='h-4 w-full max-w-xl bg-gray-800 rounded animate-pulse' />
        </div>
      </div>
    )
  }

  if (error || !featured.length) {
    return null
  }

  const title = movie.title || movie.name
  const year = (movie.release_date || movie.first_air_date || '').slice(0, 4)
  const genreNames = (movie.genre_ids || [])
    .map((gid) => genres.find((g) => g.id === gid)?.name)
    .filter(Boolean)
    .slice(0, 3)
  const detailLink = type === 'movie' ? `/details/${movie.id}` : `/details/tv/${movie.id}`

  return (
    <div className='relative w-full h-[75vh] min-h-[500px] text-white'>
      {featured.map((item, i) => (
        <img
          key={item.id}
          src={`https://image.tmdb.org/t/p/original${item.backdrop_path}`}
          alt=""
          onError={imageOnErrorHandler}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${i === index ? 'opacity-100' : 'opacity-0'}`}
        />
      ))}
      <div className='absolute inset-0 bg-gradient-to-r from-black/90 via-black/40 to-transparent' />
      <div className='absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black to-transparent' />

      <div key={index} className='absolute bottom-[14%] left-0 w-full p-4 md:p-12 space-y-4 fade-in'>
        <h1 className='text-4xl md:text-6xl font-black drop-shadow-lg max-w-3xl'>{title}</h1>

        <div className='flex items-center gap-4 text-sm md:text-base font-semibold'>
          {movie.vote_average ? (
            <span className='flex items-center gap-1 text-yellow-400'>
              <FaStar /> {movie.vote_average.toFixed(1)}
            </span>
          ) : null}
          {year ? <span className='text-gray-300'>{year}</span> : null}
        </div>

        {genreNames.length > 0 && (
          <div className='flex flex-wrap gap-2'>
            {genreNames.map((name) => (
              <span key={name} className='bg-white/10 rounded-full px-3 py-1 text-xs md:text-sm text-gray-200'>
                {name}
              </span>
            ))}
          </div>
        )}

        <div className='flex items-center gap-3 flex-wrap'>
          <Link to={trailerKey ? `/details/video?key=${trailerKey}` : '/details/video'}>
            <button className='flex items-center gap-2 bg-white text-black font-bold px-6 py-2 rounded hover:bg-white/80 transition'>
              <FaPlay size={16} /> {t('hero.play')}
            </button>
          </Link>
          <Link to={detailLink}>
            <button className='flex items-center gap-2 bg-gray-500/60 text-white font-bold px-6 py-2 rounded hover:bg-gray-500/40 transition'>
              <AiOutlineInfoCircle size={20} /> {t('hero.moreInfo')}
            </button>
          </Link>
          <WatchLaterButton item={movie} type={type} />
          <FavoriteButton item={movie} type={type} />
        </div>

        <p className='max-w-xl text-gray-200 text-sm md:text-base leading-relaxed drop-shadow'>
          {truncateString(movie.overview, 180)}
        </p>
      </div>

      <div className='absolute bottom-4 left-0 right-0 flex justify-center gap-2'>
        {featured.map((item, i) => (
          <button
            key={item.id}
            onClick={() => setIndex(i)}
            aria-label={`Destacado ${i + 1}`}
            className={`h-2 rounded-full transition-all cursor-pointer ${i === index ? 'w-6 bg-red-600' : 'w-2 bg-white/50 hover:bg-white'}`}
          />
        ))}
      </div>
    </div>
  )
}

export default Main
