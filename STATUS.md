# Project status — 2026-09-08

## Current goal and milestone

Active maintainer-requested campaign: experimental software completion against
all required matrix criteria. The sequence remains in
[GOAL_PROMPT](GOAL_PROMPT.md#active-completion-campaign--2026-09-05).
Software completion remains distinct from operational qualification.

The Steim input defect is corrected: current Rust admission preserves X0,
ignores D0, handles byte lanes/wrapping and checks Xn. Explicit legacy readers
retain old behavior and raw identities. The [correction result](evidence/reports/2026-09-08-steim-decoder-correction.md)
owns exact evidence; [ADR-0084](decisions/0084-versioned-project-owned-steim-decoding.md)
owns the decoder boundary and compatibility decision.

Next, bind decoder identity into conditioned-count basis/reset logic and rebuild
the consumed development comparison. Earlier conditioned results use the wrong
decoder on primary-region records and cannot qualify the current generation.

Source branch: codex/steim-initial-difference. Source commit
3ab1018f0038180dbd999823e8fb3d4ad88227b0; source worktree clean.
No push or merge was performed for this deliverable.

## Capability and last recorded checks

| Item | Recorded state |
| --- | --- |
| Completion rows | 21 implemented / 25 partial / 50 not implemented / 1 superseded |
| Historical playback | User-testable backend, waveform, station products, console, GIS and private sites |
| Waveform input | Corrected versioned Steim admission; independent sample references pass |
| Conditioned-count lineage | Decoder identity missing from basis/reset logic; integration remains open |
| Gate A / C1 | Renewed consumed-path evidence pending; Gate A insufficient; C1 not run |
| Station detection/picking | Engineering paths; thresholds unselected |
| Live development capture | Bounded raw capture, HTTPS metadata admission and pinned receipts implemented |
| Registered RT0 provider run | No recorded run; activation remains no-go |
| Association/location/magnitude | No authoritative end-to-end implementation |
| Ground motion/decisions/public alerts/protective action | Absent |
| Software complete / operationally qualified | false / false |

Latest complete local aggregate, 2026-09-08:

- source commit: 3ab1018f0038180dbd999823e8fb3d4ad88227b0;
- tree: f316760e8e5c826aab2d9973a2f42a4029018d26;
- cargo xtask ci: pass; 1,808 Rust tests, 334 selected locked Python tests,
  1 registered-schema test deselected, 23 immutable-v1/30 current-v2 libmseed
  cases, and 43,785 deterministic parser cases;
- platform: Windows x86_64 MSVC, Rust 1.97.0; one test worker;
- log: target/validation/steim-correction-ci-20260908.log;
  SHA-256 f458fa6acde6e122d1ad149a7b40c7be4c1bc9006416b9aa9f48a77d8f50c0bb;
- focused checks: 22 miniSEED tests including seven added Steim regressions,
  nine normalization tests, strict Clippy, and independent development checks.
  Current decoding uses the existing bounded header/CRC parser and project-owned
  Steim samples; other encodings keep dependency/header cross-checks.

Hosted aggregate evidence remains incomplete. The last recorded PR #171
annotation reported account billing/spending refusal. Do not poll unchanged
account failure or claim that zero-step jobs tested the code.

## Scientific cursor and exact blockers

The current decoder passes 64 external reference cases: 33 authored positive
cases, 18 malformed cases and 13 natural records with 6,520 samples. Natural
inputs cover six France records, all six observed primary header profiles and
a consumed PASC record. Pinned libmseed 3.5.4 agrees on accepted samples,
identity and timing; ObsPy 1.5.0 also agrees on accepted miniSEED 2 records.
Twelve malformed cases are rejected by both readers; six Xn/control cases are
explicitly stricter in Rust. Eleven authored little-payload-order warnings
from ObsPy are retained. No reference offset is fitted or applied.

The legacy decoder disagrees on 12 of the 13 natural records, including every
selected Southern California record. The prior [conditioning review](evidence/reports/2026-09-05-first-sample-anchor-development-review.md)
remains an unchanged historical Rust/SciPy comparison using that older admitted
input. Its 1,151,069-sample numerical result does not validate the new parser.
First-sample conditioning and 150-sample warmup remain implemented; the current
consumed-path result must be regenerated after decoder lineage is bound.

QualifiedCountInputBasis and StreamBasis currently omit decoder identity.
Add it to public provenance and reset decisions, preserving released readers.
The count path must not silently mix legacy and corrected interpretations of
the same raw records or reuse an indistinguishable basis.

Gate A also remains insufficient for exact-source impulsive morphology coverage.
Twenty-two earlier plots were inspected without assigning phase labels.
Provider metadata supplies an exact CI.PASC.00.HHZ emergent reference; a bounded
29-file search found no exact target impulsive reference. Different channels or
locations cannot supply that label. Detector tuning remains gated.

The actual eewctl normalization path reprocessed the three originally failing
France records: all 1,236 sample values now match ObsPy, with metadata dates,
rates, units and timing unchanged. Physical calibration remains unavailable due
to response_unit_chain_mismatch. This is input-reference evidence, not detector
accuracy, latency, prospective operation or independent human review.

Final private reference directory:
C:/Users/Guardian/Documents/seismic-corpus-private/steim-correction-20260908T152652Z.
Result SHA-256: 723a6f621ab142ee7e3181aed089c47ab7a6b1a151634cc4c736f212b9cdbfbb.
The canonical correction report links the source-object/record selections,
normalization result, preceding execution, warnings and all immutable identities.
No network acquisition or protected evaluation occurred in this increment.

## Development acquisition and standing lanes

- The prior bounded daemon run remains under C:/Users/Guardian/Documents/
  seismic-corpus-private/epos-france/development-stationxml-20260908T143134Z.
  It used source b926e17: three raw records, 1,560 original bytes, one admitted
  metadata snapshot and three pinned receipts. Metadata wiring and raw readback
  pass; its old decoded receipts are retained as development evidence.
- StationXML preflight/3 retains ASCII bytes, eight timezone-free UTC values and
  the exact declared year-2500 end. Legacy metadata readers remain available;
  [ADR-0083](decisions/0083-exact-metadata-epochs-and-versioned-provider-admission.md).
  Current normalization carries miniSEED preflight/2+eew-steim/1 explicitly.
- Receipt UTC remains unqualified. Clock offset/uncertainty and trusted data age
  are unknown; complete exposure and latency are not claimed. Two wire-sequence
  discontinuities in the prior run do not establish missing waveform samples.
- [EPOS-France policy](https://seismology.epos-france.fr/data-policy/) records public
  metadata and CC BY 4.0 use. Attribution: Epos-France (1962), RLBP,
  DOI 10.15778/RESIF.FR. Existing provider/retention boundaries remain; no
  redistribution, RT0 run, host remediation or provider expansion occurred.
- Registered RT0 remains blocked by independent review, host/clock remediation
  and activation: [review inventory](evidence/reports/2026-08-30-parser-security-review-commissioning-inventory.md)
  and [host result](evidence/reports/2026-08-29-rt0-windows-reference-host-probe.md).
  Short development runs do not establish standing-lane health or trusted age.
- H1 remains available for user testing. Public release, external warning
  qualification and protective action remain outside current authority.

## Completion boundary and one next bounded action

The decoder repair is implemented, independently checked and reviewable.
SC-AD-01 is implemented again; the downstream scientific integration is retained
under SC-WN-01 and SC-SP-01. Matrix assessment: 97 total / 96 required,
zero invalid/stale rows, software complete false. The full campaign remains active.

Bind the selected miniSEED decoder into the qualified-count basis and resets,
preserve older readers, then regenerate and compare the main/supplemental
development outputs under corrected admission. Preserve all old results and
keep the separate morphology, protected-evaluation and RT0 gates explicit.
