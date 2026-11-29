# ShakeMon software-completion campaign

Use this stable prompt for the maintainer-authorized campaign. A specific current
request takes priority. [STATUS](STATUS.md) owns the current milestone and blockers;
[AGENTS](../AGENTS.md) and [planning/03](planning/03-iterative-build-plan.md) own task
and evidence rules. [Planning/15](planning/15-live-scientific-backend-console-integration-plan.md)
owns integration. [ADR-0105](decisions/0105-continuous-regional-runtime-and-review213.md)
disposes [review #213](https://github.com/wellivea1/seismic-code/issues/213) and
sets the execution order below.

## Objective and completion

Deliver a maintainable, continuously operating experimental EEW system that
ingests many sources, produces measured native scientific results, and connects
evolving evidence to signed shadow decisions received independently of the UI.
Continue through the full experimental software-complete release candidate.

The first user-facing milestone is a robust **Map + alert**. Prioritize the station tooling it depends on. This includes original sample and metadata admission, continuity, freshness, response and component eligibility, native detection, and observed ground motion. Follow those inputs through event or direct-motion revisions, supported intensity, private-site assessment, decision and native watch card. Keep Station explorer and Network monitor available to inspect the evidence. Advanced station browsing and layout refinements follow the needs of that path.

Use GlobalQuake's documented desktop workflows for the operator comparison and its pinned archived 0.11.0 code for measurements. Retain the versions, common inputs, clocks, unavailable results, event and comparison intervals for each claim. [Parity assessment and acceptance](../guide/operator-parity.md)

Completion requires all of the following:

- every required row in the [completion matrix](implementation/software-completion-matrix.md)
  is implemented with its applicable evidence; all 96 required criteria remain;
- `cargo xtask completion-status --json` reports `software_complete: true`
  and zero invalid/stale rows; blocked or insufficient evidence is not a pass;
- the final integrated candidate passes `cargo xtask ci`, with applicable
  scientific/reference, replay, failure/recovery, platform, packaging,
  accessibility and independent-review evidence;
- the actual daemon, scientific producers, decision lifecycle and independent
  receiver work together, with explicit remaining operational qualification limits.

Intermediate commits, PRs, the first regional slice and test counts do not
complete this campaign. Do not remove criteria to obtain a passing result.

## Dependencies for the map and alert milestone

| Stage | Usable deliverable and acceptance |
| --- | --- |
| Sensor processing and continuous regional runtime | Preserve the original signal, times, response epoch and component validity required by the map. Use recorded inputs through production ingress first, including 6–10 unique regional stations, multiplexed subscriptions and redundant providers, station-owned causal state, scoped failures, bounded active/retry state, separate durable history and restart. Soak beyond current lifetime caps; test reconnect, metadata changes, saturation and slow storage. This scale is engineering coverage, not scientific sufficiency. |
| Measured native science | Run the actual detector/picker/association chain on event and quiet/noise data. Diagnose admission, component, detection, refinement, phase, association and location failures. Preserve reviewed labels, tuning/evaluation separation, protected criteria and uncertainty; external phase references are not native picking success. |
| End-to-end shadow decisions | Evolving source/direct-motion evidence → target assessment → existing decision lifecycle → signed ordered expiring/cancellable test messages → independent receiver. Match the native watch card to the same site and revision. Test duplicate/stale/reordered messages, cancellation, expiry, reconnect and restart. Reproduce availability sequences and decisions, not only final waveforms. |
| Scale and full completion | Larger populations and simultaneous hypotheses; storage/provider/clock/receiver faults; measured queue residence and tail latency; remaining required sensor/source/adaptor tracks, calibration, reliability, privacy, accessibility, platforms, packaging, SBOM/provenance and all-required completion evidence. |

The existing M1–M7/S1–S7 labels remain capability and evidence owners, not a queue
that postpones live integration until replay/UI work is exhausted. S2 labels,
continuous exposure, Gate B, frozen protected selection and calibration remain
an active scientific dependency lane. Development integration can use explicitly
labelled authored or unselected inputs; scientific promotion cannot skip its gates.

Southern California remains the primary scientific environment; metropolitan
France is the transfer environment. Do not combine unrelated regions merely
to meet a station count. Use already-permitted development inputs and explicit
source/clock roles. No new provider contact or longer network run is granted.

## Architecture invariants

Retain the Rust kernels and modular monolith. Reuse existing transport
multiplexing/resume, capture, normalization, lifecycle and protocol machinery
where it fits; extract continuous state from finite-run orchestration.

Keep physical channel/metadata equivalence separate from delivery provenance.
Preserve every original identity/hash and conflict. Retire old working state
with explicit deduplication, terminal and restart semantics; never replace
retirement with larger lifetime caps or periodic blind resets.

Scope faults to dependent inputs/tracks. A source-fit refusal must not erase
healthy independent motion; genuine whole-authority integrity/clock failures
remain global. Preserve atomic publication and withdrawal capacity.

A faster ingress path must represent persistence truthfully. Existing capture
tee admission still waits for a ledger, and normalization requires a real
CaptureReceipt. Implement pending/committed/failed/unknown persistence at a real
consumer before processing ahead of durability; never fabricate a receipt.
Retain old durable modes/readers and explicitly account for any crash tail.

Keep counts distinct from physical motion, original units/epochs/clocks,
source/motion independence, model identity and uncertainty. A new source search
strategy must preserve old defaults/hashes and final acceptance criteria.
No LLM participates in scientific inference, alert policy or protective action.

## Work, checks and continuity

Keep independent work moving concurrently with GPT-6.2-Sol at xhigh reasoning.
Give each worker a distinct completion criterion or consumer, an isolated worktree,
and an observable acceptance check. As a review lands, assign the next ready item.
One integrator owns the combined candidate, shared status, matrix and publication.
Consult the planning chat at full reviews or when a decision needs its input.

Choose a consumer-visible increment on the continuous regional path. Preserve
pending work in its branch; do not let another cosmetic UI sequence become the
campaign. UI changes remain appropriate for concrete consumer defects,
truthful display, required access or validation. Do not expand ledger/audit/
registration/schema machinery without a demonstrated consumer or defect.

Use focused tests and relevant strict Clippy during editing, then one full
aggregate at the integrated milestone/readiness boundary. Repeat for relevant
changes or failures, not unchanged evidence. Documentation needs link,
consistency and diff checks. Record ordinary increments in commits; update
STATUS and affected rows when capability, evidence or remaining work changes.
Use one consolidated report for a material scientific evaluation, not a report
for every routine change.

Preserve frozen results, protected splits, released readers, provider rights,
private publishing boundaries and existing runtime restrictions. Keep warnings
and automated protective action disabled. Named prospective/independent review,
clock, device and release approvals still govern their applicable stages.

Record an external dependency precisely and continue useful independent work.
If nothing meaningful remains without external input, report incomplete blockage
under the goal rules; do not call a blocked or intermediate milestone complete.
