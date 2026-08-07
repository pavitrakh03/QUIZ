# The Big Brain Battle: Handloom Edition

An interactive, single-page MCQ quiz built for **National Handloom Day (7 August)** —
30 questions on India's handloom heritage, weaving techniques, regional textiles, and
the artisans behind them. Built as a static site: no server, no build step, no
dependencies to install.

**Signature feature — the Loom Tracker:** a strip of 30 small cells, one per question,
that fills in as you play — turmeric gold for a correct answer, madder red for a
miss — nodding to the punch-card logic of the Jacquard loom. Your finished tracker
becomes a one-of-a-kind pattern on the results screen.

## Features

- 30 questions, sourced from the provided question bank, each with a short "Weaver's
  Note" explaining the answer
- Questions **and** answer options shuffle on every playthrough, so repeat plays stay fresh
- Two modes: **Battle** (20-second timer per question) and **Practice** (untimed)
- Score, accuracy, best streak, and time tracked live
- A local, on-device **leaderboard** (great for a classroom projector — no account or
  internet service required, and nothing leaves the browser)
- Keyboard play: press `1–4` or `A–D` to answer, `Enter` to continue
- Accessible: semantic HTML, visible focus states, `aria-live` announcements,
  and `prefers-reduced-motion` respected
- Fully responsive, down to small phones

## Quick start

1. Download or clone this project.
2. Open `index.html` in any modern browser. That's it — no install, no build.

> The "Copy Result" button uses the clipboard API, which some browsers restrict when
> a page is opened directly from disk (`file://`). It works everywhere once the site
> is served over `http(s)` — including GitHub Pages (below) — so don't worry about it
> for local double-click testing.

## Deploy it on GitHub Pages (free hosting)

1. Create a new repository on GitHub (e.g. `big-brain-battle-handloom`).
2. Push this project's contents to the repository's `main` branch:
   ```bash
   git init
   git add .
   git commit -m "Handloom Day quiz"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```
3. On GitHub, go to **Settings → Pages**.
4. Under **Build and deployment**, set **Source** to "Deploy from a branch," pick
   **main** and the **/ (root)** folder, then **Save**.
5. GitHub will publish the site at `https://<your-username>.github.io/<your-repo>/`
   within a minute or two. Share that link with your class or event.

## Project structure

```
handloom-big-brain-battle/
├── index.html          → page structure, all four screens (start/quiz/result/leaderboard)
├── css/
│   └── style.css       → design tokens + all styling
├── js/
│   ├── questions.js     → the question bank (edit this to change content)
│   └── script.js        → quiz logic, timer, scoring, leaderboard
└── README.md
```

## Editing the questions

Open `js/questions.js`. Each question is one object:

```js
{
  q: "Question text?",
  options: ["Choice A", "Choice B", "Choice C", "Choice D"],
  correct: 2,   // zero-based index into options — 2 means "Choice C" is right
  note: "One or two sentences shown after the player answers."
}
```

- Add a question: copy a block into the array and edit the four fields.
- Remove a question: delete its block.
- The Loom Tracker automatically resizes to match however many questions are in the
  array — no other file needs to change.

## Customizing the look

Everything visual is driven by CSS variables at the top of `css/style.css`:

```css
:root {
  --khadi: #F3EAD9;     /* background */
  --indigo: #22405F;    /* primary ink / accent */
  --madder: #B5442E;    /* "incorrect" color */
  --turmeric: #D9A438;  /* "correct" color, primary accent */
  --maroon: #6E1F2E;    /* secondary accent */
}
```

Change the timer length by editing `TIME_PER_Q` near the top of `js/script.js`
(default: 20 seconds).

## Resetting the leaderboard between sessions

Scores are stored in the browser's `localStorage`, scoped to the device and browser
they were played on — nothing is sent anywhere. To reset between classes or events,
either use the **Clear Leaderboard** button on the Leaderboard screen, or open the
browser's dev tools and clear site data for the page.

## License

Free to use, adapt, and share for educational and non-commercial purposes.
