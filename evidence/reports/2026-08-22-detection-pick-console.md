# Detection and phase-pick console product slice

## Identity

- Date: 2026-08-22
- Public commit: `8dd04c0a0db6e575c512d1541ffe5cc67d269519`
- Public review: [wellivea1/seismic-code#63](https://github.com/wellivea1/seismic-code/pull/63)
- Evidence: class 6 automated component/integration evidence and class 7
  one-machine visual inspection
- Machine result:
  [`2026-08-22-detection-pick-console.json`](2026-08-22-detection-pick-console.json)

This is an engineering result for a product-reachable client slice. It is not
detector or picker performance evidence, a scientific-gate result, a latency
measurement, or independent review.

## Implemented boundary

The detection-candidate and phase-pick contracts now live in neutral
`eew-products`, so the console reads them without depending on detector or
picker implementations. The released `eew_detect::candidate` and
`eew_detect::pick` source paths remain compatibility re-exports.

The current schema-2 writers add:

- explicit detector/classifier threshold basis;
- exact contributing sources for a composed station representation;
- explicit onset-refiner algorithm, version, configuration, and threshold
  basis.

Schema-1 payloads remain readable with the newly introduced provenance shown as
unavailable. Unknown schemas, an inner/outer schema disagreement, or a current
payload missing its required provenance are retained in the product ledger as
`payload refused` and are not partially rendered.

`eew-station` publishes the actual unselected threshold/refiner basis and binds
the candidate identity to provider, metadata epoch, component state, and every
contributing source. `eew-backend` provides one explicit project-authored
synthetic candidate and linked pick through the same station-envelope, product
store, snapshot/delta, and console-reducer path used by historical products.
The fixture is not computed detector evidence and says so.

## User-visible result

Products now renders validated detection and pick cards with envelope lifecycle
and revision, producer, exact station/stream/epoch/contributors, evidence and
crossing times, detector/configuration/threshold provenance, eligibility and
input conditions, processing/reset lineage, latency components, phase family,
onset uncertainty, confidence calibration state, polarity, component evidence,
picker/refiner provenance, and pick state.

Stations groups a pick with a station only through its explicit `candidate_id`.
An orphan pick remains visible without inventing a station. Both views retain
the persistent scope:

```text
station observation
no event association
development thresholds
no warning capability
```

No map event mark was added because no event/source geometry exists. Waveform
markers remain the next bounded slice rather than guessing a lane from a
station or channel suffix.

## Automated validation

On `x86_64-pc-windows-msvc`, Rust 1.97.0:

- formatting, all-target/all-feature check, and strict Clippy passed;
- 1,243 nextest tests passed with zero failed or skipped;
- the compile-fail doctest and `-D warnings` rustdoc passed;
- the 22-case EarthScope libmseed differential verifier passed;
- root and fuzz dependency advisory/license/ban/source policies passed;
- 23,417 deterministic offline fuzz-smoke cases passed;
- typos, workflow lint, and TOML-format checks passed.

The first `cargo xtask ci` invocation reached and passed rustdoc, then the
managed sandbox prevented `cargo deny` from taking its advisory-database lock
because that external path was read-only. On the identical clean tree, root and
fuzz `cargo deny` were rerun outside only that read-only lock and passed; the
remaining fuzz-smoke and repository-lint commands also passed. This report does
not misstate the environment interruption as a single aggregate-command pass.

Tests cover schema-1 compatibility, schema-2 round trips and required
provenance, unsupported-schema refusal, lifecycle accounting, deterministic
fixture hashes, complete station-representation identity, candidate/pick
linkage, no event/warning claims, accessibility text in both views, and removal
of a prior-session error after a coherent reconnect.

## Physical display review

The real Windows binaries were built and the background `eewd --serve` process
was connected to the native console. At the native 1440×900 window, the bundled
replay, Products cards, Stations history, scope chips, long-value hover path,
and accessibility tree were inspected at replay end.

That review found one defect the headless rendering tests did not expose: an
initial named-pipe failure stayed beside `CONNECTED` after a later coherent
snapshot. The snapshot transition now clears errors scoped to the previous
service/stream epoch, has a regression test, and passed a second physical
display check.

This is a class-7 visual observation on one maintainer machine. It does not
replace independent accessibility or supported-platform review.

## Hosted and independent evidence

GitHub Actions run `32588497503` configured 12 jobs for PR 63, but every job
terminated in two to four seconds before executing a step. GitHub reported the
same failed-payment or spending-limit account state for each job. The run is
not code-test evidence. Linux, macOS, hosted Windows, coverage, sanitizer, and
independent review remain unobserved for this exact commit.

## Claim, privacy, and publication limits

- Thresholds remain `Unselected`; no method is selected or tuned.
- The records are station observations, not events or alerts.
- C1 remains `insufficient evidence`; EXP-0005 remains closed.
- No provider, private corpus, raw waveform, or derived waveform value was
  accessed for this slice.
- No private path, private object name, credential, signing key, user location,
  or new redistribution boundary enters either repository.

## Verdict and next bounded action

The shared contract, authoritative product path, Products/Stations rendering,
payload-refusal behavior, lifecycle/provenance display, claim-limit labels,
accessibility coverage, deterministic fixture, and coherent-reconnect invariant
pass at the exact public commit. The software-completion rows affected by this
slice advance only to `partial` where broader requirements remain.

`cargo xtask completion-status --json` returns its required nonzero incomplete
verdict: 20 implemented, 26 partial, 50 not implemented, zero externally
blocked, one superseded, and zero invalid/stale rows. Software completion is
false.

Next: align the decoded candidate and pick with exact waveform viewport lanes
and replay time using `contributing_sources`; do not infer a channel, event,
selected threshold, source, or warning.
