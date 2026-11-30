import React, { useEffect, useState } from 'react'
import { FaHeart, FaRegHeart } from 'react-icons/fa'
import { UserAuth } from '../context/AuthContext'
import { db } from '../firebase'
import { arrayUnion, doc, onSnapshot, updateDoc } from 'firebase/firestore'

const FavoriteButton = ({ item, type = 'movie' }) => {
  const { user } = UserAuth()
  const [saved, setSaved] = useState([])

  const movieRef = doc(db, 'users', `${user?.email}`)

  useEffect(() => {
    if (!user?.email) return
    const unsubscribe = onSnapshot(movieRef, (docSnap) => {
      setSaved(docSnap.data()?.savedShows || [])
    })
    return () => unsubscribe()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.email])

  const isFavorite = saved.some((show) => show.id === item?.id && show.type === type)

  const toggleFavorite = async () => {
    if (!user?.email) {
      alert('Inicia sesión para marcar como favorita')
      return
    }
    try {
      if (isFavorite) {
        const result = saved.filter((show) => !(show.id === item?.id && show.type === type))
        await updateDoc(movieRef, { savedShows: result })
      } else {
        await updateDoc(movieRef, {
          savedShows: arrayUnion({
            id: item?.id,
            title: item?.title || item?.name,
            img: item?.backdrop_path || item?.profile_path,
            type
          })
        })
      }
    } catch (error) {
      console.log(error)
    }
  }

  return (
    <button
      onClick={toggleFavorite}
      className='border border-gray-400 rounded-full p-2 mt-4 md:mt-0 cursor-pointer'
      title={isFavorite ? 'Quitar de favoritos' : 'Añadir a favoritos'}
    >
      {isFavorite
        ? <FaHeart className='text-red-600' />
        : <FaRegHeart className='text-white' />
      }
    </button>
  )
}

export default FavoriteButton
