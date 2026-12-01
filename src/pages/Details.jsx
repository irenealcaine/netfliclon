import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { MdCalendarToday, MdSchedule, MdStar, MdLanguage, MdKeyboardArrowDown } from 'react-icons/md'
import { FaPlay, FaTwitter, FaFacebook, FaInstagram } from 'react-icons/fa'
import { SiImdb } from 'react-icons/si'
import RowActors from '../components/RowActors'
import RowSimilars from '../components/RowSimilars'
import FavoriteButton from '../components/FavoriteButton'
import WatchLaterButton from '../components/WatchLaterButton'
import ImageGallery from '../components/ImageGallery'
import Slider from '../components/Slider'
import Movie from '../components/Movie'
import { useLanguage } from '../context/LanguageContext'
import placeholder from '../images/placeholder.jpg'

const formatRuntime = (mins) => {
  if (!mins) return null
  const h = Math.floor(mins / 60)
  const m = mins % 60
  return `${h}h ${m}min`
}

const getAvatarUrl = (path) => {
  if (!path) return null
  if (path.startsWith('/http')) return path.slice(1)
  if (path.startsWith('http')) return path
  return `https://image.tmdb.org/t/p/w200${path}`
}

const langNames = typeof Intl !== 'undefined' && Intl.DisplayNames
  ? new Intl.DisplayNames(['es'], { type: 'language' })
  : null

const getLangName = (code) => {
  if (!code || !langNames) return code
  try {
    const name = langNames.of(code)
    return name ? name.charAt(0).toUpperCase() + name.slice(1) : code
  } catch {
    return code
  }
}

