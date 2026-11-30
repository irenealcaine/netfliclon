import axios from 'axios'
import React, { useEffect, useRef, useState } from 'react'
import Slider from './Slider'

const DataRow = ({ title, icon, fetchURL, imageField = 'backdrop_path', renderItem, seeAll = true, id, lazy = false }) => {
  const ref = useRef(null)
  const [shouldFetch, setShouldFetch] = useState(!lazy)
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    if (!lazy || shouldFetch) return
    const el = ref.current
    if (!el) return
    if (typeof IntersectionObserver === 'undefined') {
      setShouldFetch(true)
      return
    }
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        setShouldFetch(true)
        observer.disconnect()
      }
    }, { rootMargin: '600px' })
    observer.observe(el)
    return () => observer.disconnect()
  }, [lazy, shouldFetch])

  useEffect(() => {
    if (!shouldFetch) return
    let active = true
    setLoading(true)
    setError(false)
    axios.get(fetchURL)
      .then((res) => {
        if (active) setItems(res.data.results || res.data.cast || [])
      })
      .catch(() => {
        if (active) setError(true)
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => { active = false }
  }, [shouldFetch, fetchURL])

  if (!shouldFetch) {
    return <div ref={ref} id={id} className='scroll-mt-24 h-52' />
  }

  const renderContent = () => {
    if (error) return null
    if (loading) {
      return (
        <>
          <div className='flex items-center px-4 md:px-12 pb-2'>
            <h2 className='text-white font-bold text-lg md:text-2xl flex items-center gap-2'>
              {icon}
              {title}
            </h2>
          </div>
          <div className='flex gap-2 px-4 md:px-12 overflow-hidden'>
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className='w-[160px] md:w-[240px] shrink-0 h-[90px] md:h-[135px] bg-gray-800/70 animate-pulse rounded' />
            ))}
          </div>
        </>
      )
    }

    const visibleItems = items.filter((item) => item?.[imageField])
    if (!visibleItems.length) return null

    const seeAllLink = seeAll ? `/browse?title=${encodeURIComponent(title)}&url=${encodeURIComponent(fetchURL)}` : null

    return (
      <Slider title={title} icon={icon} seeAllLink={seeAllLink}>
        {visibleItems.map((item) => (
          <div key={item.id} role='listitem' className='shrink-0'>
            {renderItem(item)}
          </div>
        ))}
      </Slider>
    )
  }

  return (
    <div ref={ref} id={id} className='scroll-mt-24'>
      {renderContent()}
    </div>
  )
}

export default DataRow
