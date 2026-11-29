/* eslint-disable no-unused-vars */
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { UserAuth } from '../context/AuthContext'
// import { AiOutlineClose, AiOutlineMenu } from 'react-icons/ai'


const NavBar = () => {
  const { user, logOut } = UserAuth()
  const navigate = useNavigate()
  const [searchTerm, setSearchTerm] = useState('')
  // const [open, setOpen] = useState(false)

  const handleSearch = (e) => {
    if (e.key === 'Enter' && searchTerm.trim()) {
      navigate(`/search?query=${encodeURIComponent(searchTerm.trim())}`)
    }
  }

  const handleLogout = async () => {
    try {
      await logOut()
      navigate('/')
    } catch (error) {
      console.log(error)
    }
  }

  return (
    <div className='flex md:flex-row flex-col md:items-center justify-between p-4 z-[100] w-full absolute'>
      <Link to='/'>
        <h1 className='text-red-600 text-4xl font-black uppercase cursor-pointer'>Netfliclon</h1>
      </Link>

      <input
        className='bg-transparent border-2 border-red-600/30 focus:border-red-600 rounded text-white px-2 py-1 focus:outline-none focus:bg-red-600/10'
        placeholder='Buscar'
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        onKeyDown={handleSearch}
      />

      {user?.email ? (
        <div className='flex items-center gap-2'>
          <Link to='/account'>
            <button className='pr-4 cursor-pointer text-white'>Cuenta</button>
          </Link>
          <button onClick={handleLogout} className='bg-red-600 px-6 py-2 rounded cursor-pointer text-white'>Cerrar sesión</button>
        </div>
      ) : (
        <div className='flex items-center gap-2'>
          <Link to='/login'>
            <button className='pr-4 cursor-pointer text-white'>Iniciar sesión</button>
          </Link>
          <Link to='/signup'>
            <button className='bg-red-600 px-6 py-2 rounded cursor-pointer text-white'>Registrarse</button>
          </Link>
        </div>
      )}

    </div >
  )
}

export default NavBar
