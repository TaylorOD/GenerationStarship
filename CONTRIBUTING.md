# Working on Paperclips

Use a full clone. Browser tests read RandomDude4’s patch at `edd9ee13` and the earlier cleanup at `7ee595fd` directly from Git. If you have a shallow clone, run `git fetch --unshallow`.

## Setup

Use Node 24 like GitHub Actions. Run `npm ci`. On Windows the tests use Chrome by default. On other systems run `npx playwright install chromium` or set `CHROME_CHANNEL=chrome` to use Chrome.

Edit the source and rebuild with `npm run build`. The compiler emits browser modules and [site.js](scripts/site.js) copies the static files into `dist`. Include new assets in that list. Keep URLs relative so the game works under the repository path on Pages.

## Before opening a pull request

1. Keep each change on its own branch. Run `npm run format` and `npm run check` for lint, formatting, strict TypeScript and tests.
2. For game rules, add a focused case to [the formula tests](tests/formulas.test.js). For persistence, cover old saves and recovery in [the save tests](tests/saves.test.js).
3. [Browser tests](tests/paperclips.test.js) use a fixed clock and random sequence. They compare project rules and saved values across all three versions, then compare desktop screenshots with the earlier cleanup. Later stages use prepared states for speed. Inspect the actual screens you changed on desktop and at phone widths. Include screenshots in the pull request.
4. Target main in TaylorOD/UniversalPaperclips. GitHub Actions runs the check again. A passing build on main publishes the contents of `dist` to GitHub Pages.

## Longer checks

Run `npm run playthrough` for three independent games from the start. The player batches clicks, buys upgrades and advances the manual clock. One run checks the credits and two check the saved prestige counters. To repeat one ending after building, run `node scripts/playthrough.js reject`, replacing `reject` with `universe` or `simulation` as needed.

Run `npm run benchmark` to time 1,000 ticks in each stage and check memory, timer and storage growth across 100 reloads. Compare times on the same machine. This measures simulation work. Check rendering separately in a browser.

These checks use temporary saves in memory. The full playthrough runs on demand.

## Browser coverage

Run `npx playwright install chromium firefox webkit` and `npm run browsers` to check all four themes. Windows uses installed Chrome for Chromium checks. Set `SHOTS` to a folder to keep the screenshots. Each browser compares saves between themes and checks for visual changes after a round trip through landscape. GitHub also runs the benchmark. Real phones and assistive technology still need manual review.
