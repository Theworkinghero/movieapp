
function Navbar({ watchlistCount, setShowWatchlist }) {
  return (
    <nav className="navbar">
      <div className="logo">
        CINE<span>SCOPE</span>
      </div>

      <div className="nav-links">
        <button onClick={() => setShowWatchlist(false)}>
          Explore
        </button>

        <button onClick={() => setShowWatchlist(true)}>
          My Watchlist ({watchlistCount})
        </button>
      </div>

      <div className="nav-profile">DK</div>
    </nav>
  );
}

export default Navbar;
