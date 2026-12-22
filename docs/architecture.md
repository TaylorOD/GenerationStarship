# How the game works

## From a click to a clip

1. [The title screen](../index.html) opens [the game](../play.html). Both pages load [settings.ts](../src/settings.ts), which stores the display choice under `paperclips:theme`.
2. [main.ts](../src/main.ts) passes the browser to [startGame](../src/simulation.ts) and attaches [actions](../src/actions.ts). The Make Paperclip button uses `data-action="clipClick1"`.
3. [clipClick](../src/clippers.ts) uses wire and updates inventory in the business group. [state.ts](../src/state.ts) defines nine groups that the game shares. [defaults.ts](../src/defaults.ts) and the individual systems set their starting values.
4. [loop.ts](../src/loop.ts) runs production every 10 ms and the slower sales and save checks every 100 ms. [scheduler.ts](../src/scheduler.ts) owns timer intervals. When the page is hidden, [progress.ts](../src/progress.ts) saves the departure time with the game and pauses browser timers. On return, [away-clock.ts](../src/away-clock.ts) runs the same callbacks on a manual clock in batches. Imported files carry no departure time.
5. [controls.ts](../src/controls.ts) handles which controls are available. [ui.ts](../src/ui.ts) defines the outputs and services the simulation can use. [browser.ts](../src/browser.ts) connects them to the page and [render.ts](../src/render.ts) skips repeated writes. [headless.ts](../src/headless.ts) supplies in memory storage and outputs for tests.

## Screen updates

The browser samples risk, strategy and swarm balance before a calculation. Timers, buttons and project actions use the same boundary in [presentation.ts](../src/presentation.ts). During a turn the game can read and change output values in memory. The renderer commits the last value of each field after the turn. Project cards, strategy options, announcements and battle frames wait for that same commit. Keep confirms synchronous since the player decides whether a reset proceeds.

Use game state for decisions. For example, the tournament timer reads showingResults even if a theme hides the table. Ship movement produces a frame before combat resolves, preserving the original order. The canvas only consumes that frame. [Presentation tests](../tests/presentation.test.js) check that calculations can run with a screen that rejects access.

## Research

[The catalog](../src/catalog.ts) holds project text, IDs and simple payments. [projects.ts](../src/projects.ts) handles registration, eligibility checks and common completion logic. Check the individual rules for special prices and effects.

Registration order matters. The five files run in this order.

1. [Early game](../src/projects-early.ts)
2. [Industry](../src/projects-industry.ts)
3. [Expansion](../src/projects-expansion.ts)
4. [Space](../src/projects-space.ts)
5. [Endings](../src/projects-ending.ts)

Saves store project flags and remaining uses by position. Moving a project can give an existing player a different upgrade. Keep the 96 entries in order. Changing the count requires a migration and updates to slot detection and tests.

## Save recovery

[storage.ts](../src/storage.ts) maps fields to their original saved names. A load tries the version 1 snapshot, the previous good snapshot and then the original records. If all fail, autosave pauses for that slot to avoid overwriting the data. A successful save also writes the original records so the older patch can read them.

[save-keys.ts](../src/save-keys.ts) picks a namespace for each slot. The automatic slot has an empty suffix. Manual slots use 1 and 2. [reset.ts](../src/reset.ts) clears the current run separately from prestige.
