# Setup flow and alert usability review — 2026-12-01

Scope: the installed 0.1.2 test build (main tree `8e44ee9`, commit `4c13b3b`) on
Windows, walked through as a first-time user, plus the console and daemon code
behind it. An independent Gemini 4 Neon XHigh review used a sanitized synopsis
and no repository access. [Review](../../target/validation/claude-alert-usability-neon-xhigh-20261201/review.md) ·
[Execution](../../target/validation/claude-alert-usability-neon-xhigh-20261201/execution.json) ·
[Live-source inventory](../../target/validation/claude-live-sources-inventory-20261201/regional-coverage.json)

## Findings

| Area | Observed in the installed build | Cause in the code |
| --- | --- | --- |
| Live alerts | No path to live data. "Personal testing setup" lists three blockers in developer wording (no configured regional live feed, no publication clock, no live site policy); "Remember this site and open Watch" stays disabled. | The launcher starts only the offline replay daemon. The live path is the finite, permitted-provider development ingress (private descriptor, pinned metadata, at most 64 stations, no continuous operation). |
| Alerts for my location | No way to choose a location in setup, on the card or by map gesture. | A Sites editor (coordinates, "Use next map click", uncertainty) exists only in the analytical workspace. The live regional site policy is built from one site fixed in the daemon configuration and does not follow the user's registry. The launcher passes no `--site-registry`, so a saved site would last one session. |
| Alert card | One title and one line: "Policy unavailable", "Active site decision · Revision N · observed motion", raw nanosecond expiries in recorded states. No expected shaking, timing, source, distance, guidance or official-alert pointer. The preview is a stub. | `operator::Summary` carries only title, detail and level. |
| Shaking timing | Nothing in Map + alert. | Site P/S references (fast/nominal/slow model sensitivity) and gridded arrival fields exist. Doc 12 §4.4 suppresses every live countdown. |
| Offline demos | The bundled replays never produce an alert, so testers cannot see the alert UX. | No recorded site policy ships with the two authored packs. |
| Map | A visible seam where detailed tiles end and blurry relief continues; no stations or replay controls in Map + alert. | Not yet diagnosed. |

## Live sources (public SeedLink, 2026-12-01)

| Region | Station metadata in the app's extent | Served in real time | Notes |
| --- | --- | --- | --- |
| Southern California | 1,384 | 119 (EarthScope) | CI 45; SB 27, PB 15 (strainmeters), IM 8 and others not all usable for alerting. Average useful spacing near 70 km, so later first alerts and a wide no-warning zone. ShakeAlert/MyShake stays primary. |
| Metropolitan France | 434 | 323 (Résif/Epos-France) | FR 174, RA 78 accelerometers, RD, MT, XP. Spacing near 40 km. No official public EEW in France. |

EarthScope asks for at most five connections per user, keepalives no more often than every four minutes, fair use, and states no continuity guarantee or history beyond about an hour. Résif data are CC-BY 4.0 under fair use, with attribution. Neither page addresses distribution inside end-user software; at tester scale one connection per install is within the stated limits, at larger scale a relay is likely needed.

## Agreed with the independent review

1. Setup defaults to Map + alert in plain language: acknowledge experimental status and official alerts as primary, choose region and location, then open the replay or a labelled sample.
2. Location entry, all local: bundled place search (offline; doc 16 §9.5 forbids network geocoding in this alpha), an explicit **Choose on map** button, typed coordinates with an uncertainty radius, and later opt-in OS location (doc 16 §9.4 consent). One-click removal.
3. A three-tier card. Tier 1: state with experimental badge, expected shaking range labelled uncalibrated, time-to-strong-shaking range, conditional protective note. Tier 2: preliminary local magnitude with uncertainty (not Mw), distance and bearing, revision. Tier 3: data age, clock quality, degradation cause, official-alerts pointer. Distinct issue, update (highlight changes), cancel (persisted with reason) and expire states.
4. Conditional, not directive, protective wording: "If you feel shaking or get an official alert: Drop, Cover, Hold On."
5. Timing as coarse ranges with a horizon ("about 15–25 s"), an "already arriving / window passed" state, and an explicit "too close for advance warning" state; never 0 or negative. On the map, a dashed P front and a shaded S band labelled as uncalibrated model spread, plus a site pin.
6. Live status as states, not counts: Live (N local stations, data age, clock) → Degraded (named cause) → Reconnecting / Offline replay, never a silent fallback.

Not adopted: the reported "mojibake" in the card header is an artifact of the synopsis transport; the app renders "·" correctly. The review's order puts default live alerts after protected policy evaluation; that conflicts with the maintainer's priority and is an open decision below.

## Build order

1. Console, offline-testable: location picker and site pin; three-tier card with a realistic labelled sample; plain-language setup.
2. Launcher: per-user `--site-registry` so the location survives restarts.
3. Backend: a site policy that follows the user's active registry site and profile, with bounded sites and a new decision lineage on every site revision.
4. Timing: change doc 12 §4.4 to allow a live time-to-S range only with a current source revision and site reference, the interval, data age and clock basis on screen; add the no-warning-zone state.
5. Live sources: continuous regional ingress, more than 64 stations for France, automatic StationXML retrieval, default profiles for both regions, health states, attribution.

## Open maintainer decisions

- Whether the default build may contact EarthScope and Résif SeedLink on first run, under their fair-use terms and Résif's CC-BY attribution, or only after an explicit opt-in.
- Whether live test alerts may run on unselected thresholds and unevaluated policies once ingress is continuous, clearly labelled experimental, or stay monitoring-only until a protected evaluation.
