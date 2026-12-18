import { useMovieContext } from "../context/useMovieContext";
export default function MovieCard({ movie }) {
  const { isFavorites, addToFavorites, removeFromFavorites } =
    useMovieContext();
  const favorites = isFavorites(movie.id);
  const title =
    typeof movie.title === "string" && movie.title.trim()
      ? movie.title
      : "Untitled movie";
  const releaseYear =
    typeof movie.release_date === "string" &&
    /^\d{4}/.test(movie.release_date)
      ? movie.release_date.slice(0, 4)
      : "Release year unknown";
  const posterPath =
    typeof movie.poster_path === "string" && movie.poster_path
      ? movie.poster_path
      : null;

  function onFavoriteClick(e) {
    e.preventDefault();
    if (favorites) removeFromFavorites(movie.id);
    else addToFavorites(movie);
  }
  return (
    <div className="movie-card">
      <div className="movie-poster">
        {posterPath ? (
          <img
            src={`https://image.tmdb.org/t/p/w500${posterPath}`}
            alt={`${title} poster`}
          />
        ) : (
          <div
            className="movie-poster-placeholder"
            aria-label={`No poster for ${title}`}
          >
            <span>{title}</span>
          </div>
        )}
        <div className="movie-overlay">
          <button
            className={`favorite-btn ${favorites ? "active" : ""}`}
            type="button"
            onClick={onFavoriteClick}
            aria-label={`${favorites ? "Remove" : "Add"} ${title} ${
              favorites ? "from" : "to"
            } favorites`}
          />
        </div>
      </div>
      <div className="movie-info">
        <h3>{title}</h3>
        <p>{releaseYear}</p>
      </div>
    </div>
  );
}
