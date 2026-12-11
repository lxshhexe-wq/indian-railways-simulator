# IRX — Indian Railways Simulator

IRX is being developed as an original browser-based railway simulator. It is not a reskin or a collection of static train models.

## Current architecture

- `index.html`: Three.js scene, rendering, HUD and browser input integration.
- `src/core/TrainPhysics.js`: independent train-dynamics model (traction, braking, rolling resistance, aerodynamic drag, grade and speed cap).
- `src/routes/mangaluru.js`: route metadata and editable route geometry for the Mangaluru / Western Ghats-inspired starter route.

## Simulation layers planned

1. **Track graph:** track segments, nodes, switches, gradients, curvature, speed restrictions and signal blocks.
2. **Rolling stock:** locomotive and coach asset definitions, bogies, wheelsets, couplers, brake systems and consist spacing.
3. **Train dynamics:** traction curves, brake pipe propagation, train mass, resistance, gradients and speed limits.
4. **Railway operations:** signal aspects, block occupancy, points interlocking, station stopping and timetable events.
5. **World streaming:** route tiles, LOD, instancing, shadows and asset loading for browser performance.
6. **Scenarios:** free roam, scheduled passenger service, freight and shunting tasks.

## Current playable foundation

The browser prototype currently renders a Mangaluru-inspired green-ghat demo environment, a WAP-7-inspired locomotive, a six-coach LHB-inspired rake, a station scene, a siding, signals and cab/chase/overview camera modes. The coach models include body/window/door/roof/underframe detail and interior seat modules. The cab includes a starter control desk and instrument panels.

The physics core is deliberately a simplified first-pass model. The route is fictionalised and is not geographically surveyed. The current train assets are procedural Three.js meshes, not photogrammetric or CAD-grade models. Full MSTS-level route length, detailed locomotive systems, AI traffic, signalling interlocking and authentic cab operation remain future milestones.

## Development principle

Implement and test systems as separate layers. Do not describe a feature as complete until it is implemented and verified in the browser. Use original assets or assets with clear redistribution rights; do not copy proprietary assets or source from other simulators.
