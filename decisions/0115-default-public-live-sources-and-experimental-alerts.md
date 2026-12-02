# ADR-0115 — Default public live sources and experimental live test alerts

- Status: accepted
- Date: 2026-12-01 (decided by the project maintainer after the setup and alert usability review)
- Decision owners: project maintainer
- Related: ADR-0080, ADR-0105, ADR-0113, ADR-0114, planning doc 12, planning doc 16, [usability review](../design/2026-12-01-setup-and-alert-usability-review.md)
- Supersedes: none

## Context

The installed test build gives no live data and no alerts for the user's location. Live ingress exists only as a finite, permitted-provider development workflow capped at 64 stations, and the live site policy follows one site fixed in daemon configuration. Public SeedLink inventories taken on 2026-12-01: EarthScope serves 119 stations inside the Southern California extent (CI 45; about 45–60 usable for alerting), Résif/Epos-France serves 323 inside metropolitan France. EarthScope asks for at most five connections per user and states no continuity guarantee; Résif data are CC-BY 4.0 under fair use. [Inventory](../../target/validation/claude-live-sources-inventory-20261201/regional-coverage.json)

## Options considered

1. Connect by default on first run, with an off switch, attribution and live health.
2. Offer live data as an opt-in setup step.
3. Default only where public coverage is dense (France).

For alerts: experimental in-app test alerts before a protected evaluation, or monitoring only until thresholds and policy pass one.

## Decision

1. A fresh install connects on first run to the selected region's public feed: EarthScope for Southern California, Résif/Epos-France for metropolitan France. One connection per install, keepalives within the provider guidance, a visible off switch, Résif CC-BY attribution, and live health shown as states (live with N local stations, data age and clock; degraded with cause; reconnecting; offline replay), never a silent fallback.
2. Once live data flows, the app shows experimental in-app test alerts for the saved location on the current unselected thresholds and unevaluated policies. Every alert is labelled experimental and uncalibrated, uses conditional action wording, and points to official alerts first. No external delivery and no automated protective action.
3. Southern California states its sparse public coverage and keeps ShakeAlert/MyShake as the primary source.

## Consequences

- Required work, in order: continuous regional ingress with reconnection; more than 64 stations for France; automatic StationXML retrieval and pinning; a site policy that follows the user's registry site; default region profiles and the health and attribution surfaces; the launcher starting the live daemon.
- Alerts in this mode carry no accuracy claim. Their false-alert and missed-alert behaviour is unknown until a protected evaluation; that evaluation remains required before any claim or default change to warning policy.
- At larger install counts direct connections may need a project relay; revisit before any public distribution.

## Validation and rollback

- Each step lands behind tests and a full aggregate; the default can be turned off per install and globally by build profile.
- Rollback trigger: a provider objection, a breach of provider limits, or a safety concern from testers.
