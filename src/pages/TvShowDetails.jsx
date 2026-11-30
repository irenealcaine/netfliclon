import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import RowActors from '../components/RowActors'
import RowSimilars from '../components/RowSimilars'
import FavoriteButton from '../components/FavoriteButton'
import WatchLaterButton from '../components/WatchLaterButton'
import placeholder from '../images/placeholder.jpg'

const TvShowDetails = () => {
  const { id } = useParams()
  const [show, setShow] = useState([])

  const key = process.env.REACT_APP_API_KEY

  const requests = {
    requestDetails: `https://api.themoviedb.org/3/tv/${id}?api_key=${key}&language=es-ES`,
    requestActors: `https://api.themoviedb.org/3/tv/${id}/credits?api_key=${key}&language=es-ES`,
    requestSimilars: `https://api.themoviedb.org/3/tv/${id}/similar?api_key=${key}&language=es-ES&page=1`,
  }

  useEffect(() => {
    axios.get(requests.requestDetails).then((res) => {
      setShow(res.data)
      window.scroll({
        top: 0,
        behavior: 'smooth'
      })
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id])

  const imageOnErrorHandler = (event) => {
    event.currentTarget.src = placeholder
  }

  return (
    <div className='w-full h-screen text-white'>
      <div className="w-full h-full">
        <div className="absolute w-full h-[550px] bg-gradient-to-t from-black to-black/30" />
        <img className='h-[550px] w-full object-cover' src={`https://image.tmdb.org/t/p/original${show?.backdrop_path}`} alt='título' onError={imageOnErrorHandler} />
        <div className="absolute w-full top-[20%] p-4 md:p-8 flex flex-col gap-4 md:flex-row items-start">
          <img src={`https://image.tmdb.org/t/p/original${show?.poster_path}`} alt="7" className='md:w-1/4 w-0 rounded-xl shadow-2xl top-4' onError={imageOnErrorHandler} />
          <div className='md:w-3/4 w-full'>
            <h1 className="text-3xl md:text-5xl font-bold">{show?.name}</h1>
            <h1 className="text-lg md:text-2xl font-bold">{show?.tagline}</h1>
            <div className="my-4 flex items-center">
              <Link to={`/details/video`}>
                <button className='border bg-gray-300 text-black border-gray-300 py-2 px-5 rounded mr-4'>Reproducir</button>
              </Link>
              <WatchLaterButton item={show} type='tv' />
              <FavoriteButton item={show} type='tv' />
            </div>
            <p className="w-full md:max-w-[80%] lg:max-w-[70%] xl:max-w-[55%] text-gray-200 indent-8 text-justify">{show?.overview}</p>
            <p className='text-sm text-gray-400 font-bold mt-4'>{show?.first_air_date}</p>
            <p className='text-sm text-gray-400 font-bold'>{show?.number_of_seasons} temporadas · {show?.number_of_episodes} episodios</p>
            <p className="mt-2">{show?.vote_average}/10 ({show?.vote_count} votos)</p>
            <RowActors rowID='1' title='Actores' fetchURL={requests.requestActors} />
            <RowSimilars rowID='2' title='Series similares' type='tv' fetchURL={requests.requestSimilars} />
          </div>
        </div>
      </div>
    </div>
  )
}

export default TvShowDetails
