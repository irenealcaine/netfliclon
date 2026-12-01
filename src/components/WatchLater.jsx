import React, { useEffect, useState } from 'react'
import { AiOutlineClose } from 'react-icons/ai'
import { MdWatchLater } from 'react-icons/md'
import placeholder from '../images/placeholder.jpg'
import { UserAuth } from '../context/AuthContext'
import { useLanguage } from '../context/LanguageContext'
import { db } from '../firebase'
import { updateDoc, doc, onSnapshot } from 'firebase/firestore'
import { Link } from 'react-router-dom'
import Slider from './Slider'

const WatchLater = () => {
  const { user } = UserAuth()
  const { t } = useLanguage()
  const [items, setItems] = useState([])

  const userRef = doc(db, 'users', `${user?.email}`)

  useEffect(() => {
    if (!user?.email) return
    const unsubscribe = onSnapshot(userRef, (docSnap) => {
      setItems((docSnap.data()?.watchLater || []).slice().reverse())
    })
    return () => unsubscribe()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.email])

  const imageOnErrorHandler = (event) => {
    event.currentTarget.src = placeholder
    event.currentTarget.className = "border-2 border-red-600"
  }

  const remove = async (item) => {
    try {
      const result = items.filter((show) => !(show.id === item.id && show.type === item.type))
      await updateDoc(userRef, { watchLater: result })
    } catch (error) {
      console.log(error)
    }
  }

  const getLink = (item) => item.type === 'tv' ? `/details/tv/${item.id}` : `/details/${item.id}`

  if (!items.length) {
    return (
      <>
        <h2 className='text-white font-bold text-lg md:text-2xl px-4 md:px-12 flex items-center gap-2'>
          <MdWatchLater className='text-red-600' /> {t('btn.watchLater')}
        </h2>
        <p className='text-gray-400 px-4 md:px-12'>{t('empty.noWatchLater')}</p>
      </>
    )
  }

  return (
    <Slider title={t('btn.watchLater')} icon={<MdWatchLater className='text-red-600' />}>
      {items.map((item) => (
        <div key={`${item.type}-${item.id}`} role='listitem' className='shrink-0'>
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
                <p className='absolute text-red-600 top-4 right-4 font-bold' onClick={(e) => { e.preventDefault(); e.stopPropagation(); remove(item) }}>
                  <AiOutlineClose />
                </p>
              </div>
            </div>
          </Link>
        </div>
      ))}
    </Slider>
  )
}

export default WatchLater
