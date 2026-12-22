# Dutch Cricket Hub

A mobile-first cricket information platform for men's and women's cricket across the Netherlands.

## Product areas

- **Clubs:** searchable directory of the club records currently available, with listed locations.
- **Players:** searchable player records and available performance statistics.
- **National teams:** dedicated Netherlands men's and women's team areas. Squad details remain intentionally unpopulated until verified official records are connected.
- **Matches:** available fixtures and results, with filters for upcoming, live and completed.
- **Competitions:** men's, women's and youth competition records.
- **Statistics:** available bowling leaderboard records.
- **About & sources:** source links, data snapshot and coverage notes.

## Data integrity

The frontend displays the contents of `data/kncb-latest.json`. The current snapshot is partial: it includes a KNCB club directory snapshot, selected 2026 competition records, four sample completed matches and four bowling records. Women's competition entries are included, but a verified women's player database, women's national squad and complete women's match records are not yet present. The national-team pages explicitly show this gap rather than inventing names, club affiliations or statistics.

The match and player arrays are samples, not complete season feeds. Do not treat the sample match list as a live fixture list or the sample bowling records as a complete leaderboard.

## Sources

- [KNCB club directory](https://www.kncb.nl/en/clubs)
- [KNCB Match Centre](https://matchcentre.kncb.nl/matches/)
- [KNCB](https://www.kncb.nl/)
- [ICC](https://www.icc-cricket.com/)

## Updates and deployment

The site reads the published JSON snapshot on app open and when Refresh is tapped. GitHub Actions deploys the static site to GitHub Pages when changes are pushed to `main`.

A static GitHub Pages site cannot securely or reliably scrape KNCB Match Centre directly. Browser requests may be blocked by CORS, and undocumented endpoints can change. Complete automated refreshes require an authorised KNCB/PlayHQ data feed or API and a scheduled server-side sync that validates and publishes `data/kncb-latest.json`. Keep source timestamps and stale-data status.

KNCB has announced a move to PlayHQ from 1 April 2027. Keep the data connector replaceable so the app can transition without a frontend rewrite.

## Local development

Serve this repository over HTTP, for example:

```bash
python -m http.server 8000
```

Open http://localhost:8000.

## Deploy

GitHub Pages is configured to use **GitHub Actions**. Pushes to `main` trigger `.github/workflows/pages.yml`.
