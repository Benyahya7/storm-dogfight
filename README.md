# Storm Dogfight — browser edition

The real Godot web export of **Storm Dogfight** — the same project, same
engine and same 3D models as the Android APK. Not a rebuild: the APK project
(`storm-godot`, Godot 4.7.2) exported to Web.

**Play it:** https://benyahya7.github.io/storm-dogfight/

## How to play

- **Single Player** — you vs COBRA (red biplane), first to 3 kills over the
  ocean. Cannon, lock-on missiles, boost, snap roll to dodge. Works offline.
- **Multiplayer** — one shared room, no codes. Pick a callsign, join, take
  off. Everyone flies in the same sky; live scoreboard, first to the top.
  The first player to open the page becomes the host; the room stays open
  as long as the host is in it.

Controls: WASD / arrows to fly, F or Space to fire, M for missile,
Shift boost, R snap roll, Esc pause. Touch buttons on phones.

## Tech

- Godot 4.7.2, GL Compatibility renderer (WebGL 2) — the same renderer as
  the APK, so the look matches.
- Multiplayer: PeerJS cloud (0.peerjs.com, free, no key) for signaling +
  Godot WebRTCMultiplayerPeer, star topology (host relays). Thread support
  off (GitHub Pages cannot send COOP/COEP headers).
- LimboAI (enemy brain) ships its web wasm build.

## Rebuild

Open `storm-godot` in Godot 4.7.2 on the laptop and export the **Web**
preset (release, no threads) to `storm-godot-web/`. Copy `peerjs.min.js`
and `storm-bridge.js` next to `index.html` and push.

See `BUILD_LOG.md` for the export and verification notes.
