import { useEffect, useState } from "react";
import api from "../api/axios";
import MovieCard from "../components/MovieCard";
import Navbar from "../components/Navbar";
import SkeletonGrid from "../components/SkeletonGrid";
import { filterByGenre, getGenreList } from "../utils/genres";
import "./TvShows.css";

function TvShows() {
  const [shows, setShows] = useState([]);
  const [selectedGenre, setSelectedGenre] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Load all shows from the backend
  useEffect(() => {
    api
      .get("/movies")
      .then((res) => setShows(Array.isArray(res.data) ? res.data : []))
      .catch((err) => {
        console.error("Failed to load TV shows:", err);
        setError("Failed to load TV shows. Please try again.");
      })
      .finally(() => setLoading(false));
  }, []);

  const genres = getGenreList(shows);
  const filteredShows = filterByGenre(shows, selectedGenre);

  return (
    <div className="page-shell">
      <Navbar />

      <div className="page-container">
        <div className="page-header tv-header">
          <div>
            <h1>TV Shows</h1>
            <p className="page-subtitle">Browse series and filter by genre</p>
          </div>

          <div className="tv-genres">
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
        {!loading && !error && filteredShows.length === 0 && (
          <p className="status-message">No TV shows found in this genre.</p>
        )}

        {!loading && !error && filteredShows.length > 0 && (
          <div className="movies-grid">
            {filteredShows.map((show) => (
              <MovieCard key={show._id} movie={show} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default TvShows;
