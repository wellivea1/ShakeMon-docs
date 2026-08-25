# Project status — 2026-08-24

This is the current execution cursor. Git history, ADRs, experiment records, and
reports preserve milestone history.

```text
Software complete:          false
Operationally qualified:    false
Warning capability:         absent
Public alert distribution:  absent
Protective automation:      absent
```

## 1. Repository and validation state

```text
Public repository:   wellivea1/seismic-code
Public main:         6c5d663d939edc496e641828f83bf1c276d218be
Public milestone:    fdb547b0084495989f8332b2cc5f5223c7bef864 (PR #100)
Initial EXP-0009:    ae1d1401a637a2e3cac636a0d261c67a44e6a292 (PR #99)
Internal repository: wellivea1/seismic-code-internal
```

The exact final public tree `673f220f9fee791c284cdaa5e8c2feab63511cf9` completed one
uninterrupted local aggregate gate in this environment:

```text
cargo xtask ci: pass
1,400 tests, zero failed
28,107 deterministic offline fuzz-smoke cases
format, check, strict Clippy, doctests, rustdoc, dependency policy,
EarthScope libmseed differential verification, exact bundled-context
verification, and repository lints
x86_64-pc-windows-msvc, Rust 1.97.0
```

The standalone excluded GIS-3 spike separately passes 24/24 all-feature release tests
and warning-denied all-target/all-feature Clippy. Its 89-case GeoPackage fault
suite and complete 519-process packaging/timing run retain exact machine
receipts. The production workspace metadata and root `Cargo.lock` remain
unchanged. The first aggregate result-tree run reached repository spelling only
after every preceding gate passed, then rejected a valid generated dependency-
graph token; PR #87 excluded only the immutable machine report from prose
spelling, preserved its SHA-256, and the complete replacement aggregate gate
passed.

This is one maintainer environment, not independent review. The published PR
series through #99 has no independent reviewer approval at this cursor; merge
status cannot substitute for review. Hosted runs `32695609163` and
`32697423844` for PRs #80/#81, the preceding GIS-2 run `32691564900`, and the
earlier GIS-1 runs each terminated all 12 jobs before any step executed. GIS-3
hosted runs `32703590714`, `32709285456`, `32715228804`, `32715437007`,
`32716492350`, and `32718106833` did the same. H1 PR/main runs `32724738935`
and `32724909588` also started zero steps in all 12 jobs.
EXP-0008 runner PR run `32743782740` likewise started zero steps in all 12 jobs.
Runner PR/main runs `32747315964` and `32747366746` after the multi-interval
correction did the same.
Phase-observation-correction PR/main runs `32750055826` and `32750107957` also
started zero steps in all 12 jobs.
Stage-2 implementation, interval-phase correction, and frame-timing correction
PR runs `32763824756`, `32768176467`, and `32771148089` likewise started zero
steps in all 12 jobs. Frame-timing main run `32771200446` did the same.
Hash-contract PR/main runs `32775571518` and `32775620583` also started zero
steps in all 12 jobs.
Unix-nanosecond-contract PR/main runs `32778071706` and `32778125278` did the
same.
Registered-interval-scope PR/main runs `32780779817` and `32780815718` did the
same.
Observation-time PR/main runs `32783299506` and `32783330561` did the same.
EXP-0009 semantic-reference PR run `32792090395` also started zero steps in all
12 jobs.
EXP-0009 target-set-correction PR/main runs `32794667051` and `32794731213`
also started zero steps in all 12 jobs.
The recorded GitHub annotation states that recent account payments failed or the
spending limit must be increased. ADR-0045
records the temporary maintainer policy and the evidence still unobserved:
hosted Linux/macOS/additional-Windows execution, hosted sanitizers, coverage,
and a second independent environment.

```text
Current iteration:     Iteration 3 DSP Gate-A closure
Bounded milestone:     EXP-0009 correction bound; empty-parent wrapper miss retained
Engineering gate:      corrected synthetic/public gates pass; exporter not started
Scientific gate C1:    insufficient evidence — zero exact joins; review classes absent
Completion status:     20 implemented / 26 partial / 50 not implemented / 0 blocked
```

Canonical evidence includes the exact current public tree, ADR-0046,
`evidence/reports/2026-08-24-gis2-site-registry-and-protocol.{md,json}`,
`evidence/reports/2026-08-24-gis2-site-console.{md,json}`,
`evidence/reports/2026-08-24-gis3-package-inventory.{md,json}`, and
`evidence/reports/2026-08-24-gis3-geopackage-fault-resource.{md,json}` and
`evidence/reports/2026-08-24-gis3-geopackage-packaging-timing.{md,json}`, plus
`evidence/reports/2026-08-24-h1-map-legibility-control-density.{md,json}` and
`evidence/experiments/EXP-0007-event-rich-gate-a-successor.md` with its exact
machine registrations and
`evidence/reports/2026-08-24-exp0007-availability.{md,json}`, plus
`evidence/experiments/EXP-0008-early-epoch-event-rich-gate-a-successor.md`
with its exact machine registrations, path-free run configuration, public
runner/correction command bindings, and
`evidence/reports/2026-08-24-exp0008-availability-acquisition.{md,json}` plus
`evidence/reports/2026-08-24-exp0008-stage-1-invalid-multi-interval-attempts.{md,json}`
and `evidence/reports/2026-08-24-exp0008-stage-1-invalid-phase-stability-attempts.{md,json}`
and `evidence/reports/2026-08-24-exp0008-stage-1-invalid-output-parent-attempts.{md,json}`
and `evidence/reports/2026-08-24-exp0008-event-rich-stage-1-authorization.{md,json}`,
plus the frozen Stage-2 criteria and pre-execution binding in
`evidence/experiments/EXP-0008-early-epoch-event-rich-gate-a-stage-2-{criteria,execution-binding}.json`,
the invalid static- and interval-phase attempts in
`evidence/reports/2026-08-24-exp0008-stage-2-invalid-static-phase-attempt.{md,json}`,
`evidence/reports/2026-08-24-exp0008-stage-2-invalid-interval-phase-attempt.{md,json}`,
the invalid hash-contract attempt in
`evidence/reports/2026-08-24-exp0008-stage-2-invalid-hash-contract-attempt.{md,json}`,
the invalid timestamp-contract attempt in
`evidence/reports/2026-08-24-exp0008-stage-2-invalid-timestamp-contract-attempt.{md,json}`,
the invalid interval-scope attempt in
`evidence/reports/2026-08-24-exp0008-stage-2-invalid-interval-scope-attempt.{md,json}`,
the invalid observation-time attempt in
`evidence/reports/2026-08-24-exp0008-stage-2-invalid-observation-time-attempt.{md,json}`,
the completed Stage-2 result in
`evidence/reports/2026-08-24-exp0008-stage-2-evaluation.{md,json}`,
and their additive interval-phase, frame-timing, hexadecimal-contract, Unix-
nanosecond, registered-interval-scope, and observation-time bindings. The
current binding SHA-256 is
`751334a25f9eae6a3a58491ec3ba93f0c784fdcc63db58035439f708710a1cdc`.
The completed Stage-2 machine/human report SHA-256 values are respectively
`bf27df3c4dbdb865933eee3897f91707751956393a8e434b6514c3979c613da0`
and `a6cfe480bdb74cc1031df0438e825f6275ce0b5d1d1b6786dc3cdc3ec930b0c0`.
ADR-0047 and
`evidence/experiments/EXP-0009-metadata-derived-semantic-reference.md`
freeze the distinct pre-access successor. Its machine registration SHA-256 is
`34bea8e8bb074b8976b7a5fab36095ed7dd2f489c108db1b77ea29cb12670f2b`; its
additive execution-binding SHA-256 is
`da45e31dceaa68e7d175f15d5c132d972b92ccaebd3819232579155289bce867`.
The first exact-bound attempt is retained in
`evidence/reports/2026-08-24-exp0009-invalid-semantic-target-set-attempt.{md,json}`:
one sealed production export exists, the evaluator emitted no aggregate or
diagnostic, no private value was inspected, and no scientific outcome exists.
Public PR #100 corrects stale cross-station target selection and invalid warm-up
admission. Its additive replacement binding SHA-256 is
`2152585c2b80f867449365adfbb62e12352001028ded6cd7dab15238e5c4cb24`.
It changes no alignment identity, production science, corpus, floor, edge,
threshold, review class, or claim boundary and must merge before corrected
private reaccess. That binding has now merged. The first post-binding native-
output wrapper stopped on Cargo's normal stderr progress before an exporter-
binary start was observed and left its distinct parent empty. Reports
`evidence/reports/2026-08-24-exp0009-invalid-exporter-stderr-wrapper-attempt.{md,json}`
retain the environment-only orchestration failure; the exact binding and argv
remain unchanged.
Planning 15 classifies these as routine engineering. GIS-3 is package,
registered-synthetic/fault-injection, and one-host component/performance
evidence. H1 adds registered synthetic/golden, component, one-host performance,
and one-machine visual/accessibility evidence. EXP-0007 adds direct listing-
metadata availability and stop evidence only. EXP-0008 adds direct transport,
integrity, structural-admission, and class-4 historical scientific-replay
evidence; its scientific verdict is `insufficient_evidence`, not pass. None adds
cartographic-accuracy, independent-review, or operational qualification.

