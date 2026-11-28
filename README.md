# CineScope

**Find something great to watch, without the endless scrolling.**

CineScope is a movie and TV discovery app for finding what to watch next. Browse this week's trending films, explore popular shows, search for a title, or save a few favourites to your personal watchlist.

**[Open CineScope](https://cinescope-six-xi.vercel.app)** · [View the source on GitHub](https://github.com/Amit040503/CineScope)

## What you can do

- Discover trending, popular, and top-rated movies.
- Browse movies by genre and sort by popularity, rating, release date, or revenue.
- Explore TV shows and sort by popularity, rating, or first air date.
- Search for a movie and open its details, including its overview, genres, and rating.
- Save movies and TV shows to a watchlist that stays in your browser.
- Browse larger lists with pagination and load-more controls.

## Built with

- React and TypeScript
- Vite
- Tailwind CSS
- React Router
- TMDB API for movie and TV data
- Vercel Functions for secure server-side API requests

## Run it locally

### 1. Install dependencies

```sh
npm install
```

### 2. Add your TMDB token

Copy `.env.example` to `.env.local` and add a [TMDB API Read Access Token](https://developer.themoviedb.org/docs/authentication-application):

```env
TMDB_ACCESS_TOKEN=your_tmdb_read_access_token
```

Keep this token private. It is read by the serverless function and should not be renamed to a `VITE_` variable, which would expose it in the browser bundle.

### 3. Start the app and API

Install the [Vercel CLI](https://vercel.com/docs/cli) if you don't already have it, link the project when prompted, then run:

```sh
vercel dev
```

Use `vercel dev` rather than `npm run dev` for a complete local experience: Vite's dev server alone does not run the `/api/tmdb` function.

## Deploy

CineScope uses a Vercel Function to keep the TMDB token on the server, so deploy it to Vercel:

1. Import the GitHub repository into Vercel.
2. Add `TMDB_ACCESS_TOKEN` in the Vercel project settings for the environments you use (Production and Preview).
3. Deploy. Future pushes to the connected GitHub branch can trigger new deployments automatically.

GitHub is the home of the source code; GitHub Pages and other static-only hosts cannot run this project's API function.

## Useful commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the Vite development server (frontend only) |
| `npm run build` | Type-check and create a production build |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run Oxlint |

## Project layout

```text
api/tmdb.ts                  Server-side TMDB proxy
src/pages/                   Movie, TV, search, genre, and watchlist pages
src/services/movieservices.ts TMDB data requests
vercel.json                  Routes TMDB requests to the serverless function
```

## Data attribution

Movie and TV data and images are provided by [TMDB](https://www.themoviedb.org/). This product uses the TMDB API but is not endorsed or certified by TMDB.
