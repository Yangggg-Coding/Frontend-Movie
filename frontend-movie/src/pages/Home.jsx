import MovieCard from "../components/MovieCards";
import { useEffect, useState } from "react";
import { getPopularMovies, searchMovies } from "../assets/services/api";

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
      } catch (loadError) {
        setError(loadError.message || "Failed to load movies.");
      } finally {
        setLoading(false);
      }
    };

    loadPopularMovies();
  }, []);

  const handleSearch = async (event) => {
    event.preventDefault();
    if (loading) return;
    setLoading(true);
    setError(null);

    try {
      const query = searchQuery.trim();
      const results = query
        ? await searchMovies(query)
        : await getPopularMovies();
      setMovies(results);
    } catch (searchError) {
      setError(searchError.message || "Failed to search movies.");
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
          <button type="submit" className="search-button" disabled={loading}>
            Search
          </button>
        </form>

        <section aria-labelledby="movie-list-title">
          <div className="section-heading">
            <h2 id="movie-list-title">Movies</h2>
            <span className="result-count">
              {movies.length} {movies.length === 1 ? "film" : "films"}
            </span>
          </div>

          {error && (
            <div className="error-message" role="alert">
              {error}
            </div>
          )}

          {loading ? (
            <p role="status">Loading movies...</p>
          ) : movies.length > 0 ? (
            <div className="movie-grid">
              {movies.map((movie) => (
                <MovieCard movie={movie} key={movie.id} />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <span className="empty-state-icon" aria-hidden="true">
                ⌕
              </span>
              <h2>{error ? "Movies are unavailable" : "No movies found"}</h2>
              <p>
                {error
                  ? "Please check your connection and API configuration, then try again."
                  : "Try another title and we’ll see if it’s in the collection."}
              </p>
            </div>
          )}
        </section>
      </div>
    </section>
  );
}
