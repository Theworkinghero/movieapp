
function MovieCard({ movie, watchlist, toggleWatchlist, onSelect }) {
  const isSaved = watchlist.includes(movie.id);

  return (
    <div className="movie-card">

      <div
        className="poster"
        onClick={() => onSelect(movie)}
      >
        <img src={movie.poster} alt={movie.title} />

        <span className="rating">
          ★ {movie.rating}
        </span>
      </div>

      <div className="movie-info">
        <div>
          <h3>{movie.title}</h3>
          <p>{movie.year} · {movie.genre}</p>
        </div>

        <button
          className={isSaved ? "saved-button" : "save-button"}
          onClick={() => toggleWatchlist(movie.id)}
        >
          {isSaved ? "♥" : "♡"}
        </button>
      </div>

    </div>
  );
}

export default MovieCard;
