import React, { useRef } from 'react'
import { MdChevronLeft, MdChevronRight } from 'react-icons/md'
import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'

const Slider = ({ title, icon, seeAllLink, children }) => {
  const sliderRef = useRef(null)
  const { t } = useLanguage()

  const slide = (direction) => {
    const el = sliderRef.current
    if (!el) return
    const amount = el.clientWidth * 0.9
    el.scrollBy({ left: direction * amount, behavior: 'smooth' })
  }

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault()
      slide(-1)
    } else if (e.key === 'ArrowRight') {
      e.preventDefault()
      slide(1)
    }
  }

  return (
    <section className='relative mb-6'>
      <div className='flex items-center justify-between px-4 md:px-12 pb-2'>
        <h2 className='text-white font-bold text-lg md:text-2xl flex items-center gap-2'>
          {icon}
          {title}
        </h2>
        {seeAllLink && (
          <Link to={seeAllLink} className='text-sm text-gray-400 hover:text-white whitespace-nowrap ml-4'>
            {t('btn.seeAll')}
          </Link>
        )}
      </div>

      <div className='relative flex items-center group'>
        <button
          onClick={() => slide(-1)}
          aria-label='Desplazar hacia la izquierda'
          className='hidden md:flex items-center justify-center absolute left-2 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-black/70 text-white opacity-0 group-hover:opacity-100 transition cursor-pointer'
        >
          <MdChevronLeft size={28} />
        </button>

        <div
          ref={sliderRef}
          role='list'
          aria-label={title}
          tabIndex={0}
          onKeyDown={handleKeyDown}
          className='flex gap-2 overflow-x-auto scroll-smooth scrollbar-hide px-4 md:px-12 w-full'
        >
          {children}
        </div>

        <button
          onClick={() => slide(1)}
          aria-label='Desplazar hacia la derecha'
          className='hidden md:flex items-center justify-center absolute right-2 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-black/70 text-white opacity-0 group-hover:opacity-100 transition cursor-pointer'
        >
          <MdChevronRight size={28} />
        </button>
      </div>
    </section>
  )
}

export default Slider
