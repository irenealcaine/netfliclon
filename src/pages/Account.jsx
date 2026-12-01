import React from 'react'
import { UserAuth } from '../context/AuthContext'
import { useLanguage } from '../context/LanguageContext'
import SavedShows from '../components/SavedShows'
import WatchLater from '../components/WatchLater'

const Account = () => {
  const { user } = UserAuth()
  const { t } = useLanguage()

  return (
    <div className='w-full min-h-screen text-white bg-black'>
      <div className='relative w-full h-[280px] md:h-[360px]'>
        <img
          src="https://assets.nflxext.com/ffe/siteui/vlv3/79fe83d4-7ef6-4181-9439-46db72599559/33195bfc-7f65-4308-8869-677efc451cad/ES-es-20221017-popsignuptwoweeks-perspective_alpha_website_small.jpg"
          alt=""
          className='absolute inset-0 w-full h-full object-cover'
        />
        <div className='absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/20' />
        <div className='absolute bottom-0 left-0 w-full px-4 md:px-12 pb-6 md:pb-10'>
          <h1 className='text-3xl md:text-5xl font-black'>{t('sec.myAccount')}</h1>
          {user?.email && (
            <p className='text-gray-300 mt-2 text-sm md:text-base'>{user.email}</p>
          )}
        </div>
      </div>

      <div className='space-y-10 py-6 md:py-10'>
        <WatchLater />
        <SavedShows />
      </div>
    </div>
  )
}

export default Account
