![Calculator by MALZ OFFICIAL](assets/banner.svg)

# Calculator

A keyboard-friendly calculator with reusable history.

[Open live demo](https://malzofficially-png.github.io/malz-calculator/) · [Mobile screenshot](https://malzofficially-png.github.io/malz-calculator/screenshots/mobile.png) · [Build status](https://github.com/malzofficially-png/malz-calculator/actions)

![Desktop screenshot from Chrome](https://malzofficially-png.github.io/malz-calculator/screenshots/desktop.png)

## Features

- Enter numbers using the keypad or keyboard.
- Use ± before a number to start a negative operand. Changing sign keeps any typed decimal places.
- Press Enter to evaluate, Esc to reset or Backspace to correct a digit.
- Switch between light and dark themes. The browser remembers your choice.
- Use the same tool on a phone, tablet or desktop.

## Tech stack

HTML, CSS and JavaScript with decimal arithmetic and localStorage. No build step is required.

## Installation

```sh
git clone https://github.com/malzofficially-png/malz-calculator.git
cd malz-calculator
python3 -m http.server 8000
```

Open [localhost](http://localhost:8000/) in a modern browser.

## Usage

Enter numbers using the keypad or keyboard. Press Enter to evaluate, Esc to reset or Backspace to correct a digit. Select a saved result to reuse it. The last 30 results stay in this browser. Operations run left to right and percent divides the current entry by 100.
- Use ± before a number to start a negative operand. Changing sign keeps any typed decimal places.

## Folder structure

| Path | Purpose |
| --- | --- |
| `index.html` | Accessible markup, search and social metadata |
| `css/` | Color themes, motion and responsive layout |
| `js/` | Interactions and application logic |
| `assets/` | Original SVG artwork, icon and banner |
| `tests/` | Node.js unit tests and Playwright browser checks |
| `.github/workflows/` | Tests and GitHub Pages deployment |
| `screenshots/` | Generated during deployment by headless Chrome |

## Tests and deployment

Run the unit tests with `node --test tests/*.test.cjs`. They use only Node.js.

Install Node.js 22 and Google Chrome. From the project root, run

```sh
npm install --no-save --ignore-scripts playwright-core@1.55.0
CHROME=$(command -v google-chrome) node tests/browser.cjs
```

Set `CHROME` to the local browser executable if it is installed elsewhere. The workflow checks four viewport widths and both themes. On a successful push to `main`, it deploys the app and screenshots to GitHub Pages with the source set to GitHub Actions.

## License and author

[MIT](LICENSE) · [MALZ OFFICIAL](https://github.com/malzofficially-png).
