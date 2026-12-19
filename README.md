# Chronicle — History Quiz

Chronicle is a lightweight, browser-based history quiz. Explore questions from ancient civilizations to modern history, learn from answer explanations, and track your progress over time.

**[Play the live quiz](https://naveensurendar-s.github.io/chronicle-history-quiz/)**

## Features

- 24 multiple-choice questions across four historical eras.
- **All history** rounds include 12 balanced questions, with three from each era.
- Choose an individual era for a focused six-question round.
- Instant feedback explains the correct answer after each response.
- Results summarize your score and accuracy by era, highlight missed answers, and suggest an area to review.
- Previous rounds are used to show progress and tailor recommendations.
- Quiz history is saved in your browser on this device using local storage.

## Topics

- Ancient Civilizations
- Medieval World
- Early Modern Era
- Revolutions & Modern History

## Run locally

No build step or package installation is required. Download or clone this repository, then open `index.html` in a browser. Alternatively, serve the folder with a static web server, for example:

```sh
python -m http.server 8000
```

Then visit [http://localhost:8000](http://localhost:8000).

## Project files

- `index.html` — app page and metadata.
- `styles.css` — responsive layout and visual styling.
- `app.js` — question bank, quiz flow, scoring, and saved progress.

## Deployment

The site is published with GitHub Pages from the `main` branch and repository root. Changes pushed to that source are automatically deployed.

## Built with

HTML, CSS, and vanilla JavaScript. No application dependencies are required.
