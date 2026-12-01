import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import fallbackHeroBg from "../assets/mainimage.webp";
import onepieceLogo from "../assets/onepiece-title.png";
import MovieCard from "../components/MovieCard";
import Navbar from "../components/Navbar";
import api from "../api/axios";
import "./home.css";

// Convert a YouTube link into an embed URL for the trailer modal
function getEmbedUrl(url) {
  if (!url) return "";

  if (url.includes("youtu.be/")) {
    const videoId = url.split("youtu.be/")[1].split("?")[0];
    return `https://www.youtube.com/embed/${videoId}?autoplay=1`;
  }

  if (url.includes("watch?v=")) {
    const videoId = url.split("watch?v=")[1].split("&")[0];
    return `https://www.youtube.com/embed/${videoId}?autoplay=1`;
  }

  return url;
}

// Pick the best background image for a carousel slide
function getSlideImage(movie) {
  if (!movie) return fallbackHeroBg;

  if (movie.cover && movie.cover !== "nil") {
    return movie.cover;
  }

  if (movie.name?.toLowerCase().includes("one piece")) {
    return fallbackHeroBg;
  }

  return movie.poster || fallbackHeroBg;
}

function Home() {
  const navigate = useNavigate();
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);
  const [showTrailer, setShowTrailer] = useState(false);

  // 1. Load all movies from MongoDB
  useEffect(() => {
    api
      .get("/movies")
      .then((res) => setMovies(Array.isArray(res.data) ? res.data : []))
      .catch((err) => console.error("Failed to fetch movies:", err))
      .finally(() => setLoading(false));
  }, []);

  // 2. Automatically move to the next slide every 5 seconds
  useEffect(() => {
    if (movies.length <= 1 || showTrailer) return;

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % movies.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [movies.length, showTrailer]);

  const currentMovie = movies[activeIndex] || movies[0];
  const isOnePiece = currentMovie?.name?.toLowerCase().includes("one piece");
  const slideBackground = getSlideImage(currentMovie);

  const handlePrev = () => {
    if (movies.length === 0) return;
    setActiveIndex((prev) => (prev - 1 + movies.length) % movies.length);
  };

  const handleNext = () => {
    if (movies.length === 0) return;
    setActiveIndex((prev) => (prev + 1) % movies.length);
  };

  const handleMoreInfo = () => {
    if (currentMovie?._id) {
      navigate(`/movies/${currentMovie._id}`);
    } else {
      navigate("/movies");
    }
  };

  return (
    <div className="page-shell home-page">
      <Navbar />

      <main className="home-main">
        {loading ? (
          <>
            <div className="hero skeleton hero-skeleton" />
            <section className="home-row">
              <div className="skeleton-title skeleton" />
              <div className="skeleton-row">
                {[1, 2, 3, 4, 5, 6].map((n) => (
                  <div key={n} className="skeleton-row-card" />
                ))}
              </div>
            </section>
          </>
        ) : (
          <>
            <section
              className="hero"
              style={{
                backgroundImage: `linear-gradient(to top, #141414 5%, rgba(20, 20, 20, 0.35) 55%, rgba(0, 0, 0, 0.45) 100%), linear-gradient(to right, rgba(0, 0, 0, 0.88) 0%, rgba(0, 0, 0, 0.3) 60%, transparent 100%), url("${slideBackground}")`,
              }}
            >
              <div className="hero-content">
                <div className="hero-badges">
                  <span className="hero-badge">Featured #{activeIndex + 1}</span>
                  {currentMovie?.genre && (
                    <span className="hero-genre-tag">{currentMovie.genre}</span>
                  )}
                </div>

                {isOnePiece ? (
                  <img src={onepieceLogo} alt={currentMovie.name} className="hero-logo" />
                ) : (
                  <h1 className="hero-title">{currentMovie?.name || "Featured Title"}</h1>
                )}

                {currentMovie?.desc && <p className="hero-desc">{currentMovie.desc}</p>}
                {currentMovie?.cast && (
                  <p className="hero-cast">Starring: {currentMovie.cast}</p>
                )}

                <div className="hero-button">
                  <button
                    type="button"
                    className="b1"
                    onClick={() => currentMovie?.video && setShowTrailer(true)}
                    disabled={!currentMovie?.video}
                  >
                    ▶ Play
                  </button>
                  <button type="button" className="b2" onClick={handleMoreInfo}>
                    More Info
                  </button>
                </div>
              </div>

              {movies.length > 1 && (
                <>
                  <button
                    type="button"
                    className="carousel-arrow left"
                    onClick={handlePrev}
                    aria-label="Previous slide"
                  >
                    ‹
                  </button>
                  <button
                    type="button"
                    className="carousel-arrow right"
                    onClick={handleNext}
                    aria-label="Next slide"
                  >
                    ›
                  </button>

                  <div className="carousel-dots">
                    {movies.map((item, index) => (
                      <button
                        key={item._id || index}
                        type="button"
                        className={`carousel-dot ${index === activeIndex ? "active" : ""}`}
                        onClick={() => setActiveIndex(index)}
                        aria-label={`Show ${item.name}`}
                      />
                    ))}
                  </div>
                </>
              )}
            </section>

            <section className="home-row">
              <MovieCard movies={movies} />
            </section>
          </>
        )}
      </main>

      {/* Trailer Video Modal */}
      {showTrailer && currentMovie?.video && (
        <div className="trailer-modal" onClick={() => setShowTrailer(false)}>
          <div className="trailer-dialog" onClick={(e) => e.stopPropagation()}>
            <div className="trailer-header">
              <h3>{currentMovie.name} — Official Trailer</h3>
              <button
                type="button"
                className="trailer-close"
                onClick={() => setShowTrailer(false)}
              >
                ✕
              </button>
            </div>
            <div className="trailer-frame-wrap">
              <iframe
                src={getEmbedUrl(currentMovie.video)}
                title={`${currentMovie.name} Trailer`}
                allow="autoplay; encrypted-media; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Home;
