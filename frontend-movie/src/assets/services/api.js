const API_KEY = "469b726ff5679a28815cc0adafe22b79";
const BASE_URL = "https://api.themoviedb.org/3";

const fetchMovies = async (path, params = {}) => {
  const searchParams = new URLSearchParams({
    api_key: API_KEY,
    ...params,
  });
  const response = await fetch(`${BASE_URL}${path}?${searchParams}`);

  if (!response.ok) {
    throw new Error(`TMDB request failed with status ${response.status}`);
  }

  const data = await response.json();
  if (!Array.isArray(data.results)) {
    throw new Error("TMDB returned an invalid movie list");
  }

  return data.results;
};

export const getPopularMovies = () => fetchMovies("/movie/popular");

export const SearchMovies = (query) =>
  fetchMovies("/search/movie", { query: query.trim() });
