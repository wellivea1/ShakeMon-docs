# Project status — 2026-08-20

This is the canonical handoff for the current implementation lineage. The
system remains experimental, has no warning capability, and is not
operationally qualified.

## 1. Repository and claim state

- Public repository: private `wellivea1/seismic-code`.
- Public development branch: `c0-coverage-windows-wip`, draft PR #40.
- Current local public head:
  `177f2cf98d1c6bb7306ea1a70376ff3161dee4a8` (`Bind digital-chain
  evidence to exact metadata epochs`), three commits ahead of the remote branch
  at this status update.
- Internal record repository: private `wellivea1/seismic-code-internal`, branch
  `main`; the pre-ADR head is `d650cf5` and was five commits ahead of its
  remote.
- Latest complete local gate on Rust 1.97.0: `cargo xtask ci` exit 0,
  **863/863 tests passed, 0 skipped**. Formatting, all-target/all-feature check,
  warning-denied Clippy, fuzz-crate checks, doctests, Rust documentation, the
  22-case official-libmseed differential verifier, both dependency-policy
  graphs, 23,417 deterministic fuzz-smoke executions, spelling, Actions lint,
  and TOML formatting passed.
- Hosted GitHub Actions run `32269754394` did not start any job. Every job was
  rejected by GitHub because recent account payments failed or the Actions
  spending limit must be increased. This is not test evidence and is not a code
  failure.
- `cargo xtask completion-status --json` remains nonzero: 96 required rows,
  20 implemented, 20 partial, 56 not implemented, 0 externally blocked, and 1
  superseded. Software completion and operational qualification are false.

Do not publish `internal/`, private waveform bytes, StationXML snapshots, or
provider-derived products through the public source repository.

## 2. Current iteration and bounded milestone

Current iteration: **Iteration 3 — causal calibration, components, and station
health**.

Current readiness package: **C0 — real detector-input readiness** under
ADR-0034 and the independent streaming-DSP review plan.

Most recently completed production milestone:

- public commit `177f2cf98d1c6bb7306ea1a70376ff3161dee4a8` requires an
  exact canonical source, waveform observation time, sample rate, and detector
  band, then selects exactly one half-open covering StationXML epoch;
- every assessment retains acquisition provenance plus snapshot, epoch, decoded
  response, retained response-model, decoded-stage, evaluated-coefficient, and
  chain-lineage hashes;
- nonempty coefficient stages are dispatched only through their declared
  family; FIR symmetry is expanded, analog coefficient and digital pole-zero
  conventions remain typed refusals, and declared rates must compose backwards
  from the actual waveform rate;
- passband measurement now uses a 16,385-point fine grid, trapezoidal RMS/mean,
  a nested 4,097-point convergence check, honest sampled-extrema semantics, and
  conservative resolution deltas;
- finite/range/Nyquist/resource/tolerance checks fail closed, per-stage delay
  checks prevent cancellation, and nonnegative `i64` nanosecond tolerances no
  longer saturate at approximately 2.147 seconds;
- all six exact 2017 GSC HN/PASC HH targets bind to their expected epochs and
  deterministically reject the shared FIR on phase dispersion and its stage-4
  delay declaration;
- evidence:
  `evidence/reports/2026-08-20-epoch-bound-digital-chain-measurement.md` and
  `.json`; ADR-0037;
- verdict: **pass for the registered ADR-0037 engineering contract, evidence
  classes 5 and 6; fail for the exact-target ADR-0035 scientific profile,
  evidence class 4**. No continuous-extremum, natural-event, latency,
  throughput, reliability, or scientific-improvement claim is made.

This milestone does **not** close C0.

The current bounded design milestone accepted ADR-0038 and froze
`EXP-0001-bounded-full-response-correction` before production changes. It
selects a native-unit fourth-order Butterworth high-pass/fourth-order
Butterworth low-pass target, a stable rational initializer, and a registered
real-FIR residual search validated against the directly evaluated complete
response. The exact profiles are open development evidence, not protected
confirmation. No correction capability or gate verdict follows until the
registered implementation and comparison pass.

