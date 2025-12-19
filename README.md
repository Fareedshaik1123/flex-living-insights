# Flex Living — Reviews Dashboard

## Project info

This project contains the Flex Living Reviews Dashboard: a manager console for
viewing and approving guest reviews, syncing Hostaway reviews, and exploring
Google review insights.

## Run locally

Prerequisites: Node.js and npm (or a compatible package manager).

Steps from the folder root:

```bash

# Start frontend
cd client
npm install
npm run dev
```
# Start backend
cd server
npm install
npm start
```

Environment variables:
- `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` — optional. When set the
	frontend will use your Supabase project and edge function for Hostaway normalization.
- `VITE_HOSTAWAY_MOCK_URL` — optional local mock URL (defaults to `http://localhost:8787`).

If Supabase env vars are not provided the app falls back to the local mock API and
uses localStorage to store approval state for reviews (useful for local development).

## Edit the code

- Edit files in `client/src/` for the frontend UI.
- The server mock is in `server/api.cjs`.
- The Supabase edge function (Deno) is in `supabase/functions/hostaway-reviews/`.

## Technologies used

- Vite
- TypeScript
- React
- Tailwind CSS
- shadcn-ui components

## Deployment

Deployment depends on your hosting choice. The project can be deployed to static
hosts supporting Vite builds, or you can use a platform with a Node build step.
If you use Supabase functions for normalization, configure the `VITE_SUPABASE_*`
env vars in your deployment environment.

## Google Reviews exploration

The repo includes a `client/src/pages/GoogleInsights.tsx` placeholder. Integrating
Google Reviews typically requires the Places API and a server-side proxy to
protect API keys — see `docs/REVIEWS_DASHBOARD.md` for notes and findings.

