import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./moviecard.css";

function MovieCard({ movie, movies = [] }) {
  const navigate = useNavigate();
  const [imgError, setImgError] = useState(false);

  // Navigate to the details page for the clicked movie
  const openDetails = (selectedMovie) => {
    if (selectedMovie?._id) {
      navigate(`/movies/${selectedMovie._id}`);
    }
  };

  // 1. Single card mode (used in grids)
  if (movie) {
    const title = movie.name || "Untitled";

    return (
      <div className="movie-grid-card" onClick={() => openDetails(movie)}>
        <div className="movie-card-poster-wrap">
          {movie.poster && !imgError ? (
            <img
              src={movie.poster}
              alt={title}
              className="movie-card-poster"
              loading="lazy"
              onError={() => setImgError(true)}
            />
          ) : (
            <div className="movie-card-fallback">
              <span>{title.charAt(0).toUpperCase()}</span>
            </div>
          )}

          <div className="movie-card-hover-overlay">
            <h3 className="movie-card-hover-title">{title}</h3>
            {movie.genre && <span className="movie-card-hover-meta">{movie.genre}</span>}
            {movie.desc && <p className="movie-card-hover-desc">{movie.desc}</p>}
            <span className="movie-card-cta">View Details →</span>
          </div>
        </div>

        <div className="movie-card-body">
          <h3 className="movie-card-title">{title}</h3>
          {movie.genre && <p className="movie-card-meta">{movie.genre}</p>}
        </div>
      </div>
    );
  }

  // 2. Horizontal scrolling row mode (used on Home and MovieDetails pages)
  return (
    <div className="trending">
      <h2 className="new">Trending Now</h2>
      <div className="img2">
        {movies.map((item) => (
          <div
            key={item._id || item.name}
            className="row-card"
            onClick={() => openDetails(item)}
          >
            <img src={item.poster} alt={item.name || "Movie"} />
            <span className="row-card-title">{item.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MovieCard;