## 2. Product-reachable application

### Backend and historical UI

The integrated tree contains:

- authoritative headless backend and product store;
- canonical local protocol/product-envelope v2 with strict frozen v1 readers
  and vectors, bounded journal, snapshots, deltas, commands, and reconnect/
  resnapshot behavior;
- a bounded backend-owned private monitored-site registry with stable opaque
  IDs, optimistic revisions, manual/map-click source and uncertainty retention,
  session-only/explicit local-file persistence, and create/replace/delete/
  select commands;
- coherent monitored-site-state and value-free site-impact-unavailable products,
  privacy-erasing deletion stream rotation, and aggregate-only diagnostics;
- a third collapsible map-side Sites tab with client-local unsaved manual/map-
  click drafts, one-shot in-map capture, visibly explicit save and persistence
  choice, revision-exact edit/two-step-delete/select commands, typed fail-closed
  site/unavailable-impact projection, and current-snapshot stale/private-draft
  reconciliation;
- live cased-diamond site marks using the same display transform, backend-ID hit
  testing, non-colour selected/inactive geometry, selection-gated exact
  inspector/accessibility text, and explicit unavailable/no-numeric-value site
  impact without renderer-derived science;
- backend-owned deterministic and verified historical replay;
- real archive waveforms and metadata in the native console;
- bounded waveform viewports, replay/seek/step, diagnostics, accessibility, and
  one-command launch;
- validated detection-candidate and phase-pick readers in neutral
  `eew-products`, with released schema-1 compatibility and strict schema-2
  provenance requirements;
- dedicated Products and Stations rendering for station detection/pick
  lifecycle, phase, uncertainty, threshold, input, reset, latency, and
  detector/picker/refiner provenance;
- explicit candidate-to-pick joins with no inferred station, event, source, or
  warning, plus payload-refusal and accessibility coverage;
- exact detection/pick markers on schema-2 contributing waveform lanes, with
  observation time separate from causal product-creation availability;
- deterministic lifecycle/uncertainty geometry, visible focus, complete
  per-lane AccessKit equivalents, and explicit unplaced/orphan/ambiguous
  notices;
- a retained client-local `MapCameraState` and pure renderer-independent display
  transform with typed CRS/viewport/DPI/antimeridian/high-latitude refusal;
- one-scale no-basemap fitting, scale-bar ownership, multi-grid alignment, and a
  complete camera-state textual equivalent in AccessKit;
- focused `eew-viz::fields` and `eew-viz::contours` modules for scalar-field
  honesty and deterministic arrival fronts/bands, with direct console/legend/
  golden consumers and a source-compatible `eew-viz::map` facade;
- focused `eew-viz::marks` and `eew-viz::chrome` modules for rupture/station/
  pin geometry and graticule/frame-tick/scale furniture; console scene/label
  placement consumes them directly and `eew-viz::map` is compatibility-only;
- a pure `eew-map-context` boundary for versioned local source/style/package
  manifests, explicit rights/provenance, safe relative paths, hard resource
  ceilings, exact style/package byte verification, and strict bounded
  quantized-JSON decoding with exact identity/count/extent checks;
- an exact Natural Earth Vector `v5.1.2` source inventory and pure admission/
  snapshot-verification contract for five 1:110m GeoJSON layers plus terms,
  with a bounded offline CLI verifier; a deterministic derived 417,285-byte
  local package containing 859 features, 14,087 coordinate tuples, and 243
  label candidates; and no tracked upstream GeoJSON payload;
- a client-owned named background worker that admits/decodes the exact compiled-
  in package once through a capacity-one result channel, one decoded entry,
  cancellation checkpoints, and no runtime file/network I/O;
- a pure bounded context renderer and one-entry projected cache for muted land,
  water, coastline, class-patterned administrative boundaries, and deterministic
  place labels; fills paint below the scalar field while linework/labels paint
  below higher-priority scientific marks, with persistent attribution,
  accessible identity, context-off fallback, and typed failure isolation;
- bounded pointer and keyboard pan/zoom/fit, ordered follow suspension and
  restoration, visible north/zoom/fit controls, and deterministic one-entry
  cache replacement without product/backend/journal mutation;
- a live native scene in which published regular-grid cells remain rectangular
  typed primitives with exact shared edges; readable cells gain coalesced one-
  pixel product boundaries at a 12 px threshold, smaller cells withdraw them,
  the test-only rasterizer binds nine binary PPM frames by SHA-256, and
  cosmetic hex resampling is prohibited;
- a 90%-opaque fixed-domain field with redistributed monotonic ramp anchors;
  admitted land/water paints below it, admitted coastline/boundary/labels paint
  above it, and all higher-priority scientific marks remain above context;
- a 34 px application bar, default-collapsed complete right column with a
  labelled 76 px restore rail, grouped operational status, compact generated
  product/scale key, physically reviewed field palette/hatches/context, and an
  exact-package five-label glyph harness;
- live-feed and local-notification presentation seams that remain inert.

Recorded gates:

```text
B0 — pass
U0 — pass
B1 — pass
H1 — pass for historical UI/engineering use
Lane-B station/product slice — pass at public 8dd04c0
Lane-B exact waveform-marker slice — pass at public e01cd6f
GIS-1 bounded loader/renderer slice — pass at public fba6036; a11y final 0d09817
GIS-1 interaction/UI integration — pass at public 01b39d9; merged main 980f430
GIS-2 backend/protocol/privacy — pass at public 2355f13; merged main e654c63
GIS-2 client/physical interaction — pass at public 9f1e67f + 3991edd;
  final main 8c46fea
GIS-3 pre-timing package gate — PMTiles/MVT fail/stop on real semantics;
  GeoPackage deterministic semantics pass at public 8fc563e; final main 6996b23
GIS-3 GeoPackage malformed-input/resource gate — 89/89 pass on one Windows
  host at public cfde1f2; final main 3d0ee48
GIS-3 terminal GeoPackage packaging/timing gate — packaging/cold/memory/
  containment/semantics pass; steady P95 31,627 us > 4,000 and max 167,996 us
  > 8,000; exact stack killed at public 2c5d42b; final main b463ac4
H1 map legibility/control density — pass at public 24a6b39; PR #88; final main
  32f39eb; 1,397 local tests and one-host max frame CPU 6.6334 ms
```

H1 physical user testing may continue. It is not detector or warning evidence.

### Scientific frame and detection path

Implemented:

- sample-coverage component windows;
- shared immutable normalized-record ownership;
- honest contributor and representative-record APIs;
- station-local incomplete-coverage barriers;
- ADR-0041 expected-stream frontiers, station watermarks, and coverage-decided
  release policy;
