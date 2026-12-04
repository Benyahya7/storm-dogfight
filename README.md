# Storm Dogfight — Browser Edition

The same dogfight as the Android APK (v1.0.1), rebuilt for the browser:
**you in the fighter vs COBRA in the red biplane, first to 3 kills, over the ocean.**
Plus the one shared online room — everyone who opens the link flies in the same sky.

Live link: **https://benyahya7.github.io/storm-dogfight/**

## How to play

- **Single Player** — you vs COBRA (AI), first to 3 kills wins the round.
- **Multiplayer — One Room** — pick a callsign, join. No room codes: everyone on
  the link is in the same sky, with a live scoreboard. If you are alone in the
  room, COBRA fills in so there is always someone to fight. When a second pilot
  joins, COBRA stands down.

## Controls

| Action | Keyboard | Touch |
|---|---|---|
| Steer (bank / pitch) | Arrows / WASD | Left virtual joystick |
| Rudder | Q / E | — |
| Cannon (300 rounds, ~18/s) | F / Space / click | FIRE (hold) |
| Missile (6, lock-on 0.7s) | M / right-click | MSL |
| Boost | Shift (hold) | BOOST (hold) |
| Brake | X | — |
| Snap roll (dodge a missile) | R | ROLL |
| Throttle | — | Left slider |
| Pause | Esc | II button |

**Rules (same as the APK):** 5 hits downs a jet (missile = 2). Empty weapons
reload in 5 s. Roll just as an incoming missile's red ring closes to dodge it —
fire a missile within 3 s after a dodge for 3 free missiles. Hit the sea and
your jet explodes; restart from the panel. Shot down? Parachute, then respawn
airborne with everything refilled.

## How the online room works

No server code. The room runs on the **PeerJS public broker** (free,
`peerjs.min.js` is bundled in this repo — no CDN needed at runtime). The first
pilot to open the room becomes the host under the fixed room id; later pilots
connect to the host, and the host relays positions, hits and kills at 10 Hz.
It is a best-effort free relay: on a slow connection you may see other jets
jump. If the room cannot be reached, the game says so and you keep playing
solo vs COBRA.

## Files

- `index.html` — the whole game (canvas, HUD, touch controls, sounds).
- `peerjs.min.js` — PeerJS 1.5.5 client (MIT), bundled so the page works offline
  of any CDN.
- `README.md` — this file.

## Credits

- Game built by Raiss for Soufiane Ait benyahya, Dec 2026.
- Inspired by Storm (https://storm.game) by Robot Global FZCO — this is an
  original re-implementation, not their code or art. Jets are drawn shapes.
- PeerJS client: MIT licence (https://github.com/peers/peerjs).
