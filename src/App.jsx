import { useState } from 'react';
import { Link, Route, Routes } from 'react-router-dom';
import HomePage from './components/HomePage';
import MovieDetails from './components/MovieDetails';

const initialMovies = [
  {
    id: 'interstellar',
    title: 'Interstellar',
    description:
      'A breathtaking sci-fi journey that blends family, time, and survival across the stars.',
    posterURL:
      'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=900&q=80',
    rating: 8.7,
    trailerLink: 'https://www.youtube.com/embed/zSWdZVtXT7E',
  },
  {
    id: 'whiplash',
    title: 'Whiplash',
    description:
      'An intense story about obsession, ambition, and the cost of chasing greatness.',
    posterURL:
      'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&w=900&q=80',
    rating: 8.5,
    trailerLink: 'https://www.youtube.com/embed/7d_jQycdQGo',
  },
  {
    id: 'spider-verse',
    title: 'Spider-Man: Into the Spider-Verse',
    description:
      'A vibrant superhero adventure packed with style, heart, and multiverse energy.',
    posterURL:
      'https://images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&w=900&q=80',
    rating: 8.4,
    trailerLink: 'https://www.youtube.com/embed/g4Hbz2jLxvQ',
  },
];

function createMovieId(title) {
  const slug = title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

  return `${slug || 'movie'}-${Date.now()}`;
}

function normalizeTrailerLink(trailerLink) {
  try {
    const url = new URL(trailerLink);

    if (url.hostname === 'youtu.be') {
      return `https://www.youtube.com/embed/${url.pathname.slice(1)}`;
    }

    if (url.hostname.includes('youtube.com')) {
      if (url.pathname === '/watch' && url.searchParams.get('v')) {
        return `https://www.youtube.com/embed/${url.searchParams.get('v')}`;
      }

      if (url.pathname.startsWith('/shorts/')) {
        return `https://www.youtube.com/embed/${url.pathname.split('/').pop()}`;
      }
    }

    return trailerLink;
  } catch {
    return trailerLink;
  }
}

function NotFoundPage() {
  return (
    <main className="app-shell detail-shell">
      <section className="panel detail-panel not-found">
        <p className="eyebrow">Page Not Found</p>
        <h1>This page does not exist.</h1>
        <Link to="/" className="back-link">
          Back to home
        </Link>
      </section>
    </main>
  );
}

function App() {
  const [movies, setMovies] = useState(initialMovies);
  const [titleFilter, setTitleFilter] = useState('');
  const [ratingFilter, setRatingFilter] = useState('');

  const filteredMovies = movies.filter((movie) => {
    const matchesTitle = movie.title
      .toLowerCase()
      .includes(titleFilter.trim().toLowerCase());
    const minimumRating = ratingFilter === '' ? 0 : Number(ratingFilter);
    const matchesRating = movie.rating >= minimumRating;

    return matchesTitle && matchesRating;
  });

  const handleAddMovie = (movie) => {
    setMovies((currentMovies) => [
      {
        ...movie,
        id: createMovieId(movie.title),
        rating: Number(movie.rating),
        trailerLink: normalizeTrailerLink(movie.trailerLink),
      },
      ...currentMovies,
    ]);
  };

  return (
    <Routes>
      <Route
        path="/"
        element={
          <HomePage
            movies={filteredMovies}
            ratingFilter={ratingFilter}
            titleFilter={titleFilter}
            onAddMovie={handleAddMovie}
            onRatingChange={setRatingFilter}
            onTitleChange={setTitleFilter}
          />
        }
      />
      <Route path="/movies/:movieId" element={<MovieDetails movies={movies} />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

export default App;
