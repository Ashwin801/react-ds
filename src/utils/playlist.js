const PLAYLIST_KEY = "netflix_playlist";

export function getPlaylist() {
  try {
    const saved = localStorage.getItem(PLAYLIST_KEY);
    const parsed = saved ? JSON.parse(saved) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function isInPlaylist(movieId) {
  if (!movieId) return false;
  return getPlaylist().some((item) => item._id === movieId);
}

export function togglePlaylistMovie(movie) {
  if (!movie?._id) return getPlaylist();
  const current = getPlaylist();
  const exists = current.some((item) => item._id === movie._id);

  const updated = exists
    ? current.filter((item) => item._id !== movie._id)
    : [movie, ...current];

  localStorage.setItem(PLAYLIST_KEY, JSON.stringify(updated));
  return updated;
}

export function clearPlaylist() {
  localStorage.removeItem(PLAYLIST_KEY);
  return [];
}
