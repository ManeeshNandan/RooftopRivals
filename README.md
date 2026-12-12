# Rooftop Rivals

A static, stylized rooftop arena shooter. First to five rounds wins. Knock opponents off buildings or deplete their health.

## Play
Open `index.html` or serve the folder with `python3 -m http.server 8000`. Deploy the folder at the root of a GitHub Pages repository.

- Solo: A/D movement, W jump, F fire, mouse aim and click.
- Local duel: second player uses arrow keys and Enter.
- Mobile: landscape recommended; touch movement, jump and horizontal fire.
- Online: host creates an offer, shares it privately; guest pastes it and applies, shares the resulting answer; host pastes the answer and applies. No account or custom backend.

Online uses WebRTC data channels and public STUN. Restrictive networks may prevent direct connection; no TURN relay is configured. Host simulates gameplay; this is not cheat-proof. Connection codes may contain network addresses, so share only with trusted players. Online mode is two-player only. This is an initial prototype, not a production-tested release.