# Universal Paperclips

[Play in your browser](https://www.taylordorsett.com/UniversalPaperclips/)

I started with [RandomDude4's unofficial patch](https://github.com/RandomDude4/UniversalPaperclips) of [Universal Paperclips by Frank Lantz](https://www.decisionproblem.com/paperclips/). I wanted to keep the dark mode, the speedrun clock and the game itself the same while making the code easier to read.

This picks up at [7ee595fd](https://github.com/TaylorOD/UniversalPaperclips/commit/7ee595fdf0be4787d0037f3611620fd1f12432e2), my last cleanup before Generation Starship.

## Play

Pick a theme and click the box of paperclips. Classic keeps the dark look of the unofficial patch. Paper and High contrast are optional. The clock opens reset options. You can also tab to it and press Enter.

The game saves in your browser every five seconds. Use the same browser profile and site address to keep your progress. A local copy has its own saves. If a slot contains a Generation Starship save, Paperclips uses separate keys and leaves that save alone.

## Work on the game

Use Node 24 and a full clone. Run `npm ci`, `npm run build` and `npx http-server dist -a 127.0.0.1 -p 8080`. Open [the local title screen](http://127.0.0.1:8080/). Rebuild after editing the source.

[How the game works](docs/architecture.md) covers the game loop, project order and saves. [The contributor guide](CONTRIBUTING.md) covers tests, full playthroughs and publishing.

## Original patch notes


## 2023-07-23, Patch v2.1.1

- Improved compatibility with mobile or small screens.
- Increased readability of the html code.
- Various small improvement and fixes.

## 2023-07-21, Patch v2.1.0 (first release)

- Dark mode + slight change to fonts and inverted color of the quantum computing boxes.
- Added extra digits (0.01 s) to the printed messages relating to time (e.g. when you finish the game).
- Added clock to top right corner with in-game-time (IGT).
- Made sure the "game" does not start until a button is pressed (IGT and calculations are paused until a button is pressed).
- Added reset function if the clock is pressed (asks if you want to reset current universe and/or prestige)
- Made it possible to play on mobile in the browser, but it may be slow or look weird depending on the device.
- Removed ads and links to the mobile version of the game.
- Removed all privacy/tracking code, such as google analytics.
- Added a few extra rows to the console.
- Minor visual bug fixes to the original code

### Old Patch Notes (by Frank Lantz)

- Patch 2: <https://randomdude4.github.io/UniversalPaperclips/patch2notes.html>
- Patch 1: <https://randomdude4.github.io/UniversalPaperclips/patch1notes.html>
