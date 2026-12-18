import { useState, useEffect } from "react";
import MovieContext from "./MovieContext.js";

function loadFavorites() {
  try {
    const saved = window.localStorage.getItem("favorites");
    const favorites = saved ? JSON.parse(saved) : [];
    return Array.isArray(favorites)
      ? favorites.filter((movie) => movie && typeof movie.id === "number")
      : [];
  } catch (error) {
    console.error("Could not load favorites from local storage.", error);
    return [];
  }
}

export function MovieProvider({ children }) {
  const [favorites, setFavorites] = useState(() => {
    return loadFavorites();
  });

  useEffect(() => {
    try {
      window.localStorage.setItem("favorites", JSON.stringify(favorites));
    } catch (error) {
      console.error("Could not save favorites to local storage.", error);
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

  const value = {
    favorites,
    addToFavorites,
    removeFromFavorites,
    isFavorites: (movieId) =>
      favorites.some((movie) => movie.id === movieId),
  };

  return (
    <MovieContext.Provider value={value}>{children}</MovieContext.Provider>
  );
}
