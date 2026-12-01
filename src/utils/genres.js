// Get a unique list of genres from an array of movies
export function getGenreList(movies) {
  const genres = ["All"];

  for (const movie of movies) {
    if (!movie.genre) continue;
    const parts = movie.genre.split(",");
    for (const part of parts) {
      const clean = part.trim();
      if (clean && !genres.includes(clean)) {
        genres.push(clean);
      }
    }
  }

  return genres;
}

// Filter movies by selected genre name
export function filterByGenre(movies, selectedGenre) {
  if (selectedGenre === "All") return movies;

  return movies.filter((movie) =>
    (movie.genre || "").toLowerCase().includes(selectedGenre.toLowerCase())
  );
}
