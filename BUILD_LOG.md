# Storm Dogfight — Browser Edition — Build log

## 2026-12-04 — GitHub Pages rebuild (approved on voice call ~01:39 EST)

Why: the Dec 3 evening browser version was delivered as a card inside Muse,
not a real website — the user said that is not what he asked for. Approved
plan (step by step on the call): same game as APK v1.0.1, created new for the
browser, as a real public website on GitHub (repo Benyahya7/storm-dogfight,
link benyahya7.github.io/storm-dogfight), single player + the one shared
online room, modifiable later at the same link.

### Implementation chosen
- Faithful HTML5/JavaScript game (single `index.html`, canvas pseudo-3D chase
  view), not a Godot web export — a Godot export cannot carry the online room
  on static hosting without a server.
- Same APK rules: fighter vs red biplane COBRA, first to 3 kills, cannon 300
  rounds ~18/s, 6 missiles with 0.7 s lock-on (yellow acquiring / red locked),
  5 hits to kill (missile = 2), 5 s reload, snap-roll dodge + 3-missile counter,
  water-crash explosion + restart, parachute + airborne respawn, ocean arena
  with 6 islands + carrier (hull 76) + clouds, HUD (minimap, hull segments,
  SPD/ALT, BOOST, AMMO/MSL, score, off-screen marker, missile warning ring),
  streak slots shown READY with no invented effect. Touch joystick + throttle
  slider + FIRE/MSL/BOOST/ROLL; keyboard per APK. Synthesized WebAudio sounds.
- Online room: PeerJS 1.5.5 public broker, `peerjs.min.js` bundled in the repo
  (no CDN dependency). First pilot becomes host under fixed id
  `storm-dogfight-room`; others connect to the host, which relays state at
  10 Hz. COBRA fills an empty room and stands down when a second human joins.
  Hits are applied by the victim's own client (shooter sends hit events).
  If the broker is unreachable the game says so and falls back to solo vs COBRA.

### Verification (headless, Playwright + Chrome for Testing)
- JS syntax: `node --check` OK.
- Single-player run (2026-12-04, local http server, Playwright driving keys):
  menu renders; Single Player starts (player + COBRA alive, COBRA AI = chase);
  steering turns the jet right (heading 1.57 → 2.55); cannon fires 300 → 274
  in 1.5 s; lock-on builds (locked = true, lockT 0.83) with COBRA ahead;
  missile fired (6 → 5) and hits for 2 damage points; cannon kills COBRA
  (damage 5, scoreYou 1, COBRA respawns refilled); a straight-flying player
  gets shot down by COBRA twice in 20 s (scores 0–2, parachute + respawn
  works — the enemy AI genuinely fights back); water crash kills the player
  and shows "CRASHED INTO THE SEA" + RESTART panel, restart refills everything
  (ammo 300, scores 0–0); empty cannon shows "RELOADING 5s" and refills to 300.
  No page errors. Screenshots in /tmp/storm-web-shots/ (menu, gameplay, lock,
  crash, dogfight, score fix).
- **Bugs found and fixed by this testing:**
  1. COBRA AI read `err.yaw` (undefined — `aimError` returns `yawErr`), so its
     roll/heading went NaN and COBRA froze at a NaN position: no lock, no
     damage either way. Fixed to `err.yawErr`; also fixed `playerBehind` to
     use `err.yawErr` (was comparing raw headings). Added a NaN guard in
     `stepJet`. COBRA now chases and shoots.
  2. Water crash auto-respawned the player after 2.6 s, hiding the RESTART
     panel before it could be clicked. Now the player waits for RESTART;
     COBRA still auto-respawns.
  3. Score box overlapped the pause button (score unreadable). Moved score
     box left of the pause button.
- Multiplayer button: on this VM the PeerJS broker is unreachable
  (WebSocket tunnel refused by the egress proxy), and the game shows the
  fallback honestly: "Lost connection to the room. Playing solo vs COBRA."
  with COBRA active — verified in the headless run. The room itself was NOT
  tested live with two real browsers (impossible from this VM).

### PeerJS broker check (2026-12-04)
- Two real browser tabs via the public broker could NOT be tested from this VM:
  the VM egress proxy refuses the WebSocket tunnel
  (`wss://0.peerjs.com … Establishing a tunnel via proxy server failed` /
  `ERR_NO_SUPPORTED_PROXIES`). The broker itself answers HTTPS
  (https://0.peerjs.com responds), so the block is this VM's proxy, not the
  broker. Real browsers (user's phone, friend's browser) connect directly
  without this proxy — the room still needs a live two-player try.

### GitHub status (2026-12-04)
- Account Benyahya7 confirmed connected via the GitHub MCP.
- `create_repository` fails 403 "Resource not accessible by integration"
  (GitHub App token cannot create user repos — known limit).
- Repo `storm-dogfight` does NOT exist yet; no `Benyahya7.github.io` user-site
  repo exists either, so the exact link needs the repo created.
- **Blocker: repo creation needs a browser task** (user signs in via Google +
  2FA; the saved GitHub password is stale). Game files are ready to push at
  `~/workspace/storm-dogfight-web/` (index.html, peerjs.min.js, README.md).
  After the repo exists: push via `create_or_update_file`, enable Pages
  (main branch) in the same browser session, verify the live URL with curl.
