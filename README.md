# Cosmic Games

Static landing page and game catalogue for **Cosmic Games** — seven free browser games.
Live site: <https://ecomsys.github.io/cosmic-games/>

> No build step and no dependencies. Run a local HTTP server at the repository root and open the page. Publish the `main` branch with GitHub Pages.

## Overview

The site is one page with a fixed header, a full-screen animated hero (canvas starfield, CSS stars/nebulae, ringed planet, animated counters), a game library, a Support section, and a footer.

The library is rendered by JavaScript from a single data file. Each card links to the game deployment on GitHub Pages. This repository holds only the landing page, not the games.

| Game | Categories | Mobile |
| --- | --- | --- |
| Cosmic Arkanoid | arcade | Desktop only |
| Cosmic Billiards | sports | Desktop only |
| Cosmic Chess | strategy | Mobile supported |
| Cosmic Draughts | strategy | Mobile supported |
| Cosmic Tetris | puzzle | Mobile supported |
| Cosmic Galaxy | arcade | Desktop only |
| Snake | arcade | Desktop only |

## Features

- **Dynamic catalogue** — cards are built from the `GAMES` array in `src/games.config.js`. Nothing about games is duplicated in HTML.
- **Search** — filters by game title in EN and RU at the same time, case-insensitive, combined with the active category. Search starts at 2 characters and applies after a 300 ms pause. A clear button appears while the field has text.
- **Category filter** — All Games, Arcade, Strategy, Sports, Puzzle, Action, Adventure. A category with no games is hidden. It appears again when a game lists it.
- **Mobile badge and desktop-only notice** — mobile-supported games show a green phone icon. Tapping a desktop-only game on a narrow (≤768px) or touch device opens a dialog instead of navigating.
- **Language routing by address** — the page works at `/`, `/en/`, and `/ru/`. The language comes from the address segment first, then the stored choice, then the browser language, then English. The query string never selects a language. Switching language updates the address with `pushState` (no reload), and Back/Forward restore the language. The choice is stored in `localStorage` under the shared Cosmic key `cosmic-universe-lang`.
- **Generated language copies** — `en/index.html` and `ru/index.html` are real static files for GitHub Pages. A script generates them from the root page (see below). Do not edit them by hand.
- **Game links carry the language** — every game link uses a language path segment: `https://ecomsys.github.io/<game>/en/` or `/ru/`. No `?lang=` is generated.
- **SEO per language** — title, meta description, canonical URL, `hreflang`, and Open Graph tags match the language of each copy.
- **Canvas starfield hero** — paused when the tab is hidden or the hero is off-screen. One static frame under `prefers-reduced-motion`.
- **Custom scrolling** — inertial wheel/trackpad scrolling for fine pointers, with a tween for anchor links. Touch and keyboard scrolling stay native.
- **Reduced motion** — counters, card entrances, starfield, hero dimming, and smooth scrolling respect `prefers-reduced-motion`.
- **Responsive** — 4 columns from 1360px, 3 columns at 769–1359px, 2 columns at ≤768px (including ≤380px phones).
- **Accessibility** — semantic landmarks, `:focus-visible` outlines, `aria-pressed` on toggles, localized `aria-label`s, lazy-loaded screenshots, and a `<noscript>` notice (the catalogue needs JavaScript).

The Support section has two cards: Donate (button disabled, "COMING SOON" — no donation URL yet) and Contact & Feedback (live `mailto:ecomsys@gmail.com` link).

## Project structure

```text
.
├── index.html                    # Root page (English defaults), source for the copies below
├── en/index.html                 # GENERATED language copy — do not edit by hand
├── ru/index.html                 # GENERATED language copy — do not edit by hand
├── styles.css                    # Single stylesheet
├── package.json                  # Two npm scripts only; no dependencies
├── dev.mjs                       # `npm run dev`: starts a Python HTTP server, opens the browser
├── scripts/
│   └── build-locales.mjs         # `npm run build:locales`: regenerates en/ and ru/ from index.html
├── src/
│   ├── main.js                   # Entry module: cards, search, filters, language, counters, hero dimming
│   ├── games.config.js           # GAMES + CATEGORIES + buildGameUrl() — sole source of game data
│   ├── i18n.js                   # TRANSLATIONS (en/ru), language detection, storage, URL helpers
│   ├── starfield.js              # Canvas starfield for the hero
│   ├── smooth-scroll.js          # Inertial scrolling + anchor tween (SmoothScroll class)
│   └── reduced-motion.js         # Shared prefers-reduced-motion query
└── public/
    ├── icons/                    # Favicons, apple-touch-icon, web manifest, logo
    └── images/games/             # Six WebP screenshots, 800×500, named after the game id
```

