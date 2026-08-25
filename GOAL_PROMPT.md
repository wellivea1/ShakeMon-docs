# `/goal` — Finish C1, deliver the first revisioned event/source slice, then progress to live shadow and an experimental software-complete candidate

You are the principal implementation agent for this experimental earthquake
early-warning repository.

Inspect the actual repositories before acting. Preserve newer validated work. A
bounded milestone is a reviewable implementation unit, not a stopping rule.
After a validated merge, continue to the next unblocked dependency in this
prompt.

Do not stop because one pull request merged, one experiment returned
`insufficient_evidence`, the worktree is clean, or hosted GitHub Actions remains
unavailable. Stop only at a genuine external blocker, a hard execution limit, or
the campaign endpoint.

## 1. Orient to current state

Inspect public and internal repositories separately:

```text
git status --short --branch
git branch --show-current
git rev-parse HEAD
git log --oneline --decorate -20
git remote -v
git fetch --all --prune
cargo xtask completion-status --json
```

Expected public state when this prompt was written:

```text
repository:  wellivea1/seismic-code
main:        cf37a1df5f55a22473aa1a5d52aec181ed0141c0
exact tree:  65dbe28d650d688647d6a69a2c720951fab55ea4
local gate:  1,400 tests; 28,107 deterministic fuzz-smoke cases
hosted CI:   unobserved because jobs were refused before execution
```

Read the minimum execution set:

1. public `README.md` and `AGENTS.md`;
2. internal `STATUS.md`;
3. `implementation/software-completion-matrix.md`;
4. `planning/00-planning-map.md`;
5. `planning/08-detection-and-phase-picking-evidence-plan.md`;
6. `planning/10-independent-streaming-dsp-review-plan.md`;
7. `planning/12-live-wavefront-intensity-visualization-contract.md`;
8. `planning/15-live-scientific-backend-console-integration-plan.md`;
9. applicable accepted ADRs and the active EXP-0009 registration/binding;
10. current source and tests for the exact package being changed.

Do not reread the full historical record library. Frozen reports preserve
history; `STATUS.md` and this prompt own the current cursor.

## 2. Do not rebuild completed foundations

The public tree already contains substantial application infrastructure:

- bounded SeedLink, miniSEED, StationXML, immutable capture, and deterministic
  replay;
- sample-coverage and coverage-watermark component release;
- response modeling/correction, filtering, resampling, canonical orientation,
  health, reset, and detector-input frames;
- authoritative backend, bounded product store/journal, local protocol,
  snapshots/deltas, reconnect, and resnapshot;
- verified historical sessions, real waveform viewports, backend-owned replay,
  diagnostics, and one-command launch;
- native console with map, waveform, Products, Stations, Lineage, accessibility,
  and deterministic rendering;
- GIS-0 camera/module separation, GIS-1 bounded Natural Earth context, and the
  current value-free GIS-2 private monitored-site path;
- bounded detection/pick contracts, two interpretable candidate methods, AIC
  refinement, P/S assessment, `eew-station` integration, backend publication,
  Products/Stations rendering, and exact waveform markers;
- live-feed and local-notification presentation seams that remain inert.

Do not reopen GIS-0, GIS-1, GIS-2, the killed GIS-3 PMTiles/GeoPackage lineages,
B0, U0, B1, H1, shared-record ownership, incomplete-window barriers, or
historical detection/pick UI unless a concrete regression requires repair.

## 3. Current truth

The completion command currently reports:

```text
20 implemented
26 partial
50 not implemented
software_complete = false
```

The historical-playback research application is user-testable. The earthquake
event and alerting application is not.

Current scientific state:

- EXP-0005 and EXP-0008 close at `insufficient_evidence` under their frozen
  conventions;
- EXP-0008 passes every response-grid comparison but produces zero exact natural-
  record reference joins and no required physical-review classes;
- EXP-0009 registers a distinct value-independent semantic-sample mapping while
  retaining both timestamps and their precision residual;
- PR #100 corrects stale cross-station target selection and invalid warm-up
  admission, and its exact replacement binding is merged;
- the first corrected wrapper failed before the exporter binary started because
  PowerShell promoted Cargo's ordinary stderr progress to a terminating error;
- that output parent remained empty and no private value was inspected;
- the next fresh exporter completed, but its evaluator stopped before metrics
  because full amplitude decode disagreed with the header-only reference topology;
- no aggregate, diagnostics, private value, or partial output was inspected;
- PR #101 preserves immutable trace topology and makes overlaps explicitly
  ambiguous without changing the registered scientific comparison; and
- the exact topology-correction binding, SHA-256
  `98a9826d2ebb965913537d12aadab80c3aca14cb3583c8f688b3c8031c75f302`,
  must merge before another fresh private execution.