- one shared downstream DetectorInputPipeline for deadline and coverage release;
- two bounded interpretable candidate detectors with unselected thresholds;
- P and S assessment/refinement paths;
- `eew-station` adapter from DetectorInputFrame to detection/pick records;
- detection/pick product envelopes through the backend store and journal;
- schema-2 records explicitly retain threshold basis, exact contributing
  sources, and onset-refiner provenance while schema-1 readers remain usable;
- candidate identity is bound to provider, metadata epoch, component state,
  and the complete contributing-source representation;
- historical-session schema 2 declares an exact expected-stream registry while
  schema 1 remains raw-playback compatible;
- verified schema-2 sessions drive ADR-0041 coverage-watermark release and
  schedule detections/picks no earlier than the records and watermark that
  created them.

The detector seam is product-reachable. This does not mean a real baseline has
been selected or validated.

## 3. Current scientific blockers

### 3.1 ADR-0041 is product-reachable and engineering-valid

Public commit `5f51e80580b43e854b653a27ae7ac3c12a6ae1ab` closes the
descriptor/backend integration prerequisite. The schema-2 registry binds full
FDSN identity, required/optional role, exact StationXML snapshot and epoch,
sample grid, phase, and timing basis without channel-suffix inference. Invalid,
missing, legacy, or geometry-inconsistent registries keep raw playback open but
publish no science and state why.

The backend now runs normalized required streams through ADR-0041, publishes
value-free descriptor/core registry hashes, configuration and schedule hashes,
admission/refusal/window/barrier/wait counters, and retains exact observation
time separately from causal product creation time. Optional streams remain
hash-bound raw material and do not drive or appear as unregistered science.

The earlier ADR-0040 private result remains historical negative evidence:

```text
CI.GSC:  0 available frames of 2,742 emitted
CI.PASC: 22 available frames of 1,217 emitted
```

Those counts describe archive recordization under the frozen deadline. They do
not describe the new runner and are not live SeedLink latency evidence.

### 3.2 EXP-0005 closes with insufficient evidence

The synthetic properties and product-path proofs are implemented and green,
including no-early-release, packetization/input/station permutation, gaps,
overlaps, missing streams, EOF, bounds, station isolation, shared-downstream
equivalence, exact-epoch barriers, descriptor permutation, optional raw-only
streams, role/metadata geometry refusal, and the incomplete-window barrier.

Two invalid Stage-1 attempts remain retained in
`evidence/reports/2026-08-22-coverage-watermark-stage-1-attempts.{md,json}`.
Attempt 1 failed atomically before output on a value-free empty-location label
mismatch. Attempt 2 wrote all four bounded value-free files but is invalid: its
wrapper inferred the declared phase from the first record, and global EOF made
the shorter station's denominator depend on the longer station. Its candidate
counts are not a scientific verdict.

Public `9efeed1` makes phase explicit, closes EOF station-locally, counts partial
EOF frames without exposing them as science, advances the affected identities,
and passes the complete local gate. The corrected four-run successor is valid;
its exact value-free result is in
`evidence/reports/2026-08-22-coverage-watermark-stage-1.{md,json}`. Both combined
station orders and every isolated/combined station summary match exactly, with
zero hard failure, poison, overload, pending state, or private-content match.

GSC retains 83,700 candidate-valid 50 Hz samples and passes the frozen 30,000-
sample Stage-1 floor. PASC retains 14,300 and is insufficient evidence. Because
both stations must meet the floor, Stage 2 and ObsPy/evalresp were not run. The
ADR-0041 staging/shared-downstream engineering invariants pass; scientific C1
is `insufficient evidence`, with no detector or picker performance verdict.

### 3.3 EXP-0007 stops at exact-key availability

EXP-0007 creates a distinct development lineage; it does not reopen or revise
EXP-0005. Its exact acquire-only request and execution registration are in
`evidence/experiments/EXP-0007-event-rich-gate-a-corpus-request.json` and
`EXP-0007-event-rich-gate-a-execution-registration.json`, bound by SHA-256 in
the experiment record.

The request fixed GSC strong motion and PASC broadband across 2017-010/011 plus
catalog-selected event days 2017-234/262: eight station-days, 24 waveform
objects, two StationXML objects, one annual catalog, 11 listing requests, and
38 pre-retry remote operations against the 1,000-operation Gate-A cap. Five
exact 15-minute replay intervals include prior continuity/quiet candidates and
M4.12/M3.61/M3.65 catalog context.

After registration merge `564516a`, all 11 exact listing requests completed over
TLS 1.3 with zero redirect, retry, proxy, plaintext fallback, or object-payload
request. Twenty-one planned objects resolve; the six GSC empty-location
`HN[ZNE]` objects on 2017-234/262 are absent. Ninety-six unplanned observations
were counted but not substituted. The deterministic manifest remains
`transfer_ready: false`, so acquisition, receipt binding, Stage 1, and Stage 2
did not run.

Selection used only the already acquired annual catalog and prior published
development evidence. No new waveform, StationXML, catalog, corrected/reference
value, detector output, or private scientific result was requested or inspected.
The exact negative result and private artifact hashes are in
`evidence/reports/2026-08-24-exp0007-availability.{md,json}`. A replacement
event-rich strong-motion request requires a separate registration before any
additional listing query.

### 3.4 EXP-0008 is receipt- and runner-bound before Stage 1

EXP-0008 is a separate development lineage, not a revision of EXP-0005 or
EXP-0007. Its exact request and execution registration are in
`evidence/experiments/EXP-0008-early-epoch-event-rich-gate-a-corpus-request.json`
and `EXP-0008-early-epoch-event-rich-gate-a-execution-registration.json`, bound
by SHA-256 in the experiment record.

The request keeps GSC empty-location `HN[ZNE]` strong motion and PASC location-
00 `HH[ZNE]` broadband on 2017-010/011 plus event days 2017-041/046/073: ten
station-days, 30 waveform objects, two StationXML objects, one annual catalog,
13 listing requests, and 46 pre-retry remote operations under the unchanged
1,000-operation/40-GiB caps. Five exact 15-minute intervals retain the two
January development spans and add catalog-only M3.44, M3.39, and M3.61 context.

Selection used only the already acquired catalog/StationXML and published
EXP-0007 listing metadata. After 2017-011 it required quality A, magnitude at
least 3.3, both stations within 150 km, the highest magnitude per day, then the
earliest three distinct days. Nine events on nine days were eligible. No
selected-day value, continuity result, corrected/reference output, detector
result, or scientific outcome was inspected before registration.

The registered availability run then resolved all 33 exact objects with zero
absent and 138 unplanned observations that were counted but never substituted.
The exact 325,935,849-byte set was acquired and hash-verified, then rehashed
offline through the receipt-bound resume path. Thirty waveform inventories
admit 597,130/597,130 records; all records join uniquely to the exact GSC/PASC
StationXML epochs; the annual catalog reproduces all three selected event IDs.
These are transport, integrity, and structural facts only. The additive binding
SHA-256 is `d69b3125b1edba179777bd8965f7b999922aff57024bf696fcc53390d6e03125`.

Public PR #89 implements the separately registered event-rich runner and
four-result evaluator at implementation commit `5237c5a`, merged main
`0cf77d2`, exact tree `03a03eb7c78e0385fc23481e1813a5106987bd8b`, and
unchanged Cargo.lock SHA-256
`eb4ff8a9e1660157d506e07ed88c47fa8d6397e930b58969aaaf9f3eebcfe900`.
That exact tree passes the 1,397-test complete local gate, 22 libmseed cases,
28,107 deterministic fuzz-smoke cases, Rustdoc, dependency policy, and
repository lints. The hosted PR run observed no code because billing refused
all runners before any job step.

The path-free configuration SHA-256 is
`6edd782110e7a11f3ea6b54f84838f897eb4cd6ce3f91bf61399824d886687cd`;
the exact public commit/tree/command/package binding SHA-256 is
`754c8ca5d04a30ab4d74c9b0ad166ab26720eb62b2bb4abd052a6b9774de77ab`.
All 32 scientific input hashes, five intervals, six streams, phases, roles, and
four run orders reconcile to the frozen registration and 33-object receipt;
the catalog remains registration evidence rather than a runner input.

