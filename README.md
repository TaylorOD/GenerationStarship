# Universal Paperclips

[Play in your browser](https://www.taylordorsett.com/UniversalPaperclips/)

I started with [RandomDude4's unofficial patch](https://github.com/RandomDude4/UniversalPaperclips) of [Universal Paperclips by Frank Lantz](https://www.decisionproblem.com/paperclips/). I wanted to keep the dark mode, the speedrun clock and the game itself the same while making the code easier to read.

This picks up at [7ee595fd](https://github.com/TaylorOD/UniversalPaperclips/commit/7ee595fdf0be4787d0037f3611620fd1f12432e2), my last cleanup before Generation Starship.

## Run it

Players can just open the link above. To run it locally, use `npm ci`, `npm run build` and `npx http-server dist -a 127.0.0.1 -p 8080`. Open [the title screen](http://127.0.0.1:8080/). Rebuild after editing TypeScript. GitHub Actions publishes the same static HTML, CSS and JavaScript from dist.

The game saves in your browser every five seconds. Stick with the same browser, host and port to keep using that save. If a slot contains a Generation Starship save, Paperclips uses separate keys for that slot and leaves the old save alone.

## Where things live

| File | What it does |
| --- | --- |
| [src/main.ts](src/main.ts) | Starts each part of the game in order |
| [src/loop.ts](src/loop.ts) | Runs the main game every 10 ms and sales and saves every 100 ms |
| [src/defaults.ts](src/defaults.ts) | Sets up the starting values in shared state |
| [src/actions.ts](src/actions.ts) | Connects the buttons in index2.html to game functions |
| [src/controls.ts](src/controls.ts) | Shows and enables controls as you progress |
| [src/projects.ts](src/projects.ts) | Registers projects and handles the project list |
| [src/storage.ts](src/storage.ts) | Reads and writes the original save format |
| [tests/paperclips.test.js](tests/paperclips.test.js) | Runs both versions side by side in a browser |

For example, start with [wire.ts](src/wire.ts) for wire prices or [probes.ts](src/probes.ts) for exploration. Project definitions start in [projects-early.ts](src/projects-early.ts). The order of the five project files in main.ts matters because saves store project flags and uses by position.

## Check changes

Use Node 22.13 or newer and a clone that includes the history back to `7ee595fd`. Run `npm ci` and then `npm run check`. Windows uses Chrome by default. On other systems run `npx playwright install chromium` first. Set `CHROME_CHANNEL=chrome` to use installed Chrome instead.

GitHub Actions runs the same checks on each pull request and push to main. Run `npm run format` to apply the shared formatting rules.

The tests run the old code from Git and the current files with the same clock and random numbers. They compare saves, project order, unlocks, buttons, text and screenshots. Later stages use preset game states so the tests can cover battles and the credits in a few seconds.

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
