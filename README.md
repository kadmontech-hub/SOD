# SØD Ecosystem — Functional MVP

A dependency-free full-stack MVP of the SØD immersive web application. It includes a Node.js API, persistent reflections, a progressive web app shell, immersive Canvas hub, DOM fallback, onboarding, seven universes, scripted dialogue adapter, 14-day Journey, library, Semillas, all 165 Elementos 33 pieces, collection, profile, settings, privacy and a local admin surface.

## Run

Requirements: Node.js 20 or newer.

```bash
# Optional: cp .env.example .env
npm start
```

Open `http://127.0.0.1:4173`.

No `npm install` is required because this first executable version uses only browser APIs and Node core modules.

## Commands

```bash
npm start   # production-like local server
npm run dev # watch server changes
npm run check
npm test
```

## What is real in this MVP

- SPA routing with direct-route server fallback.
- PWA manifest, service worker and offline shell.
- Node API with JSON persistence, validation, security headers and in-memory rate limiting.
- Reflection create/read/update/delete.
- Immersive Canvas hub with drag, touch, keyboard, hotspots, reactive orb and opt-in device orientation.
- Accessible DOM equivalent for every hub destination.
- Adaptive scene density based on quality preference and device signals.
- Generative Web Audio ambience that only starts after consent/user interaction.
- Scripted SØD dialogue with a replaceable API adapter and simulated streaming UI.
- Complete route set and functional local application state.
- 5 × 33 Elementos data generated from the canonical hierarchy.

## Explicit simulations/placeholders

- Authentication is local UI state, not production identity.
- SØD dialogue uses scripted responses, not an LLM.
- The immersive environment is a custom Canvas scene, not the final 360 panorama/Three.js scene.
- Elementos artwork, contracts, wallet, marketplace and ownership are not invented.
- Admin is local and not protected by production RBAC.
- Analytics are intentionally absent in this privacy-first MVP.

See `docs/ARCHITECTURE.md`, `docs/ASSET_PIPELINE.md` and `docs/ASSUMPTIONS.md`.
