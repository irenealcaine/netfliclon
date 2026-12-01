import React, { useEffect, useState, useCallback, useRef } from 'react'
import { MdClose, MdChevronLeft, MdChevronRight } from 'react-icons/md'

const Lightbox = ({ images = [], startIndex = 0, onClose }) => {
  const [index, setIndex] = useState(startIndex)
  const closeRef = useRef(null)

  const prev = useCallback(() => {
    setIndex((i) => (i - 1 + images.length) % images.length)
  }, [images.length])

  const next = useCallback(() => {
    setIndex((i) => (i + 1) % images.length)
  }, [images.length])

  useEffect(() => {
    const prevFocus = document.activeElement
    closeRef.current?.focus()

    const handleKey = (e) => {
      if (e.key === 'Escape') {
        onClose()
      } else if (e.key === 'ArrowLeft') {
        prev()
      } else if (e.key === 'ArrowRight') {
        next()
      } else if (e.key === 'Tab') {
        const dialog = closeRef.current?.closest('[role="dialog"]')
        const focusable = dialog ? Array.from(dialog.querySelectorAll('button')) : []
        if (focusable.length === 0) return
        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    window.addEventListener('keydown', handleKey)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', handleKey)
      document.body.style.overflow = prevOverflow
      prevFocus?.focus()
    }
  }, [onClose, prev, next])

  if (!images.length) return null

  const current = images[index]

  return (
    <div role='dialog' aria-modal='true' aria-label='Lightbox' className='fixed inset-0 z-[200] bg-black/95 flex flex-col' onClick={onClose}>
      <div className='flex items-center justify-between p-4' onClick={(e) => e.stopPropagation()}>
        <span className='text-white text-sm md:text-base'>{index + 1} / {images.length}</span>
        <button ref={closeRef} onClick={onClose} aria-label='Cerrar' className='text-white hover:text-red-500 cursor-pointer'>
          <MdClose size={28} />
        </button>
      </div>

      <div className='flex-1 flex items-center justify-center px-4 min-h-0 relative'>
        <button
          onClick={(e) => { e.stopPropagation(); prev() }}
          aria-label='Anterior'
          className='absolute left-2 md:left-6 z-10 text-white bg-black/50 rounded-full p-2 hover:bg-black/80 cursor-pointer'
        >
          <MdChevronLeft size={32} />
        </button>

        <img
          src={`https://image.tmdb.org/t/p/original${current.file_path}`}
          alt=""
          className='max-h-full max-w-full object-contain'
          onClick={(e) => e.stopPropagation()}
        />

        <button
          onClick={(e) => { e.stopPropagation(); next() }}
          aria-label='Siguiente'
          className='absolute right-2 md:right-6 z-10 text-white bg-black/50 rounded-full p-2 hover:bg-black/80 cursor-pointer'
        >
          <MdChevronRight size={32} />
        </button>
      </div>

      <div className='p-4 flex justify-center' onClick={(e) => e.stopPropagation()}>
        <div className='flex gap-2 overflow-x-auto max-w-full scrollbar-hide'>
          {images.map((img, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              className={`shrink-0 rounded overflow-hidden border-2 transition cursor-pointer ${i === index ? 'border-red-600' : 'border-transparent opacity-60 hover:opacity-100'}`}
            >
              <img src={`https://image.tmdb.org/t/p/w200${img.file_path}`} alt="" className='h-14 w-auto block' />
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Lightbox
