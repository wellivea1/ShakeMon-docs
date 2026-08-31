# Project status — 2026-08-31

This file is the current execution cursor. Historical commits, workflow runs,
experiments, and detailed evidence remain in Git history, ADRs, and canonical
reports; they are not repeated here.

```text
Software complete:          false
Operationally qualified:    false
Warning capability:         absent
Public alert distribution:  absent
Protective automation:      absent
```

## 1. Current repository state

```text
Public repository:  wellivea1/seismic-code
Public main:        f94e8f57bf1ec076f1b3e7d20057986d6b095da0
Public tree:        6732ca730c87c3d85f06de53c497f7bb8f900c18
Completion rows:    21 implemented / 25 partial / 50 not implemented
Current iteration:  Iteration 3; EXP-0013 evaluator-schema retry binding prepared
```

Latest full local aggregate on the exact public tree:

```text
cargo xtask ci: pass
1,759 Rust tests
258 selected locked Python tests; 1 external-XSD test deselected
22 libmseed differential cases
43,785 deterministic parser/fuzz cases over 199 corpus files
format, Clippy, docs, dependency policy, typing, workflow, and repository gates
platform: x86_64-pc-windows-msvc, Rust 1.97.0
```

Hosted Linux, macOS, additional-Windows, sanitizer, coverage, and second-
environment execution remain unobserved because GitHub Actions run 33399252389
refused all 24 jobs before any workflow step under the account billing/spending
condition. The complete run history is retained in the canonical evidence;
this status records only the current limitation.

The user has standing authority for reviewed pushes and merges to the current
private public-source and internal repositories. This does not authorize public
release, repository visibility changes, export-boundary changes, provider-data
publication, or live provider contact outside an approved activation.

## 2. Product-reachable state

### Historical application

Available and user-testable:

- verified historical session opening and backend-owned replay;
- real waveform viewports, metadata, gaps, health, and provenance;
- native console Map, Products, Stations, and Lineage views;
- deterministic offline GIS context and private monitored sites;
- station detection and pick engineering products with unselected thresholds;
- reconnect, resnapshot, diagnostics, and accessibility foundations.

This is a historical research application, not an event or warning system.

### Raw acquisition foundation

Implemented under bounded component, fixture, and local-host evidence:

- schema-3 capture configuration and root topology;
- claim-aware capture and acquisition-exposure ledgers;
- ordered acquisition/session/sequence/resume ownership;
- downstream continuity generation and StationXML invalidation;
- unified shutdown, final diagnostics, and inspect-only restart classification;
- activation, result, revocation, deletion, tombstone, and ordinary-log formats;
- bounded format-2 ownership and strict compatibility readers;
- Windows host probe, remediation/verification contracts, and parser sanitizer
  infrastructure.

No RT0 provider run has occurred under the current system.

## 3. Live-testing readiness

| Level | Current state |
| --- | --- |
| H1 historical playback | Available for user testing |
| RT0 raw acquisition shadow | Software preparation advanced; commissioning remains no-go |
| RT1 live station detections/picks | Blocked by C1 and detector selection |
| RT2 live event/source shadow | Association, location, magnitude, and event authority absent |
| RT3 live impact/decision shadow | Ground motion, intensity, impact, and decision authority absent |
| RT4 local experimental alerts | Presentation seam only; no scientific decision input |

### Current RT0 blockers

1. Parser-security review commissioning is mechanically prepared but lacks:
   - a named triage owner;
   - a named independent reviewer;
   - independence attestation;
   - scope acceptance;
   - an executed review and verdict.
2. The actual Windows reference-host result remains no-go; remediation and a
   fresh passing verification have not been demonstrated.
3. No exact all-gates-pass activation instance binds the current provider,
   streams, binaries, configuration, host, clock, policies, owners, and output
   destinations.
4. No no-retention provider preflight or raw provider acquisition shadow has run.

Current canonical review inventory:

```text
evidence/reports/2026-08-30-parser-security-review-commissioning-inventory.md
```

Its verdict remains:

```text
mechanical inventory: pass
L1 caller limits:    pass
commissioning:        not_ready
independent review:   not_run
G04:                  no_go
aggregate activation: no_go
```

## 4. Scientific position

C1/DSP Gate A remains closed. EXP-0005 and EXP-0008–0012 are terminal as
registered: insufficient or failed. They must not be retried,
threshold-weakened, shifted, interpolated, corrected after access, or
reinterpreted.

