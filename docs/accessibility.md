# Mobile accessibility review

Scope is the Mobile title and game in [WCAG 2.2](https://www.w3.org/TR/WCAG22/) levels A and AA. This is a review record, not certification. The original desktop views are outside this review.

I inspected browser captures and source, exercised keyboard paths in Chromium through Playwright and ran axe on the title, opening, Log and all four sections across research, industry and space. The later states use test data. See [the repeatable checks](../tests/accessibility.test.js). Real phone speech output and switch input remain unverified.

## Perceivable

* 1.1.1. The title image names the game. Navigation icons have text. Battle name, scale and result accompany the canvas. The chip display retains the original brightness cue. Compute also reports the result in text.
* 1.2.1 through 1.2.5. There is no video or recorded instruction. Music accompanies the story. It carries no game state. The Log now has a persistent mute control.
* 1.3.1 through 1.3.3. Checked headings, regions, button names, table headings, slider directions and reading order. Navigation moves focus to the named section. The compact summary and the clock are separate from announcements.
* 1.3.4 and 1.3.5. Rotation is unrestricted. There are no personal data fields.
* 1.4.1 through 1.4.5. Selected sections have an underline. Highlighted payoff cells now have an inset outline. Reviewed text contrast with axe. The logo is the only title art. Music can be silenced independently. Test text at 100% and 200%.
* 1.4.10 through 1.4.13. Checked for horizontal panel overflow at 320 CSS pixels across the three stages. Reviewed expanded line, word and letter spacing, forced colors, focus rings, inline help and Escape dismissal. Keep zoom enabled.

## Operable

* 2.1.1, 2.1.2 and 2.1.4. The payoff grid previously depended on hover. The new button switches between grid and results with Space or Enter. Escape returns from the Log. There are no character shortcuts.
* 2.2.1 and 2.2.2. Production and combat are continuous game mechanics. Players can review a stationary snapshot in the Log while production continues. Reopen it for new entries. The pinned story stays live. Reduce motion hides the moving battle and stops cursor animation.
* 2.3.1. Mobile suppresses repeated message blinking. Reviewed the small battle effects and cursor. No instrumented flash threshold measurement was made.
* 2.4.1 through 2.4.7 and 2.4.11. Reviewed page titles, launch link, tab order, headings, focus visibility and clipping. Added a keyboard shortcut past long lists to navigation and inset focus rings on scroll boundaries. Both the title and game are steps in one process.
* 2.5.1 through 2.5.4, 2.5.7 and 2.5.8. Native clicks activate on release. No motion or multipoint input is required. The native slider accepts track taps and arrow keys. Checked visible names, bulk controls and target spacing. The new checkboxes have 24 pixel boxes and labels at least 48 pixels high.

## Understandable and robust

* 3.1.1 and 3.1.2. Both pages declare English. The remaining terms are game names and proper nouns.
* 3.2.1 through 3.2.4 and 3.2.6. Focus alone never purchases an item. The four section names stay fixed. Theme and size selectors only update presentation. No site help service is present.
* 3.3.1 through 3.3.4, 3.3.7 and 3.3.8. Check labels on selectors and the swarm slider. Reset requests confirmation. No login, repeated data entry, legal submission or real money transaction exists.
* 4.1.2 and 4.1.3. Checked names, pressed and expanded states, and grouped status messages. The clock and individual keystrokes of the welcome text stay out of the live region. Test speech timing with VoiceOver and TalkBack separately.
