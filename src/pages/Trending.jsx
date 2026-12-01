import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import MovieCard from "../components/MovieCard";
import Navbar from "../components/Navbar";
import SkeletonGrid from "../components/SkeletonGrid";
import "./Trending.css";

function Trending() {
  const navigate = useNavigate();
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .get("/movies")
      .then((res) => setMovies(Array.isArray(res.data) ? res.data : []))
      .catch((err) => {
        console.error("Failed to load trending movies:", err);
        setError("Failed to load trending titles. Please try again.");
      })
      .finally(() => setLoading(false));
  }, []);

  const topPick = movies[0];

  return (
    <div className="page-shell">
      <Navbar />

      <div className="page-container">
        <div className="page-header">
          <h1>Trending Now</h1>
          <p className="page-subtitle">Most watched movies and shows right now</p>
        </div>

        {loading && (
          <>
            <div className="skeleton spotlight-skeleton" />
            <SkeletonGrid count={6} />
          </>
        )}
        {!loading && error && <p className="error-message">{error}</p>}

        {!loading && !error && topPick && (
          <div className="trending-spotlight">
            <img src={topPick.poster} alt={topPick.name} className="spotlight-poster" />
            <div className="spotlight-info">
              <span className="spotlight-badge">#1 Trending</span>
              <h2>{topPick.name}</h2>
              {topPick.genre && <p className="spotlight-genre">{topPick.genre}</p>}
              {topPick.desc && <p className="spotlight-desc">{topPick.desc}</p>}
              <button
                type="button"
                className="spotlight-btn"
                onClick={() => navigate(`/movies/${topPick._id}`)}
              >
                ▶ View Details
              </button>
            </div>
          </div>
        )}

        {!loading && !error && movies.length > 0 && (
          <>
            <h2 className="trending-section-title">Top Charts</h2>
            <div className="movies-grid">
              {movies.map((movie, index) => (
                <div className="trending-rank-item" key={movie._id}>
                  <span className="rank-badge">#{index + 1}</span>
                  <MovieCard movie={movie} />
                </div>
              ))}
            </div>
          </>
        )}

        {!loading && !error && movies.length === 0 && (
          <p className="status-message">No trending titles available yet.</p>
        )}
      </div>
    </div>
  );
}

export default Trending;
