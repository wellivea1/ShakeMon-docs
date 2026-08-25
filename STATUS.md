# Project status — 2026-08-25

This file is the current execution cursor. Git history, ADRs, experiment records,
and reports preserve milestone history.

```text
Software complete:          false
Operationally qualified:    false
Warning capability:         absent
Public alert distribution:  absent
Protective automation:      absent
```

## 1. Repository and validation state

```text
Public repository:  wellivea1/seismic-code
Public main:        cf37a1df5f55a22473aa1a5d52aec181ed0141c0
Exact public tree:  65dbe28d650d688647d6a69a2c720951fab55ea4
Current iteration:  Iteration 3 — DSP Gate-A / C1 closure
```

The exact public tree completed one uninterrupted local aggregate gate on one
Windows maintainer environment:

```text
cargo xtask ci: pass
1,400 tests, zero failed
28,107 deterministic offline fuzz-smoke cases
format, check, strict Clippy, doctests, rustdoc, dependency policy,
EarthScope libmseed differential verification, bundled-context verification,
and repository lints
x86_64-pc-windows-msvc, Rust 1.97.0
```

Hosted Linux, macOS, additional-Windows, sanitizer, coverage, and second-
environment evidence remain unobserved because GitHub Actions jobs have been
refused before executing any step. ADR-0045 governs this temporary maintainer
policy. Merge status and local test count do not substitute for independent
review.

The software-completion command currently reports:

```text
20 implemented
26 partial
50 not implemented
completion command remains nonzero
```

The completion matrix is the authoritative row-level record.

## 2. Product-reachable application

The integrated public tree contains:

### Data and processing foundation

- bounded SeedLink 3/4, miniSEED 2/3, and exact StationXML admission;
- immutable capture, hashes, read-back verification, and deterministic replay;
- exact metadata-epoch joins, typed units and response lineage;
- sample-coverage component windows and shared immutable record ownership;
- station-local incomplete-coverage barriers;
- causal filtering, registered response correction, integer resampling,
  canonical orientation, health, coherence, and detector-input frames;
- ADR-0041 expected-stream registry, coverage frontiers, station watermarks,
  and coverage-decided historical release through the same downstream pipeline.

### Backend and historical application

- authoritative headless backend, bounded product store, journal, snapshots,
  deltas, reconnect, catch-up, and resnapshot;
- verified historical sessions and backend-owned replay clock;
- native console with real waveform viewports, Map, Products, Stations,
  Lineage, diagnostics, accessibility, and one-command launch;
- B0, U0, B1, and H1 passed for historical UI/engineering use;
- private monitored-site registry with explicit save/edit/delete/select,
  persistence, diagnostics redaction, and value-free unavailable impact;
- GIS-0 pure camera/module boundary;
- GIS-1 deterministic bounded Natural Earth context with attribution;
- current value-free GIS-2 backend/protocol/console privacy path;
- registered GIS-3 PMTiles and GeoPackage candidates closed with negative
  results for their tested detailed-context role.

### Station detection and pick seam

- two bounded interpretable candidate methods with unselected thresholds;
- AIC onset refinement and explicit P/S assessment paths;
- `eew-station` adapter from detector-input frames to neutral detection/pick
  product contracts;
- backend publication and replay scheduling of station detections and picks;
- Products and Stations rendering plus exact schema-2 waveform markers;
- no inferred channel, station, event, source, magnitude, or warning;
- external reviewed references remain distinct from system station products.

The historical application is user-testable. It is not an earthquake-event or
warning application.

## 3. Current scientific position

### 3.1 EXP-0005 and EXP-0008

EXP-0005 closes at `insufficient_evidence` because the paired frozen Stage-1
sample floor was not met.

EXP-0008 separately acquired and structurally admitted the exact event-rich
corpus. Its Stage-1 floor and engineering invariants pass. Its completed Stage-2
comparison passes all six response-grid checks but produces zero exact natural-
record reference joins under the frozen no-shift/no-interpolation convention.
The required physical-review classes therefore remain unavailable. EXP-0008 and
C1 close at `insufficient_evidence` for that lineage.

Neither result authorizes detector selection, tuning, performance reporting,
warning-time claims, or live-provider claims.

### 3.2 EXP-0009

ADR-0047 and EXP-0009 register one distinct value-independent semantic-sample
reference. It retains exact stream/window/sample identity, both timestamps, and
their precision residual.

The first bound attempt produced a sealed private export but the evaluator
failed before metrics because the target set crossed station ownership and
included invalid warm-up outputs. No aggregate, diagnostics, or private value was
inspected.

Public PR #100 corrects both defects and passes the complete local gate. The
exact replacement binding is merged:

```text
binding SHA-256:
2152585c2b80f867449365adfbb62e12352001028ded6cd7dab15238e5c4cb24
```

The first post-binding wrapper stopped before the exporter binary started because
PowerShell promoted Cargo's normal stderr progress to a terminating
`NativeCommandError`. Its distinct parent remained empty. The evaluator did not
run and no private value was inspected. The orchestration miss is retained in:

```text
evidence/reports/2026-08-24-exp0009-invalid-exporter-stderr-wrapper-attempt.{md,json}
```

After that report merged, a different fresh-parent exporter completed and
atomically emitted one new sealed production artifact. The offline evaluator
then failed before metrics because full amplitude decode disagreed with the
header-only reference-segment plan. It emitted no aggregate or diagnostics, and
the operator inspected no private value or partial output. The retained report
is:

```text
evidence/reports/2026-08-25-exp0009-invalid-reference-topology-attempt.{md,json}
```

