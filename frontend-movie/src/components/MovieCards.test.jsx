import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { MovieProvider } from "../context/MovieProvider";
import MovieCard from "./MovieCards";

describe("MovieCard", () => {
  it("shows a fallback for missing release dates and updates the favorite label", () => {
    render(
      <MovieProvider>
        <MovieCard movie={{ id: 1, title: "Night movie" }} />
      </MovieProvider>,
    );

    expect(screen.getByText("Release year unknown")).toBeTruthy();

    fireEvent.click(
      screen.getByRole("button", { name: "Add Night movie to favorites" }),
    );

    expect(
      screen
        .getByRole("button", { name: "Remove Night movie from favorites" })
        .getAttribute("aria-pressed"),
    ).toBe("true");
  });
});
