
import MovieCard from "./MovieCard";

function MovieList({
  movies,
  watchlist,
  toggleWatchlist,
  onSelect
}) {
  return (
    <div className="movie-grid">

      {movies.map((movie) => (
        <MovieCard
          key={movie.id}
          movie={movie}
          watchlist={watchlist}
          toggleWatchlist={toggleWatchlist}
          onSelect={onSelect}
        />
      ))}

    </div>
  );
}

export default MovieList;
