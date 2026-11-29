import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import Movie from '../components/Movie'
import placeholder from '../images/placeholder.jpg'

const normalize = (str) => str.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()

const Search = () => {
  const [searchParams] = useSearchParams()
  const query = searchParams.get('query') || ''
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)
  const key = process.env.REACT_APP_API_KEY

  useEffect(() => {
    if (!query) return
    setLoading(true)
    const searchQuery = normalize(query)
    axios.get(`https://api.themoviedb.org/3/search/multi?api_key=${key}&language=es-ES&query=${encodeURIComponent(searchQuery)}&include_adult=false&page=1`)
      .then((res) => setResults(res.data.results))
      .catch(() => setResults([]))
      .finally(() => setLoading(false))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query])

  const movies = results.filter((item) => item.media_type === 'movie')
  const series = results.filter((item) => item.media_type === 'tv')
  const people = results.filter((item) => item.media_type === 'person')

  const imageOnErrorHandler = (event) => {
    event.currentTarget.src = placeholder
  }

  return (
    <div className='w-full min-h-screen text-white pt-24 px-4'>
      <h1 className='text-2xl font-bold mb-6'>Resultados de "{query}"</h1>

      {loading && <p className='text-gray-400'>Buscando...</p>}

      {!loading && results.length === 0 && (
        <p className='text-gray-400'>No se encontraron resultados para "{query}"</p>
      )}

      {movies.length > 0 && (
        <section className='mb-8'>
          <h2 className='text-xl font-bold mb-4'>Películas</h2>
          <div className='flex flex-wrap'>
            {movies.map((item) => (
              <Movie item={item} key={item.id} type='movie' />
            ))}
          </div>
        </section>
      )}

      {series.length > 0 && (
        <section className='mb-8'>
          <h2 className='text-xl font-bold mb-4'>Series</h2>
          <div className='flex flex-wrap'>
            {series.map((item) => (
              <Movie item={item} key={item.id} type='tv' />
            ))}
          </div>
        </section>
      )}

      {people.length > 0 && (
        <section className='mb-8'>
          <h2 className='text-xl font-bold mb-4'>Personas</h2>
          <div className='flex flex-wrap'>
            {people.map((person) => (
              <Link to={`/person/${person.id}`} key={person.id}>
                <div className='w-[160px] sm:w-[200px] md:w-[240px] cursor-pointer relative p-2'>
                  <img
                    src={person.profile_path ? `https://image.tmdb.org/t/p/w500${person.profile_path}` : placeholder}
                    alt={person.name}
                    className='w-full h-auto block rounded'
                    onError={imageOnErrorHandler}
                  />
                  <p className='text-center text-sm font-bold mt-2'>{person.name}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}

export default Search
