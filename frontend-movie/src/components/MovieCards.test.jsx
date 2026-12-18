/** @vitest-environment jsdom */
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import MovieCard from "./MovieCards.jsx";
import { MovieProvider } from "../context/MovieContext.jsx";

describe("MovieCard", () => {
  afterEach(cleanup);

  it("shows a fallback for missing release dates and toggles favorites", () => {
    render(
      <MovieProvider>
        <MovieCard movie={{ id: 42, title: "Undated Movie" }} />
      </MovieProvider>,
    );

    expect(screen.getByText("Release date unknown")).toBeTruthy();

    fireEvent.click(
      screen.getByRole("button", { name: "Add Undated Movie to favorites" }),
    );
    const removeButton = screen.getByRole("button", {
      name: "Remove Undated Movie from favorites",
    });
    expect(removeButton.getAttribute("aria-pressed")).toBe("true");
  });
});