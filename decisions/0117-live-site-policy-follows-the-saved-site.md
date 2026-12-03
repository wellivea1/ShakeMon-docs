# ADR-0117 — How the live site policy follows the user's saved site

- Status: accepted (option 1, pin the saved site per rolling run and rotate on change)
- Date: 2026-12-02 (proposed); accepted by the project maintainer on 2026-12-03
- Decision owners: project maintainer
- Related: ADR-0115 (required work, step 4), ADR-0116 (rolling local successors), [regional ingress](../../guide/reference/development-regional-ingress.md)
- Supersedes: none

## Context

ADR-0115 requires experimental in-app alerts for the location the user saves in setup. Today the regional observed-site policy evaluates one site fixed in daemon configuration:

- The descriptor pins a policy file by SHA-256. That file holds the site, the one observed profile and the evidence class (`site/policy/recorded.rs` `Configuration`). `HostObservedPolicy::new` accepts only one active site and derives the decision target from the site's identity and a digest of its full record.
- The console saves the user's location in the service's site registry (`monitored-sites.json`, persisted on this computer only). Nothing connects that registry to the policy, so a saved location produces no decision unless it happens to equal the configured site.
- Since `76d57cf`, one served console follows rolling runs, and each successor run writes fresh profiles and attaches its own source, direct-motion and site-decision views at a new stream epoch.

So the choice is how a registry site becomes the evaluated site, and when a change takes effect.

## Options

1. **Pin the saved site per rolling run, and rotate on change.** At each run start the supervisor writes that run's policy file from the registry's active site and the base descriptor's pinned profile, and pins its digest in the run descriptor, as it already does for profiles. When the user saves a different active site, the supervisor ends the current run cleanly and starts a successor with the new site. Each decision keeps one pinned site and policy identity per run. A change costs one run boundary: a short, recorded gap and a new stream epoch.
2. **Rebind the site inside a running policy.** A new owner request replaces the policy's target mid-run. There is no gap, but one journal then holds decisions for two targets. That needs a new versioned journal record and reader for target changes, and replay must reproduce the switch.
3. **Keep the fixed site.** The console shows a decision only when the saved site equals the configured one. No code change, but this does not meet ADR-0115 step 4.

## Recommendation

Option 1. It reuses the rolling successor machinery and keeps every released journal and policy reader unchanged. Each run stays reproducible from its own pinned files. The rotation gap is recorded like any other run boundary and is shown as a short "Reconnecting" state, never hidden.

Limits for option 1:

- Only an active site whose persistence policy allows it is written into a run. With no eligible site, the run has no site policy, and Status keeps saying "Live data · Alerts not active".
- The run's policy file holds the exact coordinates, as the registry already does. It stays inside the rolling root and is deleted with its run by the retention ring. It never enters shareable captures or reports.
- Rotations are rate-limited (for example at most one per minute) so repeated edits cannot cause a burst of reconnects that breaks provider limits. While a rotation is pending, the old run keeps evaluating the previous site.

## Decision

Accepted: option 1. The two open questions below stay open; the first implementation uses a one-minute minimum between rotations and does not evaluate inactive or session-only sites.

## Consequences

- A new rolling option that takes the policy profile from the base descriptor and the site from the registry. The per-run policy file uses the existing format.
- The served daemon gives the supervisor read access to the registry's active site and sends it a change notice. The registry keeps its one owner, the backend service.
- Tests: a run pins the saved site; a site change ends the run and the successor evaluates the new site at a new epoch; no eligible site means no site policy; rotation rate limit; a non-public profile still refuses to roll.
- The 64-station limit, StationXML retrieval, default region profiles and the launcher remain the other ADR-0115 steps.

## Open questions for the maintainer

- The rotation rate limit, and whether a pending change is shown in Status ("Applies in N s").
- Whether an inactive or ephemeral site should still be evaluated for display only (recommendation: no).
