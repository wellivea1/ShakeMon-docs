# Exact detection and phase-pick waveform markers

## Identity

- Date: 2026-08-22
- Public commit: `e01cd6f60a362e12f9435eaf79adf611ac920869`
- Public review: [wellivea1/seismic-code#64](https://github.com/wellivea1/seismic-code/pull/64)
- Stacked base: `codex/detection-pick-console` at
  `8dd04c0a0db6e575c512d1541ffe5cc67d269519`
- Evidence: class 5 project-authored synthetic/fault-injection tests, class 6
  component/integration tests and analytical reasoning, and class 7
  one-machine physical UI/accessibility inspection
- Machine result:
  [`2026-08-22-detection-pick-waveform-markers.json`](2026-08-22-detection-pick-waveform-markers.json)

This is an engineering result for exact product-to-waveform projection. It is
not detector or picker performance evidence, a scientific-gate result, a
warning-time or live-latency measurement, operational qualification, or
independent review.

## Implemented boundary

The console retains the authoritative backend product snapshot and lifecycle
projection. Its waveform view now derives a bounded display projection with
these exact rules:

- schema-2 `DetectionObservation` records reach only the lanes named in
  `contributing_sources`; no station, channel suffix, component ordering, or
  visible-lane ordering is inferred;
- a `PhasePick` reaches a lane only through exactly one current
  `candidate_id`; orphaned and ambiguous joins remain explicit notices;
- schema-1 candidates remain inspectable but unplaced because that released
  schema has no exact contributing-source set;
- detection x position is `first_crossing_utc` and pick x position is
  `onset_utc`;
- replay visibility waits for the envelope's `created_utc`; it does not use
  the payload `effective_utc` as a publication clock;
- evidence outside the current viewport is omitted rather than pinned to an
  edge.

The projection keeps protocol envelope `product_id` distinct from record
identity and sorts/de-duplicates contributor joins deterministically. A station
product does not create an event, source, map coordinate, alert, or warning.

## Rendering, lifecycle, and uncertainty

Detection uses a dashed vertical line. P uses a triangle, S a diamond, and an
indeterminate pick a bar. Retracted or expired evidence carries an X. Numeric
onset uncertainty renders a bounded band and bracket; categorical or missing
uncertainty remains point-only and is stated textually. The compact visible
status always gives exact marker count, threshold basis, no-event scope, and
no-warning scope.

The deterministic headless marker raster is fixed at digest
`4849477680294683654`. Focus, lane geometry, lifecycle, uncertainty, replay
availability, exact source joins, schema-1 refusal to guess, orphan/ambiguous
joins, deterministic ordering, and no-edge-pinning all have regression tests.

## Accessibility and physical display review

Every waveform lane is an actual selectable AccessKit node. Its full textual
equivalent includes exact product/candidate/pick identifiers, crossing/onset
and availability times, threshold basis, lifecycle, and the no-event and
no-warning limits. Headless tree checks cover UI scales 1.0, 1.25, and 1.5.

The real Windows console was opened at 1440×900 with the project-authored
three-component detector fixture produced through the existing
`detection_publication` integration path. At replay end, all three exact
contributor lanes showed the same candidate crossing and refined P onset; the
status row remained legible and each exact lane appeared in the Windows
accessibility tree with its complete equivalent.

That review found one interaction defect: clicking selected a lane without
moving accessibility focus. The lane now explicitly requests focus. The repeat
physical check showed the full focus rectangle, Tab moved to the next lane, and
UIA reported the newly focused lane's complete equivalent. A regression test
guards the focus state.

This is class-7 evidence on one maintainer machine. It does not replace an
independent screen-reader, supported-platform, device, or representative-user
review.

## Automated validation

On `x86_64-pc-windows-msvc`, Rust 1.97.0:

- `cargo test -p eew-console`: 81 passed, zero failed or ignored;
- strict all-target `eew-console` Clippy passed;
- the exact final tree completed one uninterrupted `cargo xtask ci` run;
- 1,256 nextest tests passed with zero failed or skipped;
- the compile-fail doctest and `-D warnings` rustdoc passed;
- the 22-case official EarthScope libmseed 3.5.4 differential verifier passed;
- root and fuzz dependency advisory/license/ban/source policies passed;
- 23,417 deterministic offline fuzz-smoke cases passed;
- formatting, all-target/all-feature check, strict Clippy, typos, workflow
  lint, and TOML-format checks passed.

No temporary fixture directory or EEW process remained after validation.

## Hosted and independent evidence

GitHub Actions run
[`32591899451`](https://github.com/wellivea1/seismic-code/actions/runs/32591899451)
configured 12 jobs for PR 64. Every job failed in two to four seconds with an
empty step list. The check annotation states that the job did not start because
recent account payments failed or the spending limit must be increased. This
run is not code-test evidence. Hosted Linux, macOS, additional Windows,
coverage, sanitizer, and independent execution remain unobserved.

## Claim, privacy, provenance, and publication limits

- Thresholds remain `Unselected`; no method is selected, tuned, or calibrated.
- The records are station observations, not events, sources, alerts, or
  warnings.
- C1 remains `insufficient evidence`; EXP-0005 remains closed and Stage 2
  remains prohibited.
- Marker-clock tests do not establish live provider or end-to-end latency.
- No provider, private corpus, raw waveform, retained capture, or derived
  waveform value was accessed or added for this slice.
- No capture, protocol, schema, model, coefficient, license, provider-terms,
  patent/FTO, privacy, credential, signing, or redistribution boundary changed.
- The public PR contains only code, tests, and the root README. No private path,
  private object name, credential, signing material, or user location enters
  either repository.

## Verdict and next bounded action

Exact-source joining, candidate-to-pick joining, observation/publication clock
separation, replay gating, lifecycle and uncertainty geometry, deterministic
rendering, visible and accessible equivalents, and physical focus behavior pass
at the exact public commit. SC-SP-01, SC-UI-03, SC-UI-05, and SC-UI-06 remain
`partial` because their broader scientific, long-session, later-product, and
independent-review requirements remain open.

`cargo xtask completion-status --json` retains its required nonzero incomplete
verdict: 20 implemented, 26 partial, 50 not implemented, zero externally
blocked, one superseded, and zero invalid/stale rows. Software completion is
false.

Next after external review: begin GIS-0 by introducing a renderer-independent
`MapCameraState` and separating stable map responsibilities without changing
scientific products or current no-basemap golden output. Continue H1 physical
testing in parallel. Do not activate live provider input or protective
notifications.
