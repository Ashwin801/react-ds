import { useEffect, useState } from "react";
import api from "../api/axios";
import MovieCard from "../components/MovieCard";
import Navbar from "../components/Navbar";
import SkeletonGrid from "../components/SkeletonGrid";
import { filterByGenre, getGenreList } from "../utils/genres";
import "./movies.css";

function Movies() {
  const [movies, setMovies] = useState([]);
  const [selectedGenre, setSelectedGenre] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Load all movies from the backend
  useEffect(() => {
    api
      .get("/movies")
      .then((res) => setMovies(Array.isArray(res.data) ? res.data : []))
      .catch((err) => {
        console.error("Failed to load movies:", err);
        setError("Failed to load movies. Please try again.");
      })
      .finally(() => setLoading(false));
  }, []);

  const genres = getGenreList(movies);
  const filteredMovies = filterByGenre(movies, selectedGenre);

  return (
    <div className="page-shell">
      <Navbar />

      <div className="page-container">
        <div className="page-header movies-header">
          <div>
            <h1>Movies</h1>
            <p className="page-subtitle">Explore all movies and anime in the catalog</p>
          </div>

          <div className="movies-genres">
            {genres.map((genre) => (
              <button
                key={genre}
                type="button"
                className={`genre-pill ${selectedGenre === genre ? "active" : ""}`}
                onClick={() => setSelectedGenre(genre)}
              >
                {genre}
              </button>
            ))}
          </div>
        </div>

        {loading && <SkeletonGrid count={8} />}
        {!loading && error && <p className="error-message">{error}</p>}
        {!loading && !error && filteredMovies.length === 0 && (
          <p className="status-message">No movies found in this genre.</p>
        )}

        {!loading && !error && filteredMovies.length > 0 && (
          <div className="movies-grid">
            {filteredMovies.map((movie) => (
              <MovieCard key={movie._id} movie={movie} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Movies;
