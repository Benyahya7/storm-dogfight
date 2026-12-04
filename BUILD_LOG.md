# Storm Dogfight — browser edition build log

## Dec 4, 2026 — Godot web export REPLACES the JavaScript version

The two JavaScript rebuilds (Dec 3–4) did not look like the APK, and the
user rejected them. This edition is a real Godot Web export of the exact
APK project (`C:\Users\AAA\storm-godot`, Godot 4.7.2, v1.0.1) — same
models, same arena, same HUD, same renderer (GL Compatibility).

- Web preset: release, thread support OFF (GitHub Pages has no COOP/COEP
  headers), extensions support ON (LimboAI web wasm), virtual keyboard on.
- Export: `storm-godot-web/` — index.html + index.js + index.wasm +
  index.side.wasm (44 MB) + index.pck + LimboAI wasm + audio worklets.
  `peerjs.min.js` + `storm-bridge.js` sit next to index.html.
- LimboAI web binary: the bundled addon had no web wasm — LimboAI v1.8.1
  `liblimboai.web.template_release.wasm32.nothreads.wasm` added to
  `addons/limboai/bin/`.
- Menu scene added (Single Player / Multiplayer + callsign + lobby).
  Single player boots vs COBRA, first to 3, unchanged. Multiplayer is one
  shared room (PeerJS id `storm-dogfight-room`, host = first to claim it),
  WebRTC star, owner-authoritative damage, live scoreboard, continuous
  dogfight, respawn in place.
- Test hooks (harmless in production): `?autostart=sp` skips the menu,
  `?autopilot=1` flies + fights on its own, `?autostart=mp` loads the MP
  scene with no room.

## Verification (headless Chrome, Dec 4, 2026)

- Menu renders; single-player autopilot 60–90 s: cannon fire, missile,
  lock-on, player shot down once (COBRA I) and respawned — full loop works.
  Zero console errors after the menu scene-change fix.
- MP scene renders with no COBRA and a live scoreboard.
- Multiplayer room flow could NOT be tested from the VM: the egress proxy
  blocks wss://0.peerjs.com, so joining fails plainly with "Could not
  reach the room server." The user + friend live-test the room.
- Side-by-side vs APK: same project, same PCK assets, same renderer —
  screenshots in `shots-v1/` (export 1) and `shots-v2/` / `shots-v3/`
  (menu + autopilot + MP scene) show the fighter, red biplane, ocean,
  islands, carrier and full HUD identical to the APK.

## Earlier (superseded)

- Dec 3, 2026: JavaScript rebuild as a Muse artifact card — not a real
  website, no link to send. Rejected.
- Dec 3–4, 2026: JavaScript rebuild (single player + one-room PeerJS
  multiplayer) deployed to this repo — looked nothing like the APK.
  Rejected on a voice call Dec 4 ~02:37 EST. Replaced by this export.
