import React, { useEffect, useState } from 'react'
import { FaHeart, FaRegHeart } from 'react-icons/fa'
import placeholder from '../images/placeholder.jpg'
import { UserAuth } from '../context/AuthContext'
import { useLanguage } from '../context/LanguageContext'
import { db } from '../firebase'
import { arrayUnion, doc, onSnapshot, updateDoc } from 'firebase/firestore'
import { Link } from 'react-router-dom'


const Movie = ({ item, type = 'movie' }) => {
  const imageOnErrorHandler = (event) => {
    event.currentTarget.src = placeholder;
    event.currentTarget.className = "border border-red-600";
  };

  const [saved, setSaved] = useState([])
  const { user } = UserAuth()
  const { t } = useLanguage()
  const itemType = item?.media_type || type

  const movieRef = doc(db, 'users', `${user?.email}`)

  useEffect(() => {
    if (!user?.email) return
    const unsubscribe = onSnapshot(movieRef, (docSnap) => {
      setSaved(docSnap.data()?.savedShows || [])
    })
    return () => unsubscribe()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.email])

  const isFavorite = saved.some((show) => show.id === item?.id && show.type === itemType)

  const saveShow = async (e) => {
    e.preventDefault()
    e.stopPropagation()
    if (!user?.email) {
      alert(t('alert.loginToFavorite'))
      return
    }
    try {
      if (isFavorite) {
        const result = saved.filter((show) => !(show.id === item?.id && show.type === itemType))
        await updateDoc(movieRef, { savedShows: result })
      } else {
        await updateDoc(movieRef, {
          savedShows: arrayUnion({
            id: item.id,
            title: item.title || item.name,
            img: item.backdrop_path,
            type: itemType
          })
        })
      }
    } catch (error) {
      console.log(error)
    }
  }

  return (
    <div className="w-[160px] sm:w-[200px] md:w-[240px] lg:w-[280px] inline-block cursor-pointer relative p-2">
      <img
        src={`https://image.tmdb.org/t/p/w500${item?.backdrop_path}`}
        placeholder='blur'
        alt={item?.title || item?.name}
        loading='lazy'
        decoding='async'
        className='w-full h-auto block'
        onError={imageOnErrorHandler}
      />
      <Link to={itemType === 'tv' ? `/details/tv/${item?.id}` : `/details/${item?.id}`} id={item?.id}>
        <div className="absolute top-0 left-0 w-full h-full hover:bg-black/80 opacity-0 hover:opacity-100 text-white">
          <p className="white-space-normal text-xs md:text-sm font-bold flex justify-center items-center h-full text-center">
            {item?.title || item?.name}
          </p>
          <button
            type='button'
            onClick={saveShow}
            aria-label={isFavorite ? t('btn.removeFavorite') : t('btn.addFavorite')}
            className='absolute top-4 left-4 cursor-pointer'
          >
            {isFavorite
              ? <FaHeart className='text-red-600 text-xl' />
              : <FaRegHeart className='text-red-600 text-xl' />
            }
          </button>
        </div>
      </Link>
    </div>
  )
}

export default Movie
