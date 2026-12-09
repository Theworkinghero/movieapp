
function MovieModal({ movie, onClose, watchlist, toggleWatchlist }) {
  if (!movie) return null;

  const isSaved = watchlist.includes(movie.id);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal"
        onClick={(e) => e.stopPropagation()}
      >
        <button className="close-button" onClick={onClose}>
          ×
        </button>

        <img src={movie.poster} alt={movie.title} />

        <div className="modal-info">
          <p className="eyebrow">MOVIE DETAILS</p>

          <h2>{movie.title}</h2>

          <p>
            {movie.year} · {movie.genre} · {movie.duration}
          </p>

          <p>★ {movie.rating}/10</p>

          <p>{movie.description}</p>

          <button
            className="hero-button"
            onClick={() => toggleWatchlist(movie.id)}
          >
            {isSaved ? "Remove from Watchlist" : "Add to Watchlist"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default MovieModal;
