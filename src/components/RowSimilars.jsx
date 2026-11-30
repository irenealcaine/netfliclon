import React from 'react'
import { Link } from 'react-router-dom'
import DataRow from './DataRow'
import placeholder from '../images/placeholder2.png'

const RowSimilars = ({ title, fetchURL, type = 'movie' }) => {
  const imageOnErrorHandler = (event) => {
    event.currentTarget.src = placeholder
    event.currentTarget.className = "border border-red-600 rounded-lg"
  }

  return (
    <DataRow
      title={title}
      fetchURL={fetchURL}
      imageField='poster_path'
      renderItem={(similar) => (
        <Link to={type === 'tv' ? `/details/tv/${similar?.id}` : `/details/${similar?.id}`}>
          <div className='w-[120px] md:w-[180px] cursor-pointer p-2'>
            <img
              src={`https://image.tmdb.org/t/p/original${similar?.poster_path}`}
              alt=""
              loading='lazy'
              decoding='async'
              className='w-full h-auto block rounded-lg'
              onError={imageOnErrorHandler}
            />
            <p className='text-sm text-center font-bold truncate mt-2'>{similar.title || similar.name}</p>
          </div>
        </Link>
      )}
    />
  )
}

export default RowSimilars
