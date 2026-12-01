import { useEffect, useState } from "react";
import api from "../api/axios";
import MovieCard from "../components/MovieCard";
import Navbar from "../components/Navbar";
import SkeletonGrid from "../components/SkeletonGrid";
import searchIcon from "../assets/magnifying-glass.svg";
import "./Search.css";

function Search() {
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [popularMovies, setPopularMovies] = useState([]);
  const [popularLoading, setPopularLoading] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // 1. Load popular movies once for when the search input is empty
  useEffect(() => {
    api
      .get("/movies")
      .then((res) => setPopularMovies(Array.isArray(res.data) ? res.data : []))
      .catch((err) => console.error("Failed to load movies:", err))
      .finally(() => setPopularLoading(false));
  }, []);

  // 2. Search movies 400ms after the user stops typing
  useEffect(() => {
    const trimmed = query.trim();
    if (!trimmed) return;

    let ignore = false;

    const timer = setTimeout(async () => {
      try {
        setLoading(true);
        setError("");

        const res = await api.get("/api/movies/search", {
          params: { q: trimmed },
        });

        if (!ignore) {
          setMovies(res.data?.movies || []);
        }
      } catch (err) {
        if (!ignore) {
          console.error("Search error:", err);
          setMovies([]);
          setError("Failed to fetch movies. Please try again.");
        }
      } finally {
        if (!ignore) setLoading(false);
      }
    }, 400);

    return () => {
      ignore = true;
      clearTimeout(timer);
    };
  }, [query]);

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setQuery(value);

    if (!value.trim()) {
      setMovies([]);
      setError("");
      setLoading(false);
    } else {
      setLoading(true);
      setError("");
    }
  };

  const handleClear = () => {
    setQuery("");
    setMovies([]);
    setError("");
    setLoading(false);
  };

  const trimmedQuery = query.trim();

  return (
    <div className="page-shell">
      <Navbar />

      <div className="page-container">
        <div className="search-header">
          <h1>Search Movies</h1>
          <p className="page-subtitle">Find movies and anime by title</p>

          <div className="search-box">
            <img src={searchIcon} alt="Search" className="search-icon" />
            <input
              type="text"
              value={query}
              onChange={handleSearchChange}
              placeholder="Search by movie title..."
              className="search-input"
              autoFocus
            />
            {query && (
              <button type="button" className="clear-btn" onClick={handleClear}>
                ✕
              </button>
            )}
          </div>
        </div>

        {trimmedQuery ? (
          <div>
            {loading && (
              <>
                <p className="status-message">Searching...</p>
                <SkeletonGrid count={4} />
              </>
            )}

            {!loading && error && <p className="error-message">{error}</p>}

            {!loading && !error && movies.length === 0 && (
              <p className="status-message">
                No movies found for &ldquo;{trimmedQuery}&rdquo;.
              </p>
            )}

            {!loading && !error && movies.length > 0 && (
              <>
                <p className="results-count">
                  {movies.length} {movies.length === 1 ? "result" : "results"} found
                </p>
                <div className="movies-grid">
                  {movies.map((movie) => (
                    <MovieCard key={movie._id} movie={movie} />
                  ))}
                </div>
              </>
            )}
          </div>
        ) : (
          <div>
            <h2 className="section-heading">Popular Movies</h2>
            {popularLoading ? (
              <SkeletonGrid count={6} />
            ) : (
              <div className="movies-grid">
                {popularMovies.map((movie) => (
                  <MovieCard key={movie._id} movie={movie} />
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default Search;
