# POWERPLAY — 30-Day Protocol

A single-page, offline-capable web app that runs a 28-day cricket performance
protocol: strip trunk fat, keep muscle, and build hitting power and bowling pace.
Tracks daily session completion, body weight, and an adaptive coach that retunes
the plan based on your actual rate of loss.

## Stack

- **Vite** (vanilla JS, no framework) — tiny, fast bundle
- Plain CSS, system + Google fonts (Anton / Inter / JetBrains Mono)
- Client-side persistence via `localStorage` (falls back to in-memory)

## Project layout

```
index.html            App shell + static markup for all four views
src/
  main.js             Entry: rendering, events, init
  state.js            STATE + derived computations (dates, progress, coach)
  data.js             Program data (28-day rotation) + constants
  storage.js          Robust get/set (window.storage → localStorage → memory)
  styles.css          All styles
public/
  favicon.svg
  manifest.webmanifest
```

## Develop

```bash
npm install
npm run dev      # local dev server
npm run build    # production build → dist/
npm run preview  # preview the production build
```

## Deploy

Hosted on Vercel (Vite preset). Pushing to the connected GitHub repo triggers a
deploy; the production build command is `npm run build` with output in `dist/`.
