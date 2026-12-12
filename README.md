# Rooftop Rivals

**A fast, browser-based multiplayer arena shooter.**  
One joystick. Unlimited ammunition. Five skylines. Four ways to compete.

[Play Rooftop Rivals](https://maneeshnandan.github.io/RooftopRivals/?v=1.1.2) · [Automated checks](https://github.com/ManeeshNandan/RooftopRivals/actions)

> **Release status:** v1.1.2 — first public version; automated browser and local WebRTC tests passed. Physical joystick confirmation and cross-network qualification remain pending.

## Features

| Arena combat | Multiplayer | Browser experience |
| --- | --- | --- |
| 5 multilevel arenas | Up to 6 players | Responsive Canvas 2D |
| 4 weapon classes | Private waiting room | Single mobile joystick |
| Unlimited ammunition | Ready and team selection | Spatial procedural audio |
| Jetpacks and safe landings | Host-authoritative simulation | Local customization |
| Destructible cover | Manual WebRTC invitations | Match-local rankings |

## Getting started

Open the live game, choose an arena, mode and difficulty, then select **Play vs Bots**. No account required.

### Controls

| Action | Mobile | Desktop player 1 |
| --- | --- | --- |
| Move and fire left/right | Drag joystick sideways | A/D, F or mouse click |
| Fly and fire upward | Drag up | W, F or mouse click |
| Descend and fire downward | Drag down | S, F or mouse click |
| Diagonal firing | Drag diagonally | Mouse aim and click |
| Stop firing | Release joystick | Release fire |
| Local player 2 | Keyboard only | Arrow keys and Enter |

Health bars remain below characters. Jetpack fuel regenerates on landing. Landscape is recommended; native fullscreen depends on browser support. On iPhone, Add to Home Screen may provide a standalone experience.

### Game modes

- **Free-for-All:** highest eliminations wins.
- **Team Deathmatch:** combined team eliminations decide the winner.
- **Capture the Flag:** return enemy flags to your base; three captures win early.
- **Survival:** offline bot waves; one life, three-minute time limit.

### Play with friends

1. Host selects arena, mode and capacity, then chooses **Host multiplayer room**.
2. Wait for the private room URL, then copy or share it.
3. Friends open that link and automatically attempt to connect.
4. Everyone marks ready. Host starts the match.

Room links use PeerJS Cloud (shared third-party signaling service), loaded from a version-pinned CDN only when using link multiplayer. The host must remain online. Game state still travels directly over WebRTC; no dedicated game server or account is required. Manual offer/answer invitations remain available as a fallback. The room link is a private bearer invitation, not authenticated access; anyone with it may attempt to join. Capacity is enforced and late joins are rejected during play. Restrictive NATs may still require TURN; no relay is included. Public signaling availability and cross-network connections are not guaranteed.

## Run locally

```sh
git clone https://github.com/ManeeshNandan/RooftopRivals.git
cd RooftopRivals
python3 -m http.server 8000
```

Open http://localhost:8000. GitHub Pages can serve the repository root. The old offline service worker is retired to reduce stale-build problems.

## Architecture

- `game.js` — simulation, Canvas rendering and input
- `world.js` — arena geometry and collision
- `net.js` — networking helpers
- `ai.js` — bot decision-making
- `modes.js` / `lobby.js` — game rules and waiting room
- `audio.js` — procedural Web Audio effects
- `profile.js` / `ui.js` — local profile and match UI
- `perf.js` — resolution limits, culling and visibility

## Validation

```sh
node --test tests/*.test.cjs
```

Unit checks and simulated DOM/Canvas runtime smoke tests are provided. These do not replace real browser, touch-device or WebRTC qualification.

## Release checklist

- [x] Feature implementation
- [x] Automated regression test suite
- [ ] iPhone Safari and Android Chrome physical testing
- [ ] Six-player cross-network multiplayer test
- [ ] Real gameplay screenshots and measured performance
- [ ] Stable tag and release

## Interface palette
Warm Ivory `#F9EBD7`, Emerald Green `#046A38` and Vermilion `#E34222`. The shared theme covers menus, waiting rooms, results and match HUD; arena and team identification colors remain distinct.

## RC4 hardening
Incoming host snapshots are checked for bounded arrays, finite player coordinates and valid scores. Controls are cleared on match reset and lobby entry. Browser tests run on Chromium and WebKit; physical device and cross-network qualification remain pending.

## RC5 multiplayer qualification
Reject stale room generations, malformed rosters and messages from retired channels. Browser integration coverage exercises direct WebRTC connections on a single CI host, not cross-network connectivity.

## RC6 joystick visual fix
Absolute knob centering removes the legacy flex alignment offset. Direction indicators follow actual input and reset on release. Gameplay and network protocol are unchanged from RC5.

## RC7 release qualification
The browser suite exercises all eight joystick directions, automatic fire and neutral alignment after release in Chromium and WebKit portrait and landscape viewports. Actual menu, gameplay and lobby screenshots are collected in the Browser smoke workflow artifact. Gameplay and wire protocol remain unchanged. Physical joystick appearance confirmation and cross-network qualification remain pending.

## RC8 distribution
The Release package workflow verifies that both HTML entry points reference the same version and existing local assets, runs the Node regression suite, and produces a static ZIP with SHA-256 checksum. Download from the workflow artifacts after success. No gameplay or network protocol changes. The MIT license accompanies the package. GitHub release tagging is separate from the versioned static build; physical joystick verification and cross-network testing remain pending.

## v1.0.0 — First public build
Feature freeze: the RC8 gameplay, network protocol and corrected joystick are retained. This version updates release metadata and documentation only. Direct WebRTC connections may fail on restrictive networks; no TURN relay or universal connectivity guarantee is provided. See GitHub Actions for validation and downloadable release packages.

## v1.0.1 — Invitation usability hotfix
Guided offer/answer exchange, native share when available, additional STUN endpoint, longer ICE gathering window and visible connection-failure feedback. Direct cross-network connections still depend on NAT and firewall conditions; no TURN relay is configured. Keep both pages open and use the same Wi-Fi to isolate connectivity problems.

## v1.1.2 — Room joining hotfix
Versioned query links, explicit guest PeerJS initialization, JSON transport, retained room URL and retry button. Older fragment invitations remain readable. The default PeerJS ICE configuration is retained; cross-network connection is not guaranteed.

## v1.1.2 — Host registration recovery
Restore disconnected PeerJS signaling on foreground, focus and network recovery. Guests retry peer-unavailable errors up to four attempts. Sharing is disabled while host signaling is disconnected. Keep the host tab visible during joining; public signaling availability remains outside application control.

## Version history

## v0.21.0 — Performance and stability
Bot decisions run at 30 Hz while physics remains at 120 Hz. Host snapshots run at 20 Hz; guest input remains near 30 Hz. Exact segment collision checks replace sampled line-of-sight loops. Render resolution has a pixel budget, off-screen effects are culled, menus render at a lower rate, and completed matches stop physics. Touch and mouse input clear on lifecycle events. Actual frame rate and bandwidth improvements depend on the device and network.

## v0.20.0 — Gaming UI
Tabbed play/profile/settings menu, compact responsive match HUD, mode-specific score, local health and jetpack meters, unlimited ammunition indicator, live knockout feed and ranked after-action results with kills, deaths and K/D. Results are match-local, not a global leaderboard. Single joystick remains unchanged.

## v0.19.0 — Immersive audio
Procedurally synthesized weapon, impact, melee, knockout, pickup, footstep, jetpack and match sounds. Stereo panning and distance attenuation use the local player's position; online combat sounds derive from host events. Arena-specific ambient noise, saved volume and mute controls, gesture-based audio unlocking and a bounded audio voice count. No audio downloads or external sound assets required.

## v0.18.0 — Multiplayer waiting room
Host creates a room and invites guests individually. Players select teams in team modes, mark ready, and wait for the host to start. At least two connected participants and all ready are required; team modes require both teams. Host can remove participants before starting and return to the waiting room after a match. Direct WebRTC codes remain necessary; no signaling backend or TURN relay is introduced.

## v0.17.0 — Game modes
Free-for-all, team deathmatch and capture the flag support local, bot and online matches. Team modes disable friendly fire. Capture three flags to win early, or lead when the timer ends. Survival is offline only: defeat successive bot waves without dying during the three-minute match. Health partially restores between waves. All modes retain single-stick controls and unlimited ammunition.

## v0.16.0 — Tactical AI
Four selectable offline bot difficulties with distinct reaction speeds, aim errors and engagement ranges. Bots pursue visible opponents, avoid firing through cover, seek health when injured, retreat or seek cover, strafe, use jetpacks to navigate obstacles and descend to lower platforms. Navigation uses local heuristics rather than full pathfinding.

## v0.15.0 — Animated characters
Articulated running legs, landing squash, airborne poses, layered jetpack exhaust tied to host-authoritative thrust, helmet and armor details, weapon-dependent silhouettes, recoil, muzzle flashes and a local-player marker. Health stays beneath each character. Rendering culls offscreen characters. All peers need v0.15.0.

## v0.14.0 — Advanced combat
Directional automatic melee within close range replaces the next shot, with a cooldown. Floating damage numbers, knockout animations, blast effects and cover-aware explosion damage are synchronized as bounded combat events. Single-stick movement, unlimited ammunition and safe ground remain. No dedicated grenade control added; existing launcher and explosive barrels retained.

## v0.13.0 — Connected battlefields
Three linked districts with accessible indoor rooms, lower access corridors, bridges, catwalks and solid cover. Cover blocks shots and character movement; platform surfaces no longer act as infinitely deep projectile blockers. Original single-stick controls, unlimited fire and safe ground are retained. Physical device and multiplayer tests remain pending.

