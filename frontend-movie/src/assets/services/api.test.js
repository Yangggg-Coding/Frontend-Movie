import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

describe("movie API", () => {
  beforeEach(() => {
    vi.stubEnv("VITE_TMDB_API_KEY", "test-api-key");
    vi.stubGlobal("fetch", vi.fn());
  });

  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
    vi.resetModules();
  });

  it("requests popular movies from the correct endpoint", async () => {
    fetch.mockResolvedValue({
      ok: true,
      json: async () => ({ results: [{ id: 1 }] }),
    });
    const { getPopularMovies } = await import("./api.js");

    await expect(getPopularMovies()).resolves.toEqual([{ id: 1 }]);
    const requestUrl = new URL(fetch.mock.calls[0][0]);
    expect(requestUrl.pathname).toBe("/3/movie/popular");
    expect(requestUrl.searchParams.get("api_key")).toBe("test-api-key");
  });

  it("searches movies with a trimmed query using TMDB's movie endpoint", async () => {
    fetch.mockResolvedValue({
      ok: true,
      json: async () => ({ results: [] }),
    });
    const { searchMovies } = await import("./api.js");

    await searchMovies("  Dune & Co  ");

    const requestUrl = new URL(fetch.mock.calls[0][0]);
    expect(requestUrl.pathname).toBe("/3/search/movie");
    expect(requestUrl.searchParams.get("query")).toBe("Dune & Co");
  });

  it("reports TMDB API errors to the caller", async () => {
    fetch.mockResolvedValue({
      ok: false,
      status: 401,
      json: async () => ({ status_message: "Invalid API key" }),
    });
    const { getPopularMovies } = await import("./api.js");

    await expect(getPopularMovies()).rejects.toThrow("Invalid API key");
  });

  it("fails clearly when no API key is configured", async () => {
    vi.stubEnv("VITE_TMDB_API_KEY", "");
    const { getPopularMovies } = await import("./api.js");

    await expect(getPopularMovies()).rejects.toThrow(
      "TMDB API key is missing",
    );
    expect(fetch).not.toHaveBeenCalled();
  });
});