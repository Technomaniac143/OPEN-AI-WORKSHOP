# AFTERHOURS

AFTERHOURS is a four-page React festival site built with Vite. Lineup, dates, venue, schedule, ticket prices and checkout remain editable placeholders until confirmed.

## Run locally

```sh
npm install
npm run dev
```

Vite prints the local preview URL. To create static files, run `npm run build`; all four HTML entry pages and their assets are written to `dist/`.

## React Bits components

Installed from the official React Bits registry using JavaScript/CSS variants:

- Crystalized Ball: interactive Home hero focal point.
- Electric Logo: animated mark in the shared header.
- Soft Aurora: Schedule page atmosphere.
- Strands: interactive About illustration.
- Plasma Wave: Tickets page strip.

Component source is in `src/components/`. The components manage their own canvas lifecycle and visibility; the OGL components share the installed `ogl` dependency.

## Editable festival information

- Artist placeholders are in `featuredArtists` in `src/App.jsx`.
- Schedule placeholders are in `scheduleData` in `src/App.jsx`.
- Ticket tiers and inclusions are in `TicketsPage` in `src/App.jsx`.
- Date and location placeholders appear on Home, About and in the shared footer.
- Ticket buttons stay disabled until a genuine booking URL and confirmed ticket details are available.
