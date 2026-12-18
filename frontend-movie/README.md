# Frontend Movie

## GitHub Pages deployment

The GitHub Actions workflow builds the app from `frontend-movie/` and publishes
the generated `dist/` directory, so the deployed site has `index.html` at its
root. In repository settings, set **Pages → Build and deployment → Source** to
**GitHub Actions**. Each push to `main` deploys the site.

The production build uses `/Frontend-Movie/` as its base path and hash-based
routes so links and page refreshes work on GitHub Pages.

Before deploying, add a repository Actions secret named `VITE_TMDB_API_KEY`
under **Settings → Secrets and variables → Actions**. The Pages workflow passes
it into the Vite build and will not publish if the secret is missing.

## Local development

Create `.env.local` from `.env.example` and set `VITE_TMDB_API_KEY` to your
TMDB API key. Then run `npm install`, `npm run dev`, and `npm run build` from
this directory.

For deployments, configure `VITE_TMDB_API_KEY` as a build-time environment
variable. Vite embeds client-side variables in the built app, so this key is
public; restrict it in TMDB settings and never reuse a private server key.
