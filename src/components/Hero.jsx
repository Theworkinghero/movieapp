
function Hero({ movie, onExplore }) {
  return (
    <section className="hero">
      <div className="hero-content">
        <p className="eyebrow">EDITOR'S PICK</p>

        <h1>{movie.title}</h1>

        <div className="hero-meta">
          <span>{movie.year}</span>
          <span>★ {movie.rating}</span>
          <span>{movie.genre}</span>
        </div>

        <p className="hero-description">
          {movie.description}
        </p>

        <button
          className="hero-button"
          onClick={() => onExplore(movie)}
        >
          Explore Movie →
        </button>
      </div>
    </section>
  );
}

export default Hero;
