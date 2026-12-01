import React, { useEffect, useState } from 'react'
import { AiOutlineClose } from 'react-icons/ai'
import { MdMovie, MdTv, MdPeople } from 'react-icons/md'
import placeholder from '../images/placeholder.jpg'
import { UserAuth } from '../context/AuthContext'
import { useLanguage } from '../context/LanguageContext'
import { db } from '../firebase'
import { updateDoc, doc, onSnapshot } from 'firebase/firestore'
import { Link } from 'react-router-dom'
import Slider from './Slider'

const SavedShows = () => {
  const { user } = UserAuth()
  const { t } = useLanguage()
  const [shows, setShows] = useState([])

  const movieRef = doc(db, 'users', `${user?.email}`)

  useEffect(() => {
    if (!user?.email) return
    const unsubscribe = onSnapshot(movieRef, (docSnap) => {
      setShows((docSnap.data()?.savedShows || []).slice().reverse())
    })
    return () => unsubscribe()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.email])

  const imageOnErrorHandler = (event) => {
    event.currentTarget.src = placeholder
    event.currentTarget.className = "border-2 border-red-600"
  }

  const deleteShow = async (item) => {
    try {
      const result = shows.filter((show) => !(show.id === item.id && show.type === item.type))
      await updateDoc(movieRef, { savedShows: result })
    } catch (error) {
      console.log(error)
    }
  }

  const getLink = (item) => {
    if (item.type === 'tv') return `/details/tv/${item.id}`
    if (item.type === 'person') return `/person/${item.id}`
    return `/details/${item.id}`
  }

  const renderItem = (item) => (
    <Link to={getLink(item)}>
      <div className='w-[160px] sm:w-[200px] md:w-[240px] lg:w-[280px] cursor-pointer relative p-2'>
        <img
          src={`https://image.tmdb.org/t/p/w500${item?.img}`}
          alt={item?.title}
          loading='lazy'
          decoding='async'
          className='w-full h-auto block'
          onError={imageOnErrorHandler}
        />
        <div className='absolute top-0 left-0 w-full h-full hover:bg-black/80 opacity-0 hover:opacity-100 text-white'>
          <p className='white-space-normal text-xs md:text-sm font-bold flex justify-center items-center h-full text-center'>
            {item?.title}
          </p>
          <p className='absolute text-red-600 top-4 right-4 font-bold' onClick={(e) => { e.preventDefault(); e.stopPropagation(); deleteShow(item) }}>
            <AiOutlineClose />
          </p>
        </div>
      </div>
    </Link>
  )

  const movies = shows.filter((item) => (item.type || 'movie') === 'movie')
  const series = shows.filter((item) => item.type === 'tv')
  const actors = shows.filter((item) => item.type === 'person')

  if (!shows.length) {
    return <p className='text-gray-400 px-4 md:px-12 py-6'>{t('empty.noFavorites')}</p>
  }

  return (
    <>
      {movies.length > 0 && (
        <Slider title={t('sec.favoriteMovies')} icon={<MdMovie className='text-red-600' />}>
          {movies.map((item) => (
            <div key={`${item.type}-${item.id}`} role='listitem' className='shrink-0'>
              {renderItem(item)}
            </div>
          ))}
        </Slider>
      )}
      {series.length > 0 && (
        <Slider title={t('sec.favoriteSeries')} icon={<MdTv className='text-red-600' />}>
          {series.map((item) => (
            <div key={`${item.type}-${item.id}`} role='listitem' className='shrink-0'>
              {renderItem(item)}
            </div>
          ))}
        </Slider>
      )}
      {actors.length > 0 && (
        <Slider title={t('sec.favoriteActors')} icon={<MdPeople className='text-red-600' />}>
          {actors.map((item) => (
            <div key={`${item.type}-${item.id}`} role='listitem' className='shrink-0'>
              {renderItem(item)}
            </div>
          ))}
        </Slider>
      )}
    </>
  )
}

export default SavedShows