EXP-0012's exact-bound value-free planner passed, but its sole exporter emitted
no artifact: the registration required both streams to be velocity while the
preselected GSC HNZ stream is canonically typed acceleration. The result parent
remained empty and the evaluator did not run. This is terminal
`insufficient_evidence`, not a natural metric or C1 result.

ADR-0076 and EXP-0013 preregistered the distinct typed-unit successor. Public
PR #151 merged the GSC `M/S**2` acceleration and PASC `M/S` velocity
prerequisite. Its first exact-bound private attempt completed one new value-free
plan, then the sole exporter refused a valid contiguous partial edge window
before atomic serialization because its ownership helper incorrectly required
all grid slots. The result parent remained empty and the evaluator did not run.
No natural metric, plot, or human review exists; this is an invalid engineering
attempt, not a scientific or C1 verdict.

A public source-only audit also found that trailing partial edges could retain
filter state for the following window. No such bridge was emitted, inspected,
or used in a metric. Public PR #152 fixes both ownership cardinality and the
already-frozen visible-discontinuity reset semantics. Exact clean-tree local
`cargo xtask ci` passes on corrected main
`728c8dbbe87bdf8dd37d171458837b2c8fa930fb`, tree
`0c2ab3966f8f3aef252dda6b2601945d942fdf9f`. Stream, day, unit,
representation, band, threshold, split, metric, tolerance, sample floor,
review, schema, resource, and claim boundaries are unchanged.

The second bound attempt generated and validated one entirely fresh plan. A
PowerShell wrapper first stopped on Cargo's ordinary stderr before an exporter
binary start; that pre-exporter miss was retained separately and did not spend
the exporter invocation. The same bound exporter then started exactly once in
a different empty parent and stopped before serialization because deadline-
zero component assembly released packetized records' trailing windows before
later records could complete them. The parent remained empty and the evaluator
did not run. No natural metric, plot, or human review exists; the attempt is an
invalid pre-metric implementation result, and its plan, parent, and invocation
counts are now spent.

Public PR #153 changes only this bounded historical exporter to coverage-
watermark assembly followed by final flush. Causal filtering and genuine
partial-edge semantics remain unchanged, and no latency claim is added. A
synthetic regression now spans both a physical partial edge and a continuous
one-second window split across miniSEED records. Exact clean-tree local
`cargo xtask ci` passes on main
`490ed213c364d4c7b9fcc6f0271474895182a062`, tree
`588c29b3f16145496a085557a8fdc8f4cb5c9225`.

The third bound attempt used an entirely new plan and parent. The planner
completed, but the sole exporter stopped before serialization because four true
registered segment gaps fall inside one-second component windows. Coverage-
watermark assembly retained both sides, making each combined generic component
frame intentionally ineligible for continuous scalar processing. The parent
remained empty and the evaluator did not run. No natural metric, plot, or human
review exists; the attempt is an invalid pre-metric implementation result, and
its plan, parent, and invocation counts are spent.

Public PR #154 final-flushes and resets assembly at the existing exact
`records_are_continuous` boundary and at configured interval ends, so both
partial gap sides are emitted and filtered independently. It adds a true
within-window gap regression without changing any scientific boundary or
adding a latency claim. Exact clean-tree local `cargo xtask ci` passes on main
`0b60a6663021b94506b82f8adcad56f34cce3fa9`, tree
`f33710e2f1b8812eb5782d067aa9aff05642284c`.

The fourth bound attempt used a wholly new plan and parent. The planner and
exporter each completed exactly once, producing one complete atomic production
artifact within the registered cap. The evaluator then ran exactly once and
stopped before an aggregate result, diagnostic, metric, or human review because
its public reader required a bare string where the frozen Rust schema emits an
internally tagged `ComponentQualityReason` object. The sealed production,
parent, plan, and all three invocation counts are spent and nonreusable. No
scientific outcome exists.

Public PR #155 strictly validates every current tagged reason variant and
derives only its stable public tag for review-context counts. It rejects unknown
variants, unexpected fields, and invalid nested values without changing the
production schema or any scientific boundary. Exact committed-tree local
`cargo xtask ci` passes on main
`f94e8f57bf1ec076f1b3e7d20057986d6b095da0`, tree
`6732ca730c87c3d85f06de53c497f7bb8f900c18`.

The additive execution binding is:

