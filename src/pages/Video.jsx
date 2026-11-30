import React from 'react'
import { useSearchParams } from 'react-router-dom'

const Video = () => {
  const [searchParams] = useSearchParams()
  const videoKey = searchParams.get('key')
  const src = videoKey
    ? `https://www.youtube.com/embed/${videoKey}`
    : 'https://www.youtube.com/embed/G1IbRujko-A'

  return (
    <div>
      <iframe
        className='w-full h-screen md:p-16 p-10 pt-36'
        src={src}
        title='Trailer'
        allowFullScreen
      ></iframe>
    </div>
  )
}

export default Video
