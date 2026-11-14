# ADR-0105 — Continuous regional runtime before further replay/UI expansion

- Status: accepted implementation direction for the maintainer-requested review integration
- Date: 2026-11-14
- Scope: development architecture and delivery order; existing scientific and public-use gates remain
- Review: [issue #213](https://github.com/wellivea1/seismic-code/issues/213), source `f3dba6cc693ce44a56b3c1f0ee175c970df96abe`
- Owners: planning/03 (workflow), planning/15 (integration), planning/01 (architecture), planning/02 (timing/claims)

## Why the direction changes

The desired result is a continuously operating EEW system that handles many
sources quickly and accurately, with maintainable code. Historical replay,
inspection and finite development runs are useful foundations, but completing
more of those surfaces cannot substitute for the missing live integration.

The review is static source analysis, not executed failure or scientific evidence.
The integration audit corroborates these source facts:

| Review finding | Disposition and implementation consequence |
| --- | --- |
| One configured live station cannot supply the fitter's four distinct stations | Accepted. Extend supervision/configuration/routing; keep the scientific station minimum. The SeedLink session layer already supports subscription lists and per-station resume cursors. |
| Product history, pick/epoch maps and cumulative work limits terminate a finite run | Accepted as a continuous-runtime gap, not a reason to remove the finite runner's safeguards. Introduce explicit working-state retirement and separate durable history. |
| A source error latches the shared processor and suppresses independent motion | Accepted. Give algorithm tracks explicit failure/withdrawal scope and preserve healthy motion. |
| Capture and diagnostic persistence precede scientific processing | Accepted dependency; no slowdown magnitude is claimed. Reuse suitable primitives while implementing an honest asynchronous persistence boundary. |
| Physical grouping includes delivery endpoints and the whole metadata snapshot | Accepted reconciliation gap. Preserve those identities as provenance while establishing validated physical/epoch equivalence. This is not a claim that the fitter currently double-counts stations. |
| Coarse consensus gates entry into source refinement | Accepted, with an authored off-grid counterexample to execute. A new bounded search strategy must be opt-in, versioned and distinguishable in configuration authority; original consensus criteria and legacy behavior remain. |
| Live science, policy and receiver delivery are separate incomplete paths | Accepted. Connect them to an independent, explicitly non-operational receiver; do not flip an inert gate to live. |
| Replay/UI work has become the dominant sequence | Accepted priority correction. Preserve useful fixes and pending work, but focus the campaign on the continuous regional path. |

Source ownership is visible in `eew-core::{config,acquisition,components,capture_tee}`,
`eewd::{development_station,development_capture,live_stationxml}`,
`eew-backend::{live_station,source::live}` and `eew-source`.
Old repairs and their frozen results are not reopened or invalidated by this decision.

## Decisions

### 1. Keep the modular monolith; separate runtime ownership

Use bounded workers inside one daemon. Separate provider connection supervision,
observation admission, station/instrument causal state, regional scientific
tracks, decision/delivery, and capture/replay inspection. These are ownership
boundaries, not a demand for new crates, brokers or microservices.

Extract long-lived scientific state from historical/finite-run orchestration.
Share existing Rust operators and lifecycle semantics. Historical and finite
development runners remain adapters with their original defaults and readers.

### 2. Multiplex and route by station, not by connection lifetime

Reuse `SeedLinkSessionConfig` subscriptions and per-station `ResumeState`.
Configure bounded provider connections and station/channel subscriptions per
connection; maintain independent reconnect/resume state. One provider failure
must not reset healthy stations supplied elsewhere. Unknown loss stays unknown.

Start with recorded input through production ingress interfaces in one region:
6–10 unique stations plus redundant delivery is an engineering target, not
scientific sufficiency. Southern California remains the primary scientific
environment; metropolitan France remains a transfer environment, not extra
stations to pad a California fit.

[FDSN SeedLink](https://docs.fdsn.org/projects/seedlink/en/latest/protocol.html)
supports multiplexed streams. Sequence numbers are scoped to a station/server;
cross-server meaning is unspecified, and a sequence gap alone does not establish
missing samples. The [EarthScope service](https://docs.earthscope.org/service/seedlink)
currently limits concurrent connections to five and asks clients to minimize
them; it does not guarantee stream timeliness or continuity. These public
documents were checked on 2026-11-14. Provider-specific configuration must honor
the applicable recorded terms, including later changes.

### 3. Separate bounded current state from durable history

Retain only active/recent science and the causal history it actually needs in
the working set. Keep bounded retry/conflict/terminal records with explicit
lateness and deduplication horizons. Retain audit history in bounded durable
segments outside the repeatedly traversed scientific state.

Define restart watermarks and duplicate/terminal behavior before eviction.
Retiring an old pick hash or metadata epoch must not permit replayed old input
to create fresh evidence. Do not periodically reset healthy scientific state
to escape lifetime limits. Apply work limits per bounded update/window rather
than stopping a healthy service after a lifetime cumulative count.

Use an explicit content generation when publishing a replaced/compacted view;
equal vector length cannot imply equal content. Reuse ProductStore validation,
but do not assume its retained identity map alone solves continuous retirement.

### 4. State the persistence truth before moving science ahead of disk

One immutable input allocation receives its arrival/session/clock stamp once.
The scientific and capture paths have independent bounded admission, deadlines
and observable oldest-work age. Storage and diagnostics must not silently
serialize the eventual continuous scientific path.

Two existing constraints require real implementation, not a queue-only patch:

- `capture_tee::submit_with_plan` awaits ledger admission before dispatch, and
  its priority consumer verifies capture rather than running science.
- `NormalizedWaveformRecord` requires a `CaptureReceipt`; the old normalizer
  cannot truthfully normalize a not-yet-durable input by fabricating one.

Keep the existing durable verified-record adapter for the first recorded-ingress
integration. Before enabling processing ahead of persistence, provide an actual
consumer for immutable admitted input with explicit pending, committed, failed
or outcome-unknown persistence state. Preserve real receipt readers and every
original payload/identity. Do not claim durability until acknowledgement.

The new default-off shadow mode may compute provisionally while capture is
pending. Its publication/replay contract must expose that boundary; existing
durability-dependent publication remains gated. Define queue/age/storage-pressure
responses, reserved withdrawal capacity and crash-tail accounting. On restart,
recover the confirmed prefix and explicitly account for an unconfirmed tail;
never silently relabel it as durable or exactly replayable. A dependency failure
degrades/withdraws the affected outputs at its real scope. No public warning or
protective action may rely on this development concession.

### 5. Scope faults and preserve independent tracks

Represent channel, instrument, station, provider, algorithm-track and service
failures explicitly. Invalidate causal state that depends on the bad input;
do not reset unrelated healthy stations. Source work/deadline refusal must
degrade and withdraw source-dependent outputs while valid independent motion
continues. Preserve atomic publication, terminal semantics and withdrawal space.

Clock-domain or integrity failures that invalidate a whole authority remain
global. Fault isolation is not blanket error suppression. Test a genuinely global
failure alongside local failures.

### 6. Reconcile physical observations without erasing provenance

Separate physical channel identity, applicable admitted metadata/processing
basis, and transport/capture provenance at the actual admission consumer.
Retain all original endpoints, snapshots, epochs, payload hashes and clock evidence.

Equivalent delivery requires compatible sample intervals/values and validated
relevant metadata: sample rate, units, orientation, position, calibration/response,
validity epochs and selected processing requirements. Document packaging alone
must not force a new physical history when equivalence is established. Conflicts
or unproved equivalence remain explicit; do not merge them opportunistically.
Preserve released grouping readers and never use cross-provider sequence numbers
as a physical-observation identity.

### 7. Separate processing capability from scientific selection

Use existing configuration ownership for versioned, validated input/processing
profiles. Evaluate fast trigger/pick requirements separately from richer
three-component refinement and physical-motion requirements. Counts stay counts;
response/orientation requirements for physical quantities cannot be bypassed.

Off-grid source exploration may retain promising seeds before they meet final
consensus, but only unchanged station/residual/distance acceptance can publish
a hypothesis. Bound work and deadline behavior. Preserve the legacy algorithm
and configuration hash exactly when the new strategy is not selected; hash the
new strategy explicitly because source configuration hashing is manual.
This does not select or calibrate either algorithm on natural events.

### 8. Integrate decisions with an independent test receiver

Connect evolving source/direct-motion evidence to target assessment, the existing
decision lifecycle, signed ordered expiring/cancellable test messages and an
independently running receiver. Reuse current contracts and readers where they
fit. The receiver must not depend on the research console staying open.

Exercise issue/update/cancel/expiry, duplicate/reordered/stale messages,
reconnect and receiver restart. Reproduce the input availability sequence and
decisions, not just final waveform products. Recorded or authored timing is
labelled accordingly; qualified receiver-before-shaking claims still need
qualified clocks, suitable evidence and scientific evaluation.

## Execution order and acceptance

1. **Continuous regional runtime:** production-ingress recorded inputs,
   multiplexed subscriptions, redundant sources, local fault isolation, explicit
   retirement and restart. Soak beyond present lifetime caps with a bounded
   active workload; test metadata changes, saturation, reconnect and slow storage.
2. **Measured native science:** diagnose admission, missing components, detection,
   refinement, phase, association and source failures on event and quiet/noise
   populations. Keep human labels, tuning/evaluation separation, protected criteria
   and uncertainty requirements. External references are not native picking success.
3. **End-to-end shadow decisions:** independent signed test receiver and
   availability/decision replay, with actual failure/recovery checks.
4. **Scale and completion:** larger networks, simultaneous hypotheses, tail latency,
   clock/storage/provider/receiver faults, remaining sensor/source tracks,
   accessibility/platform/packaging and every required completion criterion.

All 96 required rows remain. No static review, screenshot, passing test count or
intermediate regional slice declares software completion. No new generic audit,
approval or report framework is required. Use focused checks and the integrated
milestone aggregate under ADR-0081; record numerical/scientific results with their
actual evidence class and limits.

## Scope, alternatives and rollback

Rejected: raising lifetime caps, reducing the station minimum, widening residual
tolerances until a known event appears, one connection per station by default,
removing transport provenance, replacing Rust with a new service stack, or
activating existing warning gates to simulate integration.

Existing finite modes, runtime restrictions, provider permissions, immutable
evidence and readers remain intact. New continuous code is default-off until its
focused implementation supports the declared development mode. Recorded ingress
comes first; this decision authorizes no provider contact or longer network run.
Preserve the separate draft #212 instead of discarding or falsely completing it.
UI work resumes when needed for a concrete consumer, truthful display or required
accessibility, rather than as the default campaign queue.

If a new runtime path fails its acceptance, keep it unselected and repair that
path. Do not rewrite older evidence or relax its gates to make the new goal pass.
