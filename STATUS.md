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
Public main:        378cc1fd8618babf4eb9db01afde96188a397979
Public tree:        15a4b3457069592a7dedb33c975683cb7f30399d
Completion rows:    21 implemented / 25 partial / 50 not implemented
Current iteration:  Iteration 3; S2 public harness merged and execution bound
```

Latest full local aggregate on the exact public tree:

```text
cargo xtask ci: pass
1,757 Rust tests
256 selected locked Python tests; 1 external-XSD test deselected
22 libmseed differential cases
43,785 deterministic parser/fuzz cases over 199 corpus files
format, Clippy, docs, dependency policy, typing, workflow, and repository gates
platform: x86_64-pc-windows-msvc, Rust 1.97.0
```

Hosted Linux, macOS, additional-Windows, sanitizer, coverage, and second-
environment execution remain unobserved because GitHub Actions jobs are refused
before running under the account billing/spending condition. The complete run
history is retained in the canonical reports; this status records only the
current limitation.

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

C1/DSP Gate A remains closed. The completed EXP-0005, EXP-0008, EXP-0009,
EXP-0010, and EXP-0011 lineages are terminal as registered: insufficient or
failed. They must not be retried, threshold-weakened, shifted, interpolated, or
reinterpreted.

ADR-0075 and EXP-0012 register a materially different successor for the first
transparent detector: exact GSC HNZ and PASC HHZ native-100 Hz vertical data,
StationXML scalar-sensitivity normalization, and causal 0.5–20 Hz passband,
with response removal, resampling, and orientation explicitly absent. Public
PRs #147–#150 supply the merged cross-language contract, compact production
exporter, value-free planner, independent evaluator, mutation/failure tests,
and bounded blinded review aids. The exact public tree passes the full local
gate. The additive EXP-0012 execution binding fixes every source, lock, schema,
command, hash, invocation limit, fresh-parent rule, and the 128 MiB combined
cap before reaccess. No natural execution, private reaccess, C1 result, or
detector selection exists yet.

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
S1. PASS — ADR-0075/EXP-0012 and the merged public end-to-end contract.
S2. Public harness and exact execution binding complete; execute the one bound
    fresh offline comparison, retain every result, then complete human review.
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
unblocked bounded action is the exact-bound EXP-0012 sequence: reverify the
existing immutable receipt without expansion, create the value-free plan,
reserve one fresh parent, and invoke the exporter and evaluator once each with
network disabled. Do not begin until the additive binding is on internal main.
