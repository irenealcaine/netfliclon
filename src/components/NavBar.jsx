import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { UserAuth } from '../context/AuthContext'
import { AiOutlineClose, AiOutlineMenu } from 'react-icons/ai'


const NavBar = () => {
  const { user, logOut } = UserAuth()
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
    <input
      className='bg-transparent border-2 border-red-600/30 focus:border-red-600 rounded text-white px-2 py-1 focus:outline-none focus:bg-red-600/10 w-full md:w-auto'
      placeholder='Buscar'
      value={searchTerm}
      onChange={(e) => setSearchTerm(e.target.value)}
      onKeyDown={handleSearch}
    />
  )

  const authButtons = user?.email ? (
    <>
      <Link to='/account' onClick={() => setOpen(false)}>
        <button className='bg-red-600 px-6 py-2 rounded cursor-pointer text-white w-full md:w-auto'>Cuenta</button>
      </Link>
      <button onClick={handleLogout} className='cursor-pointer text-white text-left w-full md:w-auto md:pr-4'>Cerrar sesión</button>
    </>
  ) : (
    <>
      <Link to='/login' onClick={() => setOpen(false)}>
        <button className='cursor-pointer text-white text-left w-full md:w-auto md:pr-4'>Iniciar sesión</button>
      </Link>
      <Link to='/signup' onClick={() => setOpen(false)}>
        <button className='bg-red-600 px-6 py-2 rounded cursor-pointer text-white w-full md:w-auto'>Registrarse</button>
      </Link>
    </>
  )

  return (
    <div className='p-4 z-[100] w-full absolute'>
      <div className='flex items-center justify-between'>
        <Link to='/'>
          <h1 className='text-red-600 text-4xl font-black uppercase cursor-pointer'>Netfliclon</h1>
        </Link>

        <div className='hidden md:flex items-center gap-4 flex-1 justify-end'>
          {searchInput}
          <div className='flex items-center gap-4'>
            {authButtons}
          </div>
        </div>

        <div className='md:hidden text-white text-3xl cursor-pointer' onClick={() => setOpen(!open)}>
          {open ? <AiOutlineClose /> : <AiOutlineMenu />}
        </div>
      </div>

      {open && (
        <div className='md:hidden flex flex-col gap-4 mt-4 bg-black/90 rounded p-4'>
          {searchInput}
          <div className='flex flex-col gap-2'>
            {authButtons}
          </div>
        </div>
      )}
    </div>
  )
}

export default NavBar
