import MovieCard from "../components/MovieCards";
import { useEffect, useState } from "react";
import { getPopularMovies, SearchMovies } from "../assets/services/api";

const getRequestErrorMessage = (error, fallback) => {
  if (
    error instanceof Error &&
    error.message === "Missing VITE_TMDB_API_KEY environment variable"
  ) {
    return "Movie data is not configured. Set VITE_TMDB_API_KEY in .env.local and restart the dev server.";
  }
  return fallback;
};

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadPopularMovies = async () => {
      try {
        const popularMovies = await getPopularMovies();
        setMovies(popularMovies);
      } catch (err) {
        console.error(err);
        setError(
          getRequestErrorMessage(err, "Failed to load movies. Please try again."),
        );
      } finally {
        setLoading(false);
      }
    };

    loadPopularMovies();
  }, []);

  const filteredMovies = movies.filter((movie) =>
    movie.title.toLocaleLowerCase().startsWith(searchQuery.toLocaleLowerCase()),
  );

  const handleSearch = async (event) => {
    event.preventDefault();
    if (!searchQuery.trim()) return;
    if (loading) return;
    setLoading(true);
    setError(null);

    try {
      const searchResult = await SearchMovies(searchQuery);
      setMovies(searchResult);
      setSearchQuery("");
    } catch (err) {
      console.error(err);
      setError(
        getRequestErrorMessage(err, "Failed to search movies. Please try again."),
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="home-page" aria-labelledby="home-title">
      <header className="page-heading">
        <p className="page-kicker">A little something for movie night</p>
        <h1 id="home-title">Find your next favorite</h1>
        <p className="page-description">
          Browse the collection and keep track of the films you want to see.
        </p>
      </header>

      <div className="home">
        <form onSubmit={handleSearch} className="search-form" role="search">
          <input
            type="text"
            aria-label="Search movies by title"
            placeholder="Search by movie title"
            className="search-input"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button
            type="submit"
            className="search-button"
            disabled={loading || !searchQuery.trim()}
          >
            {loading ? "Loading..." : "Search"}
          </button>
        </form>

        <section aria-labelledby="movie-list-title" aria-busy={loading}>
          <div className="section-heading">
            <h2 id="movie-list-title">Movies</h2>
            <span className="result-count">
              {filteredMovies.length}{" "}
              {filteredMovies.length === 1 ? "film" : "films"}
            </span>
          </div>

          {error && (
            <div className="error-message" role="alert">
              {error}
            </div>
          )}

          {loading ? (
            <p role="status">Loading movies...</p>
          ) : filteredMovies.length > 0 ? (
            <div className="movie-grid">
              {filteredMovies.map((movie) => (
                <MovieCard movie={movie} key={movie.id} />
              ))}
            </div>
          ) : error ? null : (
            <div className="empty-state">
              <span className="empty-state-icon" aria-hidden="true">
                ⌕
              </span>
              <h2>No movies found</h2>
              <p>Try another title and we’ll see if it’s in the collection.</p>
            </div>
          )}
        </section>
      </div>
    </section>
  );
}