The first bound four-command batch failed closed before emitting any result
file. No partial result was opened and the evaluator did not run. The retained
typed cause is a scratch capture identity conflict when object-local ordinal
zero restarted for the same stream on the next registered day. This is invalid
harness evidence, not a corpus or scientific result.

Public PR #90 corrects the runner to use the already-verified archive
normalization seam and expands the four-run synthetic gate to two chronological
intervals. Corrected implementation `5859aa7`, merged main `39bda6e`, tree
`95e67e117fc5508923867bc943dda80d5d0d7a33`, and source SHA-256
`c31aaa83d2b47aa1c326624a1b039af24284f65a0a5a9e15c9ba4aaabae54fc6`
pass the complete local gate. The additive corrected-runner binding SHA-256 is
`ec27cc702540027c02a6f9bb394a16f880ef550b48eea209072354ed83746a52`.
The configuration and every scientific criterion remain unchanged. Fresh valid
Stage 1 remains unrun and uninspected.

The next four exact commands all failed closed with zero result files. No
partial result was opened and the evaluator did not run. Only the record-local
`observed_phase_nanos` changed between intervals; all static registration fields
remained stable. Public PR #91 separates those observations from static stream
identity, exposes an exact per-interval phase map, and equality-binds it into the
station-summary digest. Implementation `454d454`, merged main `b66c4a9`, tree
`80bce08af9ece2656d0432c2034cad293b5bec39`, and source SHA-256
`24655bea9b2c24978b0892fb5e74a8d2339f58d2c2c968d97386f710a0d24f85`
pass the complete local gate and the one-nanosecond two-interval regression.
The additive phase-observation binding SHA-256 is
`ca42154a7d0ea9d30f1ec690e133589e36c42bdae71616c139b153bd52412bba`.
The unchanged configuration and scientific criteria remain unopened; a fresh
valid Stage-1 batch is still unrun.

The next orchestration used unsupported PowerShell `New-Item -LiteralPath` for
the new output parent. A redirected preflight wrapper therefore launched no
native cargo commands. The direct retry invoked all four bound commands in
frozen order, but every run terminated with OS `NotFound` and emitted no result
because the intended output parent had never been created. A controlled
value-free reproduction returned
`NamedParameterNotFound,Microsoft.PowerShell.Commands.NewItemCommand`, while
all 33 receipt placements and sizes remained present. Machine-report SHA-256 is
`21f78e86eb025e2f0d6e7b32917ec66dc34ca825f741f3fcb327c99290f8d352`.
This is invalid orchestration evidence, not a runner, corpus, or scientific
result. The frozen binding remains unchanged.

After that report merged, a new persistent no-clobber directory was created
with `New-Item -Path ... -ErrorAction Stop` and verified empty from a separate
command invocation. All four unchanged commands then exited zero in frozen
order and emitted bounded atomic results; none was opened before all four file
bounds succeeded. GSC retains 75,950 candidate-valid samples and PASC 39,650,
both above the unchanged 30,000-sample floor.

The four-result evaluator passes every isolated/combined station-summary,
replay-group, scientific-output, combined-order schedule, and combined-order
decision equality. Evaluation SHA-256 is
`406018ef0047edfb724434592aede274ab25f7e43649c85c7c51ec0d1fbdb5cb`;
machine-report SHA-256 is
`028d7362e86567c3ad72c667448309380c3f934ce0058871724ee7e3253475f3`.
Only the evaluator authorized Stage 2. The later exact-bound Stage-2 execution
is retained in the consolidated result report: all six response grids pass,
but every natural-record exact join is absent and every physical-review class
is unavailable, so EXP-0008 and C1 close at `insufficient_evidence`.

### 3.5 EXP-0009 target-set correction is frozen before corrected reaccess

ADR-0047 accepts one distinct development-only successor after the EXP-0008
exact-join convention was exhausted. Machine registration
`evidence/experiments/EXP-0009-metadata-derived-semantic-reference-registration.json`,
SHA-256 `34bea8e8bb074b8976b7a5fab36095ed7dd2f489c108db1b77ea29cb12670f2b`,
reuses only the exact verified EXP-0008 receipt and authorizes no provider
listing/download, object substitution, corpus expansion, protected access, or
old private artifact reuse.

The production chain, floor, edges, response/natural limits, review classes,
evidence class, and claim boundary are unchanged. The new reference convention
pairs exact FDSN/window/output-index identity with native semantic index `2*j`,
retains both timestamps plus the signed ADR-0036 precision residual, and
requires a unique monotonic mapping for every target. Alignment must be built
and hash-bound before amplitudes are available. Fitted or correlation-selected
shifts, interpolation, fractional grid shifting, timestamp relabeling, hidden
residuals, and outcome-selected exclusions remain prohibited.

No private waveform or Stage-2 value was accessed after the EXP-0008 result and
before registration, implementation, or the initial execution binding. Public
PR #99 merged at commit `92eccf351b014752cdf861c30bc362092b0d4789`, tree
`548ed1516efa7f5e58a45ce5661160e470c335c4`; its additive binding SHA-256 is
`da45e31dceaa68e7d175f15d5c132d972b92ccaebd3819232579155289bce867`.

After that binding merged, exact preflight passed and one exporter invocation
atomically wrote a sealed 201,462,788-byte private production artifact,
SHA-256 `901f7da4228f95041dba854a8840c965a3bf875839c3cac2f1e6b5bd1755ff11`.
One PowerShell wrapper precheck failed before an evaluator process began; the
corrected wrapper then invoked the evaluator exactly once. It rejected the
semantic target set for `CI.GSC.--.HNZ` before metrics, aggregate output,
diagnostics, or reference-amplitude decode. No private value or partial output
was inspected. This is invalid harness evidence, not a scientific result.

Public-source inspection found that candidate timestamps used a stale outer-
loop station instead of the stream's resolved station. The same bounded audit
found that semantic extraction included invalid warm-up values rather than the
frozen production valid suffix. Public PR #100 corrects both and adds direct
disjoint-station and nonzero-warm-up regressions without changing the alignment
identity, production science, corpus, package set, floor, edge, threshold,
review class, exclusion, or claim boundary.

Corrected implementation commit `fdb547b0084495989f8332b2cc5f5223c7bef864`,
merged main `6c5d663d939edc496e641828f83bf1c276d218be`, and tree
`673f220f9fee791c284cdaa5e8c2feab63511cf9` pass 24/24 focused EXP-0009
tests, 193/193 Python tests, Ruff, strict mypy, and final `cargo xtask ci` with
1,400 Rust tests and 28,107 deterministic fuzz-smoke cases. PR/main hosted runs
`32794667051` and `32794731213` started zero steps in all 12 jobs and remain
billing-refusal evidence only.

The invalid reports are
`evidence/reports/2026-08-24-exp0009-invalid-semantic-target-set-attempt.{md,json}`.
The additive correction binding is
`evidence/experiments/EXP-0009-metadata-derived-semantic-reference-target-set-correction-binding.json`,
SHA-256 `2152585c2b80f867449365adfbb62e12352001028ded6cd7dab15238e5c4cb24`,
14,372 bytes. It freezes exact corrected source/lock/package hashes, unchanged
authorization and criteria, exact commands, one-export/one-evaluator limits,
new-parent order, the 256 MiB cap, and claim limits. It must merge before any
corrected private reaccess; it merged at
`e772cad67c3ec5306c7862c4dfce6531bae88740`. The first sealed artifact is not
reusable.

The complete corrected preflight then passed: exact public/internal trees, five
bound documents, 12 sources, five locks, package versions, all 33 objects and
325,935,849 bytes, and the prior sealed parent. A different private parent was
created and verified empty. Its first Cargo capture wrapper returned 1 in about
1.5 seconds because Windows PowerShell promoted Cargo's normal release-profile
stderr to terminating `NativeCommandError`. No exporter-binary start or native
exit code was observed, the parent remained empty, and the evaluator was not
invoked. This environment-only miss is not a registered exporter or scientific
attempt. It requires the unchanged bound command in another fresh parent with
nonterminating native stderr capture; no public code or new binding is needed.