## 3. Current C0 evidence

### 3.1 Coverage-window migration

The draft PR has migrated component assembly from exact transport-record bounds
to deterministic one-second sample-grid windows and sample slices. A window now
selects its timing basis from the complete pending evidence rather than first
arrival, and finalization compares the semantic ordinal rather than the selected
phase. Downstream filter, response-correction, resampling, orientation,
coherence, and detector-input stages consume window-local values. The
registered local suite is green.

Observed SCEDC first-sample phases include 8.300, 8.391, 8.393, and 8.394 ms
past the UTC second at 100 Hz. The approximately 1 microsecond differences are
within the records' representational timing precision, not evidence of a
physical grid reset. Raw residuals must remain visible; they cannot be silently
rounded away. The class-5/6 implementation accepts those reconstructed values
under their encoded precision, rejects over-precision or half-period-ambiguous
residuals, and retains the exact verdict for every slice. This is not a fresh
natural-data replay or a clock-accuracy result.

Every boundary inside a channel window is also explicit. Metadata epoch,
snapshot, response, sample-rate, session, or encoding transitions prevent the
records from being flattened into one DSP run. Health and correction report
typed unavailability and reset prior state; the registered full-pipeline case
emits one unavailable frame with zero hard failures and does not poison later
processing.

### 3.2 Historical archive reachability

Private continuous SCEDC archive replay reaches component assembly without a
hard pipeline failure:

| Slice | Emitted windows | Available detector frames | Hard failures |
|---|---:|---:|---:|
| `CI.GSC..HN[ZNE]`, 400 records/component | 2,791 | 0 | 0 |
| `CI.PASC.00.HH[ZNE]`, 400 records/component | 1,332 | 0 | 0 |

For GSC, 1,903 windows are incomplete at one component, 886 at two components,
and 2 reach response correction but are refused for unsupported root
cardinality. For PASC, the corresponding counts are 1,043, 250, and 39.

These runs use record event time as the example processing clock. They are
**historical scientific replay only** and do not measure live arrival latency,
deadline completion, or warning time. The high incomplete-window counts must
not be presented as a live completion rate.

### 3.3 Exact target response metadata

The exact 2017 GSC HN and PASC HH waveform targets all bind to one explicit
covering epoch and contain the same 65-tap digital FIR stage. The version-2
measurement over the registered passband gives:

| Metric | ADR-0035 tolerance | Exact target estimate | Verdict |
|---|---:|---:|---|
| maximum magnitude deviation | 2% | 1.557065% | pass |
| RMS magnitude deviation | 1% | 0.910406% | pass |
| group-delay spread | 0.5 ms | 7.027870 ms | fail |
| residual after declared correction | 1 ms | -0.765896 ms | pass |
| stage-4 derived minus declared delay | absolute 0.5 ms | -0.965896 ms | fail |

The 2026-08-19 source/rate-first digital-chain report is retained but explicitly
superseded for exact-target use. The 2026-08-20 machine report holds all six
waveform, snapshot, epoch, response, stage, and coefficient hashes and the
nested-grid deltas.

The exact target FIR has 64 roots: 57 inside and 7 outside the unit circle, with
none on it. An exact causal stable inverse is therefore unavailable. Any later
full response-correction design requires a separate ADR for bounded regularized
or approximate phase equalization; a naive inverse is not permitted.

## 4. Exact gate verdicts

