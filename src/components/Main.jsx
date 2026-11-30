import axios from 'axios'
import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import requests from '../Requests'
import WatchLaterButton from './WatchLaterButton'

const Main = ({ type = 'movie' }) => {

  const [movies, setMovies] = useState([])
  const movie = movies[Math.floor(Math.random() * movies.length)]
  const fetchURL = type === 'movie' ? requests.requestPopular : requests.requestSeriesPopular

  useEffect(() => {
    axios.get(fetchURL).then((res) => {
      setMovies(res.data.results)
    })
  }, [fetchURL])
  // console.log(movie)

  const truncateString = (str, num) => {
    if (str?.length > num) {
      return str.slice(0, num) + '...'
    } else {
      return str
    }
  }

  return (
    <div className='w-full h-[550px] text-white'>
      <div className="w-full h-full">
        <div className="absolute w-full h-[550px] bg-gradient-to-r from-black" />
        <img className='w-full h-full object-cover' src={`https://image.tmdb.org/t/p/original${movie?.backdrop_path}`} alt={movie?.title || movie?.name} />
        <div className="absolute w-full top-[20%] p-4 md:p-8">
          <h1 className="text-3xl md:text-5xl font-bold">{movie?.title || movie?.name}</h1>
          <div className="my-4">
            <Link to={`/details/video`}>
              <button className='border bg-gray-300 text-black border-gray-300 py-2 px-5 rounded mr-4'>Reproducir</button>
            </Link>
            <WatchLaterButton item={movie} type={type} />
          </div>
          <p className="text-gray-400 text-sm">Estreno: {type === 'movie' ? movie?.release_date : movie?.first_air_date}</p>
          <p className="w-full md:max-w-[70%] lg:max-w-[50%] xl:max-w-[35%] text-gray-200">{truncateString(movie?.overview, 150)} <Link to={type === 'movie' ? `/details/${movie?.id}` : `/details/tv/${movie?.id}`} id={movie?.id} className='text-xs text-gray-400 border border-gray-400 p-[3px] rounded'>Leer mas</Link></p>
        </div>
      </div>
    </div>
  )
}

export default Main