### 3.6 Real detector selection remains prohibited

Threshold provenance remains `Unselected`. Before per-stream C1:

- do not tune thresholds on real development data;
- do not compare detector methods on real exposure;
- do not report detection/pick performance;
- do not select a baseline.

## 4. Current UI gaps

The backend publishes `DetectionObservation` and `PhasePick` products through
snapshots/deltas. The console validates and renders them in dedicated Products
cards, candidate-linked Stations history, and exact waveform lanes. A
schema-2 detection reaches only its declared `contributing_sources`; a pick
reaches lanes only through exactly one current candidate identity. Schema-1
detections, orphan picks, and ambiguous joins remain explicit but unplaced.

Detection x position uses `first_crossing_utc`, pick x position uses
`onset_utc`, and replay visibility waits for envelope `created_utc`. Markers are
omitted outside the viewport rather than edge-pinned. Lifecycle, numeric onset
uncertainty, exact count, unselected threshold basis, no-event scope, and
no-warning scope have geometry and complete textual equivalents. Map event
marks remain intentionally absent because station products provide no
authoritative event/source geometry.

Association, event hypotheses, source location, magnitude, arrival fields,
shaking/intensity, and scientific decision products remain absent.

The native map is a strong deterministic scientific-product renderer. GIS-0,
GIS-1, and the current value-free GIS-2 path are complete. Private sites
persist/reconnect, publish typed current state plus explicit unavailable impact,
redact default diagnostics, and disappear from a new stream after deletion. The
console keeps drafts local until explicit save, projects and inspects exact
backend state, draws live non-colour site marks, and refuses stale or incoherent
mutations. Remaining GIS/scientific gaps are:

- only the regional fitted EPSG:4326 profile exists; antimeridian and high-
  latitude extents are typed unsupported states rather than silently wrapped;
- no general CRS transformation or spatial-index layer;
- no available site-impact product or authoritative site science.

`planning/16-gis-mapping-location-awareness-integration-plan.md` now owns that
lane.

## 5. Active execution lanes

### Lane A — scientific suitability

```text
A1 descriptor registry                         complete at 5f51e805
→ A2 backend ADR-0041 product path             complete at 5f51e805
→ A3 frozen product-path property proofs       complete at 5f51e805
→ A4 complete corrected local gate             pass at 9efeed1
→ A5 invalid Stage-1 attempts                  retained before successor run
→ A6 registered version-2 Stage-1 summaries    complete and valid
→ A7 independent response comparison           prohibited: paired floor not met
→ A8 C1 disposition                            insufficient evidence
→ A9 EXP-0007 event-rich successor             registered before new waveform access
→ A10 exact availability listing               fail/stop: 6 GSC event-day objects absent
→ A11 EXP-0008 early-epoch successor           registered before any new listing
→ A12 exact availability/acquisition           pass: 33/33 objects, 325,935,849 bytes
→ A13 offline rehash/structural admission      pass; receipt binding frozen
→ A14 registered event-rich runner             complete; synthetic/full local gate pass
→ A15 exact public code/command binding        merged before first invocation
→ A16 first four-command batch                 invalid harness; zero result files
→ A17 verified-archive correction/rebind       merged before second invocation
→ A18 second four-command batch                invalid harness; zero result files
→ A19 phase-observation correction/rebind      frozen; merge before fresh batch
→ A20 third four-command batch                 invalid output parent; zero result files
→ A21 persistent output-parent retry           pass; four bounded atomic results
→ A22 four-result Stage-1 evaluator            pass; Stage 2 authorized
→ A23 v1 static-phase attempt                  invalid; zero artifacts
→ A24 v2 interval-phase correction/binding     merged before second invocation
→ A25 v2 interval-phase attempt                invalid; zero artifacts
→ A26 v3 frame-timing correction/binding       merged before third invocation
→ A27 v3 export/evaluation                     invalid contract; sealed export only
→ A28 v4 hexadecimal correction/binding        merged before fourth invocation
→ A29 v4 export/evaluation                     invalid timestamp contract; sealed export
→ A30 v5 Unix-nanosecond correction/binding    merged before fifth invocation
→ A31 v5 export/evaluation                     invalid interval scope; sealed export
→ A32 v6 registered interval correction/binding merged before sixth invocation
→ A33 v6 export/evaluation                     invalid observation time; sealed export
→ A34 v7 exact ObsPy correction/binding        merged before seventh invocation
→ A35 v7 export/evaluation                     complete; response 6/6 pass; zero joins
→ A36 physical review and C1                   unavailable / insufficient evidence
→ A37 EXP-0008 disposition                     complete; no same-lineage retry
→ A38 ADR-0047 and EXP-0009 registration       complete before implementation/reaccess
→ A39 semantic reference implementation        complete; synthetic/fault evidence only
→ A40 initial public merge/internal binding    complete before first private access
→ A41 first EXP-0009 execution                 invalid target-set harness; sealed export
→ A42 station/suffix correction public merge   complete through PR #100
→ A43 exact replacement internal binding       merged before private reaccess
→ A44 first corrected exporter wrapper         invalid pre-exporter; empty parent
→ A45 fresh corrected EXP-0009 execution       unchanged binding; new parent required
```

Below the sample floor remains `insufficient_evidence`; it is not permission to
change the frozen deadline or floor.

### Lane B — existing scientific products in the UI

```text
decode and validate detections/picks from backend envelopes       complete 8dd04c0
→ show station/product lifecycle, phase, quality, threshold,
  input, reset, refiner, and latency lineage                     complete 8dd04c0
→ align markers with exact waveform viewports and replay clock   complete e01cd6f
→ preserve external-reference versus system-product distinction complete 75ba66a
→ state station products the map cannot place                   complete 84282bd
```

Do not wait for association to make existing products inspectable. Do not imply
that a station candidate is an earthquake event.

### Lane C — GIS and location awareness

```text
extract MapCameraState and renderer-independent display transform complete 1b50480
→ split scalar-field and arrival-contour responsibilities          complete b5f0983
→ split marks/labels/map-chrome responsibilities                    complete 758f67b
→ define GIS-1 source/style manifests and bounded admission        complete e573659
→ pin Natural Earth source/rights/build lineage                    complete bf5f9c5
→ generate, admit, and decode deterministic local context package  complete 07f92e6
→ render deterministic offline context below science with attribution complete fba6036
→ wire bounded pan/zoom/fit/follow and physical label acceptance complete 01b39d9
→ add monitored-site/privacy contracts and backend site registry complete 2355f13
→ add transient/save site UI, typed live marks/inspector/edit/delete/select complete 9f1e67f + 3991edd
→ add available site-impact products when source/arrival/shaking products exist
→ GIS-3 double-build/provenance/semantic package gate complete 8fc563e
  PMTiles/MVT failed/stopped; GeoPackage deterministic semantics passed
→ GIS-3 GeoPackage malformed-input/resource gate complete cfde1f2
  89/89 pass on one Windows host
→ GIS-3 GeoPackage packaging/license/timing gate complete 2c5d42b
  packaging/cold/memory/containment/semantics pass; steady-query fails beyond
  allowance; exact GeoPackage stack killed; EXP-0006 complete negative
→ H1 map legibility/control density complete 24a6b39
  live regular topology, 34 px app bar, labelled collapsed rail, frame gate pass
```

GIS context does not block C1. Scientific work does not wait for a basemap.

### Lane D — historical user testing

Continue the H1 script and collect engineering/UX findings about:

- session opening and refusal messages;
- map/table/waveform synchronization;
- component and unit comprehension;
- gaps and unavailable spans;
- replay, seek, rate, reconnect, and stale states;
- provenance and diagnostics;
- accessibility and scaling.

User observations are not scientific validation.

## 6. Dependency order after a future C1 pass

