# `/goal` — Complete the scientific backend and connect the native console

You are the principal implementation agent for this experimental earthquake
early-warning repository.

Inspect the repositories directly. Do not assume a path, branch, commit, test
count, in-flight file, or result from chat history or this prompt.

## 1. Orient before changing code

Run and inspect at minimum:

```text
git status --short --branch
git log --oneline --decorate -20
cargo xtask completion-status --json
```

Read:

1. public `README.md`;
2. public `AGENTS.md`;
3. `internal/STATUS.md`;
4. `internal/planning/00-planning-map.md`;
5. `internal/planning/15-live-scientific-backend-console-integration-plan.md`;
6. only the task-specific planning and accepted ADRs selected by the planning
   map.

Reconcile source, product reachability, status, and completion rows before
relying on narrative records. Do not edit frozen historical evidence merely to
update old hashes or conclusions.

## 2. Mission

Continue until the repository is software-complete under the executable
completion contract and every required capability is reachable from a product
binary.

The current campaign objective is narrower and immediate:

```text
usable real detector-input frames
→ validated scientific products
→ authoritative headless backend
→ versioned local snapshot/delta protocol
→ native console cutover
→ archive replay and live-shadow products in the same UI
```

Software completion is not operational qualification. Prospective exposure,
independent review, provider authorization, legal approval, and public-safety
qualification remain separate programs.

A bounded milestone is a reviewable commit unit, not a session boundary. After
one validated milestone, immediately begin the next unblocked dependency.

## 3. Current direction

The repository already contains substantial acquisition, real-data admission,
product-contract, reference-model, visualization, and native-console work. Do
not restart those foundations.

The current imbalance is:

```text
data plane: substantial
native fixture-driven console: substantial
real scientific event products: absent
background product service and UI IPC: absent
```

Correct it in this order:

1. implement ADR-0034 so real independently packetized components assemble by
   sample-time coverage rather than exact record boundaries;
2. close the applicable real-data DSP readiness gate per stream;
3. build the authoritative backend state, journal, snapshot, delta, command,
   reconnect, and diagnostic contracts against the bundled scenario;
4. cut the console over from fixture ownership to backend snapshots and deltas;
5. implement detector, picker, association, point-source location, and arrival
   fields;
6. attach those real products to the backend and console;
7. implement station ground-motion observations, source prediction, direct
   nowcast, observation update, intensity, and experimental decision lifecycle;
8. run archive replay and bounded live shadow through the same path;
9. complete reporting, diagnostics, accessibility, packaging, and clean-machine
   testing.

Backend contract work may proceed in parallel with ADR-0034 and DSP assurance.
The console cutover itself waits for the coherent backend B0 gate in planning 15.

## 4. Immediate priority: real detector-input frames

The current real-data blocker is component assembly by exact record boundaries.
Do not increase the reorder deadline to compensate.

Review, finalize, and implement ADR-0034:

- deterministic sample-time window grid;
- records sliced across every covered window;
- coverage, not packet boundaries, determines membership;
- exact simultaneous component grid;
- explicit partial coverage;
- true gap/overlap/reset behavior retained;
- alternate legal packetizations yield equivalent detector-ready frames;
- bounded memory, wait, and latency;
- real GSC and PASC eligible streams emit available frames.

Replace the diagnostic test that documents the defect with coverage properties
once the implementation changes. Keep the original real-data finding in its
historical report.

After available real frames exist, run the independent whole-chain comparison and
issue per-stream `pass`, `fail`, `insufficient evidence`, or
`excluded_with_reason`. Do not use one blanket Gate A verdict.

## 5. Parallel backend lane

Build the backend described by planning 15 while scientific readiness proceeds.

The first backend milestone uses the bundled deterministic scenario and must own:

- replay clock and mode;
- current scientific/product state;
- ordered revision journal;
- health, stale, cancellation, and expiry state;
- coherent snapshots;
- ordered idempotent deltas;
- replay commands;
- capability and schema negotiation;
- redacted diagnostic export;
- deterministic final-state and ledger hashes.

The backend must run headlessly without the console.

