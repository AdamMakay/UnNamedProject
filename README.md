# Numeric Sound Lab

**Numeric Sound Lab** is a browser-based project for exploring numbers and numerical sequences. It combines basic statistical analysis, sequence-pattern investigation, number transformations, and an interactive explorer for the digits of π (pi).


## Project goals

- Explore and analyze number sequences.
- Calculate statistics for user-entered numbers.
- Investigate simple mathematical patterns and possible next terms.
- Transform and classify numbers.
- Explore selected sections of the first one million decimal digits of π.
- Search for digit patterns and examine digit frequencies.
- Display digits with configurable colors and convert digit sequences into tones.
- Practice readable, modular JavaScript and collaborative development.


## Features

### Number Lab

- Accepts numbers separated by commas, spaces, or semicolons.
- Calculates sum, average, median, minimum, maximum, and range.
- Calculates first and second differences for a sequence.
- Checks for several simple patterns, including arithmetic, geometric, Fibonacci-like, and constant-second-difference sequences.
- Provides a possible next-term estimate when a supported pattern is detected. A finite sequence can fit multiple rules, so a prediction is not guaranteed to be the only mathematically valid answer.
- Classifies integer values as prime, composite, or neither, and as even or odd.
- Converts values to binary and hexadecimal and maps integers 1–26 to letters A–Z.
- Supports sequence transformations: doubling, squaring, reversing, sorting, and cumulative sums.

### Pi Explorer

- Loads a local text file containing one million decimal digits of π.
- Extracts a selected digit range.
- Generates a random segment of up to 100 digits.
- Analyzes the selected segment: digit counts, digit sum, even/odd counts, prime-digit count, and most frequent digit(s).
- Searches the dataset for a digit pattern and reports matching positions.
- Copies the selected segment to the clipboard.
- Provides an adjustable color for each digit (0–9) and highlights the selected segment.
- Plays selected digits as tones using the browser's Web Audio API, with adjustable playback spacing and a stop control.


## Technologies

- **HTML** — page structure and controls.
- **CSS** — presentation; the stylesheet is intentionally empty at the start so the design team can develop the visual style.
- **JavaScript (ES modules)** — application logic, analysis, data processing, event handling, and feature integration.
- **Web Audio API** — tone generation in the browser.
- **Clipboard API** — copy selected digits.


## Project structure

```text
Numeric-Sound-Lab/
├── index.html
├── style.css
├── README.md
├── data/
│   └── pi-million.txt
└── JS/
    ├── main.js
    ├── input.js
    ├── audio.js
    └── Math Stuffs/
        ├── analysis.js
        ├── math-tools.js
        ├── pi-tools.js
        └── utils.js
```

### JavaScript file responsibilities

| File | Responsibility |
|---|---|
| `JS/main.js` | Connects HTML controls to functions, coordinates the features, and updates the page. |
| `JS/input.js` | Parses and validates the Number Lab input. |
| `JS/Math Stuffs/analysis.js` | Calculates statistics, analyzes sequence patterns, and estimates a next term. |
| `JS/Math Stuffs/math-tools.js` | Classifies numbers, converts values, and performs transformations. |
| `JS/Math Stuffs/pi-tools.js` | Extracts pi segments, analyzes digit counts, and searches for patterns. |
| `JS/Math Stuffs/utils.js` | Shared formatting and display helper functions. |
| `JS/audio.js` | Converts digits to tones and manages playback. |


## How to run

Because the project loads `data/pi-million.txt` with `fetch()`, run it through a local web server. Opening `index.html` directly as a file may prevent the dataset from loading.

### Option 1: VS Code Live Server

1. Extract the project ZIP.
2. Open the project folder in Visual Studio Code.
3. Install or enable the **Live Server** extension if needed.
4. Right-click `index.html` and choose **Open with Live Server**.

## How to use

### Number Lab

1. Enter a list of numbers, separated by commas, spaces, or semicolons.
2. Select **Analyze numbers** to view statistics, sequence analysis, a possible next-term estimate, classifications, and conversions.
3. Select a transformation and press **Transform** to view the transformed sequence.
4. Use **Clear** to reset the Number Lab.


### Pi Explorer

1. Wait until the digit file has loaded.
2. Enter a starting and ending digit position, then select **Show segment**; or select **Random segment**.
3. Review the segment analysis.
4. Enter a digit-only pattern and select **Search in π** to find occurrences.
5. Adjust the color inputs to change the color assigned to each digit.
6. Select **Copy segment** to copy the currently selected digits.
7. Adjust playback speed and use **Play segment** or **Stop** to control audio.


## Digit position convention

Pi positions count **digits after the decimal point**, starting at `1`. The selected start and end positions are inclusive.

For example, selecting positions `1` through `10` returns the first ten digits after the decimal point, `1415926535`. The leading `3` in `3.14159...` is not included in the position count.


## Team roles

- **JavaScript developers: Ádám;Dani** implement application logic, mathematical analysis, sequence handling, digit processing, interaction behavior, and audio/color functionality.
- **HTML/CSS design developer: Dominik** maintains the page structure, layout, visual design, responsive styling, and presentation.
- **Testing: Freak Knows**  tests features, checks edge cases, reports bugs, and verifies fixes.


## Current limitations

- The application runs in the browser and does not currently have a backend server, account system, or database.
- Sequence predictions are estimates based on a limited set of simple rules; they cannot establish a unique next term for every sequence.
- Audio playback and clipboard access depend on browser support and permissions.
- The π dataset must load successfully from the local server before Pi Explorer features can be used.


## Future ideas

Possible extensions include improved pattern detection, comparing multiple π segments, additional visualizations, sound mapping options, saved analysis history, and performance improvements for longer searches.


## Project status

This is a team learning and development project. Features may be refined, expanded, or changed as we test the application and learn new JavaScript techniques.