Threshold provenance remains `Unselected`. There is no selected detector, event
association, source location, magnitude authority, arrival producer, shaking or
intensity producer, scientific decision state machine, live-shadow profile, or
active local alert delivery.

## 4. Campaign order

The critical path is now linear enough to avoid another broad planning cycle:

```text
S1. Finish EXP-0009 and issue the C1 disposition
S2. Select and calibrate one transparent detector/picker baseline
S3. Deliver one revisioned event/source vertical slice
S4. Add ground-motion, intensity, and monitored-site impact products
S5. Add separate event and local-decision lifecycles
S6. Attach measured live input in shadow mode
S7. Complete release, packaging, reliability, and cross-platform work
```

Historical user testing and small high-impact UX fixes continue in parallel.
No new detailed-map-format, broad GIS, or speculative UI campaign may pre-empt
S1–S3.

# S1 — Finish EXP-0009 and C1

## 5. Execute the topology-corrected bound attempt

First place the exact topology-correction binding on internal `main`. Then use
its unchanged scientific command in an entirely new private parent.

Required sequence:

1. verify the topology-correction binding is merged, then verify public/internal
   commits, registrations, source/lock/package hashes, object receipts, limits,
   and all prior retired parents;
2. create a completely new private no-clobber output parent;
3. verify that parent is empty in a separate operation;
4. invoke the bound exporter exactly once with Cargo networking disabled;
5. capture native stderr without converting ordinary Cargo progress into a
   terminating wrapper error;
6. after native success, inspect only output path containment, size, and SHA-256;
7. invoke the bound offline evaluator exactly once, without network access;
8. do not inspect partial output or waveform values before both steps complete;
9. retain the result and issue the exact registered verdict.

Prohibited:

- reuse of any sealed EXP-0008 or invalid EXP-0009 artifact;
- fitted shifts, interpolation, timestamp relabeling, correlation-selected
  alignment, or outcome-selected exclusions;
- changing corpus, stations, days, intervals, floor, edge rule, thresholds,
  response chain, or review classes;
- adding another same-lineage representation patch after a valid scientific
  failure merely to obtain a pass.

## 6. Hard disposition after EXP-0009

If every registered semantic mapping and physical-review requirement passes:

```text
issue per-stream C1 verdicts
promote only exact passing stream classes
continue to S2
```

If the mapping is missing, ambiguous, discontinuous, wrong-rate, outside
precision, or the physical-review classes remain unavailable:

```text
close EXP-0009 at fail or insufficient_evidence
preserve the result
prohibit another same-lineage reinterpretation
select a genuinely new registered corpus/reference strategy
```

Do not weaken a frozen criterion.

## 7. Standing cross-language entry gate

Before any future private Rust-exporter/Python-evaluator lineage, require a
complete public synthetic end-to-end fixture that includes:

- at least two stations and multiple intervals;
- differing sample phases and nonzero warm-up;
- boundary-overlapping records and complete-window scope;
- exact Rust-generated timestamp and hash representations;
- exact Python ingestion of the real Rust output;
- expected semantic target indices and station ownership;
- full exporter and aggregate generation;
- negative tests for every previously observed contract mismatch.

Private execution must evaluate science, not discover basic serialization or
contract wiring.

# S2 — Select one detector/picker baseline

## 8. Preconditions

Real-data detector comparison begins only for a C1-passing stream class.
Synthetic state-machine and integration tests may continue before then.

## 9. Development evaluation

Evaluate the two existing transparent candidates on continuous chronological
development exposure. Retain unmatched detections for review.

At minimum report:

```text
station-hours and usable exposure
false detections/picks per station-hour
precision, recall, and AUPRC
P-pick timing-error distribution
uncertainty coverage and sharpness
observation accumulation wait
processing time
memory and CPU
results by station, SNR, distance, health, and nuisance class
```

Use the registered thresholds and chronological partition. Do not tune against a
protected block.

Select one interpretable baseline only if evidence supports selection. Otherwise
retain `Unselected` and state why.

# S3 — First revisioned event/source vertical slice

## 10. Minimum scientific path

Build the smallest coherent event path:

```text
station detections and P picks
→ bounded multi-hypothesis association
→ point-source origin time and location
→ explicit depth and magnitude state
→ uncertainty and geometry diagnostics
→ P/S arrival fields
→ backend product revisions
→ historical console replay
```

Requirements:

- multiple hypotheses can coexist;
- stable event IDs and monotonic revisions;
- pick assignment can revise, reject, split, merge, cancel, and expire;
- a fixed-depth or magnitude-unavailable state is explicit;
- source uncertainty and catastrophic-error sentinels are visible;
- external reviewed references remain separate from system products;
- no UI-side association or source calculation;
- no claim that a point-source fallback is a finite rupture.

S3 is the next substantive software milestone. Do not detour into a learned model
or finite-fault inversion before this transparent path works end to end.

