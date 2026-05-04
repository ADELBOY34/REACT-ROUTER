import { useState } from 'react';

const emptyMovie = {
  title: '',
  description: '',
  posterURL: '',
  rating: '',
  trailerLink: '',
};

function AddMovieForm({ onAddMovie }) {
  const [movie, setMovie] = useState(emptyMovie);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setMovie((currentMovie) => ({
      ...currentMovie,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onAddMovie(movie);
    setMovie(emptyMovie);
  };

  return (
    <form className="movie-form" onSubmit={handleSubmit}>
      <label>
        Title
        <input
          type="text"
          name="title"
          value={movie.title}
          onChange={handleChange}
          placeholder="The Dark Knight"
          required
        />
      </label>

      <label>
        Description
        <textarea
          name="description"
          value={movie.description}
          onChange={handleChange}
          placeholder="A short summary of the movie..."
          rows="4"
          required
        />
      </label>

      <label>
        Poster URL
        <input
          type="url"
          name="posterURL"
          value={movie.posterURL}
          onChange={handleChange}
          placeholder="https://example.com/poster.jpg"
          required
        />
      </label>

      <label>
        Trailer embed URL
        <input
          type="url"
          name="trailerLink"
          value={movie.trailerLink}
          onChange={handleChange}
          placeholder="https://www.youtube.com/embed/example"
          required
        />
      </label>

      <p className="form-note">
        Paste an embed URL. Regular YouTube links are also converted
        automatically.
      </p>

      <label>
        Rating
        <input
          type="number"
          name="rating"
          value={movie.rating}
          onChange={handleChange}
          placeholder="8.5"
          min="0"
          max="10"
          step="0.1"
          required
        />
      </label>

      <button type="submit">Add Movie</button>
    </form>
  );
}

export default AddMovieForm;
