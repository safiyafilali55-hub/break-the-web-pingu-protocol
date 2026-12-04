# BREAK THE WEB — Pingu Protocol

**Le web est cassé. Réparons-le à coups de pixels.** A polished, responsive arcade game for Nuit de l'Info 2026. Its React interface frames a custom physics game in which the targets are real HTML nodes. The game deliberately keeps bricks in the DOM rather than drawing them on a canvas.

## Run it

Install Node.js 22.12+ and npm, then from this folder:

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`). The development server is required because the project now uses React modules; opening `index.html` as a `file://` page will not run the app.

Create the deployable static build with `npm run build`. To check the production build locally, run `npm run preview`.

To play the included production build without using a terminal, double-click `PLAY.command`. It serves `dist/` on your Mac and opens the game in your browser. Close the Terminal window to stop the local server.

## Run with Docker

Install Docker Desktop, then run:

```sh
docker compose up --build -d
```

Open [http://localhost:8080](http://localhost:8080). The container builds the React app, serves the optimized static site from an unprivileged Nginx image, and binds to localhost by default. Stop it with `docker compose down`.

To expose it through a server, terminate TLS at a reverse proxy and proxy to the container's port 8080. The included Compose file intentionally keeps the port on loopback for local use.

## Controls

- Left/right arrows or A/D: move Pingu
- Mouse or touch drag: move the platform
- Space or click: launch or continue
- Escape: pause or resume
- Sound controls in the header and HUD: mute or enable synthesized arcade ambience

## Game design

Three zones escalate from a corrupted cache to pop-up pandemonium and THE BIG BUG. DOM components include armor, explosive and regenerating nodes, bonus bricks, and viruses. Drops grant multi-ball, laser, platform expansion, shield, and slow motion. Combos reward clean streaks. The boss moves, tracks health, and attacks.

Pingu is an original CSS illustration. It is **not represented as the official KPS mascot**.

## Project structure

- `src/main.jsx`: React application and reusable screen components
- `js/game.js`: collision, controls, progression, power-ups, and boss
- `js/levels.js`: level definitions and component patterns
- `js/ui.js`: bridge between game state and the React screen shell
- `js/effects.js`: DOM particles, score callouts, and notifications
- `js/audio.js`: optional Web Audio effects and music
- `css/`: visual system, responsive layout, and game effects
- `dist/`: generated production site (created by `npm run build`)
- `PLAY.command`: opens the built production game through a local-only server on macOS

## Deploy to GitHub Pages

Build the site and publish the generated `dist/` folder. With GitHub Pages, the recommended option is a Pages GitHub Actions workflow that runs `npm ci`, `npm run build`, then uploads `dist/` as the Pages artifact. Vite uses a relative base path, so the build works from a repository subpath.

No hosting or national challenge integration is claimed by this source package. Follow the official Nuit de l'Info instructions when available.

## Credits

No external image or sound assets are used. Google Fonts (Space Grotesk and DM Mono) enhance the typography, with system fallbacks if unavailable. Audio is generated with Web Audio after player interaction.

See [PRESENTATION_FR.md](PRESENTATION_FR.md) for the five-minute French pitch, live demo plan, and judge Q&A.