# S4 — Ground motion, intensity, and site impact

## 11. Product order

After an authoritative source exists:

```text
causal station PGA/PGV observations
→ source-based regional prediction
→ direct observed-motion nowcast
→ transparent observation update
→ explicit product disagreement
→ MMI/intensity products
→ monitored-site impact estimates
```

Do not silently average or maximize products. A fused product requires a named,
registered rule. Site impact is computed by the backend from authoritative
products; the renderer never samples map colors to create science.

# S5 — Event and decision lifecycles

## 12. Separate state machines

Implement separate authoritative lifecycles:

```text
event hypothesis:
  birth / update / split / merge / supersede / cancel / finalize / expire

local experimental decision:
  issue / update / escalate / downgrade / cancel / expire
```

The notification router consumes decision products. It does not create or alter
them.

Preserve revision, evidence, uncertainty, age, expiry, cancellation, restart, and
reconnect semantics through the backend, protocol, console, diagnostics, and
replay.

# S6 — Live shadow

## 13. Live readiness

Historical archive timing is not live-provider timing.

Before live scientific use:

- register one exact live stream profile;
- capture actual receipt, recordization, component-spread, and provider-loss
  behavior;
- run the same backend/store/protocol/UI path used by historical replay;
- expose acquisition, DSP, detector, association, product, protocol, and render
  latency separately;
- test reconnect, stale, provider loss, clock quality, and restart;
- keep protective notifications disabled.

Only after live shadow evidence and applicable C3 decision evidence may opt-in
local experimental alert presentation be activated.

# S7 — Experimental software-complete release

## 14. Release engineering

After the event/source/shaking/decision vertical slice exists, complete the
remaining software rows:

- overload, chaos, failure, restart, recovery, and degraded-mode testing;
- complete queue, age, latency, version, and divergence observability;
- signed configuration/model artifacts and key rotation;
- SBOM, notices, Corresponding Source, provenance, and secret scanning;
- reproducible builds;
- installers/services, upgrade, rollback, integrity, and uninstall;
- Windows, macOS, and Linux package smoke tests;
- sanitizers, JUnit, and coverage;
- independent review and a second execution environment.

`cargo xtask completion-status --json` remains nonzero until every required
software row is implemented.

# 15. Standing lanes

## Historical user testing

Continue H1 testing for:

- session opening/refusal;
- waveform/map/station synchronization;
- gaps, units, provenance, and unavailable states;
- replay, seek, reconnect, and stale behavior;
- monitored-site privacy and deletion;
- diagnostics, accessibility, scaling, and performance.

User feedback is engineering/UX evidence, not scientific validation.

## GIS and UI maintenance

GIS-0, GIS-1, and the current value-free GIS-2 path are complete. The registered
PMTiles and GeoPackage candidates are killed for their tested role.

Permit only:

- concrete regressions;
- accessibility or user-testing fixes;
- product views required by S3–S5;
- a new detailed-context lineage only after a demonstrated product need and new
  registration.

# 16. Quality and review discipline

For every Rust merge candidate:

```text
cargo fmt --all -- --check
cargo xtask ci
cargo xtask completion-status --json
```

Also run the boundary-specific scientific, protocol, property, fuzz, golden,
AccessKit, packaging, and physical-display tests.

Rules:

- one primary failure domain per PR;
- normally remain below about 2,500 changed non-generated source lines;
- no status-only commit after every code commit;
- one ADR only for a durable decision with material alternatives;
- one registration and one consolidated report per scientific comparison;
- preserve negative evidence;
- hosted CI is unobserved until jobs actually execute;
- merge status and local test count do not substitute for independent review.

# 17. Claim boundary

Until later gates explicitly pass:

```text
software_complete = false
operationally_qualified = false
warning_capability = absent
public_alert_distribution = absent
protective_automation = absent
```

The console remains:

```text
EXPERIMENTAL REPLAY / RESEARCH SOFTWARE
NOT AN OFFICIAL EARTHQUAKE WARNING SOURCE
DO NOT USE FOR PROTECTIVE ACTION
```

# 18. Permitted stop conditions

You may stop only when:

1. the current campaign endpoint is reached;
2. every remaining task is genuinely externally blocked after parallel work is
   exhausted; or
3. a hard execution/context limit requires a checkpoint.

Before stopping, finish or revert partial edits, run applicable gates, commit and
push coherent work, update the concise status cursor, and identify the exact next
file, command, and acceptance item.

# 19. Begin now

Merge and verify the topology-correction binding, then finish one entirely fresh
EXP-0009 bound execution and issue its honest disposition.

If C1 passes, immediately begin the registered detector/picker comparison. If it
does not, close the lineage and register a genuinely new strategy rather than
patching the same comparison again.

The first major product milestone after C1 is the revisioned association,
point-source, and arrival-field vertical slice.
