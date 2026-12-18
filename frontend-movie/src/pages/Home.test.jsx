/** @vitest-environment jsdom */
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import Home from "./Home.jsx";
import { MovieProvider } from "../context/MovieContext.jsx";

vi.mock("../assets/services/api", () => ({
  getPopularMovies: vi.fn(),
  searchMovies: vi.fn(),
}));

import { getPopularMovies, searchMovies } from "../assets/services/api";

describe("Home", () => {
  beforeEach(() => {
    getPopularMovies.mockResolvedValue([
      { id: 1, title: "Popular Movie", release_date: "2020-01-01" },
    ]);
    searchMovies.mockResolvedValue([
      { id: 2, title: "Search Result", release_date: "2022-01-01" },
    ]);
  });

  afterEach(() => {
    cleanup();
    vi.clearAllMocks();
  });

  it("loads popular movies and searches through the API", async () => {
    render(
      <MovieProvider>
        <Home />
      </MovieProvider>,
    );

    expect(
      await screen.findByRole("heading", {
        level: 3,
        name: "Popular Movie",
      }),
    ).toBeTruthy();
    fireEvent.change(screen.getByRole("textbox"), {
      target: { value: "Search Result" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Search" }));

    expect(
      await screen.findByRole("heading", {
        level: 3,
        name: "Search Result",
      }),
    ).toBeTruthy();
    expect(searchMovies).toHaveBeenCalledWith("Search Result");
  });

  it("renders API failures accessibly", async () => {
    getPopularMovies.mockRejectedValueOnce(new Error("Service unavailable"));

    render(
      <MovieProvider>
        <Home />
      </MovieProvider>,
    );

    expect((await screen.findByRole("alert")).textContent).toContain(
      "Service unavailable",
    );
    expect(screen.getByText("Movies are unavailable")).toBeTruthy();
  });
});