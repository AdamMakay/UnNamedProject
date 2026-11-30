# Numeric Sound Lab 

## Run the project

Because the app loads `data/pi-million.txt` with `fetch()`, run it using VS Code Live Server or a local server. Opening `index.html` directly may prevent the digit file from loading.

## File layout
- `index.html`: simple page structure and controls.
- `style.css`: intentionally empty for the design team.
- `JS/main.js`: connects buttons and displays results.
- `JS/input.js`: validates and reads the Number Lab input.
- `JS/Math Stuffs/analysis.js`: statistics, sequence analysis and cautious next-number estimates.
- `JS/Math Stuffs/math-tools.js`: number classification, conversions and transformations.
- `JS/Math Stuffs/utils.js`: small shared display/format helpers.
- `JS/Math Stuffs/pi-tools.js`: functions for pi segment analysis and digit-pattern search.
- `JS/audio.js`: basic digit-to-tone playback.
- `data/pi-million.txt`: one million decimal digits of pi.

## Position convention
Pi positions start at 1 for the first digit after the decimal point. The displayed start and end are inclusive.

## Notes
A sequence prediction is only a possible continuation. A short sequence may fit multiple rules. This project deliberately reports when it can't identify a simple rule.