```text
continuous historical detector/picker evaluation
→ transparent baseline selection and calibration
→ bounded multi-hypothesis association
→ point-source origin/location and explicit magnitude state
→ P/S arrival fields
→ historical system-detection replay through backend and console
→ station ground-motion observations
→ source prediction and direct observed nowcast
→ observation update and explicit fusion comparison
→ intensity and experimental decision products
→ measured live stream profile
→ B2/L1 live shadow
→ qualified opt-in A1 local experimental alerting
```

Historical playback remains the first UI mode, not the terminal architecture.

## 7. GIS/location claim boundary

- A basemap is cartographic context, not evidence.
- A mapped fault is a reference feature unless adopted by a source product.
- A user location is private local input, not a station or observation.
- The backend, not the renderer, computes site arrival/shaking/decision values.
- The renderer preserves each product's declared spatial topology; hexagons
  require an explicit versioned hex product and are not a cosmetic grid style.
- Manual location and map selection are first; OS location and geocoding require
  explicit consent and configured providers.
- Exact user locations are excluded from default diagnostics and telemetry.
- Exact saved coordinates travel only over the authorized local pipe; they are
  never stable-hashed, and deletion removes disk state and rotates the live
  stream/journal before the replacement snapshot.
- Current site-impact products are explicit value-free unavailability, not a
  renderer sample or a hidden use of the synthetic demo field.
- The application remains usable with no basemap or network.

## 8. Current risks

- EXP-0005 is closed at `insufficient evidence`; its invalid attempts cannot be
  reused, its frozen floor cannot be weakened, and Stage 2 remains prohibited.
- EXP-0007 is the separately frozen successor and stops because all six GSC
  strong-motion objects on its two event days are absent. Its exact 21/27
  availability cannot become a partial corpus or authorize substitution.
  Candidate-valid exposure, event morphology, and numerical comparison remain
  unobserved. A replacement request requires another pre-access registration;
  EXP-0005 and EXP-0007 remain immutable negative evidence.
- EXP-0008 is that separate registered replacement. Its three early event days
  were selected by a catalog-only chronological rule, and all 33 exact objects
  now pass availability, acquisition, offline rehash, and structural admission.
  Stage 1 passes its exact paired floor and invariants and authorizes Stage 2.
  Two bound Stage-2 exporter attempts failed closed before emitting artifacts:
  the first treated phase as stream-static and the second treated it as
  interval-static. The replacement-bound version-3 exporter then emitted one
  sealed artifact, but its evaluator failed before an aggregate result because
  Rust and Python disagreed on serialized hash shape. The version-4 hexadecimal
  correction was rebound before another sealed export, whose evaluator failed
  before an aggregate because Rust integer timestamps met hand-authored Python
  text fixtures. The version-5 Unix-nanosecond correction was rebound before a
  third sealed export, whose evaluator rejected one boundary-overlap frame
  outside the Stage-1 registered-window denominator. The version-6 registered-
  interval-scope correction was rebound before a fourth sealed export, whose
  evaluator rejected a remaining text consumer of the integer interval
  observation time. The version-7 exact ObsPy nanosecond correction was rebound
  before a completed seventh exporter/evaluator. All six response grids pass,
  but both stations have zero exact natural-record timestamp joins and no
  required physical-review artifact. EXP-0008 and C1 close at
  `insufficient_evidence`; a same-lineage retry, fitted shift, interpolation, or
  reinterpretation is prohibited.
- EXP-0009's first attempt exposed a target-set implementation defect and is
  retained as invalid harness evidence. PR #100 corrects station isolation and
  valid-suffix selection, but the fresh mapping could still expose a missing,
  ambiguous, discontinuous, wrong-rate, or outside-precision relationship and
  remain `insufficient_evidence`; it is not assumed to repair the zero joins.
  The mapping must remain value-independent, one-to-one, residual-retaining,
  and complete. Any interpolation, waveform fit, timestamp relabeling, changed
  criterion, new object, protected access, or sealed-artifact reuse kills the
  lineage.
- Archive packetization cannot establish live provider timing.
- Product, station, and waveform views now label unselected station
  observations explicitly; the same scope must survive later association and
  source-product slices.
- Current waveform placement uses only schema-2 exact `contributing_sources`;
  any future schema or aggregation must preserve that no-inference invariant.
- No event association or source authority exists.
- The pure camera, manifest, source-admission, decoder, and renderer boundaries
  cannot revise products. The client loader/cache are bounded, exact, local-
  only, and failure-isolated. The backend site registry is now authoritative;
  any newly registered detailed-package attempt and future available-site-impact
  work could still create a second authority or duplicate science if it escapes
  plan 16. The exact PMTiles and GeoPackage stacks are killed for the registered
  role and must not be revived inside EXP-0006.
- GIS-0 rendering code now has stable camera, field, contour, mark, chrome,
  scene, and label owners; the new registry/protocol boundary is bounded and
  tested. The site workflow has a focused `site_ui.rs`, but console `main.rs`,
  `panels.rs`, and `client.rs` remain large review surfaces for future GIS and
  product interaction.
- Hosted cross-platform evidence remains absent.
- H1 has targeted 1440×900 Windows checks for station cards, exact waveform
  markers, and the fitted map camera before/after maximize. The camera retained
  its center, refitted from 0.4472 to 0.3902 km/logical pixel, and exposed the
  profile/scale/DPI/no-basemap/presentation-only text through AccessKit. At
  `b5f0983`, a replay-end T+40 check retained the scalar field, P/S fronts and
  uncertainty, rupture, stations, graticule, scale bar, and the same complete
  camera text. At `758f67b`, the same check additionally confirmed qualification
  hatches, station rings/notch geometry, graticule labels, and pin placement
  after their ownership split. At `fba6036`/`0d09817`, the real 1440×900 console
  additionally confirmed context readiness/identity, context below the T+40
  scientific frame, readable canvas-backed attribution, non-colour legend
  semantics, full retained-place-name textual equivalence, AccessKit status,
  and context-off science continuity. The broad
  exact geometry reference was visually reviewed. At `01b39d9`, the dedicated
  exact-package western-North-America harness physically rendered Vancouver,
  San Francisco, Los Angeles, Denver, and Monterrey; the normal console also
  exercised bounded zoom/fit/follow, complete right-column collapse/restore,
  fixed-domain scale direction, and context-off continuity at approximately
  1442×924. At `24a6b39`, a further 1440×900 T+0/T+40 pass confirmed the 34 px
  app bar, default-collapsed labelled 76 px restore rail, exact accessibility
  names, separated fixed-domain field colours, coalesced one-pixel boundaries
  on the actual rectangular cells, and coastline/boundary priority between the
  90%-opaque field and higher scientific marks. The admitted 1:110m package
  still has little inland detail at the bundled Ridgecrest extent. No
  independent assistive-technology, supported-platform, device, or
  representative-user review exists.
- At `9f1e67f`, a local Windows `eewd`/console pass exercised a client-local
  draft, one-shot map capture, explicit local-file save, opaque backend ID/
  revision, selected live diamond, keyboard reachability, selection-gated exact
  accessibility, and value-free unavailable impact. It found fixed-decimal
  focus/blur could quantize and relabel a map pick. Corrective `3991edd`
  repeated map pick, longitude focus/Tab, save, and registry inspection: the
  higher-precision coordinate and `map_click` source were retained. Both exact
  temporary registry files were removed. Final delete confirmation was not
  physically executed; registered backend deletion/stream-erasure tests remain
  green.

## 9. Standing-lane health and exact next actions

Standing-lane status at this milestone:

- capture/integrity: no capture format, provider, permission, or retained raw
  waveform material changed; immutable readers and the differential verifier
  remain green. EXP-0007 retained 11 exact listing XML responses privately but
  requested zero provider object bodies;
