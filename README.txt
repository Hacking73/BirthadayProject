# Birthday Surprise Website

A responsive, multi-page birthday surprise website based on the screenshots supplied.

## Run it
1. Extract the ZIP file.
2. Open `index.html` in Chrome, Edge, or Firefox.
3. For best results, run it with a local server (VS Code Live Server is fine).

## Customize
Open `js/script.js` and edit:
- `birthdayName` — the birthday person's name.
- `passcode` — the four-digit passcode. Default: `2026`.

Edit the message directly in the letter section in `index.html`.

## Included interactions
- Tap to open the first screen.
- Four-digit passcode keypad.
- Intro screen and Begin button.
- Birthday greeting.
- Pop all four balloons to continue.
- Tap the candle to blow it out.
- Envelope opening, personal message, gift reveal, and final screen.
- Fullscreen toggle and optional simple sound effects.

## Important notes
- The QR-looking graphic on the first screen is decorative and is not a real, scannable QR code. A destination URL is needed to make it a real QR code.
- The screenshots do not include the original sound/music files or the original illustration assets. This version recreates the layouts and interactions using CSS, emoji, and locally generated canvas artwork. It does not copy the original site's proprietary assets.
- Google Fonts are loaded online; if offline, the browser uses fallback fonts.