```text
evidence/experiments/EXP-0013-typed-native-passband-execution-binding.json
evidence/experiments/EXP-0013-typed-native-passband-execution-binding-2.json
evidence/experiments/EXP-0013-typed-native-passband-execution-binding-3.json
evidence/experiments/EXP-0013-typed-native-passband-execution-binding-4.json
evidence/experiments/EXP-0013-typed-native-passband-execution-binding-5.json
```

The fifth additive binding retains the immutable registration and all prior
bindings, records the four invalid registered attempts and pre-exporter wrapper
miss, binds the corrected evaluator tree and exact source hashes, and authorizes
no new access until internal `main` contains it. Every prior plan, production,
parent, and registered invocation count is nonreusable. A new attempt requires
one new planner invocation and a wholly new verified-empty parent with network
disabled.

Current scientific capabilities and gaps:

```text
bounded detector/picker implementations: present
real-data selected detector/thresholds:   absent
multi-station association:                absent
event lifecycle:                          absent
origin/location/magnitude:                absent
P/S arrival-field producer:               absent
ground-motion/intensity authority:        absent
site-impact authority:                    absent
scientific decision lifecycle:            absent
```

A scientific successor requires a genuinely new preregistered C1 strategy with
public end-to-end contract fixtures before protected or private access.

## 5. Immediate execution order

### Live-data lane

```text
L1. PASS — selected inventory_text/http_response caller limits and exact campaigns.
L2. Commission and execute the independent parser-security review.
L3. Apply approved reference-host remediation and rerun the existing verifier.
L4. Run the bounded no-retention preflight and freeze an exact activation.
L5. Execute one minimal RT0 raw acquisition shadow only after every gate passes.
```

The next gate is **L2**. It requires named human assignments that remain absent.
While those inputs are pending, continue L3 reference-host remediation and S1
new-C1 work; do not add another parser-review preparation layer.

### Scientific lane in parallel

```text
S1. PASS — retain EXP-0012 terminal evidence; ADR-0076/EXP-0013 preregistered.
S2a. PASS — EXP-0013 dual-unit public prerequisite merged and locally gated.
S2b. INVALID — first EXP-0013 attempt stopped before artifact or metric; PR #152
     repairs the public partial-edge ownership/state boundary and passes locally.
S2c. INVALID — second EXP-0013 attempt stopped before artifact or metric; PR
     #153 removes packet-boundary-dependent loss from the offline exporter.
S2d. INVALID — third EXP-0013 attempt stopped before artifact or metric; PR
     #154 resets assembly at exact true-gap and interval boundaries.
S2e. INVALID — fourth attempt produced one sealed artifact but the evaluator
     stopped before metrics on its public quality-reason schema reader; PR #155
     repairs the strict tagged-object reader and passes locally.
S2f. Merge binding 5, then execute one wholly fresh corrected attempt in the
     registered no-reuse, no-clobber, network-disabled order.
S3. Select one transparent detector/P-picker baseline.
S4. Implement association, point-source location, magnitude state, and arrivals.
S5. Add ground motion, intensity, impact, and decision products.
S6. Attach the qualified products to live shadow and later alert delivery.
```

### Historical UI lane

Continue user testing. Accept only concrete correctness, accessibility,
provenance, unavailable-state, and new-product integration work. Broad GIS,
map-format, speculative dashboard, and alert-visual work is not a current
priority.

## 6. Anti-churn controls

- Every PR names the exact gate, completion row, defect, or review finding it
  advances.
- One primary failure domain per PR; ordinary PRs remain reviewable.
- Routine implementation uses tests. ADRs require a durable decision;
  experiment records require a scientific comparison or protected/private
  access.
- Use one consolidated internal evidence update per material gate, not one per
  source commit or parser target.
- `STATUS.md` contains only current state, blockers, and next actions.
- `GOAL_PROMPT.md` contains only current execution instructions.
- Detailed SHAs, run IDs, and historical results belong in canonical evidence
  reports and Git history.
- After caller-limit resolution, commission the review rather than adding
  another preparation layer.
- Do not infer capability from test count, schema count, PR count, or document
  volume.

## 7. Claim and stop boundary

Provider contact remains disabled until one exact activation instance and every
applicable hard gate pass. An RT0 result would establish raw acquisition only,
not science or warning capability.

When a human or external input is missing, complete all parallel unblocked work,
record the precise input once, and leave a clean resumable checkpoint. The next
unblocked bounded action is to merge
`EXP-0013-typed-native-passband-execution-binding-5.json`, confirm both
repositories and every bound identity, then invoke a wholly new value-free
planner exactly once without opening or reusing the EXP-0012 plan or any spent
EXP-0013 attempt plan.
