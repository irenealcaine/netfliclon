import React, { useState } from 'react'
import Lightbox from './Lightbox'
import { useLanguage } from '../context/LanguageContext'

const PREVIEW_COUNT = 6

const ImageGallery = ({ title = '', images = [] }) => {
  const { t } = useLanguage()
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [startIndex, setStartIndex] = useState(0)

  if (!images.length) return null

  const preview = images.slice(0, PREVIEW_COUNT)
  const hasMore = images.length > PREVIEW_COUNT

  const openLightbox = (index) => {
    setStartIndex(index)
    setLightboxOpen(true)
  }

  return (
    <section className='px-4 md:px-12 mt-8 mb-6'>
      <h2 className='text-white font-bold text-lg md:text-2xl mb-4'>{title}</h2>

      <div className='grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2'>
        {preview.map((img, i) => (
          <button key={i} onClick={() => openLightbox(i)} className='overflow-hidden rounded-lg cursor-pointer group'>
            <img
              src={`https://image.tmdb.org/t/p/w500${img.file_path}`}
              alt=""
              loading='lazy'
              decoding='async'
              className='w-full h-24 md:h-28 object-cover group-hover:scale-110 group-hover:opacity-75 transition'
            />
          </button>
        ))}
      </div>

      {hasMore && (
        <button
          onClick={() => openLightbox(PREVIEW_COUNT)}
          className='mt-4 text-sm text-gray-400 hover:text-white transition cursor-pointer'
        >
          {t('btn.viewAllGallery')} ({images.length})
        </button>
      )}

      {lightboxOpen && (
        <Lightbox images={images} startIndex={startIndex} onClose={() => setLightboxOpen(false)} />
      )}
    </section>
  )
}

export default ImageGallery
