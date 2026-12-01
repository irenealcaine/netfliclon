import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { MdCalendarToday, MdLocationOn } from 'react-icons/md'
import placeholder from '../images/placeholder.jpg'
import RowCredits from '../components/RowCredits'
import FavoriteButton from '../components/FavoriteButton'
import ImageGallery from '../components/ImageGallery'
import { useLanguage } from '../context/LanguageContext'

const formatDate = (dateStr, language) => {
  if (!dateStr) return null
  return new Date(dateStr + 'T00:00:00').toLocaleDateString(language, { day: 'numeric', month: 'long', year: 'numeric' })
}

const BIO_LIMIT = 400

const PersonDetails = () => {
  const { id } = useParams()
  const [person, setPerson] = useState(null)
  const [images, setImages] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const [showFullBio, setShowFullBio] = useState(false)
  const [knownFor, setKnownFor] = useState([])

  const key = process.env.REACT_APP_API_KEY
  const { language, t } = useLanguage()

  useEffect(() => {
    let active = true
    setLoading(true)
    setError(false)
    setPerson(null)
    setImages([])
    setKnownFor([])
    setShowFullBio(false)
    axios.get(`https://api.themoviedb.org/3/person/${id}?api_key=${key}&language=${language}`)
      .then((res) => {
        if (!active) return
        setPerson(res.data)
        window.scrollTo({ top: 0, behavior: 'smooth' })
      })
      .catch(() => {
        if (active) setError(true)
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    axios.get(`https://api.themoviedb.org/3/person/${id}/images?api_key=${key}`)
      .then((res) => {
        if (active) setImages(res.data.profiles || [])
      })
      .catch(() => {})
    axios.get(`https://api.themoviedb.org/3/person/${id}/combined_credits?api_key=${key}&language=${language}`)
      .then((res) => {
        if (!active) return
        const cast = (res.data.cast || []).filter((item) => item.poster_path || item.backdrop_path)
        const sorted = [...cast].sort((a, b) => (b.popularity || 0) - (a.popularity || 0))
        setKnownFor(sorted.slice(0, 4))
      })
      .catch(() => {
        if (active) setKnownFor([])
      })
    return () => { active = false }
  }, [id, key, language])

  const imageOnErrorHandler = (event) => {
    event.currentTarget.src = placeholder
  }

  if (loading) {
    return (
      <div className='min-h-screen text-white pt-24'>
        <div className='px-4 md:px-12'>
          <div className='flex flex-col md:flex-row gap-6'>
            <div className='w-40 md:w-64 h-60 md:h-96 bg-gray-800 animate-pulse rounded-lg' />
            <div className='flex-1 space-y-4'>
              <div className='h-8 w-1/2 bg-gray-800 animate-pulse rounded' />
              <div className='h-4 w-1/4 bg-gray-800 animate-pulse rounded' />
              <div className='h-4 w-full bg-gray-800 animate-pulse rounded' />
              <div className='h-4 w-5/6 bg-gray-800 animate-pulse rounded' />
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (error || !person) {
    return (
      <div className='min-h-screen text-white flex flex-col items-center justify-center gap-4'>
        <h1 className='text-2xl font-bold'>{t('misc.couldNotLoadPerson')}</h1>
        <Link to='/' className='text-red-600 hover:underline'>{t('misc.backToHome')}</Link>
      </div>
    )
  }

  const isLongBio = person.biography?.length > BIO_LIMIT
  const bioText = isLongBio && !showFullBio ? person.biography.slice(0, BIO_LIMIT) + '...' : person.biography

  const requests = {
    requestCredits: `https://api.themoviedb.org/3/person/${id}/movie_credits?api_key=${key}&language=${language}`,
    requestTvCredits: `https://api.themoviedb.org/3/person/${id}/tv_credits?api_key=${key}&language=${language}`,
  }

  return (
    <div className='min-h-screen text-white pt-24'>
      <div className='px-4 md:px-12'>
        <Link to='/' className='inline-flex items-center gap-2 text-gray-400 hover:text-white mb-6 transition'>
          {t('btn.back')}
        </Link>

        <div className='flex flex-col md:flex-row gap-6'>
          <img
            src={person.profile_path ? `https://image.tmdb.org/t/p/original${person.profile_path}` : placeholder}
            alt={person.name}
            className='w-40 md:w-64 rounded-lg shadow-2xl self-start'
            onError={imageOnErrorHandler}
          />

          <div className='flex-1'>
            <div className='flex items-center gap-3'>
              <h1 className='text-3xl md:text-5xl font-bold'>{person.name}</h1>
              <FavoriteButton item={person} type='person' />
            </div>

            {person.known_for_department && (
              <span className='inline-block bg-white/10 rounded-full px-3 py-1 text-xs md:text-sm text-gray-200 mt-3'>
                {person.known_for_department}
              </span>
            )}

            <div className='flex flex-wrap items-center gap-x-4 gap-y-2 mt-4 text-sm text-gray-300'>
              {person.birthday && (
                <span className='flex items-center gap-1'>
                  <MdCalendarToday className='text-red-600' />
                  {formatDate(person.birthday, language)} - {person.deathday ? formatDate(person.deathday, language) : t('misc.present')}
                </span>
              )}
              {person.place_of_birth && (
                <span className='flex items-center gap-1'>
                  <MdLocationOn className='text-red-600' /> {person.place_of_birth}
                </span>
              )}
            </div>

            {person.biography && (
              <div className='mt-4'>
                <p className='text-gray-200 text-justify leading-relaxed max-w-3xl'>{bioText}</p>
                {isLongBio && (
                  <button onClick={() => setShowFullBio(!showFullBio)} className='text-red-500 hover:underline text-sm mt-2 cursor-pointer'>
                    {showFullBio ? t('btn.readLess') : t('btn.readMore')}
                  </button>
                )}
              </div>
            )}
          </div>
        </div>

        {knownFor.length > 0 && (
          <div className='mt-8'>
            <h2 className='text-white font-bold text-lg md:text-2xl mb-3'>{t('sec.knownFor')}</h2>
            <div className='flex flex-wrap gap-3'>
              {knownFor.map((item) => (
                <Link key={`${item.media_type}-${item.id}`} to={item.media_type === 'tv' ? `/details/tv/${item.id}` : `/details/${item.id}`} className='group'>
                  <div className='w-[100px] md:w-[140px] cursor-pointer'>
                    <img
                      src={`https://image.tmdb.org/t/p/w500${item.poster_path || item.backdrop_path}`}
                      alt={item.title || item.name}
                      loading='lazy'
                      decoding='async'
                      className='w-full h-auto rounded-lg block group-hover:opacity-80 transition'
                      onError={imageOnErrorHandler}
                    />
                    <p className='text-xs md:text-sm text-gray-300 mt-1 truncate'>{item.title || item.name}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className='mt-8'>
        <ImageGallery title={t('sec.photos')} images={images} />
        <RowCredits title={t('sec.movieCredits')} fetchURL={requests.requestCredits} />
        <RowCredits title={t('sec.tvCredits')} type='tv' fetchURL={requests.requestTvCredits} />
      </div>
    </div>
  )
}

export default PersonDetails
