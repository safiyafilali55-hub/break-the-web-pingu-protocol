# BREAK THE WEB — Pingu Protocol

> **Le web est cassé. Réparons-le à coups de pixels.**

A browser arcade game made for **Nuit de l'Info 2026**. Guide Pingu through three increasingly chaotic stages, clear corrupted page components, collect power-ups, and take down **THE BIG BUG**.

The central idea is part of the gameplay: the targets are real HTML elements in the page. Bricks, the paddle, the ball, effects, and the interface are built and animated with browser technologies rather than drawn on a game canvas.

## Contents

- [Play online](#play-online)
- [Game features](#game-features)
- [How to play](#how-to-play)
- [Controls](#controls)
- [Getting started](#getting-started)
- [Production build](#production-build)
- [Run with Docker](#run-with-docker)
- [Deploy to GitHub Pages](#deploy-to-github-pages)
- [Technology and architecture](#technology-and-architecture)
- [Project structure](#project-structure)
- [Credits and project notes](#credits-and-project-notes)

## Play online

- **Static demo:** [break-the-web-pingu-static.onrender.com](https://break-the-web-pingu-static.onrender.com)
- **Docker-hosted demo:** [break-the-web-pingu-protocol-safiya.onrender.com](https://break-the-web-pingu-protocol-safiya.onrender.com)

The static demo is the simplest link to share. The Docker-hosted service runs the same game in the production Nginx container and may take a short time to wake after inactivity, depending on its hosting plan.

## Game features

### A complete arcade mission

- **Four connected screens:** an illustrated mission landing page, a short controls briefing, the live game arena, and a results screen.
- **Three stages:**
  1. **CACHE CORRUPT** — the first wave of damaged page components.
  2. **POP-UP PANDEMONIUM** — a denser layout with moving targets, unknown components, and a central obstacle that can be cleared with a hit.
  3. **THE BIG BUG** — a moving boss with its own health bar and attacks aimed at the player.
- **Three lives:** missing the ball costs a life. The mission ends when all lives are gone; clear the boss to win.
- **Restart and replay:** restart from the in-game HUD or play again from the results screen.
- **Pause and resume:** pause from the HUD or with `Escape`. The game also pauses automatically when its browser tab becomes hidden.

### HTML components as targets

The first two stages turn familiar web elements into bricks: buttons, navigation, forms, images, ads, cookie notices, links, and 404 errors. Special bricks add variety to each run:

- **Armored DOM** bricks take more than one hit.
- **Explosive** bricks can clear nearby targets.
- **Regenerating** bricks may recover after being broken.
- **Bonus** bricks drop a multi-ball power-up.
- **Virus** bricks trigger a glitch effect when neutralized.
- **Moving and unknown** bricks appear in the second stage.

### Collectible power-ups

Power-ups fall into the arena after some targets are destroyed. Catch them with Pingu's platform to activate their effects.

| Power-up | Effect |
| --- | --- |
| **Multi-ball** | Adds another ball to the arena. |
| **Laser** | Fires shots from the platform for a limited time. |
| **Expand** | Widens the platform temporarily, making returns easier. |
| **Shield** | Protects the platform from the boss's attack for a short time. |
| **Slow** | Temporarily slows the balls to give you more time to react. |

### Score, feedback, and sound

- **Score and combo tracking:** hits add points, consecutive hits raise the combo, and the HUD shows the current score and multiplier.
- **End-of-mission summary:** see the final score, components destroyed, and best combo after a win or loss.
- **Arcade feedback:** hit flashes, floating point values, particles, screen shake, glitch effects, stage banners, and short notifications make game events visible.
- **Procedural audio:** synthesized hit, brick, bonus, and life-loss sounds plus a simple looping arcade motif are generated with the Web Audio API. Use either sound button in the header or game HUD to toggle sound.
- **Original CSS Pingu illustration:** the character art is constructed from styled HTML elements; no sprite sheet is required.

### Responsive and considerate interface

- Layouts adapt for desktop, tablet, and narrow mobile screens.
- The paddle can be controlled with keyboard input, mouse movement, or touch movement.
- Visible focus styles support keyboard navigation, important game updates use live regions, and the interface honors the system's reduced-motion preference.
- The game is client-side and does not require an account or game server.

## How to play

1. Choose **LANCER LA MISSION** or **COMMENT JOUER** on the landing screen.
2. Read the briefing and select **COMPRIS — J'Y VAIS**.
3. Move Pingu's platform beneath the ball. Press `Space` or use the on-screen **LANCER** button to serve.
4. Keep the ball in play and hit the HTML component bricks. Catch falling power-ups for an advantage.
5. Clear each stage, then hit **THE BIG BUG** until its health bar is empty.
6. Review the results and select **REJOUER LA MISSION** for a fresh run.

## Controls

| Action | Control |
| --- | --- |
| Move the platform | `←` / `→`, `A` / `D`, mouse movement, or touch movement in the arena |
| Serve, continue, or relaunch | `Space` while the game is active, or the on-screen action button |
| Pause or resume | `Escape`, the **PAUSE** HUD button, or the dialog's **REPRENDRE** button |
| Restart the current mission | **RESTART** in the game HUD |
| Toggle sound | **♫ SON ON/OFF** in the header or game footer |

## Getting started

### Requirements

- Node.js **22.12 or later**
- npm (included with Node.js)

### Install and run the development server

From the project directory, run:

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite, usually [http://localhost:5173](http://localhost:5173). The project uses JavaScript modules and React, so opening `index.html` directly with a `file://` URL will not start the app.

### Run the built game on macOS

After creating a production build, double-click `PLAY.command`. It serves the contents of `dist/` locally and opens the game in a browser. Close its Terminal window to stop the server.

## Production build

Create the optimized static site:

```sh
npm run build
```

Vite writes the deployable site to `dist/`. Preview that production output locally with:

```sh
npm run preview
```

The project uses a relative asset base so the generated site can be hosted at a domain root or under a repository subpath.

## Run with Docker

Install Docker Desktop or another Docker Compose implementation, then build and start the service:

```sh
docker compose up --build -d
```

Open [http://localhost:8080](http://localhost:8080). The included Compose configuration binds the port to `127.0.0.1`, so the service is available on the local machine only by default.

Stop the service with:

```sh
docker compose down
```

The Docker image uses a multi-stage build: Node builds the React app, then an unprivileged Nginx image serves only the static output. Nginx includes a container health check, SPA route fallback, security headers, and long-lived caching for fingerprinted assets. To make the container public on your own server, put it behind a reverse proxy that provides HTTPS and forwards traffic to port `8080`.

## Deploy to GitHub Pages

Publish the generated `dist/` directory. A GitHub Actions Pages workflow can install the locked dependencies, run `npm run build`, then upload `dist/` as the Pages artifact. The relative Vite base path supports deployment from a repository subpath.

For a container platform, build and run the included `Dockerfile`; the container listens on port `8080`.

## Technology and architecture

- **React 19** renders the page shell, mission screens, HUD, dialogs, and reusable interface components.
- **Vite 8** runs the local development server and creates the production bundle.
- **Vanilla JavaScript** handles the game loop, collision checks, keyboard/pointer/touch input, levels, power-ups, and boss behavior.
- **HTML and CSS** form the playfield and its components. The targets remain inspectable DOM nodes rather than canvas pixels.
- **Web Audio API** synthesizes sound effects and background notes in the browser after player interaction.
- **Nginx** serves the static production site in the Docker image.

React owns the screen-level interface, while the game engine updates the arena elements directly for responsive real-time motion. There is no game API or server-side score storage in this project.

## Project structure

```text
.
├── assets/images/       # Favicon
├── css/                 # Base visual system, game layout, and polish
├── docker/              # Nginx configuration for the container
├── js/
│   ├── audio.js         # Procedural sound and music
│   ├── effects.js       # Particles, score callouts, shakes, and notices
│   ├── game.js          # Game loop, collisions, controls, and progression
│   ├── levels.js        # Stage and component definitions
│   └── ui.js            # Bridge between the game engine and React screens
├── src/main.jsx         # React application and screen components
├── Dockerfile           # Multi-stage production container build
├── compose.yaml         # Local Docker Compose service
├── index.html           # HTML entry point and page metadata
├── PLAY.command         # macOS helper for serving the built site
└── vite.config.js       # Vite build configuration
```

`dist/` is generated by `npm run build` and is intentionally excluded from source control.

## Credits and project notes

- No external image or audio files are bundled. Typography uses Google Fonts (**Space Grotesk** and **DM Mono**) with system fallbacks; synthesized audio is created in the browser.
- Pingu is an original CSS illustration and is **not represented as the official KPS mascot**.
- This source package does not claim official hosting or integration with the Nuit de l'Info challenge platform. Follow the official event instructions for submission requirements.
- See [PRESENTATION_FR.md](PRESENTATION_FR.md) for the French five-minute pitch, live demo plan, and judge Q&A.
