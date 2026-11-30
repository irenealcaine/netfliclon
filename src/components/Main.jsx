import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { FaPlay, FaStar } from 'react-icons/fa'
import { AiOutlineInfoCircle } from 'react-icons/ai'
import requests from '../Requests'
import WatchLaterButton from './WatchLaterButton'
import FavoriteButton from './FavoriteButton'

const Main = ({ type = 'movie' }) => {
  const [movies, setMovies] = useState([])
  const movie = movies[Math.floor(Math.random() * movies.length)]
  const fetchURL = type === 'movie' ? requests.requestPopular : requests.requestSeriesPopular

  useEffect(() => {
    axios.get(fetchURL).then((res) => {
      setMovies(res.data.results)
    })
  }, [fetchURL])

  const truncateString = (str, num) => {
    if (str?.length > num) {
      return str.slice(0, num) + '...'
    }
    return str
  }

  const title = movie?.title || movie?.name
  const year = (movie?.release_date || movie?.first_air_date || '').slice(0, 4)
  const detailLink = type === 'movie' ? `/details/${movie?.id}` : `/details/tv/${movie?.id}`

  return (
    <div className='relative w-full h-[75vh] min-h-[500px] text-white'>
      <img
        className='absolute inset-0 w-full h-full object-cover'
        src={`https://image.tmdb.org/t/p/original${movie?.backdrop_path}`}
        alt={title}
      />
      <div className='absolute inset-0 bg-gradient-to-r from-black/90 via-black/40 to-transparent' />
      <div className='absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black to-transparent' />

      <div className='absolute bottom-[12%] left-0 w-full p-4 md:p-12 space-y-4'>
        <h1 className='text-4xl md:text-6xl font-black drop-shadow-lg max-w-3xl'>{title}</h1>

        <div className='flex items-center gap-4 text-sm md:text-base font-semibold'>
          {movie?.vote_average ? (
            <span className='flex items-center gap-1 text-yellow-400'>
              <FaStar /> {movie.vote_average.toFixed(1)}
            </span>
          ) : null}
          {year ? <span className='text-gray-300'>{year}</span> : null}
        </div>

        <div className='flex items-center gap-3 flex-wrap'>
          <Link to='/details/video'>
            <button className='flex items-center gap-2 bg-white text-black font-bold px-6 py-2 rounded hover:bg-white/80 transition'>
              <FaPlay size={16} /> Reproducir
            </button>
          </Link>
          <Link to={detailLink}>
            <button className='flex items-center gap-2 bg-gray-500/60 text-white font-bold px-6 py-2 rounded hover:bg-gray-500/40 transition'>
              <AiOutlineInfoCircle size={20} /> Más información
            </button>
          </Link>
          <WatchLaterButton item={movie} type={type} />
          <FavoriteButton item={movie} type={type} />
        </div>

        <p className='max-w-xl text-gray-200 text-sm md:text-base leading-relaxed drop-shadow'>
          {truncateString(movie?.overview, 180)}
        </p>
      </div>
    </div>
  )
}

export default Main
