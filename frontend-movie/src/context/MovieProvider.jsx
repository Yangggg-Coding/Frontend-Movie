import { useEffect, useState } from "react";
import MovieContext from "./MovieContext";

const loadFavorites = () => {
  try {
    const saved = window.localStorage.getItem("favorites");
    if (!saved) return [];

    const parsed = JSON.parse(saved);
    if (!Array.isArray(parsed)) {
      throw new TypeError("Saved favorites must be an array");
    }

    const favorites = parsed.filter(
      (movie) =>
        movie &&
        (typeof movie.id === "number" || typeof movie.id === "string") &&
        typeof movie.title === "string",
    );
    if (favorites.length !== parsed.length) {
      console.error("Some invalid saved favorites were ignored.");
    }
    return favorites;
  } catch (error) {
    console.error("Could not load saved favorites:", error);
    return [];
  }
};

export const MovieProvider = ({ children }) => {
  const [favorites, setFavorites] = useState(loadFavorites);

  useEffect(() => {
    try {
      window.localStorage.setItem("favorites", JSON.stringify(favorites));
    } catch (error) {
      console.error("Could not save favorites:", error);
    }
  }, [favorites]);

  const addToFavorites = (movie) => {
    setFavorites((previous) =>
      previous.some((favorite) => favorite.id === movie.id)
        ? previous
        : [...previous, movie],
    );
  };

  const removeFromFavorites = (movieId) => {
    setFavorites((previous) =>
      previous.filter((movie) => movie.id !== movieId),
    );
  };

  const isFavorites = (movieId) =>
    favorites.some((movie) => movie.id === movieId);

  const value = {
    favorites,
    addToFavorites,
    removeFromFavorites,
    isFavorites,
  };

  return <MovieContext.Provider value={value}>{children}</MovieContext.Provider>;
};