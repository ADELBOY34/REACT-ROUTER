import AddMovieForm from './AddMovieForm';
import Filter from './Filter';
import MovieList from './MovieList';

function HomePage({
  movies,
  titleFilter,
  ratingFilter,
  onTitleChange,
  onRatingChange,
  onAddMovie,
}) {
  return (
    <main className="app-shell">
      <section className="hero">
        <p className="eyebrow">React Movie Catalog</p>
        <h1>Browse, filter, and explore your favorite movies.</h1>
        <p className="hero-copy">
          Use the filters to narrow the list by title or minimum rating, add
          your own favorites, then click any movie card to open its description
          and trailer page.
        </p>
      </section>

      <section className="control-grid">
        <div className="panel">
          <h2>Filter Movies</h2>
          <Filter
            titleFilter={titleFilter}
            ratingFilter={ratingFilter}
            onTitleChange={onTitleChange}
            onRatingChange={onRatingChange}
          />
        </div>

        <div className="panel">
          <h2>Add a Movie</h2>
          <AddMovieForm onAddMovie={onAddMovie} />
        </div>
      </section>

      <section className="panel">
        <div className="section-heading">
          <h2>Movie List</h2>
          <span>{movies.length} result(s)</span>
        </div>
        <MovieList movies={movies} />
      </section>
    </main>
  );
}

export default HomePage;
