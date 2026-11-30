import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { MdArrowBack, MdCalendarToday, MdSchedule, MdStar, MdLanguage } from 'react-icons/md'
import { FaPlay } from 'react-icons/fa'
import RowActors from '../components/RowActors'
import RowSimilars from '../components/RowSimilars'
import FavoriteButton from '../components/FavoriteButton'
import WatchLaterButton from '../components/WatchLaterButton'
import ImageGallery from '../components/ImageGallery'
import placeholder from '../images/placeholder.jpg'

const formatRuntime = (mins) => {
  if (!mins) return null
  const h = Math.floor(mins / 60)
  const m = mins % 60
  return `${h}h ${m}min`
}

const Details = ({ type = 'movie' }) => {
  const { id } = useParams()
  const [data, setData] = useState(null)
  const [images, setImages] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  const key = process.env.REACT_APP_API_KEY
  const media = type === 'tv' ? 'tv' : 'movie'

  useEffect(() => {
    let active = true
    setLoading(true)
    setError(false)
    setData(null)
    setImages([])
    axios.get(`https://api.themoviedb.org/3/${media}/${id}?api_key=${key}&language=es-ES`)
      .then((res) => {
        if (!active) return
        setData(res.data)
        window.scrollTo({ top: 0, behavior: 'smooth' })
      })
      .catch(() => {
        if (active) setError(true)
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    axios.get(`https://api.themoviedb.org/3/${media}/${id}/images?api_key=${key}`)
      .then((res) => {
        if (!active) return
        const backdrops = res.data.backdrops || []
        const posters = res.data.posters || []
        setImages([...backdrops, ...posters])
      })
      .catch(() => {})
    return () => { active = false }
  }, [id, media, key])

  const imageOnErrorHandler = (event) => {
    event.currentTarget.src = placeholder
  }

  if (loading) {
    return (
      <div className='min-h-screen text-white'>
        <div className='w-full h-[50vh] min-h-[380px] bg-gray-900 animate-pulse' />
        <div className='px-4 md:px-12 -mt-24 relative z-10'>
          <div className='flex flex-col md:flex-row gap-6'>
            <div className='w-36 md:w-64 h-52 md:h-96 bg-gray-800 animate-pulse rounded-lg' />
            <div className='flex-1 space-y-4'>
              <div className='h-8 w-2/3 bg-gray-800 animate-pulse rounded' />
              <div className='h-4 w-1/3 bg-gray-800 animate-pulse rounded' />
              <div className='h-4 w-full bg-gray-800 animate-pulse rounded' />
              <div className='h-4 w-5/6 bg-gray-800 animate-pulse rounded' />
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (error || !data) {
    return (
      <div className='min-h-screen text-white flex flex-col items-center justify-center gap-4'>
        <h1 className='text-2xl font-bold'>No se pudo cargar este título</h1>
        <Link to='/' className='text-red-600 hover:underline'>Volver al inicio</Link>
      </div>
    )
  }

  const title = data.title || data.name
  const releaseDate = data.release_date || data.first_air_date
  const year = releaseDate ? releaseDate.slice(0, 4) : null
  const genres = data.genres || []
  const runtimeText = type === 'movie' ? formatRuntime(data.runtime) : null

  const requests = {
    requestActors: `https://api.themoviedb.org/3/${media}/${id}/credits?api_key=${key}&language=es-ES`,
    requestSimilars: `https://api.themoviedb.org/3/${media}/${id}/similar?api_key=${key}&language=es-ES&page=1`,
  }

  return (
    <div className='min-h-screen text-white'>
      <div className='relative w-full h-[50vh] min-h-[380px]'>
        <img
          className='absolute inset-0 w-full h-full object-cover'
          src={`https://image.tmdb.org/t/p/original${data.backdrop_path}`}
          alt={title}
          onError={imageOnErrorHandler}
        />
        <div className='absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/20' />
        <Link to='/' className='absolute top-20 left-4 md:left-12 inline-flex items-center gap-2 text-gray-300 hover:text-white transition'>
          <MdArrowBack /> Volver
        </Link>
      </div>

      <div className='-mt-24 relative z-10'>
        <div className='px-4 md:px-12'>
          <div className='flex flex-col md:flex-row gap-6'>
            <img
              src={`https://image.tmdb.org/t/p/original${data.poster_path}`}
              alt={title}
              className='w-36 md:w-64 rounded-lg shadow-2xl self-start'
              onError={imageOnErrorHandler}
            />

            <div className='flex-1'>
              <h1 className='text-3xl md:text-5xl font-bold'>{title}</h1>
              {data.tagline && <p className='text-lg md:text-2xl text-gray-300 mt-1'>{data.tagline}</p>}

              {genres.length > 0 && (
                <div className='flex flex-wrap gap-2 mt-3'>
                  {genres.map((genre) => (
                    <span key={genre.id} className='bg-white/10 rounded-full px-3 py-1 text-xs md:text-sm text-gray-200'>
                      {genre.name}
                    </span>
                  ))}
                </div>
              )}

              <div className='my-4 flex flex-wrap items-center gap-2'>
                <Link to='/details/video'>
                  <button className='flex items-center gap-2 bg-white text-black font-bold px-6 py-2 rounded hover:bg-white/80 transition'>
                    <FaPlay size={14} /> Reproducir
                  </button>
                </Link>
                <WatchLaterButton item={data} type={type} />
                <FavoriteButton item={data} type={type} />
              </div>

              <p className='text-gray-200 text-justify leading-relaxed max-w-3xl'>{data.overview}</p>

              <div className='flex flex-wrap items-center gap-x-4 gap-y-2 mt-4 text-sm text-gray-300'>
                {year && (
                  <span className='flex items-center gap-1'><MdCalendarToday className='text-red-600' /> {year}</span>
                )}
                {runtimeText && (
                  <span className='flex items-center gap-1'><MdSchedule className='text-red-600' /> {runtimeText}</span>
                )}
                {type === 'tv' && data.number_of_seasons ? (
                  <span className='flex items-center gap-1'><MdSchedule className='text-red-600' /> {data.number_of_seasons} temporadas</span>
                ) : null}
                {type === 'tv' && data.number_of_episodes ? (
                  <span>{data.number_of_episodes} episodios</span>
                ) : null}
                {data.vote_average ? (
                  <span className='flex items-center gap-1 text-yellow-400'><MdStar /> {data.vote_average.toFixed(1)}/10</span>
                ) : null}
                {data.vote_count ? (
                  <span className='text-gray-400'>({data.vote_count} votos)</span>
                ) : null}
                {data.original_language && (
                  <span className='flex items-center gap-1'><MdLanguage className='text-red-600' /> {data.original_language.toUpperCase()}</span>
                )}
              </div>

              {data.status && (
                <p className='text-sm text-gray-400 mt-3'>Estado: {data.status}</p>
              )}
            </div>
          </div>
        </div>

        <div className='mt-8'>
          <ImageGallery title='Galería' images={images} />
          <RowActors title='Actores' fetchURL={requests.requestActors} />
          <RowSimilars title={type === 'tv' ? 'Series similares' : 'Películas similares'} type={type} fetchURL={requests.requestSimilars} />
        </div>
      </div>
    </div>
  )
}

export default Details
