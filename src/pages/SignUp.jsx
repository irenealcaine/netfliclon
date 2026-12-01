import React from 'react'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { UserAuth } from '../context/AuthContext'
import { useLanguage } from '../context/LanguageContext'

const SignUp = () => {

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  // eslint-disable-next-line no-unused-vars
  const { user, signUp } = UserAuth()
  const { t } = useLanguage()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    try {
      await signUp(email, password)
      navigate('/')
    } catch (error) {
      console.log(error)
      setError(error.message)
    }
  }

  return (
    <>
      <div className='w-full h-screen'>
        <img src="https://assets.nflxext.com/ffe/siteui/vlv3/79fe83d4-7ef6-4181-9439-46db72599559/33195bfc-7f65-4308-8869-677efc451cad/ES-es-20221017-popsignuptwoweeks-perspective_alpha_website_small.jpg" alt="" className='block absolute w-full h-full object-cover' />
        <div className="bg-black/90 sm:bg-black/50 fixed top-0 left-0 w-full h-screen" />
        <div className="fixed w-full px-4 py-24 z-50">
          <div className="max-w-[450px] h-[600px] mx-auto bg-black/75 text-white">
            <div className="max-w-[320px] mx-auto py-16">
              <h1 className="text-3xl font-bold">{t('nav.signup')}</h1>
              {error ? <p role='alert' className='p-3 border-2 border-red-600 text-red-600 my-2 font-bold rounded'>{error}</p> : null}
              <form
                onSubmit={handleSubmit}
                className='w-ful flex flex-col py-4'
              >
                <label htmlFor='signup-email' className='sr-only'>Email</label>
                <input
                  id='signup-email'
                  onChange={(e) => setEmail(e.target.value)}
                  type="email"
                  placeholder='Email'
                  autoComplete='email'
                  aria-invalid={!!error}
                  className='p-3 my-2 bg-gray-700 rounded'
                />
                <label htmlFor='signup-password' className='sr-only'>{t('auth.password')}</label>
                <input
                  id='signup-password'
                  onChange={(e) => setPassword(e.target.value)}
                  type='password'
                  placeholder={t('auth.password')}
                  autoComplete='current-password'
                  aria-invalid={!!error}
                  className='p-3 my-2 bg-gray-700 rounded'
                />
                <button type='submit' className='bg-red-600 py-3 my-6 px-6 rounded font-bold'>{t('nav.signup')}</button>
                <div className="flex justify-between items-center text-sm text-gray-400">
                  <label className=""><input type="checkbox" className="mr-2" />{t('auth.remember')}</label>
                  <p className="">{t('auth.help')}</p>
                </div>
                <p className="py-8"><span className="text-gray-400">{t('auth.haveAccount')} </span>
                  <Link to='/login'>
                    {t('nav.login')}
                  </Link>
                </p>
              </form>
            </div>
          </div>

        </div>
      </div>
    </>
  )
}

export default SignUp