- CI/replay/corpus: all complete-local-gate constituents are green at final
  public tree `673f220f9fee791c284cdaa5e8c2feab63511cf9`, including one
  uninterrupted `cargo xtask ci` with 1,400 tests and 28,107 fuzz-smoke cases.
  The initial boundary implementation was rejected at 8.0147 ms maximum frame
  CPU; the coalesced exact tree passes at p50 4.6741 ms, p95 5.5081 ms, maximum
  6.6334 ms, and 356.1045 ms cold start over 240 release frames after 60 warm-
  up frames. An earlier aggregate attempt encountered only a RustSec advisory-
  database connection reset; standalone policy and the complete uninterrupted
  retry then passed.
  The standalone crate separately passes 24 all-feature release tests, strict
  Clippy, deterministic package/fault receipts, and the complete 519-process
  timing run. Hosted runs `32695609163`, `32697423844`, `32703590714`,
  `32709285456`, `32715228804`, `32715437007`, `32716492350`, and
  `32718106833`, plus H1 PR/main runs `32724738935` and `32724909588`,
  started zero steps in all 12 jobs, and independent evidence remains absent
  under ADR-0045. The existing public corpus builder additionally parses and
  deterministically plans the exact EXP-0007 request as 2 stations, 4 days,
  8 station-days, 27 objects, and 11 listing requests; both frozen registration
  JSON files parse and their SHA-256 identities match. The live listing run then
  passes transport/reconciliation invariants but resolves only 21/27 exact
  objects, with all six GSC event-day strong-motion objects absent. The manifest
  remains non-transfer-ready and acquisition stops. The exact current public
  tree passes all 60 focused `eew-scedc-manifest` planner/listing/acquisition
  tests. The same builder parses and plans frozen EXP-0008 as 2 stations, 5
  days, 10 station-days, 30 waveform plus 3 metadata/catalog objects, 13
  listings, and 46 pre-retry operations. Its request/registration hashes match;
  13/13 listings resolve 33/33 exact objects, acquisition and offline rehash
  verify every payload, and structural admission accepts 597,130 records with
  exact metadata joins. The additive receipt binding passes 82 assertions and
  all 60 focused tests. This is configuration, transport, integrity, and
  structural-admission evidence, not waveform science;
- security/dependencies: root/fuzz policies pass at the exact aggregate tree.
  GIS-3 candidate crates remain confined to a standalone excluded crate and
  standalone lock; the production graph/lock is unchanged. The isolated
  `fault-harness` feature adds exactly 16 locked packages, is absent from the
  default candidate and production graphs, and passes advisory/ban/license/
  source policy checks. GeoPackage's read-only/hardened DDL/catalogue, GPB/WKB,
  R-tree, cancellation, policy, lock, path, replacement, and resource boundary
  passes all 89 registered standalone cases under the Windows Job Object cap.
  The exact 128-package candidate graph passes its Windows license/PE/compiler
  gate and remains outside production; the stack is nevertheless killed by its
  later performance result. This is not independent security qualification or
  application integration;
- publication/privacy: public PRs #80/#81 add Rust client/renderer code and
  synthetic tests, but no real user location, provider payload, waveform value,
  external dataset, credential, signing material, or publication exception.
  Public PR #82 adds a project-authored offline spike, standalone lock, and
  exact derived package hashes/provenance. Public PR #83 adds only the isolated
  harness, mutations, and machine receipts. PRs #84/#85 add the isolated
  evaluator/runtime correction; PR #86 adds its exact machine report; PR #87
  adds only the generated-evidence spelling exclusion. PR #88 adds only Rust
  presentation/geometry changes, synthetic tests, and eight intentionally
  refreshed project-authored golden frames. PR #99 adds the project-authored
  value-free semantic exporter/evaluator and synthetic tests; PR #100 adds only
  its target-set correction, regressions, and non-reconstructive validation
  note. No reference-design asset is copied.
  Generated candidate and mutated files remain ignored and no new upstream/
  provider object payload is tracked. EXP-0007 listing XML, resolved request,
  unresolved manifest, and fetch/snapshot reports remain private; only hashes,
  counts, source identities, and the negative availability result enter Git.
  EXP-0008 adds only project-authored registration/report text and JSON plus
  non-reconstructive hashes, counts, sizes, transport facts, and structural
  aggregates. Its listing XML, exact provider payloads, manifests/receipts,
  admission bodies, and local paths remain private; no provider body, path,
  sample value, or reconstructive derivative enters Git.
  EXP-0009 adds project-authored code, tests, ADR/registration/planning text,
  path-free bindings, and non-reconstructive invalid-attempt reports. Its one
  sealed production export remains outside Git and is nonreusable; no provider
  body, private path, sample value, plot, coefficient, model, or reconstructive
  derivative enters either repository.
  Exact registry paths and private site fields remain excluded from default
  diagnostics; default/unselected map accessibility omits coordinates. The two
  physical review registries were synthetic, exact temporary files and were
  removed. The four raw Stage-1 files remain outside Git.

EXP-0006 is complete with a negative result. The exact PMTiles/MVT stack loses
167 real-fixture coordinate tuples and is killed before timing. GeoPackage
retains both fixtures, passes 89/89 registered fault cases and its Windows
packaging/license, package-byte, process-cold, memory, containment, and semantic
gates, but its 31,627-microsecond steady P95 exceeds 4,000 and its 167,996-
microsecond maximum exceeds 8,000. Both misses are beyond the continuation
allowance, so the exact GeoPackage stack is killed without optimization or
application integration. The results are retained in
`evidence/reports/2026-08-24-gis3-package-inventory.{md,json}`,
`evidence/reports/2026-08-24-gis3-geopackage-fault-resource.{md,json}`, and
`evidence/reports/2026-08-24-gis3-geopackage-packaging-timing.{md,json}`. No
format is adopted and the detailed-corpus need remains insufficient evidence.

The bounded H1 map-legibility/control-density revision is complete at public
`24a6b39`, PR #88, main `32f39eb`; evidence is in
`evidence/reports/2026-08-24-h1-map-legibility-control-density.{md,json}`. It
preserves the regular product topology and does not create an intensity product.

EXP-0007 is complete with a negative availability result: 21/27 planned objects
resolve, all six GSC event-day strong-motion objects are absent, no acquisition
occurs, and Stage 1/Stage 2/C1 remain unrun or unchanged. Evidence is in
`evidence/reports/2026-08-24-exp0007-availability.{md,json}`.

EXP-0008 now binds the exact GSC/PASC corpus on 2017-010/011/041/046/073 after
33/33 availability, acquisition, offline rehash, and structural admission. The
five intervals, three catalog-selected events, paired floor/reference criteria,
rights, caps, stop rules, every object hash, and execution environment are
frozen before Stage 1. Evidence is in
`evidence/reports/2026-08-24-exp0008-availability-acquisition.{md,json}`.

The registered event-rich runner/evaluator is merged publicly through PR #89;
the first bound four-command batch then failed closed with zero result files.
PR #90 corrects the multi-interval verified-object boundary without changing
the frozen configuration. The second bound batch also failed closed with zero
result files because interval-observed phase was treated as static stream
registration. PR #91 separates those concepts, equality-binds every observed
phase, and passes the complete local gate. A third batch invoked all four
commands but emitted zero results because unsupported PowerShell
`New-Item -LiteralPath` left the output parent absent. All three invalid batches
remain retained, with no private path, provider body, sample, raw result, or
scientific outcome in Git.

The persistent-directory successor passes all four runs and the evaluator.
GSC retains 75,950 candidate-valid samples, PASC retains 39,650, both exact
stations meet the frozen floor, and every registered Stage-1 equality passes.
The first bound Stage-2 exporter invocation failed closed because it compared
interval-specific output-grid phase as part of a stream-static design. Public
PR #93 moved timing to a per-stream/per-interval basis, but the second bound
invocation then failed closed because the basis changed between frames in one
interval. Both attempts emitted no production artifact, left distinct new
output parents empty, never invoked the offline evaluator, and exposed no
Stage-2 value or plot.

Public PR #94 retains the scientific correction/resampling design as
stream-static while recording exact timing on every channel frame. The offline
reference is processed causally at 100 Hz and selected only at exact production
timestamps, without interpolation or fitted shift. Corrected merged commit
`ad26a22`, tree `ada719ef1ebf0f479c48533278dc0aa37a0a87c8`, the 1,400-test
aggregate gate, 22/22 debug and release example tests, and 166 Python tests pass
locally. Criteria, corpus, packages, thresholds, shifts, review slices, and
claim limits are unchanged.

