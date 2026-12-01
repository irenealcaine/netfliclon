import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { MdSearchOff } from 'react-icons/md'
import Movie from '../components/Movie'
import { useLanguage } from '../context/LanguageContext'

const Browse = () => {
  const [searchParams] = useSearchParams()
  const { t } = useLanguage()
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
        const seen = new Set()
        const all = responses.flatMap((res) => res.data.results || [])
        const unique = all.filter((item) => {
          if (!item?.backdrop_path) return false
          if (seen.has(item.id)) return false
          seen.add(item.id)
          return true
        })
        setItems(unique)
      })
      .catch(() => setItems([]))
      .finally(() => setLoading(false))
  }, [url])

  const type = url.includes('/tv') ? 'tv' : 'movie'

  return (
    <div className='min-h-screen text-white pt-24'>
      <div className='px-4 md:px-12'>
        <Link to='/' className='inline-flex items-center gap-2 text-gray-400 hover:text-white mb-4 transition'>
          {t('btn.back')}
        </Link>
        <h1 className='text-2xl md:text-4xl font-bold'>{title}</h1>
        {!loading && items.length > 0 && (
          <p className='text-gray-400 mt-2 text-sm md:text-base'>{items.length} {t('misc.titles')}</p>
        )}
      </div>

      <div className='px-4 md:px-12 mt-6'>
        {loading ? (
          <div className='flex flex-wrap gap-4'>
            {Array.from({ length: 12 }).map((_, i) => (
              <div key={i} className='w-[160px] md:w-[240px] h-[90px] md:h-[135px] bg-gray-800/70 animate-pulse rounded' />
            ))}
          </div>
        ) : items.length === 0 ? (
          <div className='flex flex-col items-center justify-center text-gray-400 py-20'>
            <MdSearchOff size={48} />
            <p className='mt-4'>{t('misc.noResults')}</p>
          </div>
        ) : (
          <div className='flex flex-wrap'>
            {items.map((item) => (
              <Movie key={item.id} item={item} type={type} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Browse
