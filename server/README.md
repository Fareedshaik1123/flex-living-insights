# Server (mock & Google proxy)

Quick local server for the Hostaway mock and optional Google Places proxy.

Run locally:

PowerShell (Windows):

```powershell
cd server
npm install
$env:GOOGLE_API_KEY = "YOUR_GOOGLE_API_KEY" # optional
npm start
```

Notes:
- The server exposes `GET /api/reviews/hostaway?endpoint=reviews|properties` for mock data.
- Google endpoints (`/api/google/find`, `/api/google/reviews`) require `GOOGLE_API_KEY` set.
- Cached results and mappings are stored in `server/google_cache.json` when used.
