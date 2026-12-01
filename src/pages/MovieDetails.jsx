import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import MovieCard from "../components/MovieCard";
import Navbar from "../components/Navbar";
import api from "../api/axios";
import { isInPlaylist, togglePlaylistMovie } from "../utils/playlist";
import "./movies.css";

function MovieDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [movie, setMovie] = useState(null);
  const [allMovies, setAllMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [inPlaylist, setInPlaylist] = useState(false);

  // Load the selected movie and the full movie list
  useEffect(() => {
    async function loadMovie() {
      try {
        setLoading(true);
        setError("");

        const detailRes = await api.get(`/api/movies/${id}`);
        const listRes = await api.get("/movies");

        const found = detailRes.data?.movie;
        setMovie(found || null);
        setInPlaylist(isInPlaylist(found?._id));
        setAllMovies(Array.isArray(listRes.data) ? listRes.data : []);
      } catch (err) {
        console.error("Failed to load movie details:", err);
        setError("Could not load movie details. Please try again.");
      } finally {
        setLoading(false);
      }
    }

    loadMovie();
  }, [id]);

  const handleTogglePlaylist = () => {
    if (!movie?._id) return;
    togglePlaylistMovie(movie);
    setInPlaylist(isInPlaylist(movie._id));
  };

  const heroBg =
    movie?.cover && movie.cover !== "nil" ? movie.cover : movie?.poster || "";

  return (
    <div className="page-shell m-section">
      <Navbar />

      {loading ? (
        <div>
          <div className="details-hero-skeleton skeleton" />
          <div className="content">
            <div className="details-line-skeleton skeleton" />
            <div className="details-card-skeleton skeleton" />
          </div>
        </div>
      ) : error || !movie ? (
        <div className="m-status-box">
          <p className="error-message">{error || "Movie not found."}</p>
          <button type="button" className="ply" onClick={() => navigate("/movies")}>
            Back to Movies
          </button>
        </div>
      ) : (
        <>
          <section
            className="m-hero"
            style={{
              backgroundImage: `linear-gradient(to top, #141414 5%, rgba(20, 20, 20, 0.45) 60%, rgba(0, 0, 0, 0.65) 100%), url("${heroBg}")`,
            }}
          >
            <h1 className="m-hero-title">{movie.name}</h1>

            <div className="m-hero-meta">
              {movie.genre && <span className="m-genre-pill">{movie.genre}</span>}
            </div>

            <div className="m-hero-button">
              {movie.video && (
                <a href={movie.video} target="_blank" rel="noreferrer" className="ply">
                  ▶ Play Now
                </a>
              )}

              <button
                type="button"
                className={`m-list-btn ${inPlaylist ? "saved" : ""}`}
                onClick={handleTogglePlaylist}
              >
                {inPlaylist ? "✓ In My Playlist" : "+ Add to Playlist"}
              </button>
            </div>
          </section>

          <section className="content">
            <div className="side1">
              <h2>Overview</h2>
              <p>{movie.desc || "No description available for this title."}</p>
            </div>

            <div className="side2">
              <div className="info-card">
                <h3>Cast</h3>
                <p>{movie.cast || "Cast information unavailable"}</p>
              </div>
              <div className="info-card">
                <h3>Genre</h3>
                <p>{movie.genre || "General"}</p>
              </div>
            </div>
          </section>

          <section className="m-trending-wrap">
            <MovieCard movies={allMovies} />
          </section>
        </>
      )}
    </div>
  );
}

export default MovieDetails;
