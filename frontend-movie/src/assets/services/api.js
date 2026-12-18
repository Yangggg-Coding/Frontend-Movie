const BASE_URL = "https://api.themoviedb.org/3";

const getApiKey = () => {
  const apiKey = import.meta.env.VITE_TMDB_API_KEY;
  if (!apiKey) {
    throw new Error("Missing VITE_TMDB_API_KEY environment variable");
  }
  return apiKey;
};

const fetchMovies = async (path, params = {}) => {
  const searchParams = new URLSearchParams({
    api_key: getApiKey(),
    ...params,
  });
  const response = await fetch(`${BASE_URL}${path}?${searchParams}`);
  if (!response.ok) {
    throw new Error(`TMDB request failed with status ${response.status}`);
  }
  const data = await response.json();
  if (
    !Array.isArray(data.results) ||
    data.results.some(
      (movie) =>
        !movie ||
        (typeof movie.id !== "number" && typeof movie.id !== "string") ||
        typeof movie.title !== "string",
    )
  ) {
    throw new Error("TMDB returned an invalid movie list");
  }
  return data.results;
};

export const getPopularMovies = () => {
  return fetchMovies("/movie/popular");
};

export const SearchMovies = (query) => {
  return fetchMovies("/search/movie", { query });
};
