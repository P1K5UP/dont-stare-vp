# Don't Stare v2 — Flask Arcade

The v1 game remains available at [dont-stare.html](./dont-stare.html). The v2 entry point is [index.html](./index.html).

## Architecture
- src/main.js — interface, input and session lifecycle.
- src/game.js — player state, objectives, inventory, entity simulation and snapshots.
- src/floor.js — data-driven floor layouts, props, hiding spots, lore and spawns.
- src/renderer.js — lightweight first-person raycaster and world sprites.
- src/network.js — PeerJS transport, host-authoritative messages, heartbeats and stale-peer cleanup.
- src/audio.js — gesture-unlocked Web Audio and synthesized placeholder cues.
- src/config.js — tuning values; src/assets.js — centralized custom media manifest.

## Run locally
Serve the repository root over HTTP (ES modules do not work reliably from file://):
```sh
python -m http.server 8080
```
Open http://localhost:8080. Multiplayer uses PeerJS signaling and browser peer-to-peer data channels. Run `npm test` and `npm run check` for floor and syntax smoke checks.

## Extending the game
Add a new floor entry to FLOORS in src/floor.js with its grid, spawns, lore and entity profile. Place supplied media in assets/custom and replace null entries in src/assets.js with relative URLs.

The entity has patrol, investigation, search and hunt states. Running and uncovered breathing create noise; sight and sound influence pursuit. Hiding breaks sight but may be checked if the entity becomes suspicious nearby. There is no combat. Flashlight exposure briefly stalls her but increases anger; doors can buy time and noise-makers redirect investigation. Reviving a dead teammate costs the rescuer a permanent leg injury.

## Browser audio and networking
Audio is created after a user gesture and resumed on pointer/keyboard gestures, visibility return and fullscreen changes. Chromium browsers can suspend AudioContext around fullscreen transitions; the director checks state and calls resume rather than assuming it remains running.

The room host owns the authoritative simulation. Heartbeats run every four seconds and a peer is only considered stale after a longer timeout. Disconnecting one peer does not tear down the lobby. PeerJS is suitable for a lightweight browser demo; a dedicated WebSocket authority is recommended for production scale.

## Controls
WASD move · Mouse look · Shift sprint · E interact/hide/scavenge/revive · F flashlight · Hold V cover mouth and mute mic · G noise-maker · Q ping · Esc pause. Enable the optional proximity mic in the lobby.