The frame-timing binding merged internally before a third distinct parent was
used. Its exporter completed once and wrote one sealed 149,659,640-byte
artifact, SHA-256 `0307ccacb45daf8844d8067b501694816d5e379e2d6a97a7d89bdc4772d89618`,
without opening values. The evaluator then failed closed with `resampling FIR
hash must be a nonempty string`, emitted no aggregate or diagnostic directory,
and exposed no value or plot. Rust had serialized `ContentHash` as 32 bytes
while Python required canonical hexadecimal.

Public PR #95 serializes every Stage-2 `*_sha256` identity as canonical
lower-case hexadecimal or explicit null and makes the real Rust export plus
Python rejection tests enforce that boundary. Version-4 merged commit
`238ace5`, tree `a25ef2bf8de5850fc9375300068b0e5d81aeb08a`, the 1,400-test
aggregate gate, 22/22 debug and release example tests, and 167 Python tests pass
locally. The sealed v3 artifact remains private and cannot be reinterpreted or
reused. All scientific and claim boundaries remain unchanged.

The hexadecimal-contract binding merged internally before a fourth distinct
parent was used. Its exporter completed once and wrote one sealed 149,621,325-
byte artifact, SHA-256
`ca742496d73fcf4d4bb1ba39fb035794a6cccb0901303a8b24f1540a7a8e8d6e`,
without opening values. The evaluator then failed closed with `channel output
start must be a nonempty string`, emitted no aggregate or diagnostic directory,
and exposed no value or plot. Rust `UtcTimestamp` is exact integer Unix
nanoseconds; the Python production fixture had substituted UTC text.

Public PR #96 binds every production `*_utc` field to bounded integer Unix
nanoseconds or explicit null while keeping catalog origin text separate. The
real Rust export and Python rejection tests enforce the boundary. Version-5
merged commit `3eae31f`, tree `36c5ca997cbda07d4802064312fb01f14fcad7c3`,
the 1,400-test aggregate gate, 22/22 debug and release example tests, and 168
Python tests pass locally. Both earlier sealed artifacts remain private and
cannot be reinterpreted or reused. All scientific and claim boundaries remain
unchanged.

The Unix-nanosecond binding merged internally before a fifth distinct parent
was used. Its exporter completed once and wrote one sealed 149,621,325-byte
artifact, SHA-256 `aaf1b92994d01fb0de156f805eb0cbcd45eda57b5c30f4ee728ffde411b6f43e`,
without opening values. The evaluator then failed closed with `reproduced
candidate count for GSC/2017_041_1005_1020 is 19900, expected 19850`, emitted
no aggregate or diagnostic directory, and exposed no value or plot. Stage 1
had counted only complete detector windows inside the registered interval;
the exporter had also serialized one frame from a boundary-intersecting record.

Public PR #97 serializes only complete registered-interval detector windows,
requires each group count to equal the embedded Stage-1 denominator, and makes
the Python evaluator independently enforce both invariants. Version-6 merged
commit `1de4cb9`, tree `4e77112ae169143a762ae2e8deb64818a05f38cc`, the
1,400-test aggregate gate, 22/22 debug and release example tests, 28,107
deterministic fuzz-smoke cases, 168 Python tests, Ruff, and strict mypy pass
locally. All three sealed artifacts remain private and cannot be reinterpreted
or reused. The frozen denominator and all scientific and claim boundaries
remain unchanged.

The registered-interval-scope binding merged internally before a sixth distinct
parent was used. Its exporter completed once and wrote one sealed 149,096,305-
byte artifact, SHA-256
`fb121696537ee62ebd37c16e922828cc0ac0b21d6befd1e3c428cb5c4a001f56`,
without opening values. The evaluator then failed closed with `interval
observation time must be a nonempty string`, emitted no aggregate or diagnostic
directory, and exposed no value or plot. The Python StationXML direction lookup
still treated the integer interval start as text.

Public PR #98 validates that production value as bounded Unix nanoseconds and
constructs ObsPy time through its explicit nanosecond parameter. Version-7
merged commit `eb39574`, tree `b488fc74c644b1164aa8a71fcac305b4e7033000`,
the 1,400-test aggregate gate, 22/22 debug and release example tests, 28,107
deterministic fuzz-smoke cases, 169 Python tests, Ruff, and strict mypy pass
locally. All four sealed artifacts remain private and cannot be reinterpreted
or reused. The exact timestamp and all scientific and claim boundaries remain
unchanged.

The observation-time binding merged internally before a seventh distinct
parent was used. Its exporter and evaluator each completed exactly once with
exit 0. The private production artifact is 149,096,305 bytes, SHA-256
`ba5cd197e2da9e919839b467756f3dc314dc44b137aa7f7092e2f88f1dec7fd0`;
the 39,077-byte aggregate is SHA-256
`d4300bd25556599d7f61a80f80cfd61465867cb33f140cfd04b0964adea4d0ca`
with deterministic summary
`55c224130c8827d2561bf718d15b8c48cac27dd2475223baf1446d09965b4e63`.
All six response-grid comparisons pass. GSC has 75,950 candidate timestamps
and PASC 39,650, but every channel and canonical axis has zero exact reference
joins under the frozen no-shift/no-interpolation convention.

No review plot can be emitted. Quiet/noisy has zero eligible matched windows;
all three catalog contexts at both stations, all 12 GSC resets, and all 8 PASC
resets explicitly report unavailable matched samples. Neither instrument class
nor required morphology can be physically reviewed. The preregistered missing-
join and absent-review-class verdicts are `insufficient_evidence`. EXP-0008 and
C1 close at `insufficient_evidence`; no detector/picker selection or warning
claim follows.

EXP-0009's initial binding merged before its first distinct parent was used.
The exporter completed once and wrote one sealed 201,462,788-byte artifact,
SHA-256 `901f7da4228f95041dba854a8840c965a3bf875839c3cac2f1e6b5bd1755ff11`,
without operator value inspection. After one wrapper-only precheck miss, the
single evaluator-process invocation failed before metrics with `semantic target
set disagrees with candidate timestamps for CI.GSC.--.HNZ`; it emitted no
aggregate or diagnostic. Public PR #100 corrects the stale station lookup and
restricts targets to the frozen valid suffix. Corrected commit `fdb547b`, tree
`673f220f9fee791c284cdaa5e8c2feab63511cf9`, the 1,400-test aggregate gate,
24 focused EXP-0009 tests, 193 Python tests, and 28,107 deterministic fuzz-smoke
cases pass locally. The sealed first artifact is not reusable, and no EXP-0009
scientific result exists.

The correction binding merged before a complete value-free preflight. A new
parent was created and verified empty, but its first Cargo capture wrapper
stopped on normal release-profile stderr under terminating PowerShell error
handling before an exporter-binary start was observed. The parent remains empty
and is retired; the evaluator was not invoked and no private value was
inspected. This is retained as an environment-only orchestration miss, with no
change to the bound command or scientific boundary.

Exact next bounded action: merge the wrapper-failure report, create and
separately verify another entirely new private no-clobber parent, then invoke
the unchanged bound semantic exporter exactly once with Cargo networking
disabled and native stderr capture nonterminating only for that process. Inspect
only the completed export's path boundary, size, and hash before exactly one
atomic offline evaluator invocation without network access or partial-output
inspection. Do not fit a shift, interpolate, relabel a timestamp, weaken a
threshold, reuse any EXP-0008 or invalid/empty-parent EXP-0009 artifact, or
inspect a private value before both corrected outputs are complete. Do not
substitute an unplanned object, change a day/event/interval/floor, or reopen
EXP-0005/EXP-0007. Stage 2 is authorized only for the exact replacement binding
and unchanged frozen comparison. Any future detailed-context attempt still
requires a new need/candidate lineage and ADR; do not reopen EXP-0006 or revive
either killed stack.

Do not activate live provider input or local protective notifications.
