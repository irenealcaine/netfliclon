import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { MdSearchOff, MdMovie, MdTv, MdPeople } from 'react-icons/md'
import Movie from '../components/Movie'
import { useLanguage } from '../context/LanguageContext'
import placeholder from '../images/placeholder.jpg'

const normalize = (str) => str.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()

const Search = () => {
  const [searchParams] = useSearchParams()
  const query = searchParams.get('query') || ''
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(true)
  const key = process.env.REACT_APP_API_KEY
  const { language, t } = useLanguage()

  useEffect(() => {
    if (!query) {
      setLoading(false)
      setResults([])
      return
    }
    let active = true
    setLoading(true)
    const searchQuery = normalize(query)
    axios.get(`https://api.themoviedb.org/3/search/multi?api_key=${key}&language=${language}&query=${encodeURIComponent(searchQuery)}&include_adult=false&page=1`)
      .then((res) => {
        if (active) setResults(res.data.results || [])
      })
      .catch(() => {
        if (active) setResults([])
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => { active = false }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query, language])

  const movies = results.filter((item) => item.media_type === 'movie' && item.backdrop_path)
  const series = results.filter((item) => item.media_type === 'tv' && item.backdrop_path)
  const people = results.filter((item) => item.media_type === 'person' && item.profile_path)
  const total = movies.length + series.length + people.length

  const imageOnErrorHandler = (event) => {
    event.currentTarget.src = placeholder
  }

  const renderSection = (icon, title, children) => (
    <section className='mb-10'>
      <h2 className='text-xl md:text-2xl font-bold flex items-center gap-2 mb-4'>
        {icon}
        {title}
      </h2>
      <div className='flex flex-wrap'>
        {children}
      </div>
    </section>
  )

  return (
    <div className='min-h-screen text-white pt-24'>
      <div className='px-4 md:px-12'>
        <Link to='/' className='inline-flex items-center gap-2 text-gray-400 hover:text-white mb-4 transition'>
          {t('btn.back')}
        </Link>
        <h1 className='text-2xl md:text-4xl font-bold'>{t('misc.resultsFor')} "{query}"</h1>
        {!loading && total > 0 && (
          <p className='text-gray-400 mt-2 text-sm md:text-base'>{total} {t('misc.results')}</p>
        )}
      </div>

      <div className='px-4 md:px-12 mt-6'>
        {!query ? (
          <p className='text-gray-400'>{t('empty.writeToSearch')}</p>
        ) : loading ? (
          <div className='flex flex-wrap gap-4'>
            {Array.from({ length: 10 }).map((_, i) => (
              <div key={i} className='w-[160px] md:w-[240px] h-[90px] md:h-[135px] bg-gray-800/70 animate-pulse rounded' />
            ))}
          </div>
        ) : total === 0 ? (
          <div className='flex flex-col items-center justify-center text-gray-400 py-20'>
            <MdSearchOff size={48} />
            <p className='mt-4'>{t('misc.noResultsFor')} "{query}"</p>
          </div>
        ) : (
          <>
            {movies.length > 0 && renderSection(
              <MdMovie className='text-red-600' />,
              `${t('tab.movies')} (${movies.length})`,
              movies.map((item) => (
                <Movie item={item} key={item.id} type='movie' />
              ))
            )}

            {series.length > 0 && renderSection(
              <MdTv className='text-red-600' />,
              `${t('tab.series')} (${series.length})`,
              series.map((item) => (
                <Movie item={item} key={item.id} type='tv' />
              ))
            )}

            {people.length > 0 && renderSection(
              <MdPeople className='text-red-600' />,
              `${t('misc.people')} (${people.length})`,
              people.map((person) => (
                <Link to={`/person/${person.id}`} key={person.id} className='group'>
                  <div className='w-[140px] sm:w-[170px] md:w-[200px] cursor-pointer relative p-2'>
                    <img
                      src={`https://image.tmdb.org/t/p/w500${person.profile_path}`}
                      alt={person.name}
                      loading='lazy'
                      decoding='async'
                      className='w-full h-auto block rounded-lg'
                      onError={imageOnErrorHandler}
                    />
                    <p className='text-center text-sm font-bold truncate mt-2 group-hover:text-red-500 transition'>{person.name}</p>
                    {person.known_for && (
                      <p className='text-center text-xs text-gray-400 truncate'>
                        {person.known_for.map((k) => k.title || k.name).filter(Boolean).join(', ')}
                      </p>
                    )}
                  </div>
                </Link>
              ))
            )}
          </>
        )}
      </div>
    </div>
  )
}

export default Search
