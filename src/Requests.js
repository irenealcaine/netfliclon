const key = process.env.REACT_APP_API_KEY

const requests = {
  requestPopular: `https://api.themoviedb.org/3/movie/popular?api_key=${key}&language=es-ES&page=1`,
  requestTopRated: `https://api.themoviedb.org/3/movie/top_rated?api_key=${key}&language=es-ES&page=1`,
  requestTrending: `https://api.themoviedb.org/3/movie/popular?api_key=${key}&language=es-ES&page=2`,
  requestDocumentary: `https://api.themoviedb.org/3/search/movie?api_key=${key}&language=es-ES&query=documental&page=1`,
  requestUpcoming: `https://api.themoviedb.org/3/movie/upcoming?api_key=${key}&language=es-ES&page=1`,

  requestAction: `https://api.themoviedb.org/3/discover/movie?api_key=${key}&language=es-ES&with_genres=28&sort_by=popularity.desc`,
  requestComedy: `https://api.themoviedb.org/3/discover/movie?api_key=${key}&language=es-ES&with_genres=35&sort_by=popularity.desc`,
  requestHorror: `https://api.themoviedb.org/3/discover/movie?api_key=${key}&language=es-ES&with_genres=27&sort_by=popularity.desc`,
  requestSciFi: `https://api.themoviedb.org/3/discover/movie?api_key=${key}&language=es-ES&with_genres=878&sort_by=popularity.desc`,
  requestAnimation: `https://api.themoviedb.org/3/discover/movie?api_key=${key}&language=es-ES&with_genres=16&sort_by=popularity.desc`,
  requestRomance: `https://api.themoviedb.org/3/discover/movie?api_key=${key}&language=es-ES&with_genres=10749&sort_by=popularity.desc`,
  requestCrime: `https://api.themoviedb.org/3/discover/movie?api_key=${key}&language=es-ES&with_genres=80&sort_by=popularity.desc`,

  requestNineties: `https://api.themoviedb.org/3/discover/movie?api_key=${key}&language=es-ES&primary_release_date.gte=1990-01-01&primary_release_date.lte=1999-12-31&sort_by=vote_average.desc`,
  requestMostVoted: `https://api.themoviedb.org/3/discover/movie?api_key=${key}&language=es-ES&sort_by=vote_count.desc`,
}

export default requests
