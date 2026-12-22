# Dutch Cricket Hub

A mobile-first cricket information platform for men's and women's cricket across the Netherlands.

## Product areas

- Clubs: searchable KNCB club directory snapshot with listed locations.
- Players: available domestic player records and performance statistics.
- National teams: Netherlands men's and women's tournament squad pages, with squad date, event and source links.
- Matches: available fixtures and results, with filters for upcoming, live and completed.
- Competitions: men's, women's and youth competition records.
- Statistics: available bowling leaderboard records.
- About and sources: primary and secondary source links, data snapshot and coverage notes.

## Data sources and trust order

1. KNCB official club directory — club names and locations.
2. KNCB Match Centre — domestic fixtures, results, scorecards and player statistics.
3. KNCB squad announcements / Cricket.nl — selected national-team squads and news.
4. ICC — international squads, rankings and international records.
5. ESPNcricinfo — secondary player profiles, career statistics and match histories.
6. Wikipedia — historical context and leads only; verify facts against primary sources.

The national-team rosters currently stored are dated tournament squads, not claims about permanent or currently active national rosters:
- Netherlands men: ICC Cricket World Cup League 2 Dubai tour squad, announced 15 October 2026 (15 players).
- Netherlands women: ICC Women's Emerging Nations Trophy UAE squad, announced 2 November 2026 (14 players).

Player club affiliations and playing roles are not guessed. They should be added only when a reliable source verifies them.

## Data integrity and coverage

The frontend displays data/kncb-latest.json. The current snapshot contains 48 club directory records, seven competition records, four sample completed Topklasse matches, four sample bowling records and the two dated national tournament squads.

KNCB's 17 December 2026 PlayHQ announcement refers to more than 50 clubs, around 300 teams and over 6,000 members. Therefore, the current 48-record club snapshot should not be presented as a complete national register. Confirm and reconcile the directory as the KNCB/PlayHQ data becomes available.

The match and player arrays remain samples, not complete season feeds. The KNCB Match Centre is JavaScript-rendered; its public page does not expose a directly retrievable complete dataset to a static browser fetch. Do not claim that a Refresh button provides live KNCB scores. Full domestic coverage, live scoring and season-wide player records require an authorised feed/API or supported PlayHQ integration.

KNCB competitions are scheduled to move to PlayHQ from 1 April 2027. Keep the data connector replaceable so the app can transition without a frontend rewrite.

## Deployment

GitHub Actions deploys the static site to GitHub Pages when changes are pushed to main.

## Local development

Serve this repository over HTTP, for example with python -m http.server 8000, then open http://localhost:8000.