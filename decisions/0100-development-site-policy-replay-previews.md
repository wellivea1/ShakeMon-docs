# ADR-0100 — Development site policy and replay decision previews

- Status: accepted development implementation; no scientific policy selection
- Date: 2026-10-11
- Decision owners: maintainer-authorized M3 campaign
- Related criteria: SC-AP-01–04; S5 in planning/15
- Supersedes: none

## Context and alternatives

Original nominal-site tracks now reach the backend. Existing decision records
have callers, storage and a client view, but no site-policy evaluator. Source
model aleatory scatter is known conditionally; total source/site/region/location
uncertainty, hypothesis confidence and warning-time distributions are not
calibrated. Direct motion has a separate finite-window/component basis.

A calibrated posterior policy needs missing selection and uncertainty evidence.
A bookkeeping-only demo does not connect actual scientific inputs. Feeding replay
positions into the registered host-clock ledger would conflate clocks and imply
custody and durability that this replay consumer does not provide.

## Decision

Use explicit opt-in historical policy profiles with no default thresholds.
Observed profiles compare original supported finite-window PGA or PGV against
SI issue/retain levels. Conditional source profiles use the original GMRotI50
median and model aleatory ln sigma for a lognormal exceedance probability, plus
a policy-declared constant-velocity nominal S-arrival requirement. This excludes
source/hypothesis, magnitude, regional, site, coordinate and total uncertainty.
A nominal lead failure does not classify a site as physically unwarnable.

PGA/PGV and all source/direct producers remain separate episodes. Profiles declare
human, fixed-asset or protective classes and increasing ordinal levels with
explicit hysteresis; these classes grant no execution capability. Preserve
original synthetic or historical-scientific evidence classes and refuse input
class mismatches. Do not consume the heterogeneous submitted maximum as policy.

Reuse the Rust decision lifecycle owner for volatile replay issue, update,
escalation, downgrade, cancellation and expiry. UTC and monotonic stamps explicitly
represent modeled replay UTC and replay position. Keep the host-clock immutable
decision/delivery ledger separate. Rewind changes the explicit replay namespace.
Input leases, sample-age deadlines and nominal arrival requirements cap leases.
Expired unchanged evidence cannot resurrect an episode; a new original input
may start a new episode.

### Visited-state semantics clarified after review #197 — 2026-11-13

This consumer is an interactive preview of the playback states actually visited.
Each published cut evaluates the resulting native state once; it does not evaluate
every intermediate scientific revision crossed by a larger step or seek. A short
threshold excursion can therefore issue and retain a decision during fine steps
but remain unevaluated during a direct seek. Playback speed, servicing cadence and
rewind can change policy episodes and history even when final native products match.
Rewind starts a fresh preview authority. Restoring an explicit private checkpoint
preserves its recorded visited-state history; it cannot invent earlier evaluations.

Known lease expiry is now serviced at each crossed modeled deadline before the
next visited input evaluation. A one-second lease issued at T+2 expires at T+3
even when the next cut is T+5. This is a replay-wrapper correction; the host-clock
owner retains actual servicing stamps. It does not evaluate skipped scientific
revisions, remove input-cadence dependence, or retime original stored history.
[Coarse/fine, restoration, ordered-deadline, pressure and retained-natural checks](../../target/validation/policy-expiry-focused-validation-20261113.json)
bind the scoped correction at `f0b8616`; original /1 readers remain.

The local forward integration at `a0ef765` services all crossed field revisions
in same-time groups inside the existing publication transaction. Unchanged
scientific evidence keeps its original lease. Authored coarse/fine/canonical and
restored forward paths match semantic actions, generated/expiry stamps and final
owner state, excluding clock/reference rebind Updates. Refused final output
discards all intermediate owner steps. The retained-natural release check in the
[existing report](../evidence/reports/2026-11-13-six-station-development-inputs-and-reference.md#grouped-forward-policy-development-check)
checks original products and sampled intervals, but finds an owner responsiveness
miss. Rewind still starts fresh. The bounded /1 history and rebind Updates can
differ with navigation; its omitted count is not a complete semantic timeline.
Older /1 previews may omit crossed inputs. Keep this visible in the client and
preserve all original evaluation bodies/readers. Deterministic full historical
evaluation and backward equivalence remain open; native equivalence alone cannot close them.

The saved-site consumer receives `eew.product.site-policy-preview/1` with original
reference hashes, profiles, evaluations, the existing /1 checkpoint and recorded
history. It validates received values against original inputs and shows backend
values. It neither chooses a level nor authors a decision. Stale clocks, snapshots
or input/reference bindings withhold current scores. Recorded cancellation and
expiry remain visible even without current numeric rows.

## Bounds, privacy and remaining work

Keep 1–16 profiles, 1–16 levels, at most 128 evaluated episodes and the latest 512
history records, with an explicit omitted count. Capacity/message refusals adopt
no partial prefix; scientific parents continue. Add no persistence machinery or
registration. Exact private coordinates and coordinate hashes stay in their
existing private owner. Target references bind an explicitly redacted site
identity/revision applicability definition; they do not establish full target
geometry custody or a deployment target snapshot.

Regional policy, calibrated costs/thresholds and warning-time uncertainty, polygon
expansion, durable reconstruction, full target schemas/custody, separated outcome
metrics and applicable C3/device/governance qualification remain open. Warning
and protective-action capabilities stay false. Keep released readers.

## Validation and rollback

Use focused kernel/reference, action/hysteresis, missing/zero, lease/clock,
capacity/atomicity, original-input/class, configured backend/reconnect/rewind,
serialized reader and accessibility checks. Retained permitted development inputs
may check engineering behavior without threshold selection or protected/prospective
claims. Disable the optional profile configuration to stop preview production;
retain its reader. STATUS and the task receipt own completed checks and delivery.

## Provenance

Planning/12–13 own existing BA08 and direct-motion operators. The lognormal tail
uses pinned libm 0.2.16, already present in the locked dependency graph:
[erfc documentation](https://docs.rs/libm/0.2.16/libm/fn.erfc.html).
Independent Python `math.erfc` values check central and tiny normal tails.
