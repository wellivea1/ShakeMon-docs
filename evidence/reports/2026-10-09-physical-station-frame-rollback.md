# Physical station failed-frame recovery — 2026-10-09

## Result and boundary

Physical StationProcessor /5 restores the affected station's scientific state
and processor counters when frame processing returns an error. Retry follows
the same causal history as uninterrupted processing. The bounded snapshot covers
detector, refinement, covariance, energy, pending candidates, source-time history
and configuration provenance; unrelated stations are not copied or restored.
Initial timing admission precedes the snapshot, so its work belongs inside the
adapter compute boundary. Backward completion UTC is explicitly refused.

The production detectors already provide independent state through Clone; that
is now required by the physical adapter. Clock reads and caller-owned factory
side effects are outside retained scientific state. Candidate/pick schemas and
earlier product readers are unchanged. Statistics and pipeline lineage name /5.
The configuration-v4 layout remains unchanged; its bound compiled /5 identity
pins the unselected STA/LTA instance at 50 Hz to
`2472998246568f5914c80ae6ff407e51ca8d65842b00103488bc9386eca915f9`.
The preceding /4 pin and [provenance result](2026-10-09-physical-station-configuration-provenance.md)
remain frozen.

## Reproduction and focused checks

On the preceding implementation, a completion-clock error after actual classical
refinement advanced the observed samples from 717 to 767 and candidates from
zero to one, while returning no pick. The regression fails on that behavior.
Log: target/validation/physical-late-clock-reproduction-v2-20261009.log;
SHA-256 99b1bfcd9d4589d28e1abeed390696af9f478c996d488e78b871c31116ee332b.
The earlier fixture incorrectly required a pre-frame pending candidate; its
failed log is retained. The corrected fixture requires an actual completed pick.

All 130 detector/station checks pass, including three added regressions:

- Late clock failure restores an existing station, matches the exact real
  classical pick on retry, and matches the complete subsequent two-station run.
- Clock failure, reversed UTC inside the adapter, reversed monotonic time and
  completion UTC before preprocessing remove a newly admitted station and
  restore counters; valid retry matches a fresh processor.
- Pending-capacity failure after partial frame consumption restores the entire
  frame; subsequent valid retry retains the expected pending candidate.

Strict package Clippy and both actual exporter checks pass. Focused log:
target/validation/physical-rollback-final-focused-20261009.log;
SHA-256 ede2e62eaf071dac61e7346c98f07a8c45d08663b5b8541e87bfc2d146c4c8a7.
The first configuration check failed at the old compiled-identity pin; its failed log is preserved before the explicit /5 reference update.
No numerical encoding or protected criterion changed.

## Retained natural repeat

Private root: C:/Users/Guardian/Documents/seismic-corpus-private/scedc-ci/physical-station-rollback-development-20261009.
Source terms: scedc-aws-direct-grant/2026-08-16; exposed development role.
The original DJJ fifteen-minute, DJJ natural-gap and GSC/PASC isolation contexts
retain their configuration, source identity, metadata and raw integrity. Each
run uses a 300-second deadline and 128 MiB output ceiling; source, contracts,
inputs and binary are checked before/after terminal execution. No acquisition,
provider contact, protected access or human labels were added.

| Context | Frames | Valid vertical values | Invalid skipped | Entirely invalid frames |
| --- | ---: | ---: | ---: | ---: |
| Original DJJ fifteen-minute block | 906 | 43,568 | 1,532 | 30 |
| Original DJJ natural-gap context | 607 | 26,786 | 3,064 | 60 |
| Original GSC/PASC isolation contexts | 245 | 8,536 | 3,064 | 60 |

Independent checks pass 2,608,879 exact producer f64-bit comparisons with no
excluded fields. Every consumed-bit digest, source-time receipt, loss/reset
counter and preceding /4 consumer field matches, except root consumer identity
and statistics schema/processor identity. The standalone DJJ producer is
byte-identical. The recording probe emits no seismic candidates or picks; these
comparisons are not unique continuous exposure or picker accuracy evidence.
Original masks, six phase barriers, guards and floors remain. The short-gap
diagnostic still fails its 30,000 floor; source clock accuracy remains unknown.
The injected zero-handoff/zero-compute completion clock establishes no latency.

Execution-plan SHA-256: c635bbf1a93de4ee2a22cb97b4b76a41fe8ef8d8fa80c858cec4f344f5dc7236.
Reference result: reference-result.json;
SHA-256 9fa593b670d480c08e4346c35832968048f0440b1828cc6eb48b5fa00ee0b7b2.
Standalone producer SHA-256: a943dde07b90ebf262c0286848983d417d6b41c1330d12da382abd843a0a834a.

## Integrated candidate and remaining work

Source/natural candidate: f7bf96ab4560429a40c432099ee04311faf39f40;
tree 1309fc0b49b0ca909414c2613016c2acbdee8bab.
Final cargo xtask ci exits 0 on Windows x86_64 MSVC, Rust 1.97.0, one worker:
1,988 Rust cases, one doctest, 388 selected locked Python cases / one deselected,
23 immutable-v1/30 current-v2 libmseed cases and 43,785 parser cases. Formatting,
strict Clippy/Rustdoc, dependency policy and repository/Python checks pass.
Log: target/validation/physical-rollback-final-ci-20261009.log;
SHA-256 e4238bb04cfb58a0bb709793477a936439620a506750101a8a4b52dfef9ca170.
Retained JUnit: target/validation/physical-rollback-f7bf96a-junit-20261009.xml;
1,988 cases, zero errors/failures;
SHA-256 304661b5278dbb54329ebc65913c26997e4d8dd404757aa0c91ac183b10da7ca.
The fresh demo is byte-identical with all four original pins. The source commit
is published in [draft PR #174](https://github.com/wellivea1/seismic-code/pull/174);
no merge or visibility change occurred.

Evidence classes are authored component/fault tests and historical scientific
replay with explicit synthetic processing clocks. Failed-frame recovery is
bounded; complete physical Gate A still requires the consolidated consumed-scope
audit. Scoped count /3 Gate A is unchanged; C1 is not run and Gate B is not
assessed. Thresholds remain unselected; human/adjudicated labels, calibration,
protected selection, observed latency and warning opportunity remain absent.
Warning and automated protective action remain disabled. The [current hosted run](https://github.com/wellivea1/seismic-code/actions/runs/37930656983)
refuses all 24 jobs before steps, citing account payment/spending-limit failure.
It supplies no executed evidence; hosted native/coverage execution remains
dependent on owner billing correction. Both repositories remain private. The 96-criterion
campaign remains active and software completion remains false.
