# CineScope

CineScope is a React, TypeScript, and Vite movie browser powered by TMDB. Movie data is requested through the Vercel serverless function in `api/tmdb.ts`; `vercel.json` routes TMDB paths to that function. The TMDB access token stays on the server and is not included in the browser bundle.

## Local development

1. Copy `.env.example` to `.env.local` and set `TMDB_ACCESS_TOKEN` to a TMDB API Read Access Token (v4).
2. Install dependencies with `npm install`.
3. With the Vercel CLI installed and the project linked, run `vercel dev` so the `/api/tmdb` function is available. `npm run dev` starts only Vite and does not run the API function.

## Deployment

Deploy this project to Vercel, which runs the `/api/tmdb` function. GitHub can host the source repository, but GitHub Pages and other static-only hosts cannot run this API function; do not expose the TMDB token in a `VITE_` variable to work around that.

In the Vercel project settings, add `TMDB_ACCESS_TOKEN` with your TMDB API Read Access Token for the Production and Preview environments, then redeploy. The same variable name is used by the serverless function and `.env.example`. If the app loads but movie lists are empty, check the deployment's function logs and confirm that the variable is configured for the environment being viewed.

## Build

```sh
npm run build
```
