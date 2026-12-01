import { useEffect, useState } from "react";
import api from "../api/axios";
import MovieCard from "../components/MovieCard";
import Navbar from "../components/Navbar";
import SkeletonGrid from "../components/SkeletonGrid";
import {
  clearPlaylist,
  getPlaylist,
  togglePlaylistMovie,
} from "../utils/playlist";
import "./Playlist.css";

function Playlist() {
  const [playlist, setPlaylist] = useState(() => getPlaylist());
  const [catalog, setCatalog] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/movies")
      .then((res) => setCatalog(Array.isArray(res.data) ? res.data : []))
      .catch((err) => console.error("Failed to load catalog:", err))
      .finally(() => setLoading(false));
  }, []);

  const handleToggle = (movie) => {
    setPlaylist(togglePlaylistMovie(movie));
  };

  const handleClearAll = () => {
    setPlaylist(clearPlaylist());
  };

  const isSaved = (id) => playlist.some((item) => item._id === id);

  return (
    <div className="page-shell">
      <Navbar />

      <div className="page-container">
        <div className="page-header playlist-header">
          <div>
            <h1>My Playlist</h1>
            <p className="page-subtitle">
              {playlist.length} {playlist.length === 1 ? "title" : "titles"} saved
            </p>
          </div>

          {playlist.length > 0 && (
            <button
              type="button"
              className="clear-playlist-btn"
              onClick={handleClearAll}
            >
              Clear Playlist
            </button>
          )}
        </div>

        {playlist.length === 0 ? (
          <div className="playlist-empty">
            <h2>Your playlist is empty</h2>
            <p>Add movies or shows from the catalog below to watch later.</p>
          </div>
        ) : (
          <div className="movies-grid">
            {playlist.map((movie) => (
              <div className="playlist-item" key={movie._id}>
                <MovieCard movie={movie} />
                <button
                  type="button"
                  className="playlist-btn remove"
                  onClick={() => handleToggle(movie)}
                >
                  Remove from Playlist
                </button>
              </div>
            ))}
          </div>
        )}

        <div className="catalog-section">
          <h2>Browse &amp; Add to Playlist</h2>
          {loading ? (
            <SkeletonGrid count={6} />
          ) : (
            <div className="movies-grid">
              {catalog.map((movie) => {
                const saved = isSaved(movie._id);
                return (
                  <div className="playlist-item" key={movie._id}>
                    <MovieCard movie={movie} />
                    <button
                      type="button"
                      className={`playlist-btn ${saved ? "saved" : ""}`}
                      onClick={() => handleToggle(movie)}
                    >
                      {saved ? "✓ In Playlist" : "+ Add to Playlist"}
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Playlist;
