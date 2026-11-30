import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import Movie from '../components/Movie'

const Browse = () => {
  const [searchParams] = useSearchParams()
  const title = searchParams.get('title') || 'Resultados'
  const url = searchParams.get('url') || ''
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!url) {
      setLoading(false)
      return
    }
    setLoading(true)
    const base = url.replace(/&page=\d+/, '')
    const requests = [1, 2, 3, 4, 5].map((page) =>
      axios.get(`${base}&page=${page}`)
    )
    Promise.all(requests)
      .then((responses) => {
        const all = responses.flatMap((res) => res.data.results || [])
        setItems(all)
      })
      .catch(() => setItems([]))
      .finally(() => setLoading(false))
  }, [url])

  const type = url.includes('/tv') ? 'tv' : 'movie'

  return (
    <div className='min-h-screen text-white pt-24 px-4 md:px-12'>
      <h1 className='text-2xl md:text-4xl font-bold mb-6'>{title}</h1>

      {loading ? (
        <div className='flex flex-wrap gap-4'>
          {Array.from({ length: 12 }).map((_, i) => (
            <div key={i} className='w-[160px] md:w-[240px] h-[90px] md:h-[135px] bg-gray-800/70 animate-pulse rounded' />
          ))}
        </div>
      ) : items.length === 0 ? (
        <p className='text-gray-400'>No se encontraron resultados</p>
      ) : (
        <div className='flex flex-wrap'>
          {items.map((item) => (
            <Movie key={item.id} item={item} type={type} />
          ))}
        </div>
      )}
    </div>
  )
}

export default Browse
