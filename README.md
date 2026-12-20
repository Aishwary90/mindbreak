# MindBreak

A small, free-to-play puzzle playground for short breaks. Built as a static site for GitHub Pages — no framework, build step, account, backend, or ad network.

## Play

- **Wirewalk** — rotate pipe segments to connect a signal from START to EXIT.
- **Little Case Files** — solve one-to-one deduction mysteries from a small set of clues.
- **Pattern Breaker** — complete visual and number matrices by spotting the underlying rule.
- **Word Relay** — move between start and target words by changing exactly one letter per step.

Each game has six levels. The daily detour picks one mode and level for the day. Hints, one-step undo where applicable, restart, local best scores, and level progress are included. There are no countdowns, streak penalties, forced ads, accounts, or paywalls. Progress is stored in the browser on the current device.

## Run locally

Open `index.html` in a browser, or serve this folder with any static HTTP server. No dependencies or build command are required.

## Deploy to GitHub Pages

The workflow in `.github/workflows/pages.yml` publishes the repository root when code is pushed to `main` and when manually dispatched.

1. In the repository, open **Settings → Pages**.
2. Under **Build and deployment**, set **Source** to **GitHub Actions**.
3. Push to `main` (or run the Pages workflow from the Actions tab).
4. GitHub will show the published URL in the Pages settings and deployment workflow.

## Project files

- `index.html` — accessible page structure and metadata.
- `style.css` — responsive visual system and game layouts.
- `app.js` — game mechanics, levels, scoring, hints, and local progress.
- `PRODUCT_RESEARCH.md` — public feedback signals and product decisions behind this build.
- `.github/workflows/pages.yml` — GitHub Pages deployment.

## Privacy

No analytics, tracking pixels, external game APIs, or accounts are used. The only persistent player data is progress and best scores in `localStorage`. Google Fonts are loaded for typography, with system-font fallbacks if unavailable.
