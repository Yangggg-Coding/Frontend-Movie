# Frontend Movie

## GitHub Pages deployment

The GitHub Actions workflow builds the app from `frontend-movie/` and publishes
the generated `dist/` directory, so the deployed site has `index.html` at its
root. In repository settings, set **Pages → Build and deployment → Source** to
**GitHub Actions**. Each push to `main` deploys the site.

The production build uses `/Frontend-Movie/` as its base path and hash-based
routes so links and page refreshes work on GitHub Pages.

## Local development

Create a `.env` file in this directory with `VITE_TMDB_API_KEY=your_tmdb_api_key`.
Then run `npm install`, `npm run dev`, and `npm run build`.

For GitHub Pages, add a repository Actions secret named `TMDB_API_KEY`. The
deployment workflow checks the key, runs lint and tests, then builds and deploys
the app. In repository settings, set **Pages → Build and deployment → Source**
to **GitHub Actions**.

Vite embeds this key in the browser bundle because the app is a static frontend.
Treat it as public, restrict it through TMDB if possible, and rotate any key
that has been committed to source control. Keeping it in an Actions secret
prevents committing it again but does not make the published key private.
