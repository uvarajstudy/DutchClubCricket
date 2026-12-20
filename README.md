# Dutch Cricket Hub

A mobile-first installable web app for following cricket across the Netherlands.

## Current status
- Responsive app shell and navigation for Home, Competitions, Matches, Clubs, Players and About.
- Progressive Web App manifest, app icon, service worker and install guidance.
- Reads the published snapshot at `data/kncb-latest.json` on app open and when Refresh is tapped.
- Displays clear source-connection status; no fabricated fixtures, scores or player statistics.

## Important data integration note
The repository currently contains an empty starter snapshot. A static GitHub Pages site cannot securely or reliably scrape the KNCB Match Centre directly. Browser requests may be blocked by CORS, and undocumented endpoints may change. The next integration step is an authorised KNCB/PlayHQ data feed or API and a scheduled server-side sync that validates and publishes `data/kncb-latest.json`. Keep source timestamps and stale-data status.

KNCB has announced a move to PlayHQ from 1 April 2027. Keep the data connector replaceable so the app can transition without a frontend rewrite.

## Local development
Serve the repository over HTTP (not by opening the HTML file directly), for example with Python's local static server:

```bash
python -m http.server 8000
```

Then open http://localhost:8000.

## Deploy
Enable GitHub Pages with **GitHub Actions** as the build and deployment source. Pushes to `main` trigger the workflow in `.github/workflows/pages.yml`.

## Data shape
See `data/kncb-latest.json` for the starter schema. Only publish verified official information.