| Gate or invariant | Verdict | Evidence and claim limit |
|---|---|---|
| Local repository engineering gate | pass | `cargo xtask ci`, 863/863; local Windows only |
| ADR-0034 decision-11 resource bounds | pass | 2026-08-20 resource-invariants report; class 5/6 only |
| Multi-window admission atomicity | pass for registered faults | later-full-window and total-capacity tests |
| Unique pending-record accounting | pass for registered case | two windows with different deadlines; in-process only |
| ADR-0036 timing and processing-basis contract | pass for registered cases | 2026-08-20 timing-and-processing-basis report; class 5/6 only |
| Downstream basis rejection | pass for registered case | typed unavailable frame; 0 hard failures; pipeline not poisoned |
| ADR-0037 exact epoch/family/numerical contract | pass for registered cases | six exact targets plus class-5/6 join, family, rate, delay, resource, and numerical faults |
| Hosted cross-platform CI | insufficient evidence | jobs never started because of GitHub billing/spend limit |
| C0 real detector-input readiness | insufficient evidence | broader analog response families and nonminimum-phase correction remain open |
| ADR-0035 exact target digital chain | fail | group-delay spread 7.027870 ms exceeds 0.5 ms; stage-4 delay disagreement is 0.965896 ms against 0.5 ms |
| Natural-event scientific performance | insufficient evidence | no registered paired natural-data benchmark |
| Prospective or public-candidate qualification | insufficient evidence | no frozen prospective exposure or independent review |

No R or S result is presented as a C qualification.

## 5. Open C0 correctness blockers

1. **Exact target response families remain unsupported in production.** GSC
   HNE/HNN/HNZ use `0/4` native-acceleration stages; PASC HHE and HHZ use `4/6`
   native-velocity stages; PASC HHN uses a `2/4` native-velocity stage. The
   shared FIR is nonminimum phase. ADR-0038 now selects a bounded approximate
   causal design, but it is not implemented or validated yet; a naive inverse
   remains prohibited.

## 6. Standing-lane health

- Raw transport capture: no live provider request or capture was performed in
  this milestone. Existing private corpus bytes remain outside both repositories.
- Integrity/replay tooling: healthy locally; complete registered gate passes
  with 863/863 tests.
- CI: local gate healthy; hosted cross-platform observation blocked by GitHub
  account billing/spending state.
- Security/dependencies: no dependency, credential, signing, privacy, network,
  provider-terms, license, patent/FTO, model, or coefficient boundary changed.
- Documentation/evidence: ADR-0037 and the 2026-08-20 epoch-bound report now
  supersede the 2026-08-19 digital-chain result for exact target epochs. The old
  report remains retained as historical evidence. ADR-0038 and EXP-0001 freeze
  the next correction design and criteria; they do not record a passing result.
  The resource-invariants and timing-and-processing-basis reports remain current
  for their own contracts.

## 7. Current risks and claim limits

- A green synthetic/component suite cannot establish natural-event accuracy,
  live warning latency, calibration, reliability, or operational readiness.
- No detector, P/S picker, association, location, magnitude, ground-motion,
  intensity, or signed decision producer is complete.
- Automated protective action remains disabled by default and unsupported.
- Official native earthquake alerts remain primary.
- The existing console does not authorize further UI work. Under the goal prompt
  and ADR-0029, scientific implementation continues through detection, picking,
  association, source products, ground motion, and intensity before client work.
- Private SCEDC data and metadata may be used only within their recorded rights
  and redistribution limits.

## 8. Next bounded action

Implement ADR-0038 under the frozen EXP-0001 registry:

1. generalize the corrector only to the registered `0/4`, `2/4`, and `4/6`
   Laplace-radians families while retaining native units and exact epoch,
   response, stage, sensitivity, coefficient, and timing lineage;
2. implement deterministic root validation/cancellation, the bounded SOS base,
   registered real-FIR fit and dense validation, gain/L1/transient checks, and
   exact-key design reuse without embedding provider-derived coefficients;
3. propagate the seven-sample equalization delay, declared timestamp correction,
   signed known residual, startup validity, and reset semantics downstream;
4. add project-authored analytical/SciPy vectors and the registered failure,
   overload, packetization, prefix, interleaving, and rollback tests; and
5. run the exact six-target development comparison and full local gate without
   changing ADR-0035 or EXP-0001 after seeing implementation results. Passing
   this component still leaves the natural-record and independent-reference
   parts of DSP Gate A open.
