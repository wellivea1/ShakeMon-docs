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
Public main:        d871ea27c05369637ad7cffc93ecdfbd42cd41e5
Exact public tree:  23d1cd95173a37902ce6e27664d238a67a550405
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
environment evidence remain unobserved because GitHub Actions run 32892572917
created 12 jobs but all were refused before executing any step. ADR-0045
governs this temporary maintainer policy. Merge status and local test count do
not substitute for independent review.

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

Two pre-metric implementation attempts and one pre-exporter wrapper miss are
retained without private-value inspection. Public PRs #100 and #101 correct the
target set and remove value-dependent overlap cleanup. The exact topology
binding merged internally at `7ea3fab8a8318893157dda54790721a87e03dbc0`.

The fresh exact-bound exporter/evaluator then completed once each with network
disabled. All six response grids pass, but every one of 346,800 semantic targets
has a constant -93,000 ns residual against the frozen 2,001 ns allowance. Zero
natural channel, canonical-axis, or station comparisons are therefore
admissible. Quiet/noisy has zero eligible windows; all six catalog-context and
all 20 reset-review selections are unavailable; no plot exists.

The consolidated report is
`evidence/reports/2026-08-25-exp0009-stage-2-evaluation.{md,json}`. Machine/human
SHA-256 values are respectively
`bd83a2c6d1ec56a42d66ebb58f8b5dd0b6277e726d90f6c4c78111639239a805`
and `5b30bcf39d403bf4daef7fc018e873afdae99e1a8843495685b75d530bdfb979`.
EXP-0009 and C1 close at `insufficient_evidence`; no same-lineage retry is
authorized.

### 3.3 EXP-0010 registration and public implementation

The exact -93,000 ns counterexample is reproducible without private data. A
project-authored two-record miniSEED case independently decodes record B
93,000 ns after record A's expected continuation, while ObsPy 1.5.0 returns one
12-sample header-only/full trace anchored at record A. Whole-object trace
topology therefore discards the record boundary needed by EXP-0009's residual.

ADR-0048 and EXP-0010 freeze a genuinely new reference identity before
implementation or private reaccess: interval, FDSN, raw-record SHA-256, and
source sample index. Each record header and timing precision is independently
verified before amplitudes; continuous signal processing does not reset at
transport boundaries. Registration SHA-256 is
`696d15cdc04d4210573bfd783e6eff3d6c61153b2c77694b15de837ccef4b260`.

A fail-closed pre-access consistency check found that the original registration
mistyped its claimed-unchanged response-grid cardinalities as `20001/5001`.
ADR-0049 preserves the original registration and adds mandatory correction 1,
SHA-256
`e034cd936c1022fb1f466578e8733c9af9cc28cd3e686f0fad30a5c97d8c82d7`,
which restores only the frozen EXP-0008/0009 `16385/4097` cardinalities. No
private EXP-0010 artifact or prior sealed artifact was accessed, and no
threshold, production science, corpus, slice, or reference identity changed.
No completion row or scientific gate changes state.

Public PR #102 merged the exact record-aware Rust exporter, independent Python
reference, schema readers, and public cross-language fixture at main
`d871ea27c05369637ad7cffc93ecdfbd42cd41e5`, tree
`23d1cd95173a37902ce6e27664d238a67a550405`. The fixture passes with two
stations, two intervals, 24 records, 12 uninterrupted segments, 12 transport
boundaries, zero boundary-induced resets, and 60/60 exact mappings. The merged
tree passes the local aggregate Rust and locked Python gates. Hosted run
32892572917 executed no repository step and adds no evidence.

The required exact pre-access execution binding is
`evidence/experiments/EXP-0010-raw-record-sample-reference-execution-binding.json`,
SHA-256
`50cd954ec12c3ceef8375863ffd0427e323fbbbfef9eb6820db07e902de3a9ba`,
17,223 bytes. It binds both registration files, public commit/tree, sources,
locks, tools, Stage-1 authorization, unchanged criteria, commands, resource
caps, no-clobber order, and claim limits. No private EXP-0010 artifact or prior
sealed Stage-2 artifact has been accessed.

### 3.4 Exact next scientific action

```text
retain EXP-0005, EXP-0008, and EXP-0009 as distinct insufficient lineages
→ preserve ADR-0048 / EXP-0010 registration plus ADR-0049 correction 1
→ merge an exact execution binding before any new private access
→ create one wholly fresh private no-clobber parent outside every Git worktree
→ run the bound exporter once and the offline evaluator once with network off
→ inspect no partial private output
→ issue the next honest C1 disposition
```

Do not:

- reopen, reinterpret, or reuse any EXP-0008 or EXP-0009 sealed artifact;
- fit a shift, interpolate, relabel a timestamp, or choose exclusions by outcome;
- change corpus, station, interval, floor, edge, threshold, response chain, or
  review class;
- add another EXP-0009 interpretation after its valid scientific result.

## 4. Software-completion critical path

```text
S1. Implement the registered EXP-0010 reference and obtain a C1 disposition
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
