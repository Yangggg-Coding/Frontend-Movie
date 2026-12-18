/** @vitest-environment jsdom */
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { MovieProvider } from "./MovieContext.jsx";
import { useMovieContext } from "./useMovieContext.js";

function FavoriteControls() {
  const { favorites, addToFavorites, removeFromFavorites } = useMovieContext();
  const movie = { id: 1, title: "Test Movie" };

  return (
    <>
      <p>Favorites: {favorites.length}</p>
      <button onClick={() => addToFavorites(movie)}>Add favorite</button>
      <button onClick={() => removeFromFavorites(movie.id)}>
        Remove favorite
      </button>
    </>
  );
}

describe("MovieProvider", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  afterEach(cleanup);

  it("persists favorites and does not add the same movie twice", () => {
    render(
      <MovieProvider>
        <FavoriteControls />
      </MovieProvider>,
    );

    fireEvent.click(screen.getByText("Add favorite"));
    fireEvent.click(screen.getByText("Add favorite"));

    expect(screen.getByText("Favorites: 1")).toBeTruthy();
    expect(JSON.parse(window.localStorage.getItem("favorites"))).toHaveLength(
      1,
    );

    fireEvent.click(screen.getByText("Remove favorite"));
    expect(screen.getByText("Favorites: 0")).toBeTruthy();
  });

  it("recovers from invalid stored favorites", () => {
    window.localStorage.setItem("favorites", "{invalid");
    const consoleError = vi.spyOn(console, "error").mockImplementation(() => {});

    render(
      <MovieProvider>
        <FavoriteControls />
      </MovieProvider>,
    );

    expect(screen.getByText("Favorites: 0")).toBeTruthy();
    expect(consoleError).toHaveBeenCalled();
    consoleError.mockRestore();
  });
});