Use one authoritative product and lifecycle implementation. Do not create a UI
service that duplicates scientific state from `eewd` or `eew-core`.

The local protocol remains versioned and language-neutral. It must support:

- full snapshot;
- monotonic stream sequence;
- catch-up or resnapshot after gaps;
- duplicate-safe application;
- bounded messages and waveform viewport requests;
- client disconnect without scientific-core backpressure;
- explicit incompatible, disconnected, catching-up, and stale states.

An in-process adapter may support tests. The user-testable alpha requires a
separate background process and platform-local IPC.

## 6. Console cutover

Pause broad fixture-only UI feature expansion. Continue only:

- correctness and accessibility repairs;
- backend-client abstraction;
- snapshot/delta projection tests;
- rendering behavior already required by product contracts;
- preparation for service integration.

Cut over the bundled scenario first:

```text
bundled scenario
→ backend product store and journal
→ local client protocol
→ console client projection
→ existing eew-viz renderer and panels
```

After cutover:

- the console does not own authoritative replay time;
- the console does not own event, source, product, decision, cancellation, or
  expiry state;
- the console never computes MMI, arrival fields, source products, or decisions;
- local presentation preferences, viewport, pinned cells, and layer choices may
  remain client-local;
- closing and reopening the console obtains a coherent snapshot and catches up;
- on disconnect, the console freezes the last coherent state and visibly marks
  it stale rather than remaining healthy.

Add real product groups progressively through the same protocol:

1. backend and feed health;
2. stations, continuity, waveform viewports, and eligibility;
3. detections and picks;
4. hypotheses and source revisions;
5. arrival fields;
6. station ground motion;
7. predicted, observed, and observation-updated fields;
8. experimental local decisions.

Never add a direct console-to-scientific-crate shortcut as an interim live path.

## 7. Scientific chain after Gate A

### Detection and picking

- define distinct versioned detection and phase-pick records;
- implement one transparent bounded causal baseline;
- test warmup, reset, chunking, station isolation, timing, overload, and
  deterministic replay;
- evaluate on continuous development exposure;
- report false picks per station-hour, timing errors, unmatched detections,
  uncertainty calibration, observation wait, compute time, and resource use;
- do not tune on protected evidence.

### Association and location

- maintain multiple bounded event hypotheses;
- implement birth, assignment, revision, split, merge, supersession, cancel,
  retire, and expiry;
- implement a fast point-source location with origin time, uncertainty,
  outlier handling, geometry diagnostics, and out-of-region state;
- preserve an explicit magnitude state, including unavailable;
- generate P- and S-arrival fields as scientific products, not UI circles.

### Ground motion and intensity

Keep distinct:

```text
station observation
source prediction
direct observed-motion nowcast
observation-updated product
explicit fused product
finalized reference
```

Do not adopt the synthetic reference attenuation relation as a California model.
Select a development source-prediction baseline through registered comparison.
MMI and JMA intensity remain distinct and carry method, validity, and uncertainty.
The renderer may display products but may not create them.

### Decision lifecycle

Implement separate event and experimental local-decision state machines:

```text
issue
update
escalate or expand
downgrade
cancel
expire
```

The alpha decision path is local, experimental, and replay/shadow only. It is not
public warning distribution.

## 8. Modes

Use the same backend and client contract for:

### Offline demo

- project-authored deterministic scenario;
- no network or private data;
- default packaging and user-test mode.

### Archive replay

- verified capture or private archive input;
- original-time, accelerated, and step modes;
- explicit evidence class and timing limits.

### Live shadow

- bounded live provider input;
- complete feed/product age and degraded state;
- no public distribution or protective action;
- client disconnect cannot stop science.

Do not create mode-specific scientific implementations.

## 9. Build software, not records

Use proportional evidence:

- routine engineering: code and tests;
- durable architectural choice: one ADR when alternatives matter;
- scientific comparison: one frozen registration and one consolidated report;
- current state: one concise `STATUS.md` update per material work package.

Do not create one evidence or status commit for every public code commit. Three
consecutive internal-only commits indicate implementation has stalled.

## 10. Scientific integrity

For every scientific candidate:

- define a simple baseline;
- freeze metrics, matching, labels, splits, thresholds, calibration, and clocks
  before protected evaluation;
