# Universal Paperclips

[Play in your browser](https://www.taylordorsett.com/UniversalPaperclips/) · [Player guide](https://www.taylordorsett.com/UniversalPaperclips/guide.html) · [Patch notes](https://www.taylordorsett.com/UniversalPaperclips/patchnotes.html)

This is my unofficial patch of [RandomDude4’s unofficial patch](https://github.com/RandomDude4/UniversalPaperclips) of [Universal Paperclips by Frank Lantz](https://www.decisionproblem.com/paperclips/).

I wanted to make the code easier to read and the game easier to play on my phone. The prices, timing, projects and endings are the same.

## Playing on your phone

Tap **Make Paperclips** or the box. Open the settings gear on the title screen or during play to change the theme, Mobile text size, music or motion.

The message board stays at the top. Swipe down on the messages to read earlier ones. Tap the text or **Log** to see the full message history. Home, Lab, Projects and Systems stay in the same spot as you unlock them.

Pick **Original** for RandomDude4’s title screen and fixed desktop layout. Tap the box to start. On phones, scroll sideways to reach the other columns. The gear stays available so you can switch back. **Classic** keeps the dark colors and adapts to narrower screens. You can also choose **Paper** or **High contrast**.

## Saves and resets

Open Settings during play and choose **Export save** to download your current game and full Log as a JSON file. On the other device, open the game, choose **Import save** and check the preview before replacing progress. The previous game stays available under **Download previous save** until the next import or reset. Keep a copy somewhere safe. Theme, text size, music and motion stay on the device.

The console keeps your messages when you refresh or reopen the game. Starting a new universe clears the Log.

The game saves in your browser every five seconds and whenever you change your probe design, tournament strategy or investment risk. Use the same site and browser profile to keep playing. A local copy has its own saves.

Select the clock to open the reset options. With a keyboard, tab to the clock and press Enter.

## Running it locally

Use Node 24 and a full clone of this repo.

```sh
npm ci
npm run build
npx http-server dist -a 127.0.0.1
```

Open [the local title screen](http://127.0.0.1:8080/). Rebuild after editing the source.

[How the game works](docs/architecture.md) · [Contributing](CONTRIBUTING.md) · [Mobile accessibility](docs/accessibility.md)