const Details = ({ type = 'movie' }) => {
  const { id } = useParams()
  const [data, setData] = useState(null)
  const [collection, setCollection] = useState(null)
  const [images, setImages] = useState([])
  const [videos, setVideos] = useState([])
  const [reviews, setReviews] = useState([])
  const [providers, setProviders] = useState([])
  const [externalIds, setExternalIds] = useState(null)
  const [selectedSeason, setSelectedSeason] = useState(1)
  const [episodes, setEpisodes] = useState([])
  const [loadingEpisodes, setLoadingEpisodes] = useState(false)
  const [expandedReview, setExpandedReview] = useState(null)
  const [langFilter, setLangFilter] = useState('')
  const [ratingFilter, setRatingFilter] = useState(0)
  const [showAllVideos, setShowAllVideos] = useState(false)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  const key = process.env.REACT_APP_API_KEY
  const media = type === 'tv' ? 'tv' : 'movie'
  const { language, t } = useLanguage()

  useEffect(() => {
    let active = true
    setLoading(true)
    setError(false)
    setData(null)
    setCollection(null)
    setImages([])
    setVideos([])
    setReviews([])
    setProviders([])
    setExternalIds(null)
    setSelectedSeason(1)
    setEpisodes([])
    setExpandedReview(null)
    setLangFilter('')
    setRatingFilter(0)
    setShowAllVideos(false)
    axios.get(`https://api.themoviedb.org/3/${media}/${id}?api_key=${key}&language=${language}`)
      .then((res) => {
        if (!active) return
        setData(res.data)
        if (media === 'tv') {
          const firstSeason = (res.data.seasons || []).find((s) => s.season_number > 0)
          setSelectedSeason(firstSeason ? firstSeason.season_number : 1)
        }
        window.scrollTo({ top: 0, behavior: 'smooth' })
      })
      .catch(() => {
        if (active) setError(true)
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    axios.get(`https://api.themoviedb.org/3/${media}/${id}/images?api_key=${key}`)
      .then((res) => {
        if (!active) return
        const backdrops = res.data.backdrops || []
        const posters = res.data.posters || []
        setImages([...backdrops, ...posters])
      })
      .catch(() => {})
    axios.get(`https://api.themoviedb.org/3/${media}/${id}/videos?api_key=${key}`)
      .then((res) => {
        if (active) setVideos((res.data.results || []).filter((v) => v.site === 'YouTube'))
      })
      .catch(() => {})
    axios.get(`https://api.themoviedb.org/3/${media}/${id}/reviews?api_key=${key}`)
      .then((res) => {
        if (active) setReviews(res.data.results || [])
      })
      .catch(() => {})
    axios.get(`https://api.themoviedb.org/3/${media}/${id}/watch/providers?api_key=${key}`)
      .then((res) => {
        if (!active) return
        const es = res.data.results?.ES
        setProviders(es?.flatrate || [])
      })
      .catch(() => {})
    axios.get(`https://api.themoviedb.org/3/${media}/${id}/external_ids?api_key=${key}`)
      .then((res) => {
        if (active) setExternalIds(res.data)
      })
      .catch(() => {})
    return () => { active = false }
  }, [id, media, key, language])

  useEffect(() => {
    const collectionId = data?.belongs_to_collection?.id
    if (!collectionId) {
      setCollection(null)
      return
    }
    let active = true
    axios.get(`https://api.themoviedb.org/3/collection/${collectionId}?api_key=${key}&language=${language}`)
      .then((res) => {
        if (active) setCollection(res.data)
      })
      .catch(() => {
        if (active) setCollection(null)
      })
    return () => { active = false }
  }, [data?.belongs_to_collection?.id, key, language])

  useEffect(() => {
    if (media !== 'tv' || !selectedSeason || !data) return
    let active = true
    setLoadingEpisodes(true)
    axios.get(`https://api.themoviedb.org/3/tv/${id}/season/${selectedSeason}?api_key=${key}&language=${language}`)
      .then((res) => {
        if (active) setEpisodes(res.data.episodes || [])
      })
      .catch(() => {
        if (active) setEpisodes([])
      })
      .finally(() => {
        if (active) setLoadingEpisodes(false)
      })
    return () => { active = false }
  }, [id, selectedSeason, media, key, data, language])

  const imageOnErrorHandler = (event) => {
    event.currentTarget.src = placeholder
  }

  if (loading) {
    return (
      <div className='min-h-screen text-white'>
        <div className='w-full h-[50vh] min-h-[380px] bg-gray-900 animate-pulse' />
        <div className='px-4 md:px-12 -mt-24 relative z-10'>
          <div className='flex flex-col md:flex-row gap-6'>
            <div className='w-36 md:w-80 h-52 md:h-[480px] bg-gray-800 animate-pulse rounded-lg' />
            <div className='flex-1 space-y-4'>
              <div className='h-8 w-2/3 bg-gray-800 animate-pulse rounded' />
              <div className='h-4 w-1/3 bg-gray-800 animate-pulse rounded' />
              <div className='h-4 w-full bg-gray-800 animate-pulse rounded' />
              <div className='h-4 w-5/6 bg-gray-800 animate-pulse rounded' />
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (error || !data) {
    return (
      <div className='min-h-screen text-white flex flex-col items-center justify-center gap-4'>
        <h1 className='text-2xl font-bold'>{t('misc.couldNotLoadTitle')}</h1>
        <Link to='/' className='text-red-600 hover:underline'>{t('misc.backToHome')}</Link>
      </div>
    )
  }

  const title = data.title || data.name
  const releaseDate = data.release_date || data.first_air_date
  const year = releaseDate ? releaseDate.slice(0, 4) : null
  const genres = data.genres || []
  const runtimeText = type === 'movie' ? formatRuntime(data.runtime) : null

  const availableLangs = [...new Set(reviews.map((r) => r.iso_639_1).filter(Boolean))]
    .map((code) => ({ code, name: getLangName(code) }))

  const filteredReviews = reviews.filter((review) => {
    if (langFilter && review.iso_639_1 !== langFilter) return false
    if (ratingFilter && (!review.author_details?.rating || review.author_details.rating < ratingFilter)) return false
    return true
  })

  const visibleVideos = showAllVideos ? videos : videos.slice(0, 2)
  const hasMoreVideos = videos.length > 2

  const externalLinks = []
  if (externalIds?.imdb_id) externalLinks.push({ label: 'IMDb', url: `https://www.imdb.com/title/${externalIds.imdb_id}`, icon: <SiImdb /> })
  if (externalIds?.twitter_id) externalLinks.push({ label: 'Twitter', url: `https://twitter.com/${externalIds.twitter_id}`, icon: <FaTwitter /> })
  if (externalIds?.facebook_id) externalLinks.push({ label: 'Facebook', url: `https://www.facebook.com/${externalIds.facebook_id}`, icon: <FaFacebook /> })
  if (externalIds?.instagram_id) externalLinks.push({ label: 'Instagram', url: `https://www.instagram.com/${externalIds.instagram_id}`, icon: <FaInstagram /> })

  const requests = {
    requestActors: `https://api.themoviedb.org/3/${media}/${id}/credits?api_key=${key}&language=${language}`,
    requestSimilars: `https://api.themoviedb.org/3/${media}/${id}/similar?api_key=${key}&language=${language}&page=1`,
  }

  return (
    <div className='min-h-screen text-white'>
      <div className='relative w-full h-[50vh] min-h-[380px]'>
        <img
          className='absolute inset-0 w-full h-full object-cover'
          src={`https://image.tmdb.org/t/p/original${data.backdrop_path}`}
          alt={title}
          onError={imageOnErrorHandler}
        />
        <div className='absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/20' />
        <Link to='/' className='absolute top-20 left-4 md:left-12 text-gray-300 hover:text-white transition'>
          {t('btn.back')}
        </Link>
      </div>

      <div className='-mt-24 relative z-10'>
        <div className='px-4 md:px-12'>
          <div className='flex flex-col md:flex-row gap-6'>
            <img
              src={`https://image.tmdb.org/t/p/original${data.poster_path}`}
              alt={title}
              className='w-36 md:w-80 rounded-lg shadow-2xl self-start'
              onError={imageOnErrorHandler}
            />

            <div className='flex-1'>
              <h1 className='text-3xl md:text-5xl font-bold'>{title}</h1>
              {data.tagline && <p className='text-lg md:text-2xl text-gray-300 mt-1'>{data.tagline}</p>}

              {genres.length > 0 && (
                <div className='flex flex-wrap gap-2 mt-3'>
                  {genres.map((genre) => (
                    <span key={genre.id} className='bg-white/10 rounded-full px-3 py-1 text-xs md:text-sm text-gray-200'>
                      {genre.name}
                    </span>
                  ))}
                </div>
              )}

              <div className='my-4 flex flex-wrap items-center gap-2'>
                <Link to='/details/video'>
                  <button className='flex items-center gap-2 bg-white text-black font-bold px-6 py-2 rounded hover:bg-white/80 transition'>
                    <FaPlay size={14} /> {t('hero.play')}
                  </button>
                </Link>
                <WatchLaterButton item={data} type={type} />
                <FavoriteButton item={data} type={type} />
              </div>

              <p className='text-gray-200 text-justify leading-relaxed max-w-3xl'>{data.overview}</p>

              <div className='flex flex-wrap items-center gap-x-4 gap-y-2 mt-4 text-sm text-gray-300'>
                {year && (
                  <span className='flex items-center gap-1'><MdCalendarToday className='text-red-600' /> {year}</span>
                )}
                {runtimeText && (
                  <span className='flex items-center gap-1'><MdSchedule className='text-red-600' /> {runtimeText}</span>
                )}
                {type === 'tv' && data.number_of_seasons ? (
                  <span className='flex items-center gap-1'><MdSchedule className='text-red-600' /> {data.number_of_seasons} temporadas</span>
                ) : null}
                {type === 'tv' && data.number_of_episodes ? (
                  <span>{data.number_of_episodes} episodios</span>
                ) : null}
                {data.vote_average ? (
                  <span className='flex items-center gap-1 text-yellow-400'><MdStar /> {data.vote_average.toFixed(1)}/10</span>
                ) : null}
                {data.vote_count ? (
                  <span className='text-gray-400'>({data.vote_count} votos)</span>
                ) : null}
                {data.original_language && (
                  <span className='flex items-center gap-1'><MdLanguage className='text-red-600' /> {data.original_language.toUpperCase()}</span>
                )}
              </div>

              {providers.length > 0 && (
                <div className='mt-4'>
                  <p className='text-sm text-gray-400 font-bold mb-2'>{t('sec.whereToWatch')}</p>
                  <div className='flex flex-wrap gap-2'>
                    {providers.map((provider) => (
                      <div key={provider.provider_id} className='flex items-center gap-2 bg-white/10 rounded-full px-3 py-1.5'>
                        {provider.logo_path && (
                          <img
                            src={`https://image.tmdb.org/t/p/w92${provider.logo_path}`}
                            alt={provider.provider_name}
                            className='h-6 w-6 rounded-full object-cover'
                            onError={(e) => { e.currentTarget.style.display = 'none' }}
                          />
                        )}
                        <span className='text-sm text-gray-200'>{provider.provider_name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {data.status && (
                <p className='text-sm text-gray-400 mt-3'>{t('sec.status')}: {data.status}</p>
              )}

              {externalLinks.length > 0 && (
                <div className='flex flex-wrap items-center gap-2 mt-4'>
                  {externalLinks.map((link) => (
                    <a
                      key={link.label}
                      href={link.url}
                      target='_blank'
                      rel='noopener noreferrer'
                      className='flex items-center gap-2 bg-white/10 hover:bg-white/20 rounded-full px-3 py-1.5 text-sm text-gray-200 transition'
                    >
                      {link.icon}
                      <span>{link.label}</span>
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {collection && collection.parts?.length > 0 && (
          <div className='mt-8'>
            <Slider title={`${t('sec.partOfSaga')}: ${collection.name}`}>
              {collection.parts.filter((part) => part.backdrop_path).map((part) => (
                <div key={part.id} role='listitem' className='shrink-0'>
                  <Movie item={part} type='movie' />
                </div>
              ))}
            </Slider>
          </div>
        )}

        {type === 'tv' && data.seasons?.filter((s) => s.season_number > 0).length > 0 && (
          <section className='px-4 md:px-12 mt-8 mb-6'>
            <h2 className='text-white font-bold text-lg md:text-2xl mb-4'>{t('sec.seasons')}</h2>

            <div className='flex gap-2 overflow-x-auto scrollbar-hide mb-4'>
              {data.seasons.filter((s) => s.season_number > 0).map((season) => (
                <button
                  key={season.id}
                  onClick={() => setSelectedSeason(season.season_number)}
                  className={`shrink-0 px-4 py-2 rounded-full font-semibold transition cursor-pointer ${selectedSeason === season.season_number ? 'bg-red-600 text-white' : 'bg-white/10 text-gray-300 hover:bg-white/20'}`}
                >
                  {season.name}
                </button>
              ))}
            </div>

            {loadingEpisodes ? (
              <div className='space-y-3'>
                {Array.from({ length: 5 }).map((_, i) => (
                  <div key={i} className='h-24 bg-gray-800/70 animate-pulse rounded-lg' />
                ))}
              </div>
            ) : (
              <div className='space-y-4'>
                {episodes.map((episode) => (
                  <div key={episode.id} className='flex gap-4 bg-white/5 border border-white/10 rounded-lg p-4'>
                    {episode.still_path && (
                      <img
                        src={`https://image.tmdb.org/t/p/w300${episode.still_path}`}
                        alt={episode.name}
                        loading='lazy'
                        className='w-32 md:w-48 h-auto rounded-lg object-cover self-start'
                        onError={imageOnErrorHandler}
                      />
                    )}
                    <div className='flex-1'>
                      <div className='flex items-center gap-2'>
                        <span className='text-gray-400 text-sm font-bold'>E{episode.episode_number}</span>
                        <h3 className='font-bold text-base md:text-lg'>{episode.name}</h3>
                      </div>
                      {episode.overview && (
                        <p className='text-gray-300 text-sm mt-2 leading-relaxed'>{episode.overview}</p>
                      )}
                      <p className='text-gray-400 text-xs mt-2'>
                        {episode.air_date
                          ? new Date(episode.air_date + 'T00:00:00').toLocaleDateString(language, { year: 'numeric', month: 'short', day: 'numeric' })
                          : ''}
                        {episode.runtime ? ` · ${episode.runtime} min` : ''}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        <div className='mt-8'>
          <ImageGallery title={t('sec.gallery')} images={images} />

          {videos.length > 0 && (
            <section className='px-4 md:px-12 mt-8 mb-6'>
              <h2 className='text-white font-bold text-lg md:text-2xl mb-4'>{t('sec.videos')}</h2>
              <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4'>
                {visibleVideos.map((video) => (
                  <Link key={video.id} to={`/details/video?key=${video.key}`} className='group'>
                    <div className='relative overflow-hidden rounded-lg'>
                      <img
                        src={`https://img.youtube.com/vi/${video.key}/hqdefault.jpg`}
                        alt={video.name}
                        loading='lazy'
                        decoding='async'
                        className='w-full h-auto block group-hover:scale-105 transition'
                      />
                      <div className='absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/40 transition'>
                        <div className='w-12 h-12 rounded-full bg-black/70 flex items-center justify-center group-hover:bg-red-600 transition'>
                          <FaPlay className='text-white' size={20} />
                        </div>
                      </div>
                    </div>
                    <p className='text-sm font-bold mt-2 truncate'>{video.name}</p>
                    <p className='text-xs text-gray-400'>{video.type}</p>
                  </Link>
                ))}
              </div>
              {hasMoreVideos && !showAllVideos && (
                <button
                  onClick={() => setShowAllVideos(true)}
                  className='mt-4 text-sm text-gray-400 hover:text-white transition cursor-pointer'
                >
                  {t('btn.viewAllVideos')} ({videos.length})
                </button>
              )}
            </section>
          )}

          <RowActors title={t('sec.actors')} fetchURL={requests.requestActors} />
          <RowSimilars title={type === 'tv' ? t('sec.similarSeries') : t('sec.similarMovies')} type={type} fetchURL={requests.requestSimilars} />
        </div>

        {reviews.length > 0 && (
          <section className='px-4 md:px-12 mt-8'>
            <h2 className='text-white font-bold text-lg md:text-2xl mb-4'>{t('sec.reviews')}</h2>

            <div className='flex flex-wrap gap-3 mb-4'>
              <div className='relative'>
                <select
                  value={langFilter}
                  onChange={(e) => setLangFilter(e.target.value)}
                  className='appearance-none bg-gray-800/80 border border-gray-700 rounded pl-3 pr-8 py-2 text-sm text-white focus:outline-none focus:border-red-600 cursor-pointer'
                >
                  <option value=''>{t('misc.allLanguages')}</option>
                  {availableLangs.map((l) => (
                    <option key={l.code} value={l.code}>{l.name}</option>
                  ))}
                </select>
                <MdKeyboardArrowDown className='absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none' />
              </div>

              <div className='relative'>
                <select
                  value={ratingFilter}
                  onChange={(e) => setRatingFilter(Number(e.target.value))}
                  className='appearance-none bg-gray-800/80 border border-gray-700 rounded pl-3 pr-8 py-2 text-sm text-white focus:outline-none focus:border-red-600 cursor-pointer'
                >
                  <option value={0}>{t('misc.allRatings')}</option>
                  <option value={5}>5 {t('misc.orMore')}</option>
                  <option value={6}>6 {t('misc.orMore')}</option>
                  <option value={7}>7 {t('misc.orMore')}</option>
                  <option value={8}>8 {t('misc.orMore')}</option>
                  <option value={9}>9 {t('misc.orMore')}</option>
                </select>
                <MdKeyboardArrowDown className='absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none' />
              </div>
            </div>

            {filteredReviews.length === 0 ? (
              <p className='text-gray-400'>{t('empty.noReviewsMatch')}</p>
            ) : (
              <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                {filteredReviews.map((review) => {
                  const isExpanded = expandedReview === review.id
                  const isLong = review.content?.length > 400
                  const content = isLong && !isExpanded ? review.content.slice(0, 400) + '...' : review.content
                  const avatar = getAvatarUrl(review.author_details?.avatar_path)
                  const rating = review.author_details?.rating
                  const date = review.created_at
                    ? new Date(review.created_at).toLocaleDateString(language, { year: 'numeric', month: 'short', day: 'numeric' })
                    : null

                  return (
                    <div key={review.id} className='bg-white/5 border border-white/10 rounded-lg p-4'>
                      <div className='flex items-center gap-3 mb-3'>
                        {avatar ? (
                          <img
                            src={avatar}
                            alt={review.author}
                            className='w-10 h-10 rounded-full object-cover'
                            onError={(e) => { e.currentTarget.style.display = 'none' }}
                          />
                        ) : (
                          <div className='w-10 h-10 rounded-full bg-red-600 flex items-center justify-center font-bold text-lg'>
                            {review.author?.[0]?.toUpperCase()}
                          </div>
                        )}
                        <div className='flex-1'>
                          <p className='font-bold text-sm md:text-base'>{review.author}</p>
                          {date && <p className='text-gray-400 text-xs'>{date}</p>}
                        </div>
                        {rating ? (
                          <span className='flex items-center gap-1 text-yellow-400 text-sm font-semibold shrink-0'>
                            <MdStar size={16} /> {rating}
                          </span>
                        ) : null}
                      </div>
                      <p className='text-gray-200 text-sm md:text-base leading-relaxed'>{content}</p>
                      {isLong && (
                        <button onClick={() => setExpandedReview(isExpanded ? null : review.id)} className='text-red-500 hover:underline text-sm mt-2 cursor-pointer'>
                          {isExpanded ? t('btn.readLess') : t('btn.readMore')}
                        </button>
                      )}
                    </div>
                  )
                })}
              </div>
            )}
          </section>
        )}
      </div>
    </div>
  )
}

export default Details
