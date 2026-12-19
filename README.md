# OPEN ROAD — Real Car Simulator (Web)

A browser-playable 3D driving game built with Three.js. It is a playable first milestone with a procedural Indian-inspired road environment, three selectable cars, a custom arcade-simulation vehicle controller, cockpit/hood/chase/front/free cameras, traffic, desktop and touch controls, time-of-day/weather/graphics settings, and browser save data.

## Requirements
- Node.js 18+ (20+ recommended)
- npm
- A modern browser with WebGL support (Chrome, Edge, Firefox, Safari)

## Run locally
```bash
npm install
npm run dev
```
Open the local URL printed by Vite (normally http://localhost:5173).

## Production build
```bash
npm run build
npm run preview
```
The production site is generated in `dist/`. Three.js is fetched from jsDelivr at runtime, so the first launch requires an internet connection. Upload the contents of `dist/` to any static web host (Netlify, Vercel, GitHub Pages with the correct base path, Cloudflare Pages, or your own web server).

## Controls
| Action | Keyboard |
|---|---|
| Accelerate | W / ↑ |
| Brake / reverse | S / ↓ |
| Steer | A / D or ← / → |
| Handbrake | Space |
| Camera | C |
| Gear selection | E |
| Horn | H |
| Headlights | L |
| Pause | Escape |

Touch devices get on-screen steering, brake, throttle, handbrake, camera and horn controls.

## Current implementation notes
- The world and vehicles are generated procedurally at runtime; no third-party model/audio assets are bundled.
- Vehicle handling is a custom lightweight dynamics model tuned for browser play. It is not a validated tire/suspension simulation and does not use Rapier yet.
- Traffic is ambient moving traffic on the main road, not a complete lane graph, signal, intersection or collision-avoidance AI system.
- Weather and time-of-day currently change atmosphere/fog/lighting; there is no physically simulated rain or wet-road shader yet.
- Parking, mission and challenge systems, full interior instrumentation, sound design, true traffic rules, and offline PWA caching are not yet implemented.
- The game uses a generated world, so its layout is a compact prototype map rather than a large authored open world.

This is an honest playable foundation, not a claim of a finished AAA simulator. The project is modular and can be extended system by system.
