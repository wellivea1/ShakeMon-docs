# Physical station configuration provenance — 2026-10-09

## Result and boundary

The physical StationProcessor /4 binds every adapter setting to the detector
actually admitted for a station: its complete parameters, actual sample rate,
method/version and threshold metadata, plus P/S picker and refiner versions.
The configuration domain is `eew-station-configuration-v4`. The preceding /3
digest covered only P thresholds and polarization span; it omitted refinement,
S thresholds, resource bounds and actual detector parameters.

Provenance is serialized and cached before sample consumption. A serialization
failure or mismatched factory rate refuses admission. On an admitted rate change,
the adapter rebuilds detector, refinement, covariance and energy state at the new
rate, retaining explicit reset provenance. A failed rebuild preserves prior
pending state. Previously, reset cleared observations but retained windows and
coefficients constructed at the old rate.

The read-only detector interface remains usable through trait objects. Published
candidate/pick schemas and their earlier readers are unchanged; new statistics
and pipeline lineage explicitly name /4. Frozen /3 evidence is preserved.
Thresholds remain unselected. This is engineering identity/state evidence,
not picking accuracy, warning latency or operational qualification.

## Focused evidence

- 127 detector/station cases pass with one worker, including six added regressions.
- Each of the 22 adapter settings independently changes the identity. Full
  parameter snapshots, method/rate differences and immutable identity across
  observation/reset are checked for both classical detectors.
- The unselected STA/LTA instance at 50 Hz pins /4 identity
  `0f0de353a114b0a0d674fbfb7ca81e6406a15e23ece769a2d0c40457b0e56586`.
- Invalid refinement values, serialization failure and a mismatched rate are
  refused before scientific sample consumption. Failed rate re-admission
  preserves a nonempty pending queue and matches subsequent old-rate recovery.
- A 50-to-100 Hz transition matches a fresh processor's non-vacuous classical
  candidate and refined-pick records. Only the transition's reset provenance is
  derived from its recorded outcome; all other candidate fields and picks match.
- Strict package Clippy passes. Both real-export example checks pass, including
  admission/no-clobber and claim limits. The producer /5 calculation is unchanged.

## Retained natural repeat

Private root: C:/Users/Guardian/Documents/seismic-corpus-private/scedc-ci/physical-station-configuration-development-20261009.
Source terms: scedc-aws-direct-grant/2026-08-16; exposed development role.
No acquisition, provider contact, protected access, human labels or activation.
Each run retains its original configuration, a 300-second deadline and 128 MiB
output ceiling. Source, contracts, input/configuration bytes and binary are pinned
and checked before/after terminal execution. The upstream completion clock is
an injected zero-handoff/zero-compute probe; no observed latency is established.

| Context | Frames | Valid vertical values | Invalid skipped | Entirely invalid frames |
| --- | ---: | ---: | ---: | ---: |
| Original DJJ fifteen-minute block | 906 | 43,568 | 1,532 | 30 |
| Original DJJ natural-gap context | 607 | 26,786 | 3,064 | 60 |
| Original GSC/PASC isolation contexts | 245 | 8,536 | 3,064 | 60 |

Independent checks pass 2,608,879 exact producer f64-bit comparisons, with no
excluded fields. Every consumed-bit digest, loss/reset counter, source-time
receipt and previous /3 consumer field matches. Only root consumer identity and
the statistics schema/processor identities change to /4. Standalone DJJ producer
bytes remain identical. These comparisons are not unique continuous exposure.
Original masks, six phase barriers, unknown source-clock accuracy, guards and
floors remain; the short-gap diagnostic still fails its 30,000 floor.

Execution-plan SHA-256: 63b1c76cf59291d25a8011377b1a0ce01df8ca9c581133a9fda932839497953a.
Reference result: reference-result-v2.json;
SHA-256 b0c38b91052d07626ad41b82b083838cba1634bc200923ae84c2614a6725d425.
The first checker retained a /3 assertion for current statistics and stopped;
the preserved v2 checker corrects that identity only. Numerical criteria and
all original /3 assertions for prior records remain unchanged.

## Integrated candidate and remaining work

Implementation/natural commit: 065cd0126b65d9701359dd77622984a2cfce7feb.
Final candidate: 1d1fb5babe4cd95cf77f0000f63e12750d1a7649;
tree f9468cdcf5c4d7d97a6f1287d941b5beb4dc438c.
The follow-up changes only one fuzz-lock dependency edge, adding already-pinned
serde_json to the detector's production dependencies; no version changes.
The first aggregate stopped at that missing edge. Its log is preserved; offline
fuzz compilation passes after alignment. Natural-repeat source/contract bytes
remain identical. Final cargo xtask ci exits 0: 1,985 Rust cases, one doctest, 388 selected locked
Python cases / one deselected, 23 immutable-v1/30 current-v2 libmseed cases and
43,785 parser cases. Formatting, strict Clippy/Rustdoc, dependency policy and
repository/Python checks pass on Windows x86_64 MSVC, Rust 1.97.0, one worker.
Log: target/validation/physical-configuration-final-ci-v2-20261009.log;
SHA-256 7321c37e9843b0f72dc57f38da4549f168686d796d3fd0874e7a95724e3c6b83.
Retained JUnit contains 1,985 cases, zero errors/failures; the demo is byte-identical
with all four original pins. Source commits are published in [draft PR #174](https://github.com/wellivea1/seismic-code/pull/174).
Both repositories retain private visibility; no merge occurred.

The complete /5 consumed-scope audit still owns physical Gate A. The current
adapter reads its completion clock and constructs timing after updating science
state; late failure containment/recovery requires the next focused audit. Earlier scoped
count /3 Gate A remains unchanged; C1 is not run and Gate B is not assessed.
Human/adjudicated labels, calibration and protected selection remain absent.
Warning and protective-action capability remain disabled. The [current hosted run](https://github.com/wellivea1/seismic-code/actions/runs/37924001355)
refuses all 24 jobs before steps due to account payment/spending-limit failure.
Hosted platform/coverage execution remains dependent on owner billing correction; no hosted
pass, merge, public release or operational qualification is claimed.
