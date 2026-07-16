# DRAFT! — Two-Minute Draft Games

A polished static game hub inspired by the constrained team-building loop of 82-0 and League Quest.

## Included games

### Crisis Draft

Recruit five Marvel/DC characters, use three limited redraws, and survive a seven-issue multiverse crisis.

### Drop Five

Choose a Fortnite outfit, back bling, pickaxe, glider, and emote from three options per round, then take the completed locker through a five-zone storm run.

## Features

- Live Marvel and DC character data, portraits, and power stats
- Story, Heroic, and Legendary difficulty modes
- Five-character drafting with redraws and team editing
- Team rating and cross-publisher synergy bonuses
- Seven-issue campaign with persistent HP and escalating threats
- Local high scores, lightweight sound effects, and responsive mobile layout
- Offline fallback roster when the live dataset is unavailable

## Run locally

Because the app requests live data, serve the folder over HTTP instead of opening `index.html` directly:

Double-click `start.command`, or run:

```bash
./start.command
```

Then open `http://localhost:4173`. The launcher always serves the correct project directory, regardless of the Terminal's current folder.

## Deploy to Vercel

This is a static site. It does not need a framework preset, build command, output directory, environment variable, or backend service.

### Vercel dashboard

1. Push this folder to a GitHub repository.
2. In Vercel, choose **Add New → Project** and import the repository.
3. Leave **Framework Preset** set to **Other**.
4. Leave **Build Command** and **Output Directory** empty.
5. Keep the repository root as the **Root Directory**.
6. Select **Deploy**.

### Vercel CLI

From this folder, run:

```sh
npx vercel
```

Accept the detected defaults. For the production release, run:

```sh
npx vercel --prod
```

The included `vercel.json` enables clean URLs, adds security headers, and configures short CDN caching for the local game databases and code.

### Post-deploy smoke test

Open these routes on the deployed domain:

- `/`
- `/drop-five`
- `/march-madness`
- `/college-football`

Then complete one first-round draft choice in each game and verify that restart returns to the opening screen.

Crisis Draft uses the free, keyless [SuperHero API dataset](https://github.com/akabab/superhero-api). Drop Five uses a lightweight local cache generated from the open [Fortnite-API](https://fortnite-api.com/) cosmetics endpoint so the browser does not need to download its roughly 15 MB full catalog on every visit. Both games include offline-safe behavior.
