import { Link } from 'react-router-dom';

function MovieCard({ movie }) {
  return (
    <Link to={`/movies/${movie.id}`} className="movie-link">
      <article className="movie-card">
        <img src={movie.posterURL} alt={movie.title} className="movie-poster" />
        <div className="movie-content">
          <div className="movie-header">
            <h3>{movie.title}</h3>
            <span className="rating-badge">{movie.rating.toFixed(1)}</span>
          </div>
          <p>{movie.description}</p>
        </div>
      </article>
    </Link>
  );
}

export default MovieCard;
