import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { getPopularMovies } from "../assets/services/api";
import Home from "./Home";

vi.mock("../assets/services/api", () => ({
  getPopularMovies: vi.fn(),
  SearchMovies: vi.fn(),
}));

beforeEach(() => {
  vi.mocked(getPopularMovies).mockRejectedValue(
    new Error("Missing VITE_TMDB_API_KEY environment variable"),
  );
  vi.spyOn(console, "error").mockImplementation(() => {});
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

it("shows setup guidance when the TMDB API key is missing", async () => {
  render(<Home />);

  const alert = await screen.findByRole("alert");
  expect(alert.textContent).toContain(
    "Set VITE_TMDB_API_KEY in .env.local and restart the dev server.",
  );
  expect(screen.queryByText("No movies found")).toBeNull();
});
