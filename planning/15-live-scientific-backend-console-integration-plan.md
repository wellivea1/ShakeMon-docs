# Scientific Backend, Historical UI, Live Detection, and Alert Integration Plan

_Workflow reviewed: 2026-10-09 under maintainer direction and the [implementation consultation](../evidence/reports/2026-10-09-implementation-architecture-consultation.md); product and scientific promotion contracts retained._

## 1. Purpose and authority

This document owns the sequence by which scientific products become
authoritative backend state, enter the local protocol and native console, and
support continuous development shadow and, after applicable gates, opt-in local
experimental alert presentation.

The first end-to-end user is the person watching **Map + alert**. Start with the station tooling required to provide eligible, time-correct measurements. Continuous regional intake, source and direct-motion producers, a site assessment and the decision owner must all identify their inputs. Compare what the native card actually displays with the original state through update, withdrawal and recovery. Station explorer and Network monitor are additional consumers of the same observations and revisions. [Delivery sequence](03-iterative-build-plan.md#6-near-term-sequence) · [Regional runtime decision](../decisions/0105-continuous-regional-runtime-and-review213.md)

Product ownership is as follows.

- `planning/01` owns architecture and trust boundaries.
- `planning/02` owns clocks, evidence classes, metrics and claims.
- `planning/08` owns detector and picker selection.
- `planning/10` owns waveform eligibility and independent DSP checks.
- `planning/12` — source, arrival, shaking, intensity, uncertainty, and revision
  semantics;
- `planning/14` — console layout, interaction, accessibility, and performance;
- `planning/16` — GIS context, camera, monitored sites, privacy, and site-impact
  display integration;
- this document — end-to-end product/backend/protocol/console/mode convergence.

Historical playback is the first user-facing real-data mode. It is not the final
product. The same architecture progresses into historical system detection,
live shadow, and local experimental alert presentation.

## 2. Current implemented baseline

Already delivered:

```text
B0 — authoritative backend, product store, journal, snapshots/deltas
U0 — console authority cutover
B1 — verified historical-session backend
H1 — user-testable historical playback
GIS-0 — pure camera/display transform and map-module ownership
GIS-1 — deterministic bounded offline context
GIS-2 — private monitored-site registry and value-free unavailable impact
```

The scientific and client tree also contains:

- sample-coverage and ADR-0041 coverage-watermark component release;
- one downstream DetectorInputPipeline;
- response/filter/resampling/orientation/health/reset lineage;
- two bounded interpretable candidate methods with unselected thresholds;
- AIC refinement and explicit P/S assessment;
- `eew-station` integration and backend publication of station products;
- Products/Stations inspection and current schema-3 waveform markers;
- inert live-feed and local-notification presentation seams.

Do not rebuild these foundations. Extend them with authoritative new products.

## 3. Scientific entry gate

Gate A passes for the declared native 100 Hz observed vertical count development
representation and exact physical /5 development configurations; C1 is not run
and Gate B is not assessed. The backend defaults to the legacy response profile;
schema 5 now explicitly selects the admitted /5 development configuration and
records selection in summary /3. Current scope and
implementation pointers live in STATUS; completed experiment narratives remain
in their canonical reports.

A passing input representation is required before detector tuning and scientific
interpretation. It does not block historical UI use, product-contract work, or
inspection/debugging of designated development inputs under documents 03/09/10.
Count development /3 remains scoped under ADR-0080/0082. Physical /5 admission
does not transfer automatically to an application using a different profile.
ADR-0081 and document 10 govern new development checks. Historical frozen
experiments keep their original verdicts.

## 4. Target runtime

The continuous composition follows ADR-0105: provider supervision and multiplexed
subscriptions; identity/epoch-aware observation admission; station/instrument-owned
causal state; independent regional scientific tracks; separate decision/delivery;
and capture/replay inspection. Reuse existing modules, not new microservices.
Separate active science, bounded retry/terminal state and segmented durable history.
Test scoped faults, content generations after compaction, restart watermarks and
honest asynchronous persistence before claiming a long-lived runtime. The existing
finite runner is retained as an adapter, not a lifetime policy for that engine.

```text
input adapters
├─ bundled deterministic scenario
├─ verified historical session
└─ bounded live provider profile
          │
          ▼
authoritative scientific backend
├─ admission, normalization, component release, DSP, health
├─ station detections and picks
├─ event hypotheses, association, source, magnitude, arrivals
├─ station ground motion, shaking, intensity, and site impact
├─ event and local-decision lifecycles
├─ replay/live clock and mode
├─ product store and bounded journal
├─ monitored-site registry
└─ diagnostics
          │
          ▼
versioned local protocol
├─ coherent snapshots
├─ ordered idempotent deltas
├─ replay, viewport, site, and diagnostic commands
├─ capabilities and schema negotiation
└─ reconnect, catch-up, and resnapshot
          │
          ▼
native console
├─ map, waveforms, products, stations, lineage
├─ GIS context and client-local presentation state
├─ local notification preferences
└─ no scientific or decision authority
```

No mode-specific scientific implementation or UI-side shortcut is permitted.

## 5. Operating modes

Every snapshot, diagnostic bundle, and visible console state identifies its
mode.

### Offline demo

- project-authored deterministic products;
- complete revision/cancel/expire/fault sequence;
- bundled offline context and demo monitored site;
- no network or private data.

### H1 historical playback

- verified real waveforms and metadata;
- raw/admitted/legitimately available physical representations;
- replay, seek, gaps, station/channel state, provenance, and diagnostics;
- optional external reviewed reference, explicitly identified;
- no implication of system event detection.

### H2 historical system detection

- C1-supported frames drive one selected detector/picker baseline;
- station observations feed association and source revisions;
- external reference and system products remain distinct;
- arrival, shaking, site-impact, and decision products appear only when their
  producers and gates exist.

### Historical development event/source integration

- authored observations, explicitly external phase references or unselected
  system onsets exercise the same association/source/backend/client path;
- producer identity, evidence class, phase assumptions and threshold basis stay
  visible; system detections and external references remain separate;
- retrospective phase files use declared modeled availability, never inferred
  real-time availability or a captured-latency claim;
- this development milestone is not qualified H2 or warning capability.

### L1 live shadow

- one registered live provider profile uses the same backend/store/protocol/UI;
- provider, data, recordization, processing, product, protocol, and rendering
  ages remain separate;
- provider loss, reconnect, stale, restart, cancellation, and expiry are visible;
- no protective notification.

### A1 local experimental alert presentation

- applicable C3-qualified decision products may drive opt-in in-app, desktop,
  and audio presentation for configured monitored sites;
- issue/update/escalate/downgrade/cancel/expire/restart semantics are retained;
- public distribution and protective automation remain absent.

## 6. Software-completion critical path

### S1 — Validate the consumed development path

Finish the existing product/reference contract, inspect the small development
set, and validate identity, timing, units/epochs, causal state, validity and
independent numerical agreement for the representation actually consumed.
Reuse the current count-domain station seam and offline reference.

Diagnose failures through intermediate development values and focused tests.
Record pass, fail, insufficient evidence and explicit exclusions honestly.
A tooling/resource failure permits an engineering correction and development
repeat; a substantive scientific mismatch blocks promotion until resolved or
bounded. Do not drop a bad slice, fit away a timing error, or alter a protected
threshold to obtain a pass.

Named frozen registrations remain intact. Future engineering checks follow
ADR-0081 instead of repeating old private-execution binding protocols.

### S2 — transparent detector/picker selection

For each Gate-A-passing development representation, following document 08:

- run both existing interpretable methods on continuous chronological
  development exposure;
- retain unmatched detections for review;
- measure false picks per station-hour, precision, recall, AUPRC, pick error,
  uncertainty coverage, accumulation wait, compute time, memory, and CPU;
- preserve health/reset/units/timing/lineage;
- tune only on development data;
- freeze a chronological protected partition;
- select one baseline only if the evidence supports selection.

Protected comparison and production selection require Gate B and frozen criteria.
Candidate evaluation does not qualify P/S picking or physical representations.

Until then, `ThresholdBasis::Unselected` remains visible throughout the backend
and UI.

### S3 — first revisioned event/source vertical slice

Build the minimum useful event path:

```text
station detections and P picks
→ bounded multi-hypothesis association
→ point-source origin time and location
→ explicit depth and magnitude state
→ uncertainty and geometry diagnostics
→ P/S arrival fields
→ backend revisions
→ historical console replay
```

Required behavior:

- multiple hypotheses may coexist;
- stable event IDs and monotonic revisions;
- pick assignment may revise, reject, split, merge, supersede, cancel, and
  expire;
- no silent one-cluster event authority;
- fixed-depth, magnitude-unavailable, and out-of-region states are explicit;
- source uncertainty and catastrophic-error sentinels are retained;
- external reviewed reference remains separate;
- the console renders products but computes none of them.

S3 development integration is the current product milestone. It can proceed on
labelled authored, external-reference and unselected observations. C1, S2/Gate B
and the relevant source evidence still gate promotion and qualified H2 claims.
Use the existing lifecycle owner for event identity/revisions; do not introduce
a competing event authority. A pure `eew-source` module/crate should serve the
actual association/locator consumer and share travel arithmetic with arrivals.

### S4 — ground motion, intensity, and monitored-site impact

Direct observed station motion is independent of source association and may be
implemented first. Source predictions and source-based site impact require an
authoritative source.

Independent station motion now has an opt-in finite-window development MMI
inspection through the backend and client; [ADR-0097](../decisions/0097-finite-window-development-station-mmi.md)
owns its distinct PGA/PGV bases, original-input binding and unknown total
uncertainty. Opt-in causal waveform local magnitude now revises the actual source
owner and reaches client inspection; [ADR-0098](../decisions/0098-causal-development-local-magnitude.md)
owns its original ML scale, finite WA response, source-conditioned windows,
correlated support, clipping/refusal and unknown total uncertainty. Magnitude-only
updates preserve the source lease and reuse unchanged arrival identities.
An opt-in local direct-motion envelope now consumes actual independent station
motion through backend revisions, sample-age deadlines, expiry and client maps/
inspection. Planning/12 section 7.3 owns its authored operator, unknown uncertainty,
correlated support and limits. Original BA08 source reference scenarios now follow actual source revisions and
leases through backend/client, with explicit Mw compatibility, point-surface
distance, declared uniform Vs30 and unknown total uncertainty; planning/13 owns
the numerical reference. Current native ML cannot supply Mw. Calibrated magnitude
distributions/saturation, selected regional source prediction/intensity,
observation update/fusion, spatial/site applicability and
monitored-site impact remain open. The
station conversion does not depend on completing the source-prediction branch below.

The [complete natural combined census](../evidence/reports/2026-11-13-six-station-development-inputs-and-reference.md#combined-natural-mmidirect-motion-preparation-diagnostic)
now measures all 18,492 original bodies and their stage/schema subtotals using the
existing production preparation seam. Gzip level 3 fits 224,195,389 retained bytes
under the unchanged 268,435,456-byte guard, with original-body round trips and actual
adoption checked. No chunk/index/cache or new format was needed. Reuse this census
for a new concrete refusal; do not repeat the storage investigation without a new
cause. Retained bytes do not measure process working set. A further granularity,
streaming or transient-memory change still needs attribution of its actual bound.

```text
causal station PGA/PGV observations
├─ finite-window station MMI inspection (separate PGA/PGV bases)
└─ direct observed-motion nowcast
source revisions + evolving provisional magnitude
└─ source-based regional prediction
observed nowcast + source prediction
→ transparent observation update
→ explicit product disagreement
→ intensity products with declared semantics
→ monitored-site impact
```

Rules:

- observed, predicted, updated, fused, and finalized products remain distinct;
- no silent maximum or average;
- a fused product requires a named, accepted rule;
- uncertainty, support, age, extrapolation, and stale state remain visible;
- the backend evaluates site impact from authoritative products;
- the renderer never samples pixels or map colors to create science.

### S5 — event and local-decision lifecycles

Implement separate state machines:

```text
event hypothesis:
  birth / update / split / merge / supersede / cancel / finalize / expire

local experimental decision:
  issue / update / escalate / downgrade / cancel / expire
```

The notification router consumes decision products. It cannot issue or alter a
decision.

The opt-in saved-site replay consumer connects explicit observed-motion thresholds
and conditional source-model probability/nominal-arrival profiles to those existing
Rust decision records; [ADR-0100](../decisions/0100-development-site-policy-replay-previews.md).
Original inputs, separate producer episodes, hysteresis, replay leases and bounded
recorded history remain visible in the site panel. The default volatile replay namespace
is separate from the immutable host-clock delivery ledger. Explicit private development
reconstruction reuses its original owner; [ADR-0102](../decisions/0102-development-private-replay-reconstruction.md). This adds no default
threshold, posterior/total-uncertainty qualification or notification authority.
Regional/qualified policy, qualified durability and applicable C3 gates remain.

Published /1 histories can retain only visited playback states. The local forward
integration now services same-time parent groups and known expiry transactionally;
unchanged scientific input keeps its original lease. Authored forward navigation
and restoration match semantic episodes; rebind Updates/bounded history may differ.
Rewind remains fresh. Deterministic full historical evaluation and backward
equivalence remain open; native-envelope equivalence is insufficient. See the
[ADR-0100 clarification](../decisions/0100-development-site-policy-replay-previews.md#visited-state-semantics-clarified-after-review-197--2026-11-13).

The [fresh Opus 5.5 Max source
review](../../target/validation/claude-opus-5-5-policy-timeline-20261113-review.txt)
recommends the following bounded forward integration:

1. Preserve retained `at_ns` values and evaluate each same-time group containing
   a direct-motion or source-prediction parent inside the existing publication
   transaction. Stage real nominal-reference revisions and advance the bounded
   policy owner; serialize the final preview/evaluation pair once.
2. Rebinding unchanged scientific input must not renew its lease or resurrect
   a terminal episode. A refused final pair must discard intermediate owner work.
3. Compare semantic actions, levels, causes, deadlines and final owner states
   across direct seeks, canonical cuts, sub-lease visits and private recovery.
   Exclude rebind-only updates from that comparison. Rewind remains a fresh
   authority at its target; do not claim backward equivalence from this increment.
4. Reuse one preparation per fixture. Use one opt-in retained-natural check for
   interval boundaries, distinct parent instants, forward-seek cost and added
   journal work. Add a worker only for measured owner responsiveness problems;
   add a format only for a named consumer needing complete semantic history.
5. Use focused checks while editing and one aggregate at the integrated exit.
   Extend the existing PR rather than adding stacked drafts while hosted CI is
   blocked. Preserve released readers, original histories and explicit bounds.

The retained-natural release check now measures a 43.521-second forward seek
against the declared 2-second owner budget, while original products and sampled
intervals pass. Published `7a92ed5` extends the existing single worker/latest
replacement queue to paused forward replay work. Its scoped owner-admission
measurement passes during a 43.616-second job, preserving original products and
scores. Control/reconnect/host expiry stay live; stale results are refused and
one complete cut uses existing output/checkpoint controls. Native caption/history
review and the full integrated aggregate pass; running settlement and backward reconstruction remain
inline. Report total job time separately: offloading is not a faster scientific
computation. No new format or persistent timeline is justified by this measurement.

Forward commands on the old session are refused retryably while a requested
archive Open is running or queued; Open may still supersede a forward cut. The
fresh Max follow-through compares complete snapshots and policy epochs, verifies
delivery to a new connection without an old-command retry, and exercises both
durable-site-write/cut completion orders. Existing delivery/site-write ownership
satisfies those tested cases without an extra barrier. Cancellation-to-resume
delay and broader attached-authority combinations remain unqualified; see the
[consolidated checkpoint](../evidence/reports/2026-11-13-six-station-development-inputs-and-reference.md#original-metadata-position-and-max-review--2026-11-14).

M4 now has an opt-in platform-local signing consumer in the existing daemon and
console; [ADR-0101](../decisions/0101-development-signed-local-state-messages.md).
Original /3 message bytes, product identities and replay clocks remain intact.
Pinned Ed25519 readers enforce a fresh connection challenge, contiguous sequence,
duplicate suppression, expiry and host UTC/monotonic continuity before the
existing reducer adopts state. Reconnect uses its coherent snapshot. Development
keys permit manual pin overlap. An explicit private checkpoint now re-verifies
original inputs and software, retains science/policy state and resumes paused
through the existing snapshot reader with a fresh transport epoch. File flush and
atomic replacement are distinct from open directory/power-loss qualification;
host-clock authorities remain separate. Automated trust governance, complete durable
reconstruction, external message semantics, post-event outcomes and qualified
distribution latency remain open. This consumer adds no delivery authority.

The opt-in [post-session station review](../../schemas/post-event-station-motion/v1/README.md)
now retains original causal-window PGA/PGV maxima as separate final/review-only
products, with complete original payloads, clocks, hashes and missing/clipped
support. The backend/client preserve original science and policy history and
exclude these payloads from current motion/policy parents. Review readiness can
extend modeled playback beyond the raw-session end. This is not finalized
acausal DSP, JMA, a spatial impact field or damage assessment; broader post-event
site/field and original-time evaluation profiles remain open.

The bounded [original policy evaluation companion](../../schemas/site-policy-evaluations/v1/README.md)
now retains bodies at their decision cuts, separately from the released preview.
Original scores, profile/parent/reference hashes, site revision and clocks bind
to the existing records and appear in the saved-site timeline. Shared byte/slot
admission, history bounds, private-site deletion and reconstruction apply.
Older missing bodies remain explicit; later motion or changed sites cannot fill
them. The separate [post-session saved-site review](../../schemas/post-event-site-motion/v1/README.md)
now evaluates submitted native windows with the existing point operator at their
original clocks, retaining separate source, source-MMI and direct tracks. Winning
original envelopes, support counts, site snapshots and the frozen policy cut
survive private reconstruction. The client compares original/later amplitude
references only for unchanged site revisions and compatible tracks; absence and
changed applicability remain unavailable. Work/byte limits, final identities and
privacy deletion apply. Full original geometry custody, independent historical-command
attestation, complete natural-session outcome evidence, finalized DSP/JMA, calibrated
spatial impacts and damage profiles remain open.

### S6 — live shadow

The immediate engineering target is now the continuous regional composition in
ADR-0105, using recorded inputs through production ingress before authorized live
sources. The one-station finite mode below is a preserved compatibility baseline,
not evidence that multi-station continuous operation is implemented. Do not raise
its lifetime caps or reduce source support to simulate that capability.

The new path must retire obsolete working state without replaying its full history
on every update, reconcile redundant delivery without losing provenance, isolate
source failures from independent motion, and measure queue age/residence separately
from capture completion. A pre-durable normalizer needs truthful admitted-input
identity and persistence state; the existing mandatory CaptureReceipt cannot be
invented. Consumer-bound profiles preserve old defaults and exact config authority.

Continue from live evidence to target policy and a separate signed test receiver;
UI connection and signed local snapshots alone do not complete this stage.
Development engineering does not establish qualified L1 operation or authorize
public warnings, protective action, provider contact or longer network runs.

#### Existing finite adapter and preserved contracts

The default-off finite daemon station option now consumes reverified, exactly
pinned normalized records through the shared /5 DSP, deadline assembly and
unselected station processor. Native candidate/pick envelopes use the existing
product-store admission rules and bounded private output. Explicit
`eewd --serve --development-live-shadow` connects this same owner to the background
backend and console, under the configured finite development profile. A bounded
[station-health product](../../schemas/development-station-health/v1/README.md)
retains exact admitted metadata/capture identities, original clocks, support and
failures without authoring motion or uncertainty. Actual transport events and
declared monotonic receipt silence are separate; host-UTC age is unqualified.
Fresh-epoch attachment, atomic refusal, full native-prefix coalescing, signed idle
updates/reconnect and UI-independent failure publication have authored checks.
Replay controls and replay-reconstruction authority are excluded in this mode.
The additional default-off `--development-station-motion` consumes the same /5
frames with the existing independent observer. Original station PGA/PGV /2
envelopes and ordered revisions reach the backend/client without association.
[Station-health /2](../../schemas/development-station-health/v2/README.md) adds
motion support/configuration counters while retaining the /1 reader. Actual
same-process processing clocks and a 30-second monotonic lease govern availability
and withdrawal; host UTC and source-clock accuracy remain unqualified. Known loss,
capture failure and finite completion withdraw original bodies; continuity resets
retire unadmitted revisions before a new episode. Bounded history reserves
withdrawal capacity. Default-off `--development-direct-nowcast CONFIG_JSON` now
projects original station inputs through the authored local operator to separate
PGA/PGV grids; [direct /2](../../schemas/direct-motion-nowcast/v2/README.md) separates
evaluation/completion clocks and [health /3](../../schemas/development-station-health/v3/README.md)
binds literal/derived configuration and support counts. Monotonic expiry, original
withdrawal, bounded histories and comparison/computation refusal are retained.
Client display withholding does not qualify source age or delivery accuracy.
Default-off `--development-source SOURCE_CONFIG_JSON` also connects original
unselected picks and admitted receiver epochs to the shared bounded association,
location, event lifecycle and conditional P/S arrival owners. Literal configuration
is retained before contact. [Source /3](../../schemas/source-revision/v3/README.md)
adds actual fit/publication clocks and monotonic expiry; [health /4](../../schemas/development-station-health/v4/README.md)
retains /1–3 readers. Backend admission binds original native envelopes, phase
assumptions and derived arrivals atomically. Finite completion, loss and capture
failure withdraw products; reserved bounded output survives a held worker lock.
Client display leases withhold stale/disconnected fields without changing their
original bodies. No live magnitude/prediction/policy children, calibrated coverage,
qualified timing or warning capability follows from this consumer.
Saved-site conditional nominal P/S references now consume original finite live
source /3 revisions using explicit backend completion/publication clocks,
original parent hashes and minimum monotonic display leases. The native console
schedules idle lease repaint, uses reference-only arrivals without a replay
clock, and distinguishes live mode/provenance from replay. Its Sites workspace
retains the existing private workflow in focused tabs; exact coordinates remain
in Details. [Presentation direction](14-native-console-ui-design-specification.md#142-current-integration-direction-and-consultation)
and [site reference contract](16-gis-mapping-location-awareness-integration-plan.md#93-site-impact-estimate)
own remaining integration. Live magnitude/prediction, motion-site/policy clocks,
complete loss/age
observability and qualification remain open. Retained natural complete-record prefixes under
authored ingress/processing clocks are development checks, not captured or
prospective latency evidence; original archive receipt lineage remains intact.

Register one exact live stream profile and measure actual provider behavior:

- receipt timing;
- recordization and component spread;
- metadata refresh/version selection;
- provider loss and reconnect;
- observation accumulation;
- DSP, detector, association, product, protocol, and render latency;
- stale, restart, cancellation, and expiry behavior.

Archive recordization is not live timing evidence. L1 uses the same product path
as H2 and keeps protective notification disabled.

### S7 — experimental software-complete release

After the scientific vertical slice exists, complete the remaining software
rows:

- overload, chaos, restart, recovery, and degraded-mode behavior;
- complete age, queue, latency, version, and divergence observability;
- signed config/model artifacts and key rotation;
- SBOM, notices, Corresponding Source, provenance, and secret scanning;
- reproducible builds;
- installers/services, upgrade, rollback, integrity, and uninstall;
- Windows, macOS, and Linux packaging smoke tests;
- sanitizers, JUnit, coverage, and a second execution environment;
- independent review.

The completion command remains nonzero until every required software criterion
is implemented.

## 7. Console integration by product stage

### Existing station detections and picks

Already implemented:

- Products and Stations views;
- exact schema-2 waveform markers;
- threshold, quality, reset, timing, detector/refiner, and source lineage;
- explicit station-local/no-event/no-warning scope;
- orphan, ambiguous, and unplaced notices.

The map may emphasize an authoritative station location. It may not create an
event marker or source geometry from unassociated station products.

### S3 event/source products

Add:

- event-hypothesis list and lifecycle;
- pick assignment and disagreement inspection;
- source revision history;
- point-source location and uncertainty;
- external-reference versus system-source comparison;
- P/S arrival fields and monitored-site arrival intervals;
- cancellation, supersession, finalization, and expiry.

### S4 shaking/site products

Add:

- station ground-motion observations;
- predicted, direct-observed, observation-updated, fused, and finalized layers;
- uncertainty/support/age/extrapolation views;
- available monitored-site impact;
- explicit product disagreement.

### S5 decision products

Add:

- issue/update/escalate/downgrade/cancel/expire timeline;
- evidence and policy provenance;
- monitored-site applicability;
- notification delivery state separate from decision state.

No display product changes scientific or lifecycle authority.

## 8. GIS and location lane

GIS-0, GIS-1, and the current value-free GIS-2 path are complete.

The registered GIS-3 PMTiles/MVT candidate fails semantic preservation; the
registered GeoPackage candidate passes semantics and containment but fails its
steady-query performance gate. Both exact stacks are killed for that role.

Until S3 advances, GIS work is limited to:

- concrete regressions;
- accessibility or H1 user-testing fixes;
- product views required by source, arrival, shaking, site-impact, or decision
  products;
- a new detailed-context lineage only after a demonstrated requirement and new
  registration.

A basemap remains context, not evidence. A monitored site remains private local
input, not a station. Site impact remains explicitly unavailable until
scientific producers exist.

## 9. H1 user testing as a standing lane

Continue bounded physical testing of:

- session opening/refusal;
- map/table/waveform synchronization;
- component and unit comprehension;
- gaps and unavailable spans;
- replay, seek, speed, reconnect, and stale states;
- provenance and diagnostics;
- monitored-site privacy and deletion;
- accessibility, scaling, and performance.

User observations are engineering and UX evidence, not scientific validation.

## 10. Gate semantics

A gate controls evidence use and promotion, not unrelated implementation.

- C1 blocks real detector tuning and natural-record performance claims.
- C1 and Gate B do not block labelled S3–S6 development integration; outputs
  retain their actual evidence class and cannot support qualified H2 claims.
- A C1 failure does not invalidate H1 playback or deterministic UI testing.
- Detector-selection evidence does not create association or source authority.
- Association evidence does not create shaking or decision authority.
- Live shadow requires measured live provider behavior.
- Alert presentation remains inert until authoritative decision products and
  applicable C3/mode gates exist. Development previews are not notifications.
- Operational qualification remains separate from software completion.

## 11. Cross-language and evaluation discipline

For development, test actual producer output against the independent reference,
use identified permitted development inputs, and keep original artifacts
immutable. Fresh output directories prevent accidental replacement. Inspect
local intermediate values and correct ordinary compatibility/tooling failures
under documents 03/09/10. Keep provider data and private diagnostics out of Git.

For protected or explicitly registered execution, freeze the code/configuration,
inputs, metrics, thresholds, limits and access sequence before access. Follow
the exact registration and record every outcome. Do not inspect or repurpose a
protected artifact merely by calling the run development.

Separate implementation integration from evaluation release: routine engineering
can finish with its tests. An additional exact binding/merge is needed only when
the chosen frozen registration requires it.

## 12. Review and churn controls

- one coherent feature/milestone per new PR; split for understandable review and
  dependencies, rather than an arbitrary line quota;
- focused package/consumer tests and relevant Clippy per increment; one full
  aggregate at integrated feature/milestone exit, before PR readiness, merge or
  release, and after relevant cross-cutting changes; do not repeat it for each
  draft increment;
- routine engineering uses code, tests, and a PR;
- one ADR only for a durable decision with material alternatives;
- one registration and consolidated report per protected/promotion comparison;
  routine development checks retain compact versioned results;
- preserve negative evidence;
- do not duplicate experiment history in current status or goal documents;
- update STATUS at feature/milestone delivery or a blocker change, and affected
  completion rows when state, evidence or remaining work changes materially;
- GOAL_PROMPT is stable; no per-increment cursor, chronology, report or ADR;
- freeze lifecycle, ledger, audit, host and registration expansion except a
  demonstrated defect or consuming feature need; preserve readers and controls;
- avoid new intermediate formats or CLIs without an actual consumer; use
  existing provenance and original model/config byte identities;
- no new map-format or broad UI campaign before S3 unless a concrete regression
  requires it;
- hosted CI is unobserved until jobs execute;
- merge status and local test count do not substitute for independent review.

## 13. Application milestones

```text
H1 — historical playback application                 passed
Historical development event/source integration      partial; current scope in STATUS
H2 — historical system-detection application         pending S2/S3
Continuous regional development runtime              pending ADR-0105/S6
L1 — qualified live-shadow application               pending S6 and its evidence
A1 — opt-in local experimental alert presentation    pending S5/S6
SC — private experimental software-complete candidate pending S7
```

These milestones do not imply operational qualification.

## 14. Claim boundary

Until later gates explicitly pass:

```text
software_complete = false
operationally_qualified = false
warning_capability = absent
public_alert_distribution = absent
protective_automation = absent
```

The persistent console boundary remains:

```text
EXPERIMENTAL REPLAY / RESEARCH SOFTWARE
NOT AN OFFICIAL EARTHQUAKE WARNING SOURCE
DO NOT USE FOR PROTECTIVE ACTION
```

## 15. Immediate action

Use STATUS for the next bounded increment on the continuous regional path in
ADR-0105. Preserve old results, protected rules and every M1–M7 completion
commitment. The D1/D2 sections below retain the historical integration contracts;
they are not a request to repeat delivered work or resume cosmetic UI sequencing.
Do not publish a standalone travel-time wrapper before its consumer exists.

### D1 — historical event/source products from external phase references

1. Add a bounded Rust STP phase reader for SC-AD-09, cross-checked against
   `primary_development_join.parse_phase` in the existing Python reference.
   Preserve decimal UTC, full station/channel/provider identity and the provider
   origin; report malformed/ambiguous records and catalog differences explicitly.
2. Admit an optional hashed phase reference through the existing historical
   session reference owner. Resolve coordinates from exact admitted StationXML
   epochs; refuse missing/ambiguous epochs and validate geographic coordinates.
3. Implement bounded multi-hypothesis association and scoped point-source
   origin/location in pure Rust. Share the travel kernel with arrival products,
   retain actual model/config identities, and declare all region/depth/distance
   limits. Report residuals, support, geometry and convergence. Fixed depth,
   unavailable magnitude and uncalibrated/unknown uncertainty remain explicit.
4. Drive existing event lifecycle authority and publish actual EventHypothesis,
   SourceRevision and ArrivalField products through the backend/protocol/console.
   Schedule external references at declared modeled availability; retrospective
   phase timestamps alone do not prove real-time availability or system picking.
5. Check authored recovery, simultaneous events, assignment revisions,
   split/merge/cancel/expiry, bounds/refusals and deterministic replay. Diagnose
   one actual coincident multi-station development window with uncertain provider
   references when permitted inputs are available. Reuse recorded development
   inputs under their rights; any new acquisition needs its actual authorization.

### D2 — system-onset hypotheses and independent station motion

1. Delivered: explicit labelled H1 development selection of the exact admitted
   /5 configuration, recorded in DetectionRunSummary /3. Legacy defaults/readers
   remain. Authored replay/refusal checks and four retained natural contexts
   match configuration hashes and exact candidate/pick onset grids. Admission
   applies only to the selected exact scope; see STATUS for current checks.
2. Delivered: schema-6 unselected system onsets use the same associator and
   publisher under a distinct producer/authority. Original P/S assessment remains;
   indeterminate exclusion is default and conditional P interpretation is explicit.
   S is never recast as P. Authored coexistence, timing, replay/expiry/refusal and
   natural single-station checks are linked from STATUS; no classification tuning.
3. Implemented development scope: independent causal finite-window station PGA/PGV
   (SC-SP-16), native and fixed-FIR conversion, original units/grids/health,
   explicit delay/history, unknown uncertainty, renewable revisions/expiry and
   client inspection. [ADR-0096](../decisions/0096-independent-development-station-motion.md)
   owns the operator choice; STATUS owns integrated validation and four retained
   natural-context convolution checks. Calibrated spatial nowcast, broader amplitude
   qualification, calibration and live continuity remain open.
   Original admitted contributing metadata positions are independent of physical
   eligibility in historical/live motion. Missing/conflicting positions and
   unavailable PGA/PGV remain explicit; geometry supplies no measurement or
   contribution. Compact native inspection wraps qualifications and original
   component/window values; the consolidated checkpoint above owns its checks.
4. Delivered development diagnostics on two fixed coincident DJJ/PASC/GSC
   windows, retaining exact system/reference/catalog identity and time comparisons.
   Per-file schema-6 StationXML URLs preserve retrieval provenance; original
   assessments and the four-station fitter minimum remain. Initial three-station
   windows produce no source; the later permitted six-station development window
   supports a provisional external-reference fit under the declared revised grid.
   System-onset support remains insufficient. STATUS owns the compact result.
   No accuracy, calibrated coverage, qualified H2 or
   warning-latency claim follows. S2 labels/continuous evaluation/Gate B/frozen
   protected selection proceed as a separate lane.
