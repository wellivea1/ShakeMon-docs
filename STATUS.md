# Project status — 2026-09-08

## Current goal and milestone

Active maintainer-requested campaign: experimental software completion against
all required matrix criteria. The sequence remains in
[GOAL_PROMPT](GOAL_PROMPT.md#active-completion-campaign--2026-09-05).
Software completion remains distinct from operational qualification.

Campaign milestone 2's metadata integration passes: a fresh bounded EPOS-France
run retrieves and admits metadata, verifies three raw records and writes three
pinned receipts. Versioned admission preserves ASCII bytes, timezone-free UTC
conventions and the exact year-2500 end; [ADR-0083](decisions/0083-exact-metadata-epochs-and-versioned-provider-admission.md).
An independent natural sample check now exposes a pre-existing Steim decoder
defect. Scientific consumption of those records remains blocked.

Source branch: codex/stationxml-provider-conventions. Source commit
b926e179463d5223f6934a866d1f1fbbd610354a; source worktree clean.
No push or merge was performed for this deliverable.

## Capability and last recorded checks

| Item | Recorded state |
| --- | --- |
| Completion rows | 20 implemented / 26 partial / 50 not implemented / 1 superseded |
| Historical playback | User-testable backend, waveform, station products, console, GIS and private sites |
| Station detection/picking | Engineering paths; thresholds unselected |
| Gate A / C1 | Prior conditioning result retained; Gate A insufficient; registered C1 not run |
| Live development capture | Bounded raw capture, HTTPS metadata admission and pinned receipts pass |
| Natural Steim1 samples | Three independent sample-hash comparisons fail; SC-AD-01 reopened |
| Registered RT0 provider run | No recorded run; activation remains no-go |
| Association/location/magnitude | No authoritative end-to-end implementation |
| Ground motion/decisions/public alerts/protective action | Absent |
| Software complete / operationally qualified | false / false |

Latest complete local aggregate, 2026-09-08:

- source commit: b926e179463d5223f6934a866d1f1fbbd610354a;
- tree: 3aa57ce0230b2c27e6738b759446dd4c6c9e6b45;
- cargo xtask ci: pass; 1,801 Rust tests, 334 selected locked Python tests,
  1 registered-schema test deselected, 23 immutable-v1/30 current-v2 libmseed
  cases, and 43,785 deterministic parser cases;
- platform: Windows x86_64 MSVC, Rust 1.97.0; one test worker;
- log: target/validation/stationxml-provider-conventions-ci-20260908.log;
  SHA-256 3117c851bac9ae69040d9676a88936a3d87d2bc336c7b79b286780d967170ecb;
- focused checks cover exact wide/fractional epochs, parent containment, overlap,
  encoding and precision rejection, versioned immutable snapshot reopening,
  legacy defaults/hashes, refresh, development profiles and normalization.
  The existing conformance corpus does not cover the newly failing natural D0.

Hosted aggregate evidence remains incomplete. The last recorded PR #171
annotation reported account billing/spending refusal. Do not poll unchanged
account failure or claim that zero-step jobs tested the code.

## Scientific cursor and exact blockers

The prior [count-conditioning review](evidence/reports/2026-09-05-first-sample-anchor-development-review.md)
retains 1,151,069 compared samples with zero tolerance violations and zero best-fit
lag across six observed profiles. It is historical scientific replay without
latency claims. First-sample conditioning, 150-sample warmup and integrated
identity/time/reset invariants remain implemented. Frozen outcomes are unchanged.

Gate A remains insufficient for exact-source impulsive-arrival morphology
coverage. Twenty-two plots were inspected without assigning phase labels.
Provider metadata supplies an exact CI.PASC.00.HHZ emergent reference; a bounded
29-file search found no exact target impulsive reference. Different channels or
locations cannot supply that label. Detector tuning remains gated.

New independent input check: original saved EPOS-France XML and three raw
records (1,236 samples) agree with ObsPy 1.5.0 on exact metadata start/end,
identity, units, rate, record timing and raw integrity. All three Rust sample-bit
hashes fail. The locked miniSEED decoder applies the first Steim difference D0
to X0; reference-plus-D0 digests match the Rust outputs at -7, -2 and -8 counts.
This is an uncorrected decoder defect, not a permissible reference adjustment.
Physical values also remain unavailable due to response_unit_chain_mismatch.

Private evidence directory: C:/Users/Guardian/Documents/seismic-corpus-private/
epos-france/stationxml-provider-conventions-20260908T141938Z.
- obspy-reference-20260908T143056Z.json:
  f1f8435a1b279576574787df2519386d678f0358117508eb2bd8aa21058f9487;
- steim-d0-diagnostic-20260908T143618Z.json:
  1283ea7cd8899f60b0cc767a157e54fd816be89cb3546eca0abeccf92f257d40.
Raw inputs, failed output hashes and original frozen reports are unchanged.
These development results are not protected evidence or independent human review.

## Development acquisition and standing lanes

- Latest private prefix: C:/Users/Guardian/Documents/seismic-corpus-private/
  epos-france/development-stationxml-20260908T143134Z. Sibling config,
  source/execution/outcome records and run artifacts are retained. All 13 Rust
  source/test hashes match the committed candidate; README later adds the
  independently observed decoder limitation.
- FR.ABJF.00.HHZ via rtserve.resif.fr:18000, SeedLink 3 plaintext: one connection,
  three received/captured/read-back-verified records, 1,560 transport bytes,
  zero exclusions or transport failures and zero unresolved complete frames.
  Two wire-sequence discontinuities do not establish missing waveform samples.
  The existing provider verifier independently confirms all three captures.
- One platform-verified HTTPS request to seisdata.epos-france.fr returns HTTP
  200 and 25,060 bytes; one snapshot and one transition verify. Three available
  pins produce three immutable normalization receipts, with zero queue,
  verification or persistence failures. Metadata is fresh at shutdown.
  Physical calibration and sample correctness are not established by receipts.
- Snapshot: 451820add3e6519c704d0463bdb6c7866cc2252225a70b2e5ac06148f291b92a.
  Preflight/3 preserves end 16756761599000000000 nanoseconds as a decimal string
  and records ASCII plus eight timezone-free UTC values. Legacy-v2 remains
  the offline CLI default; catalogs reopen using their recorded parser identity.
- Configuration SHA-256: 483768f20ce9b4598c7a70c9970d324e34d791ec5fd2bce5786b51c81bd4ad3a;
  execution: 2111c95cf3217dbceb9172d3623d378a914b1a9b38392b6fce0b4c26113b96e9;
  metadata result: 6a9d3508838692a0e755d3b37279a368fdf15f41a9b9af1a815b2c02e6451347.
- The run stopped at three records after 12,689 monotonic milliseconds; configured
  maxima were 60 seconds, 12 complete frames, 32,768 complete-frame bytes and
  one retry. Metadata allowed one request, 1 MiB and ten seconds. Receipt UTC
  remains unqualified; offset, uncertainty and trusted data age are unknown.
  No complete exposure or latency claim is made.
- [Provider policy](https://seismology.epos-france.fr/data-policy/) records public
  metadata and CC BY 4.0 use. Attribution: Epos-France (1962), RLBP,
  DOI 10.15778/RESIF.FR. Seven-day retention is operator managed. Earlier failed
  attempts remain retained; no redistribution, RT0 run or host remediation occurred.
- Registered RT0 remains blocked by independent review, host/clock remediation
  and activation: [review inventory](evidence/reports/2026-08-30-parser-security-review-commissioning-inventory.md)
  and [host result](evidence/reports/2026-08-29-rt0-windows-reference-host-probe.md).
  Short development runs do not establish standing-lane health or trusted age.
- H1 remains available for user testing. Public release, external warning
  qualification and protective action remain outside current authority.

## Completion boundary and one next bounded action

Versioned StationXML admission is implemented, checked and reviewable. Matrix
assessment: 97 total / 96 required, zero invalid/stale rows, software complete
false. SC-AD-01 is partial again because the new sample check exposes a real
coverage gap. The full campaign remains active.

Correct Steim initial-difference handling with explicit parser provenance and
preserved released readers/evidence. Reuse existing conformance fixtures/tools;
add nonzero-D0, first/last integration, overflow and failure regressions for the
affected encodings, then repeat exact sample/reference checks on retained natural
records. Do not alter an oracle to match the defect. Gate A morphology, RT0
controls and frozen scientific results remain unchanged.
