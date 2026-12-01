const key = process.env.REACT_APP_API_KEY

const getRequests = (language) => ({
  requestPopular: `https://api.themoviedb.org/3/movie/popular?api_key=${key}&language=${language}&page=1`,
  requestTopRated: `https://api.themoviedb.org/3/movie/top_rated?api_key=${key}&language=${language}&page=1`,
  requestTrending: `https://api.themoviedb.org/3/trending/movie/week?api_key=${key}&language=${language}`,
  requestTrendingAll: `https://api.themoviedb.org/3/trending/all/week?api_key=${key}&language=${language}`,
  requestDocumentary: `https://api.themoviedb.org/3/search/movie?api_key=${key}&language=${language}&query=documental&page=1`,
  requestUpcoming: `https://api.themoviedb.org/3/movie/upcoming?api_key=${key}&language=${language}&page=1`,
  requestNowPlaying: `https://api.themoviedb.org/3/movie/now_playing?api_key=${key}&language=${language}&page=1`,

  requestAction: `https://api.themoviedb.org/3/discover/movie?api_key=${key}&language=${language}&with_genres=28&sort_by=popularity.desc`,
  requestComedy: `https://api.themoviedb.org/3/discover/movie?api_key=${key}&language=${language}&with_genres=35&sort_by=popularity.desc`,
  requestHorror: `https://api.themoviedb.org/3/discover/movie?api_key=${key}&language=${language}&with_genres=27&sort_by=popularity.desc`,
  requestSciFi: `https://api.themoviedb.org/3/discover/movie?api_key=${key}&language=${language}&with_genres=878&sort_by=popularity.desc`,
  requestAnimation: `https://api.themoviedb.org/3/discover/movie?api_key=${key}&language=${language}&with_genres=16&sort_by=popularity.desc`,
  requestRomance: `https://api.themoviedb.org/3/discover/movie?api_key=${key}&language=${language}&with_genres=10749&sort_by=popularity.desc`,
  requestCrime: `https://api.themoviedb.org/3/discover/movie?api_key=${key}&language=${language}&with_genres=80&sort_by=popularity.desc`,

  requestNineties: `https://api.themoviedb.org/3/discover/movie?api_key=${key}&language=${language}&primary_release_date.gte=1990-01-01&primary_release_date.lte=1999-12-31&sort_by=vote_average.desc`,
  requestMostVoted: `https://api.themoviedb.org/3/discover/movie?api_key=${key}&language=${language}&sort_by=vote_count.desc`,

  requestSeriesOnTheAir: `https://api.themoviedb.org/3/tv/on_the_air?api_key=${key}&language=${language}&page=1`,
  requestSeriesAiringToday: `https://api.themoviedb.org/3/tv/airing_today?api_key=${key}&language=${language}&page=1`,
  requestSeriesPopular: `https://api.themoviedb.org/3/tv/popular?api_key=${key}&language=${language}&page=1`,
  requestSeriesTrending: `https://api.themoviedb.org/3/trending/tv/week?api_key=${key}&language=${language}`,
  requestSeriesTrendingDay: `https://api.themoviedb.org/3/trending/tv/day?api_key=${key}&language=${language}`,
  requestSeriesTopRated: `https://api.themoviedb.org/3/tv/top_rated?api_key=${key}&language=${language}&page=1`,

  requestSeriesAction: `https://api.themoviedb.org/3/discover/tv?api_key=${key}&language=${language}&with_genres=10759&sort_by=popularity.desc`,
  requestSeriesComedy: `https://api.themoviedb.org/3/discover/tv?api_key=${key}&language=${language}&with_genres=35&sort_by=popularity.desc`,
  requestSeriesDrama: `https://api.themoviedb.org/3/discover/tv?api_key=${key}&language=${language}&with_genres=18&sort_by=popularity.desc`,
  requestSeriesMystery: `https://api.themoviedb.org/3/discover/tv?api_key=${key}&language=${language}&with_genres=9648&sort_by=popularity.desc`,
  requestSeriesSciFi: `https://api.themoviedb.org/3/discover/tv?api_key=${key}&language=${language}&with_genres=10765&sort_by=popularity.desc`,
  requestSeriesAnimation: `https://api.themoviedb.org/3/discover/tv?api_key=${key}&language=${language}&with_genres=16&sort_by=popularity.desc`,
  requestSeriesCrime: `https://api.themoviedb.org/3/discover/tv?api_key=${key}&language=${language}&with_genres=80&sort_by=popularity.desc`,
  requestSeriesMostVoted: `https://api.themoviedb.org/3/discover/tv?api_key=${key}&language=${language}&sort_by=vote_count.desc`,
})

export default getRequests
