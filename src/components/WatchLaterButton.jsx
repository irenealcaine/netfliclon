import React, { useEffect, useState } from 'react'
import { UserAuth } from '../context/AuthContext'
import { useLanguage } from '../context/LanguageContext'
import { db } from '../firebase'
import { arrayUnion, doc, onSnapshot, updateDoc } from 'firebase/firestore'

const WatchLaterButton = ({ item, type = 'movie' }) => {
  const { user } = UserAuth()
  const { t } = useLanguage()
  const [list, setList] = useState([])

  const userRef = doc(db, 'users', `${user?.email}`)

  useEffect(() => {
    if (!user?.email) return
    const unsubscribe = onSnapshot(userRef, (docSnap) => {
      setList(docSnap.data()?.watchLater || [])
    })
    return () => unsubscribe()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.email])

  const isInList = list.some((show) => show.id === item?.id && show.type === type)

  const toggle = async () => {
    if (!user?.email) {
      alert(t('alert.loginToWatchLater'))
      return
    }
    try {
      if (isInList) {
        const result = list.filter((show) => !(show.id === item?.id && show.type === type))
        await updateDoc(userRef, { watchLater: result })
      } else {
        await updateDoc(userRef, {
          watchLater: arrayUnion({
            id: item?.id,
            title: item?.title || item?.name,
            img: item?.backdrop_path,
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
      onClick={toggle}
      className={`border py-2 px-5 rounded mr-4 cursor-pointer ${isInList ? 'text-red-600 border-red-600' : 'text-white border-gray-300'}`}
    >
      {isInList ? t('btn.inWatchLater') : t('btn.watchLater')}
    </button>
  )
}

export default WatchLaterButton
