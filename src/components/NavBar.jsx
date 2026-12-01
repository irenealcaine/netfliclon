import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { UserAuth } from '../context/AuthContext'
import { useLanguage } from '../context/LanguageContext'
import { AiOutlineClose, AiOutlineMenu } from 'react-icons/ai'
import { MdSearch, MdKeyboardArrowDown } from 'react-icons/md'


const NavBar = () => {
  const { user, logOut } = UserAuth()
  const { language, setLanguage, t } = useLanguage()
  const navigate = useNavigate()
  const [searchTerm, setSearchTerm] = useState('')
  const [open, setOpen] = useState(false)

  const handleSearch = (e) => {
    if (e.key === 'Enter' && searchTerm.trim()) {
      navigate(`/search?query=${encodeURIComponent(searchTerm.trim())}`)
      setOpen(false)
    }
  }

  const handleLogout = async () => {
    try {
      await logOut()
      setOpen(false)
      navigate('/')
    } catch (error) {
      console.log(error)
    }
  }

  const searchInput = (
    <div className='relative w-full md:w-64'>
      <MdSearch className='absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none' />
      <input
        className='w-full bg-black/40 border border-white/20 focus:border-red-600 rounded-full text-white pl-9 pr-3 py-1.5 focus:outline-none focus:bg-black/60 placeholder-gray-400 transition'
        placeholder={t('nav.search')}
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        onKeyDown={handleSearch}
      />
    </div>
  )

  const languageSelect = (
    <div className='relative'>
      <select
        value={language}
        onChange={(e) => setLanguage(e.target.value)}
        className='appearance-none bg-black/40 border border-white/20 rounded-full text-white pl-3 pr-8 py-1.5 text-sm focus:outline-none focus:border-red-600 cursor-pointer'
      >
        <option value='es-ES'>Español</option>
        <option value='en-US'>English</option>
        <option value='fr-FR'>Français</option>
        <option value='de-DE'>Deutsch</option>
        <option value='it-IT'>Italiano</option>
        <option value='pt-BR'>Português</option>
      </select>
      <MdKeyboardArrowDown className='absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none' />
    </div>
  )

  const authButtons = user?.email ? (
    <>
      <Link to='/account' onClick={() => setOpen(false)}>
        <button className='bg-red-600 hover:bg-red-700 text-white font-semibold px-5 py-2 rounded-full transition w-full md:w-auto'>{t('nav.account')}</button>
      </Link>
      <button onClick={handleLogout} className='text-white/80 hover:text-white transition w-full md:w-auto text-left'>{t('nav.logout')}</button>
    </>
  ) : (
    <>
      <Link to='/login' onClick={() => setOpen(false)}>
        <button className='text-white/80 hover:text-white transition w-full md:w-auto text-left'>{t('nav.login')}</button>
      </Link>
      <Link to='/signup' onClick={() => setOpen(false)}>
        <button className='bg-red-600 hover:bg-red-700 text-white font-semibold px-5 py-2 rounded-full transition w-full md:w-auto'>{t('nav.signup')}</button>
      </Link>
    </>
  )

  return (
    <>
      <a
        href='#main'
        className='sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-[200] focus:bg-red-600 focus:text-white focus:px-4 focus:py-2 focus:rounded'
      >
        {t('misc.skipToContent')}
      </a>
      <div className='absolute top-0 left-0 w-full z-[100] bg-gradient-to-b from-black/90 via-black/50 to-transparent'>
      <div className='flex items-center justify-between px-4 py-3 md:px-8'>
        <div className='flex items-center gap-6'>
          <Link to='/'>
            <h1 className='text-red-600 text-2xl md:text-3xl font-black uppercase tracking-tight cursor-pointer drop-shadow'>Netfliclon</h1>
          </Link>
          <Link to='/explore' className='hidden md:block text-white/80 hover:text-white text-sm font-semibold transition'>{t('nav.explore')}</Link>
        </div>

        <div className='hidden md:flex items-center gap-4 flex-1 justify-end'>
          {languageSelect}
          {searchInput}
          <div className='flex items-center gap-3'>
            {authButtons}
          </div>
        </div>

        <button className='md:hidden text-white text-2xl cursor-pointer' onClick={() => setOpen(!open)} aria-label='Menú'>
          {open ? <AiOutlineClose /> : <AiOutlineMenu />}
        </button>
      </div>

      {open && (
        <div className='md:hidden px-4 pb-4'>
          <div className='flex flex-col gap-4 bg-black/95 rounded-xl p-4 border border-white/10 shadow-xl'>
            <Link to='/explore' onClick={() => setOpen(false)} className='text-white font-semibold'>{t('nav.explore')}</Link>
            {languageSelect}
            {searchInput}
            <div className='flex flex-col gap-3'>
              {authButtons}
            </div>
          </div>
        </div>
      )}
    </div>
    </>
  )
}

export default NavBar
