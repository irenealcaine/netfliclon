# Netfliclon

A Netflix-style streaming interface built with React, powered by [The Movie Database (TMDB)](https://www.themoviedb.org/) API and Firebase.

## Features

- **Home** with a rotating hero carousel (6 featured titles) and category/genre rows with lazy loading.
- **Movies / TV Shows** tabs with rows: new releases, now playing, popular, trending, top rated, genres and more.
- **Search** across movies, series and people (case- and accent-insensitive).
- **Explore** page with filters: genre, year, minimum rating and sorting.
- **Detail pages** (movies and series) with:
  - Overview, genres, runtime, rating, status and external links (IMDb, Twitter, Facebook, Instagram).
  - Cast and similar titles.
  - Trailers, teasers and clips (video gallery).
  - Image gallery with a fullscreen lightbox.
  - User reviews (with language and rating filters).
  - Where to watch (streaming providers, Spain).
  - Collections/sagas ("Part of the saga…").
  - Seasons and episodes guide (TV shows only).
- **Person pages** with biography, "known for", filmography and photo gallery.
- **Authentication** (email/password) via Firebase.
- **Favorites** and **Watch Later** lists, persisted in Firestore.
- **Multi-language support** (Spanish, English, French, German, Italian and Portuguese).

## Tech Stack

- [React](https://reactjs.org/) 18 (Create React App)
- [Tailwind CSS](https://tailwindcss.com/)
- [Firebase](https://firebase.google.com/) (Auth + Firestore)
- [react-router-dom](https://reactrouter.com/)
- [axios](https://axios-http.com/)
- [react-icons](https://react-icons.github.io/react-icons/)

## Getting Started

### Prerequisites

- Node.js
- A [TMDB API key](https://www.themoviedb.org/settings/api)
- A [Firebase](https://console.firebase.google.com/) project with Email/Password auth and Firestore enabled

### Installation

```bash
npm install
```

### Environment variables

Create a `.env` file in the project root:

```
REACT_APP_API_KEY=your_tmdb_api_key_here
REACT_APP_FIREBASE_API_KEY=your_firebase_api_key_here
REACT_APP_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
REACT_APP_FIREBASE_PROJECT_ID=your_project_id
REACT_APP_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
REACT_APP_MESSAGING_SENDER=your_messaging_sender_id
REACT_APP_FIREBASE_APP_ID=your_firebase_app_id
```

> The `.env` file is ignored by git.

### Run the app

```bash
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## Available Scripts

| Script | Description |
| --- | --- |
| `npm start` | Runs the app in development mode. |
| `npm run build` | Builds the app for production to the `build` folder. |
| `npm test` | Launches the test runner. |
| `npm run eject` | Ejects the Create React App configuration (one-way operation). |

## Project Structure

```
src/
├── components/   # Reusable UI components (Slider, DataRow, cards, buttons…)
├── context/      # Auth and Language contexts
├── pages/        # Route pages (Home, Details, Search, Explore, Account…)
├── images/       # Static assets and placeholders
├── App.js        # App root and routing
├── Requests.js   # TMDB endpoint builders
├── firebase.js   # Firebase initialization
├── translations.js # UI strings for each language
└── index.js      # Entry point
```

## License

This project uses the TMDB API but is not endorsed or certified by TMDB.
