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

# Rooftop Rivals · v0.12.1

[Play in your browser](https://maneeshnandan.github.io/RooftopRivals/)

## Mobile hotfix v0.12.1
- Joystick starts neutral at the actual touch origin and resets on global touch end/cancel, pointer release, backgrounding and resizing.
- Portrait and landscape use an aspect-aware camera without letterbox gaps.
- Horizontal velocity clears when reaching the world boundary.

## Single-stick update
- One right-side mobile joystick: up activates the jetpack, down descends or drops through rooftop platforms, left/right moves and fires; diagonals combine actions.
- Unlimited ammunition for all weapons; no reload or ammunition pickups.
- Health bar beneath each character, colored by remaining health.
- All players must use v0.12.1.

## Expanded battlefield update
- Arenas are 3300 × 900 world units with three connected districts and a player-following scrolling camera.
- Permanent street floor and bounded map edges: falling no longer kills players; combat damage causes elimination.
- Right joystick aims and fires automatically outside its dead zone; release to stop. Desktop mouse/fire controls retained.
- Mini-map shows player positions and visible horizontal camera range.
- All online participants must refresh to v0.12.1.

## Free-for-all update
- Three-minute deathmatch for 3, 4 or 6 participants, including host; offline bot matches use the same player count.
- Host invites each remote player separately using WebRTC offer/answer codes. Invite Player opens the next invitation. The match pauses while the host invitation is open. No automatic matchmaking or relay.
- Hold jump to use jetpack fuel, which recharges on rooftops. Eliminated players respawn after three seconds with two seconds of protection.
- Kill/death scoreboard, kill credit for recent knockback, compact mobile controls and gesture zoom mitigation.
- Local two-player keyboard mode remains available. Online and mobile device qualification is pending.

## Mobile and performance update
- Movement joystick, directional aiming pad, separate jump/fire/reload buttons.
- Auto/low/high rendering quality, live FPS display, optional sound and vibration.
- Fullscreen where supported; preferences persist locally.
- Web app manifest and versioned service worker cache support offline bot/local play after a successful online visit. Installation depends on browser support; online duels still require connectivity.
- GitHub Actions checks JavaScript syntax and runs the existing unit tests. Run locally with `node --test tests/*.test.cjs`.

## Rival customization
- Local nickname, six accent colors, three helmet styles, two armour silhouettes and three weapon finishes.
- Expandable character preview; cosmetic selections do not affect damage or armor protection.
- Local completed-match counts, wins and round wins (player one for shared-device duels).
- Online peers exchange sanitized cosmetic settings; cyan/coral health bars retain team identification.
- Profiles and statistics are stored locally, with no registration or shared leaderboard.

## World expansion
- Five selectable arenas with distinct rooftop layouts, sky palettes and safe spawn positions.
- Thunder City rain and lightning; Frozen Skyline snow and reduced ground braking; Industrial Inferno embers and cycling damage zones.
- Host-selected map synchronized to guests; map persists across rounds and rematches.
- Run world checks with `node --test tests/world.test.cjs`.

## Multiplayer update
- Sequenced input and state packets reject stale snapshots; remote inputs expire after 400 ms.
- Guest player poses interpolate between host snapshots, with snapping across large jumps or round changes.
- Round-trip latency and connection quality indicators, timeout recovery to lobby.
- Both players must accept a rematch after an online match ends; local and bot rematches are immediate.
- All online players need v0.12. Manual connection codes and public STUN remain; no relay is provided.
- Run networking unit checks with `node --test tests/network.test.cjs`.

## Destruction update
- Breakable rooftop segments with visible damage and falling debris; protected spawn segments remain intact.
- Explosive environmental barrels and chain reactions.
- Launcher area damage and knockback, including self-damage.
- Destroyed segments lose collision and pickups on them disappear.
- Rooftops rebuild each round; host synchronizes terrain, barrels, debris and explosion rings.

## Arsenal update
- Four weapon classes: pistol, rifle, shotgun, launcher (area damage).
- Random rooftop weapon, health and ammunition pickups; weapon pickups replace the equipped weapon.
- Magazine and reserve ammunition, manual and automatic reload, weapon HUD and color-coded projectiles.
- Host controls pickup spawning and synchronizes inventory and items to the guest.
- Reload with R (player one), Down Arrow (player two), or the touch reload button.

## Combat physics update
- Buffered jumping and 105 ms coyote time.
- Rooftop-aware bot navigation and predictive aim with controlled inaccuracy.
- Landing particles, recoil, hit flashes and rotating knockout bodies.
- Brief slow-motion knockout animation; host synchronizes character pose fields.

## Skyline update
- Cached sunset skyline rendering and atmospheric lighting.
- Dimensional rooftop facades and redesigned character silhouettes.
- Responsive glass-style lobby and labeled touch controls.
- Cleaner peer connection teardown and cache-versioned game script.

The rendering remains Canvas 2D with stylized depth, not a true 3D engine.

A static, stylized rooftop arena shooter. Highest elimination score after three minutes wins. Fight across rooftops and streets to deplete opponents’ health.

## Play
Open `index.html` or serve the folder with `python3 -m http.server 8000`. Deploy the folder at the root of a GitHub Pages repository.

- Solo: A/D movement, W jump, F fire, mouse aim and click.
- Local duel: second player uses arrow keys and Enter.
- Mobile: landscape recommended; one right-side joystick with automatic side firing.
- Online: host creates an offer, shares it privately; guest pastes it and applies, shares the resulting answer; host pastes the answer and applies. No account or custom backend.

Online uses WebRTC data channels and public STUN. Restrictive networks may prevent direct connection; no TURN relay is configured. Host simulates gameplay; this is not cheat-proof. Connection codes may contain network addresses, so share only with trusted players. Online mode targets up to six participants; each requires an individual direct connection to the host. This is an early development build, not a production-tested release.