const BASE_URL = "https://api.themoviedb.org/3";
const API_KEY = import.meta.env.VITE_TMDB_API_KEY?.trim();

async function fetchMovies(path, params = {}) {
  if (!API_KEY) {
    throw new Error("TMDB API key is missing. Configure VITE_TMDB_API_KEY.");
  }

  const searchParams = new URLSearchParams({ api_key: API_KEY, ...params });
  const response = await fetch(`${BASE_URL}${path}?${searchParams}`);
  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.status_message || `TMDB request failed (${response.status}).`,
    );
  }

  if (!Array.isArray(data.results)) {
    throw new Error("TMDB returned an invalid movie list.");
  }

  return data.results;
}

export const getPopularMovies = () => fetchMovies("/movie/popular");

export const searchMovies = (query) =>
  fetchMovies("/search/movie", { query: query.trim() });
