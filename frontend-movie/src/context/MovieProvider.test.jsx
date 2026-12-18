import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MovieProvider } from "./MovieProvider";
import { useMovieContext } from "./useMovieContext";

const savedMovie = { id: 1, title: "Saved movie" };
const newMovie = { id: 2, title: "New movie" };

function FavoritesProbe() {
  const { favorites, addToFavorites } = useMovieContext();

  return (
    <>
      <output data-testid="favorite-count">{favorites.length}</output>
      <button onClick={() => addToFavorites(newMovie)}>Add favorite</button>
    </>
  );
}

describe("MovieProvider favorites", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it("loads saved favorites and persists additions without duplicates", async () => {
    window.localStorage.setItem("favorites", JSON.stringify([savedMovie]));

    render(
      <MovieProvider>
        <FavoritesProbe />
      </MovieProvider>,
    );

    expect(screen.getByTestId("favorite-count").textContent).toBe("1");
    fireEvent.click(screen.getByRole("button", { name: "Add favorite" }));
    fireEvent.click(screen.getByRole("button", { name: "Add favorite" }));

    await waitFor(() => {
      expect(JSON.parse(window.localStorage.getItem("favorites"))).toEqual([
        savedMovie,
        newMovie,
      ]);
    });
    expect(screen.getByTestId("favorite-count").textContent).toBe("2");
  });

  it("recovers from invalid saved JSON", () => {
    window.localStorage.setItem("favorites", "{invalid");
    vi.spyOn(console, "error").mockImplementation(() => {});

    render(
      <MovieProvider>
        <FavoritesProbe />
      </MovieProvider>,
    );

    expect(screen.getByTestId("favorite-count").textContent).toBe("0");
    expect(console.error).toHaveBeenCalled();
  });
});