### How the language copies work

`scripts/build-locales.mjs` reads the root `index.html` and writes `en/index.html` and `ru/index.html`. It changes only head metadata (page language, title, description, canonical, hreflang, Open Graph) and rebases asset paths one level up (`styles.css` → `../styles.css`). Body text stays English in markup and is localized in the browser by `src/main.js`, exactly like the root page.

After every edit to the root `index.html`, run:

```bash
npm run build:locales
```

and commit the regenerated copies. Editing `styles.css` or `src/*.js` needs no regeneration — all three pages share them.

## Technologies

| Area | Implementation |
| --- | --- |
| Markup | Semantic HTML5 |
| Styling | Hand-written CSS, custom properties, `clamp()`, grid/flexbox |
| Logic | Vanilla JavaScript ES modules, relative imports |
| Animation | Canvas 2D, `requestAnimationFrame`, `IntersectionObserver`, CSS keyframes |
| Fonts | System stack only — no webfonts |
| Icons/images | Inline SVG, data-URI favicon fallback, local PNG/WebP files |

**Dependencies:** none. No framework, bundler, lockfile, or `node_modules`. `package.json` exists only to hold the two scripts above. The only outbound URLs are the six game links in `src/games.config.js` (plus `ecomsys.github.io/cosmic-games/` in canonical/OG tags).

Module graph:

```text
index.html ──► src/main.js ──► src/games.config.js
                           ──► src/i18n.js
                           ──► src/starfield.js ──► src/reduced-motion.js
                           ──► src/smooth-scroll.js
```

All imports are relative, so the site works under any base path. Screenshot paths in the config are root-relative; `main.js` resolves them against the project root derived from its own module URL, so images load correctly from `/en/` and `/ru/` too.

## Requirements

- A modern browser with JavaScript and ES modules.
- An HTTP server. `file://` does not work: browsers block ES-module imports on `file://` (empty game grid).
- Node.js only for `npm run dev` / `npm run build:locales`. Python 3 only for the local server in `dev.mjs` (or any other static server).

## Local development

From the repository root:

```bash
npm run dev                  # Node wrapper: Python server on port 8000, opens the browser
```

or directly:

```bash
python3 -m http.server 8000  # then open http://localhost:8000/
```

VS Code Live Server also works. There is nothing to install and no build step: edits to HTML/CSS/JS are served as-is (regenerate the locale copies after editing the root `index.html`, see above).

There are no tests and no linter in this project. Before publishing, open the page locally and check both languages, the search, all category filters, the desktop-only dialog, and a few card links.

## Configuration

All game data lives in **`src/games.config.js`** (`GAMES`). Each entry:

| Field | Type | Purpose |
| --- | --- | --- |
| `id` | string | Unique slug, e.g. `cosmic-chess`. Used as `data-slug`; keep stable. |
| `url` | string | Absolute URL of the deployed game. Keep the six shipped URLs unchanged. |
| `title` | `{ en, ru }` | Card title per language (English is the fallback). |
| `description` | `{ en, ru }` | Card description per language. |
| `badge` | `{ en, ru }` | Genre badge on the screenshot (`aria-hidden`). |
| `categories` | string[] | Filter categories: `arcade`, `strategy`, `sports`, `puzzle`, `action`, `adventure`. |
| `mobileSupported` | boolean | `true` shows the phone icon; `false` blocks opening on narrow/touch devices (dialog instead). |
| `image` | string | Screenshot path from the repository root, e.g. `public/images/games/cosmic-chess.webp`. |
| `alt` | `{ en, ru }` | Screenshot alt text per language. |

### Adding a game

1. Deploy the game and note its absolute URL.
2. Save an 800×500 WebP screenshot to `public/images/games/<id>.webp`.
3. Append one object to `GAMES` with all fields above, both languages everywhere.
4. Add the game to `GAME_LINK_LANG_MODES` in the same file with mode `'path'` (a game missing from the map falls back to a `?lang=` link — not the current scheme).
5. Update the hero counter `data-count="6"` in the root `index.html`, then run `npm run build:locales`.

No HTML or CSS changes are needed: the card appears under All Games, its categories, and search. Removing a game is the reverse (delete the object and the screenshot).

### Game links

