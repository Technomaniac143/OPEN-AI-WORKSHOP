# AFTERHOURS

An immersive night music festival website: a weekend of three nights, three stages and twenty-one artists, built around one visual sign, the eighth note and its beamed pair.

Four pages, built with React and Vite:

| Page | What's on it |
| --- | --- |
| **Lineup** (`index.html`) | Animated hero with a live countdown to doors, a festival-poster lineup you can filter by night, the three stages and a weekend overview |
| **Schedule** (`schedule.html`) | Timetable per night and stage with live / up next / finished states, a "preview Saturday 23:40" switch, and upcoming weekends |
| **Tickets** (`tickets.html`) | Three passes with quantity pickers, a running order total, one clear Buy button, and an FAQ |
| **About** (`about.html`) | Scroll-lit manifesto, the weekend in numbers, the story of the note mark, values and practical info |

## Run locally

```sh
npm install
npm run dev
```

Vite prints the local address. `npm run build` writes all four pages to `dist/`, and `npm run preview` serves that build.

## Design

- **Palette:** ink black, neon magenta `#ff2f87`, electric violet `#9b5cff`, and acid lime `#d3ff3f` kept for the buy buttons only.
- **Type:** Barlow Condensed for display, DM Mono for labels, Manrope for body text.
- **The sign:** `src/components/notes/` draws the quaver and the beamed notes as SVG. They trace themselves in, swing and hop on the beat, drift through the hero, mark separators in the lineup, and burst out of every click.
- **Animated typography:** `src/components/type/` holds split-letter reveals (letters hop when hovered), a rotating word, scramble-on-hover names, marquees, words that light up as you scroll, count-ups and the countdown.
- **React Bits effects:** Electric Logo (header mark), Crystalized Ball (hero), Soft Aurora (schedule), Plasma Wave (tickets) and Strands (about). Each is wrapped so a device without WebGL simply skips it.
- **Motion and access:** every animation turns off with the system's reduced-motion setting; pages are responsive down to small phones, with a full-screen menu and a sticky order total on mobile.

## Editing the content

All festival content lives in `src/data.js`. **The artists, dates, venue and prices there are placeholders.**

- `FESTIVAL`: dates, doors time (drives the countdown), venue and `checkoutUrl`.
- `LINEUP` and `SCHEDULE`: artists per night and their set times.
- `TICKETS` and `FAQ`: passes, prices and answers.
- `UPCOMING`: the next weekends shown on the schedule page.

### Checkout

The Buy button opens `FESTIVAL.checkoutUrl` in a new tab. While it is empty, the site shows a preview summary of the order and takes no payment. Paste your ticketing provider's link there when sales open.
