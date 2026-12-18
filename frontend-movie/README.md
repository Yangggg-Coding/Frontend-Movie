# Frontend Movie

## GitHub Pages deployment

The GitHub Actions workflow builds the app from `frontend-movie/` and publishes
the generated `dist/` directory, so the deployed site has `index.html` at its
root. In repository settings, set **Pages → Build and deployment → Source** to
**GitHub Actions**. Each push to `main` deploys the site.

The production build uses `/Frontend-Movie/` as its base path and hash-based
routes so links and page refreshes work on GitHub Pages.

## Local development

Copy `.env.example` to `.env.local` and set `VITE_TMDB_API_KEY` to your TMDB
API key. Then run `npm install`, `npm run dev`, `npm test`, and `npm run build`
from this directory.

For GitHub Pages deployments, add a repository Actions secret named
`VITE_TMDB_API_KEY`. Vite embeds client-side variables in the built app, so the
key is public; restrict it in TMDB settings and do not reuse a private server
key.