`buildGameUrl(game, lang)` builds the outgoing link. For a `'path'` game it appends/replaces the language segment (`/en/`, `/ru/`), removes any `lang` query parameter, and preserves other query params and the hash. Only `en`/`ru` are accepted; anything else falls back to `en`. The configured URL is never mutated, so rebuilding on every switch and click is safe. Cards open in a new tab (`target="_blank"`, `rel="noopener"`); the "PLAY NOW" label is a non-interactive `<span>` inside the link.

## Localization

- Languages: `en` (default), `ru`. UI strings are in `TRANSLATIONS` in `src/i18n.js`, keyed by purpose (`nav.home`, `hero.lead`, …). A missing key falls back to English, then to the key itself.
- Detection priority: `/en/` or `/ru/` address segment → stored `cosmic-universe-lang` (legacy keys `cosmic-games-lang`, `cosmic-chess.lang` are read once and migrated) → browser language → English. A small inline script in each page applies the language before first paint.
- Switching updates `document.title`, the meta description, canonical/OG URLs, all `[data-i18n]` / `[data-i18n-label]` / `[data-i18n-placeholder]` elements, the switcher state, and every card (text and outgoing link) — no reload. It also pushes the new `/en/` or `/ru/` address into history.
- The search placeholder has its own `data-i18n-placeholder` handling.
- To edit a UI string: change the English default in the root `index.html`, the `en` entry, and the `ru` entry in `src/i18n.js`. If the string is `meta.title` or `meta.description`, change the same text in `LOCALES` in `scripts/build-locales.mjs` too, then run `npm run build:locales`.
- To add a language: add it to `SUPPORTED_LANGS` and `TRANSLATIONS` in `src/i18n.js`, to `GAME_LINK_LANGS` and every `GAMES` entry in `src/games.config.js`, a switcher button in `index.html`, and a `LOCALES` entry in `scripts/build-locales.mjs`; then regenerate.

## Deployment

GitHub Pages, served from a branch — no build, no workflow file:

1. Push to a public GitHub repository.
2. **Settings → Pages → Build and deployment → Source: Deploy from a branch.**
3. Branch `main`, folder `/ (root)`. Save.

The site appears at `https://<username>.github.io/<repository>/`. Every push to `main` republishes. Commit the generated `en/` and `ru/` copies together with the root `index.html` — GitHub Pages has no SPA fallback, so the physical files are what make `/en/` and `/ru/` work.

Vite/Actions are not needed: no dependencies, no preprocessing, native ES modules, ~105 KB of HTML/CSS/JS. Revisit only if dependencies or a real build step appear.

> Note: this folder is not a git repository yet. Initialize git (or push into an existing repository) before publishing.

## Maintenance

- **One source of truth:** game data only in `src/games.config.js`. Never copy it into HTML.
- **Keep the six shipped URLs unchanged** unless a deployment actually moves.
- **Keep EN/RU in sync** in `index.html`, `src/i18n.js`, and (for meta strings) `scripts/build-locales.mjs`. Regenerate locale copies after HTML edits.
- **Screenshots:** WebP, 800×500, under `public/images/games/`, named after the game `id`.
- **Donation button:** currently a disabled `<button>` with a "COMING SOON" badge in all three pages. When a real URL exists, replace it with the commented-out anchor pattern in `index.html` (`target="_blank" rel="noopener noreferrer"`, `data-i18n="donate.button"`), then regenerate.
- **Hero counters:** `data-count` in `index.html` (currently `06` games, `01` universe, `0` downloads) must match the catalogue.
- **Breakpoints** in `styles.css` are inclusive `max-width`: 1359px, 1024px, 768px, 640px, 380px, plus `max-height: 700px` and `prefers-reduced-motion`. The desktop-only dialog and mobile scroll rules use the same 768px boundary plus coarse pointers.
- **Sticky-cover fragility:** the hero-cover effect uses `position: sticky`. It breaks if an ancestor (other than `body`) gains `overflow: hidden`, a transform, or a filter. Read the notes in `styles.css` (`.hero-stage`, `.hero`) and `src/main.js` (hero dimming) before changing layout.
- **Search rules:** minimum 2 non-space characters, 300 ms debounce, matches EN and RU titles. Keep `SEARCH_MIN_LENGTH` / `SEARCH_DEBOUNCE_MS` in `src/main.js` in sync with this README if they change.

---

*Cosmic Games — hand-written HTML/CSS/JS, no dependencies, published with GitHub Pages.*
# cosmic-games
