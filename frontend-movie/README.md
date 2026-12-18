# Frontend Movie

## GitHub Pages deployment

The GitHub Actions workflow builds the app from `frontend-movie/` and publishes
the generated `dist/` directory, so the deployed site has `index.html` at its
root. In repository settings, set **Pages → Build and deployment → Source** to
**GitHub Actions**. Each push to `main` deploys the site.

The production build uses `/Frontend-Movie/` as its base path and hash-based
routes so links and page refreshes work on GitHub Pages.

## Local development

Create a `.env` file in this directory with `VITE_TMDB_API_KEY=your_tmdb_api_key`
using your TMDB API key. Then run `npm install`, `npm run dev`, and
`npm run build`.

For GitHub Pages, add a repository Actions secret named `TMDB_API_KEY` to load
movie data. Without it, the site still deploys, but the app will show an API
configuration error instead of movies. Because this is a browser app, the key
is included in the published JavaScript; use a restricted key if available and
rotate any key that was committed to source control.
