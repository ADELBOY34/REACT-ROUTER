import { Link, useParams } from 'react-router-dom';

function MovieDetails({ movies }) {
  const { movieId } = useParams();
  const movie = movies.find((entry) => entry.id === movieId);

  if (!movie) {
    return (
      <main className="app-shell detail-shell">
        <Link to="/" className="back-link">
          Back to home
        </Link>
        <section className="panel detail-panel not-found">
          <p className="eyebrow">Movie Not Found</p>
          <h1>We could not find that movie.</h1>
          <p>The list may have changed, or the link is no longer valid.</p>
        </section>
      </main>
    );
  }

  return (
    <main className="app-shell detail-shell">
      <Link to="/" className="back-link">
        Back to home
      </Link>

      <section className="detail-grid">
        <img src={movie.posterURL} alt={movie.title} className="detail-poster" />

        <article className="panel detail-panel">
          <p className="eyebrow">Movie Details</p>
          <div className="detail-header">
            <h1>{movie.title}</h1>
            <span className="rating-badge">{movie.rating.toFixed(1)}</span>
          </div>

          <p className="detail-copy">{movie.description}</p>

          <section className="detail-section">
            <h2>Trailer</h2>
            <div className="trailer-frame">
              <iframe
                src={movie.trailerLink}
                title={`${movie.title} trailer`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
            <a
              href={movie.trailerLink}
              target="_blank"
              rel="noreferrer"
              className="trailer-link"
            >
              Open trailer in a new tab
            </a>
          </section>
        </article>
      </section>
    </main>
  );
}

export default MovieDetails;
