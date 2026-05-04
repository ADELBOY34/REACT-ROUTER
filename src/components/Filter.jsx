function Filter({
  titleFilter,
  ratingFilter,
  onTitleChange,
  onRatingChange,
}) {
  return (
    <div className="filter-group">
      <label>
        Search by title
        <input
          type="text"
          value={titleFilter}
          onChange={(event) => onTitleChange(event.target.value)}
          placeholder="Search a movie title"
        />
      </label>

      <label>
        Minimum rating
        <input
          type="number"
          value={ratingFilter}
          onChange={(event) => onRatingChange(event.target.value)}
          placeholder="0"
          min="0"
          max="10"
          step="0.1"
        />
      </label>
    </div>
  );
}

export default Filter;
