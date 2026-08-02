# Reel Index — Movie Explorer

A movie browsing interface built with **HTML5, CSS3 and vanilla JavaScript**. No frameworks, no build step, no dependencies — open `index.html` and it runs.

Live search, genre filters, persistent favourites, a dark/light theme and a details modal, wrapped in a design borrowed from cinema tickets rather than from the usual streaming-app template.

---

## Overview

Reel Index is a front-end portfolio project. The goal was to build something that *looks* like a commercial product while keeping the code plain enough to read top to bottom: three files, ~700 lines of JavaScript and CSS combined, every section commented.

The catalogue holds 12 films. All of them are fictional and every poster is an SVG generated in code — so the project has no third-party image dependencies, no API keys, and nothing that breaks when an external host goes down.

**Design note:** the interface is held together by one repeated idea — a torn cinema ticket. The perforated tear line and punched notches appear in the hero, and again as the divider inside the details modal. Everything else stays quiet so that detail carries the identity.

---

## Features

**Browsing**
- Live search across title, director, genre and year — results update on every keystroke
- Genre filters: All, Action, Sci-Fi, Drama, Comedy, Animation, Thriller
- Filters combine: search + genre + favourites narrow the list together
- Live result count and a written empty state that explains what to do next

**Favourites**
- Heart button on every poster, with an active state
- Saved to `localStorage` — still there after a refresh
- A favourites-only filter with a running count in the header

**Theme**
- Dark and light themes driven entirely by CSS custom properties
- Follows the operating system preference on a first visit, then remembers the choice
- The colour change is animated only while switching, so nothing else on the page is slowed by a permanent transition

**Details modal**
- Poster, title, genre, year, runtime, director, IMDb rating and synopsis
- Closes on `Esc`, on a click outside, or via the close button
- Blurred backdrop, scale-in animation, focus trapped inside the dialog and returned to the trigger on close

**Motion**
- Countdown loading screen, page fade-in
- Cards fade up in sequence, sections reveal on scroll (`IntersectionObserver`)
- Card lift on hover, poster zoom, gradient button glow, ripple on click
- Smooth scrolling, animated theme transition, modal scale
- All of it disabled under `prefers-reduced-motion`

**Responsive**
- Fluid grid from a single mobile column up to six on a wide desktop
- Filter chips scroll horizontally on small screens instead of stacking into a wall
- Modal reflows from a two-column ticket to a stacked sheet

---

## Screenshots

| Hero — dark | Catalogue — dark |
| --- | --- |
| ![Hero, dark theme](assets/screenshots/hero-dark.jpg) | ![Movie grid, dark theme](assets/screenshots/grid-dark.jpg) |

| Hero — light | Details modal |
| --- | --- |
| ![Hero, light theme](assets/screenshots/hero-light.jpg) | ![Details modal](assets/screenshots/modal.jpg) |

<p align="center">
  <img src="assets/screenshots/mobile.jpg" width="320" alt="Mobile layout" />
</p>

---

## Technologies

| Layer | Choice | Why |
| --- | --- | --- |
| Markup | HTML5, semantic landmarks, ARIA | Screen-reader friendly without extra tooling |
| Styling | CSS3 — custom properties, Grid, Flexbox, `backdrop-filter` | Theming is a single attribute swap on `<html>` |
| Behaviour | Vanilla JavaScript (ES2021) | No framework needed at this size |
| Storage | `localStorage` with an in-memory fallback | Favourites and theme survive a refresh, and the app still works where storage is blocked |
| Type | Poppins + IBM Plex Mono (Google Fonts) | Poppins carries the display, mono carries the ticket data |
| Art | Hand-written SVG posters | Zero external requests, zero licensing questions |

---

## Folder structure

```
movie-explorer/
├── index.html              # Markup: loader, nav, hero, browse section, footer, modal
├── style.css               # 14 commented sections, tokens first
├── script.js               # 12 commented sections, data first
├── README.md
├── specification.md
└── assets/
    ├── images/             # 12 SVG posters
    └── screenshots/        # README images
```

---

## Installation

No package manager, no build.

```bash
git clone https://github.com/<your-username>/movie-explorer.git
cd movie-explorer
```

Then open `index.html` in a browser.

For a local server (recommended — some browsers restrict `localStorage` on `file://`):

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

---

## Usage

| Action | How |
| --- | --- |
| Search | Type in the search field; results filter instantly |
| Filter by genre | Tap a genre chip; tap **All** to reset |
| Save a favourite | Tap the heart on a poster |
| See only favourites | Tap the **♥ Favourites** chip |
| Open details | Tap **View details** on a card |
| Close details | `Esc`, the ✕, or click the backdrop |
| Switch theme | The toggle in the top right |
| Clear everything | **Clear all filters** in the empty state |

---

## Deployment (GitHub Pages)

1. Push the project to a GitHub repository.
2. Open **Settings → Pages**.
3. Under **Source**, choose **Deploy from a branch**.
4. Select branch `main` and folder `/ (root)`, then **Save**.
5. The site goes live at `https://<your-username>.github.io/movie-explorer/` in a minute or two.

Because there is no build step, whatever is on the branch is what gets served.

---

## Future improvements

- Replace the local array with the TMDB API — every function already reads from a single `MOVIES` source, so only the data layer changes
- Sort controls: rating, year, runtime, title
- Multi-select genres instead of one at a time
- Keyboard navigation across the grid (arrow keys between cards)
- URL state, so a filtered view can be shared as a link
- A watchlist separate from favourites, with a watched/unwatched flag
- Skeleton cards while data loads, once data is fetched rather than local

---

## Author

**Abdelaziz Ali Al-Souqi**
Computer Science — College of Electronic Technology, Tripoli

---

## License

MIT. Use it, change it, put it in your own portfolio.

```
MIT License — Copyright (c) 2026 Abdelaziz Ali Al-Souqi

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```
