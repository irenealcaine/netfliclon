import React, { useEffect, useState } from 'react'
import { MdChevronLeft, MdChevronRight, MdWatchLater } from 'react-icons/md'
import { AiOutlineClose } from 'react-icons/ai'
import placeholder from '../images/placeholder.jpg'
import { UserAuth } from '../context/AuthContext'
import { db } from '../firebase'
import { updateDoc, doc, onSnapshot } from 'firebase/firestore'
import { Link } from 'react-router-dom'

const WatchLater = () => {
  const { user } = UserAuth()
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
    event.currentTarget.src = placeholder;
    event.currentTarget.className = "border-2 border-red-600";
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

  const slideLeft = () => {
    let slider = document.getElementById('slider-watchlater')
    slider.scrollLeft = slider.scrollLeft - 500
  }

  const slideRight = () => {
    let slider = document.getElementById('slider-watchlater')
    slider.scrollLeft = slider.scrollLeft + 500
  }

  return (
    <>
      <h2 className="text-white font-bold text-xl md:text-2xl px-4 md:px-12 flex items-center gap-2">
        <MdWatchLater className='text-red-600' /> Ver más tarde
      </h2>
      {items.length === 0 ? (
        <p className="text-gray-400 px-4 md:px-12">Todavía no has añadido nada a ver más tarde</p>
      ) : (
        <div className="relative flex items-center group">
          <MdChevronLeft
            size={40}
            className='bg-white rounded-full absolute opacity-50 hover:opacity-100 cursor-pointer z-10 hidden group-hover:block left-0'
            onClick={slideLeft}
          />
          <div
            id='slider-watchlater'
            className="w-full h-full overflow-x-scroll whitespace-nowrap scroll-smooth scrollbar-hide relative"
          >
            {items.map((item) => (
              <Link key={`${item.type}-${item.id}`} to={getLink(item)}>
                <div className="w-[160px] sm:w-[200px] md:w-[240px] lg:w-[280px] inline-block cursor-pointer relative p-2">
                  <img
                    src={`https://image.tmdb.org/t/p/w500${item?.img}`}
                    placeholder='blur'
                    alt={item?.title}
                    className='w-full h-auto block'
                    onError={imageOnErrorHandler}
                  />
                  <div className="absolute top-0 left-0 w-full h-full hover:bg-black/80 opacity-0 hover:opacity-100 text-white">
                    <p className="white-space-normal text-xs md:text-sm font-bold flex justify-center items-center h-full text-center">
                      {item?.title}
                    </p>
                    <p className='absolute text-red-600 top-4 right-4 font-bold' onClick={(e) => { e.preventDefault(); e.stopPropagation(); remove(item) }}><AiOutlineClose /></p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
          <MdChevronRight
            size={40}
            className='bg-white rounded-full absolute opacity-50 hover:opacity-100 cursor-pointer z-10 hidden group-hover:block right-0'
            onClick={slideRight}
          />
        </div>
      )}
    </>
  )
}

export default WatchLater