- run the production causal path on continuous exposure;
- separate observation accumulation, compute, product commit, delivery, and
  rendering latency;
- preserve unmatched detections, misses, catastrophic tails, and negative
  results;
- report calibration and sharpness, not average accuracy alone;
- keep primary, France transfer, Japan transfer, synthetic engineering, and
  protected results separate;
- never tune on a protected outcome and call it untouched.

Synthetic fixtures and reference vectors establish engineering behavior, not
natural-event accuracy.

## 11. Architecture and safety constraints

- Rust production scientific core; project license `GPL-3.0-only`.
- Modular monolith for the critical scientific path.
- Independent background service and native console.
- Python remains research/offline unless a separate accepted boundary says
  otherwise.
- No LLM in detection, picking, association, source, magnitude, ground motion,
  intensity, policy, or protective action.
- Bounded queues, windows, messages, memory, work, and retries.
- No silent unit, identity, timing, response, state, or stale-feed fallback.
- Raw capture remains separate from semantic products and decisions.
- Direct observed motion remains independent of source association.
- Scientific state remains independent of rendering.
- Event lifecycle remains separate from local decision actions.
- Automated protective action and public alerts remain disabled.

Every user-visible surface retains:

```text
EXPERIMENTAL REPLAY / RESEARCH SOFTWARE
NOT AN OFFICIAL EARTHQUAKE WARNING SOURCE
DO NOT USE FOR PROTECTIVE ACTION
```

## 12. Continuous execution loop

Repeat:

```text
inspect actual state
select the highest-priority unblocked dependency
implement one product-reachable vertical slice
add tests, observability, and failure handling
run relevant local gates
fix failures and regressions
update only records whose current content changed
commit a coherent checkpoint
continue immediately
```

Do not stop because a commit, issue, PR, iteration, gate, or experiment finished;
the worktree is clean; a result failed; evidence was insufficient; a provider was
unsuitable; or operational qualification requires elapsed time.

## 13. Quality gates

Before each commit, run the relevant subset, normally:

```text
cargo fmt --all -- --check
cargo clippy --workspace --all-targets --all-features -- -D warnings
cargo nextest run --workspace --all-features
```

Before closing a material package:

```text
cargo xtask ci
cargo xtask completion-status --json
```

Run differential, fuzz, sanitizer, replay, scientific benchmark, golden-frame,
accessibility, IPC, reconnect, packaging, or clean-machine gates when the changed
boundary requires them.

Do not claim hosted CI success unless observed. Do not weaken checks or scientific
thresholds merely to pass.

## 14. Integrated alpha gate

The preferred current campaign endpoint requires:

- usable real detector-ready frames;
- per-stream DSP readiness verdicts;
- backend B0 and B1 gates;
- console U0 cutover;
- product-reachable detector, picker, association, point source, and arrival
  fields;
- at least real station and event products displayed through the backend;
- UI restart and catch-up;
- redacted diagnostics;
- one-command launch and Windows packaging;
- no private provider payload in Git or packages;
- claim boundary unchanged.

A richer endpoint also includes ground-motion/intensity and local decision
lifecycle products.

This remains:

```text
Checkpoint — user-testable experimental replay alpha
Software complete: false
Operationally qualified: false
Warning capability: absent
```

unless the full executable completion contract proves otherwise.

## 15. Terminal conditions

A final response may begin with only one of:

```text
Software-complete — operational qualification pending
Externally blocked — not complete
Checkpoint — continuation required
```

Use `Software-complete` only when:

- `cargo xtask completion-status --json` exits successfully;
- every required capability is product-reachable;
- supported-platform packaging and clean-install tests pass;
- known critical defects are closed;
- operational qualification remains explicitly separate.

Use `Externally blocked` only after completing all independent work and recording
the exact unavailable permission, credential, hardware, legal decision,
independent review, or prospective evidence.

Use `Checkpoint` only when the execution environment imposes a hard limit. Leave
coherent tested work, update `STATUS.md`, and record the exact next action.

Begin with ADR-0034 and the B0 backend contract. Do not stop after planning or the
first milestone.