# HoogendoornsS Sideline

A mobile-first scoreboard for Iowa Hawkeyes football and men's and women's basketball. The static site is designed for GitHub Pages. Schedules and scores come from ESPN's public, unofficial JSON API; game summaries provide expandable team comparisons and sport-specific player box scores. The selected time zone is saved in the browser's `localStorage` and defaults to Central Time. Users can also add favorite teams from the NFL, MLB, and NHL.

## Run locally

Open `index.html` in a browser. The app is plain HTML, CSS, and JavaScript and needs no build step or local server.

## Deploy to GitHub Pages

The included workflow publishes the static app files on pushes to `main`. In GitHub, open **Settings > Pages** and select **GitHub Actions** as the deployment source.

## Data sources

- Team schedules: `site.api.espn.com/apis/site/v2/sports/{sport}/{league}/teams/{teamId}/schedule`
- Game summaries and box scores: `site.api.espn.com/apis/site/v2/sports/{sport}/{league}/summary?event={id}`

The configured ESPN team ID is `2294` for `basketball/mens-college-basketball`, `basketball/womens-college-basketball`, and `football/college-football`.

These endpoints are public but undocumented by ESPN and may change. The site has no server-side proxy; ESPN availability and browser cross-origin access are required.