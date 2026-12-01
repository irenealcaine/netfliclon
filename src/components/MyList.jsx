import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { MdWatchLater } from 'react-icons/md'
import { UserAuth } from '../context/AuthContext'
import { useLanguage } from '../context/LanguageContext'
import { db } from '../firebase'
import { doc, onSnapshot } from 'firebase/firestore'
import Slider from './Slider'
import placeholder from '../images/placeholder.jpg'

const MyList = () => {
  const { user } = UserAuth()
  const { t } = useLanguage()
  const [items, setItems] = useState([])

  useEffect(() => {
    if (!user?.email) return
    const unsubscribe = onSnapshot(doc(db, 'users', `${user.email}`), (docSnap) => {
      const later = docSnap.data()?.watchLater || []
      setItems(later.slice().reverse())
    })
    return () => unsubscribe()
  }, [user?.email])

  if (!user?.email || !items.length) return null

  const getLink = (item) => (item.type === 'tv' ? `/details/tv/${item.id}` : `/details/${item.id}`)

  return (
    <div className='pt-4'>
      <Slider title={t('btn.watchLater')} icon={<MdWatchLater className='text-red-600' />}>
        {items.map((item) => (
          <Link key={`${item.type}-${item.id}`} to={getLink(item)} className='shrink-0'>
            <div className='w-[160px] sm:w-[200px] md:w-[240px] lg:w-[280px] cursor-pointer relative p-2'>
              <img
                src={`https://image.tmdb.org/t/p/w500${item.img}`}
                alt={item.title}
                loading='lazy'
                decoding='async'
                className='w-full h-auto block rounded'
                onError={(e) => { e.currentTarget.src = placeholder }}
              />
              <div className='absolute top-0 left-0 w-full h-full hover:bg-black/80 opacity-0 hover:opacity-100 text-white'>
                <p className='white-space-normal text-xs md:text-sm font-bold flex justify-center items-center h-full text-center'>
                  {item.title}
                </p>
              </div>
            </div>
          </Link>
        ))}
      </Slider>
    </div>
  )
}

export default MyList
