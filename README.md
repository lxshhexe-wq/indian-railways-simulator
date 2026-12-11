# IRX — Indian Railways Simulator

A browser-based 3D railway simulator prototype built with React, Vite and Three.js.

## Run locally

1. Install [Node.js](https://nodejs.org/) (LTS).
2. Clone this repository:
   ```bash
   git clone https://github.com/lxshhexe-wq/indian-railways-simulator.git
   cd indian-railways-simulator
   ```
3. Install dependencies and start the development server:
   ```bash
   npm install
   npm run dev
   ```
4. Open the local URL printed by Vite (normally http://localhost:5173).

## Controls

- **W / Up Arrow:** increase throttle
- **S / Down Arrow:** decrease throttle
- **Space / X:** apply brake while held
- **C:** switch between cab and external camera
- **T:** toggle the demo siding

The on-screen controls can also be used with a mouse or touch screen.

## Current prototype

- Procedural WAP-7-inspired locomotive and two passenger coaches
- Demo track, turnout/siding, station, signal, trees and hills
- Cab and orbitable external camera views
- Throttle, brake, speed and distance indicators

## Important

This is an early visual/interaction prototype, not an accurate railway operations simulator. The train, track, signalling, physics and route are simplified procedural demonstrations. It is not affiliated with or endorsed by Indian Railways.

## Project structure

```
index.html
package.json
vite.config.js
src/
  main.jsx
  Simulator.jsx
  style.css
```
