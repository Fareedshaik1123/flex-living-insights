# Flex Living — Project Overview

Summary
-------
This document (short) describes the stack used by the Flex Living Reviews Dashboard, the key design and logic decisions, the server API behaviors (mock and Google proxy), and findings related to Google Reviews integration.

Tech stack
----------
- Frontend: Vite + React + TypeScript
- Styling: Tailwind CSS (with shadcn-ui component patterns)
- State & data: React Query (`@tanstack/react-query`), optional Supabase (`@supabase/supabase-js`)
- Charts / UI libs: `recharts`, `lucide-react`, shadcn primitives
- Backend / local dev: small Express mock/proxy server (CommonJS) in `server/api.js` (`server/api.cjs` legacy copy exists)
- Node utilities: `node-fetch` used when running on Node <18; the server attempts to use global `fetch` first

Key design & logic decisions
---------------------------
- Local-first development: the frontend falls back to a local Hostaway mock when Supabase env vars are not provided. This allows full UI development without external services.
- Centralized Supabase integration: Supabase client creation is conditional and only initialized when `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` are present.
- Global header & sidebar: `TopNav.tsx` (fixed header) and `Sidebar.tsx` (fixed left navigation) provide a consistent layout for the manager console. The app title and subtitle were moved into the sidebar to keep the header compact.
- Server-side proxy for Google Places: to protect API keys the project provides server endpoints that call Google Place APIs and cache results to reduce quota usage.
- File-backed cache & mappings: the Google proxy persists cached find/results and property→place mappings to `server/google_cache.json`. TTLs are used to keep results reasonably fresh.

API behaviors (server)
----------------------
Server files: `server/api.js` (primary CommonJS server). There is also an older `server/api.cjs` file in the repo.

Hostaway mock endpoints
- `GET /api/reviews/hostaway?endpoint=reviews` — returns normalized mock reviews in the shape:
  {
    hostaway_review_id, listing_id, listing_name, guest_name, rating, review_text, channel, review_date, categories
  }
- `GET /api/reviews/hostaway?endpoint=properties` — returns normalized properties with fields: `hostaway_id`, `name`, `city`, `address`, `thumbnail_url`.

Google proxy endpoints (optional — require `GOOGLE_API_KEY` env var)
- `GET /api/google/find?q=...` — calls Google Places Find Place API to retrieve candidate place IDs. Responses are cached in `CACHE.findCache` and persisted to `server/google_cache.json` with a TTL (default 24h).
- `GET /api/google/reviews?place_id=...` — calls Google Place Details (fields: name, rating, user_ratings_total, reviews) and returns a normalized payload: `{ place: {...}, reviews: [...] }`. Results are cached in `CACHE.placeDetailsCache` with a longer TTL (default 7 days).
- `GET /api/google/mappings` — returns persisted mappings between internal `propertyId` → `place_id`.
- `POST /api/google/mappings` — body `{ propertyId, place_id, placeName? }` persists a mapping and optionally stores a small details placeholder for the place.

Error behaviors and notes
- If `GOOGLE_API_KEY` is not set the google endpoints return 501 with a clear message.
- The server attempts to use global `fetch` when available (Node 18+). If not available it falls back to `node-fetch`. The `server/package.json` includes `node-fetch` for compatibility.
- The cache file `server/google_cache.json` is created/updated on writes. In production you should replace file-based persistence with a proper DB or KV store.

Frontend behavior & fallbacks
----------------------------
- When Supabase env variables are present the frontend will use Supabase and the edge function for Hostaway normalization.
- When Supabase is not configured the frontend falls back to `VITE_HOSTAWAY_MOCK_URL` (default `http://localhost:8787`) and the `server/api.js` mock endpoints. Review approvals are persisted in `localStorage` so the app remains usable locally.
- Header & layout: `TopNav.tsx` is fixed and provides search and sync actions. `Sidebar.tsx` shows the app title and navigation. The sidebar uses `bg-primary` and now forces white text for contrast.

Google Reviews findings & recommendations
---------------------------------------
- Key point: Google Places API keys must be kept server-side. The project implements a simple proxy to avoid exposing the key.
- Caching reduces API usage: the repo uses file-backed caching with TTLs (24 hours for find results, 7 days for place details). This helps reduce quota hits and speeds repeated lookups.
- Mappings useful for association: persisting the mapping between internal property IDs and Google `place_id` lets the dashboard show Google reviews for properties without repeated searches.
- Production considerations:
  - Replace `server/google_cache.json` with a proper persisted store (Postgres, Redis, Supabase, or key-value store) for safety and scale.
  - Add rate-limiting and retry/backoff logic to Google requests to handle quota or transient failures.
  - Validate and sanitize mapping inputs server-side to avoid accidental collisions.

How to run (quick)
-------------------
1. Server (mock + Google proxy)

```powershell
cd server
npm install
# optional: set your Google key for Google endpoints
$env:GOOGLE_API_KEY = "YOUR_GOOGLE_API_KEY"
npm start
```

2. Frontend

```powershell
cd client
npm install
npm run dev
```

Notes
-----
- The project intentionally keeps Supabase optional to let local development proceed without external dependencies. If you want to use Supabase in production, set `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` and deploy the included Supabase edge function in `supabase/functions/hostaway-reviews/`.
- The server uses CommonJS for maximum compatibility with local Node setups; the root `package.json` keeps `start:api` referencing `server/api.cjs` for convenience.

Contact & next steps
--------------------
- If you want, I can:
  - Replace file-backed caching with Supabase/Postgres persistence.
  - Add rate-limiting and structured logs for the Google proxy.
  - Run the dev server here and report startup logs.