Public PR #101 removes ObsPy's value-dependent overlap cleanup from reference
trace selection. Immutable header segments remain distinct and overlaps fail
explicitly as ambiguous. Public main `cf37a1df5f55a22473aa1a5d52aec181ed0141c0`,
tree `65dbe28d650d688647d6a69a2c720951fab55ea4`, passes the complete local
gate plus 194 Python and 25 focused EXP-0009 tests. Its additive binding is:

```text
evidence/experiments/EXP-0009-metadata-derived-semantic-reference-topology-correction-binding.json
SHA-256 98a9826d2ebb965913537d12aadab80c3aca14cb3583c8f688b3c8031c75f302
```

That exact binding must be present on internal `main` before fresh private
reaccess. Neither sealed EXP-0009 artifact is reusable.

### 3.3 Exact next scientific action

```text
merge and verify the topology-correction binding and all inputs
→ create and separately verify a new private empty no-clobber parent
→ run the unchanged exporter exactly once with Cargo networking disabled
→ capture native stderr without making ordinary progress fatal
→ inspect only completed output containment, size, and SHA-256
→ run the bound offline evaluator exactly once
→ issue the registered C1 disposition
```

Do not:

- reuse any EXP-0008 or invalid EXP-0009 sealed artifact;
- fit a shift, interpolate, relabel a timestamp, or choose exclusions by outcome;
- change corpus, station, interval, floor, edge, threshold, response chain, or
  review class;
- add another same-lineage interpretation after an honest scientific failure.

If EXP-0009 passes, promote only its exact passing stream classes and proceed to
registered detector selection. If it fails or remains insufficient, close the
lineage and register a genuinely new corpus/reference strategy.

## 4. Software-completion critical path

```text
S1. Finish EXP-0009 and C1
S2. Select and calibrate one transparent detector/picker baseline
S3. Build bounded multi-hypothesis association
S4. Produce point-source origin/location, explicit depth/magnitude state,
    uncertainty, and P/S arrival fields
S5. Publish the revisioned event/source slice through backend and console
S6. Add station ground motion, source prediction, direct nowcast,
    observation update, intensity, and monitored-site impact
S7. Add separate event and local experimental decision lifecycles
S8. Measure one live provider profile and run live shadow
S9. Complete reliability, signing, packaging, cross-platform, and release work
```

The first major product milestone after C1 is:

```text
station detections and P picks
→ multi-hypothesis association
→ point-source origin/location
→ explicit magnitude state
→ P/S arrival fields
→ backend product revisions
→ historical console replay
```

Do not divert into learned models, finite-fault inversion, another detailed-map
format, or broad UI polish before that transparent vertical slice exists.

## 5. Standing lanes

### H1 user testing

Continue testing:

- session opening and refusal;
- waveform/map/station synchronization;
- units, gaps, unavailable states, and provenance;
- replay, seek, reconnect, and stale behavior;
- monitored-site privacy and deletion;
- diagnostics, accessibility, scaling, and performance.

These observations are UX/engineering evidence, not scientific validation.

### UI and GIS maintenance

GIS-0, GIS-1, and the current value-free GIS-2 path are complete. The detailed-
context candidates tested by EXP-0006 are killed for that role.

Permit only:

- concrete regressions;
- high-impact accessibility or user-testing fixes;
- product views required by the event, source, shaking, site-impact, and
  decision stages;
- a new map-package lineage only after a demonstrated need and new registration.

### Cross-language contract discipline

Before any future private Rust-exporter/Python-evaluator lineage, require one
public synthetic end-to-end fixture with multiple stations, multiple intervals,
phase differences, nonzero warm-up, boundary-overlap cases, exact Rust JSON,
exact Python ingestion, expected target indices, and complete aggregate output.
Private execution should evaluate science rather than discover serialization or
contract wiring.

## 6. Major missing software

Still absent or incomplete:

- C1-passing natural waveform stream class;
- selected and calibrated detector/picker baseline;
- continuous false-pick and timing evaluation;
- multi-station association and event-hypothesis lifecycle;
- origin, hypocenter, depth, and magnitude authority;
- production P/S arrival fields;
- station PGA/PGV observations;
- source-based shaking prediction;
- direct observed-motion nowcast;
- observation update and explicit fusion;
- production MMI/JMA intensity products;
- available monitored-site impact;
- scientific decision lifecycle;
- measured live scientific profile and live shadow;
- active opt-in local experimental notification delivery;
- signed external distribution;
- integrated chaos/recovery/degraded-mode qualification;
- signed config/model artifacts, SBOM, reproducible builds, installers,
  upgrades/rollback, supported-OS package smoke tests, sanitizers, and coverage.

Most remaining work is unimplemented software, not an external blocker.

## 7. Review and record discipline

- one primary failure domain per PR;
- normally remain below about 2,500 changed non-generated source lines;
- routine engineering uses code, tests, and a PR;
- one ADR only for a durable decision with material alternatives;
- one registration and one consolidated report per scientific comparison;
- preserve negative evidence;
- do not repeat experiment history in this status file;
- update the completion matrix when a criterion actually changes state;
- hosted evidence remains unobserved until jobs execute.

## 8. Current claim boundary

```text
Software complete:          false
Operationally qualified:    false
Warning capability:         absent
Public alert distribution:  absent
Protective automation:      absent
```

The console remains:

```text
EXPERIMENTAL REPLAY / RESEARCH SOFTWARE
NOT AN OFFICIAL EARTHQUAKE WARNING SOURCE
DO NOT USE FOR PROTECTIVE ACTION
```

Do not activate live provider science or protective notifications at this
cursor.
