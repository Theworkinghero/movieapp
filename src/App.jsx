
import { useState } from "react";
import movies from "./data/movies";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import MovieList from "./components/MovieList";
import MovieModal from "./components/MovieModal";

import "./App.css";

function App() {
  const [search, setSearch] = useState("");
  const [genre, setGenre] = useState("All");
  const [watchlist, setWatchlist] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [showWatchlist, setShowWatchlist] = useState(false);

  const genres = ["All", "Action", "Sci-Fi", "Drama", "Comedy"];

  const filteredMovies = movies.filter((movie) => {
    const matchesSearch = movie.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesGenre =
      genre === "All" || movie.genre === genre;

    const matchesWatchlist =
      !showWatchlist || watchlist.includes(movie.id);

    return matchesSearch && matchesGenre && matchesWatchlist;
  });

  function toggleWatchlist(id) {
    if (watchlist.includes(id)) {
      setWatchlist(watchlist.filter((item) => item !== id));
    } else {
      setWatchlist([...watchlist, id]);
    }
  }

  return (
    <div className="app">

      <Navbar
        watchlistCount={watchlist.length}
        setShowWatchlist={setShowWatchlist}
      />

      <Hero
        movie={movies[0]}
        onExplore={setSelectedMovie}
      />

      <main className="main-content">

        <div className="section-heading">
          <div>
            <p className="eyebrow">YOUR NEXT FAVORITE</p>
            <h2>
              {showWatchlist ? "My Watchlist" : "Discover Movies"}
            </h2>
          </div>

          <input
            type="text"
            placeholder="Search movies..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="genre-list">
          {genres.map((item) => (
            <button
              key={item}
              className={genre === item ? "active" : ""}
              onClick={() => setGenre(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <MovieList
          movies={filteredMovies}
          watchlist={watchlist}
          toggleWatchlist={toggleWatchlist}
          onSelect={setSelectedMovie}
        />

        {filteredMovies.length === 0 && (
          <p className="empty-message">
            No movies found.
          </p>
        )}

      </main>

      <MovieModal
        movie={selectedMovie}
        onClose={() => setSelectedMovie(null)}
        watchlist={watchlist}
        toggleWatchlist={toggleWatchlist}
      />

      <footer>
        <p>© 2026 CineScope. Discover stories worth watching.</p>
      </footer>

    </div>
  );
}

export default App;
