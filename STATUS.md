# Project status — 2026-08-20

This is the canonical handoff for the current implementation lineage. The
system remains experimental, has no warning capability, and is not
operationally qualified.

## 1. Repository and claim state

- Public repository: private `wellivea1/seismic-code`.
- Public development branch: `c0-coverage-windows-wip`, draft PR #40.
- Current local public head:
  `3a4397f971b20e14efd96875cf9d9c30b68f2f1a` (`Make component timing
  basis explicit and fail closed`), two commits ahead of the remote branch at
  this status update.
- Internal record repository: private `wellivea1/seismic-code-internal`, branch
  `main`; the pre-update head is `31e6455` and was three commits ahead of its
  remote.
- Latest complete local gate on Rust 1.97.0: `cargo xtask ci` exit 0,
  **856/856 tests passed, 0 skipped**. Formatting, all-target/all-feature check,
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

Most recently completed bounded milestone:

- public commit `3a4397f971b20e14efd96875cf9d9c30b68f2f1a` selects a
  complete-evidence window timing basis independent of registered arrival
  permutation and finalizes by window ordinal;
- every retained slice now exposes its observed grid, phase, timestamp quantum,
  raw signed residual, allowance, and alignment verdict;
- every record boundary inside a channel window exposes sample, metadata
  snapshot/epoch, response hash, rate, transport session, and encoding
  continuity;
- rejected timing, gaps, or processing-basis transitions withhold continuous
  digital/physical materialization while preserving raw slices;
- waveform health, scalar filtering, and response correction clear causal state
  and emit typed unavailable outcomes instead of poisoning the detector-input
  pipeline;
- registered cases cover arrival permutation, the reconstructed measured SCEDC
  phases, over-precision and half-period ambiguity, ordinal late protection,
  epoch/response/rate/session/encoding/snapshot transitions, overlap ownership,
  and non-poisoning propagation;
- evidence:
  `evidence/reports/2026-08-20-component-window-timing-and-processing-basis.md` and
  `.json`;
- verdict: **pass for the registered ADR-0036 engineering invariants, evidence
  classes 5 and 6**. No physical clock accuracy, natural-data coverage,
  latency, throughput, reliability, or scientific improvement is claimed.

This milestone does **not** close C0.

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

The current exact 2017 GSC HN and PASC HH target epochs both contain the same
65-tap digital FIR stage. Direct measurement over the registered passband gives:

| Metric | ADR-0035 tolerance | Exact target estimate | Verdict |
|---|---:|---:|---|
| maximum magnitude deviation | 2% | 1.5570% | pass |
| RMS magnitude deviation | 1% | 0.9098% | pass |
| group-delay spread | 0.5 ms | 7.0279 ms | fail |
| declared-delay residual | 1 ms | -0.7619 ms | pass |

The existing 2026-08-19 digital-chain report selected the first historical
response sharing a source/rate label rather than the explicit waveform epoch.
Its GSC/PASC comparison is therefore not authoritative for the exact 2017
target records and must be superseded after the report tool is made epoch-aware.

The exact target FIR has 64 roots: 57 inside and 7 outside the unit circle, with
none on it. An exact causal stable inverse is therefore unavailable. Any later
full response-correction design requires a separate ADR for bounded regularized
or approximate phase equalization; a naive inverse is not permitted.

## 4. Exact gate verdicts

| Gate or invariant | Verdict | Evidence and claim limit |
|---|---|---|
| Local repository engineering gate | pass | `cargo xtask ci`, 856/856; local Windows only |
| ADR-0034 decision-11 resource bounds | pass | 2026-08-20 resource-invariants report; class 5/6 only |
| Multi-window admission atomicity | pass for registered faults | later-full-window and total-capacity tests |
| Unique pending-record accounting | pass for registered case | two windows with different deadlines; in-process only |
| ADR-0036 timing and processing-basis contract | pass for registered cases | 2026-08-20 timing-and-processing-basis report; class 5/6 only |
| Downstream basis rejection | pass for registered case | typed unavailable frame; 0 hard failures; pipeline not poisoned |
| Hosted cross-platform CI | insufficient evidence | jobs never started because of GitHub billing/spend limit |
| C0 real detector-input readiness | insufficient evidence | historical waveform/response epoch join and broader response families remain open |
| ADR-0035 exact target digital chain | fail | group-delay spread 7.0279 ms exceeds 0.5 ms |
| Natural-event scientific performance | insufficient evidence | no registered paired natural-data benchmark |
| Prospective or public-candidate qualification | insufficient evidence | no frozen prospective exposure or independent review |

No R or S result is presented as a C qualification.

## 5. Open C0 correctness blockers

1. **Digital-chain measurement is not epoch-safe.** The report example dedupes
   by source/rate label, not explicit metadata instant and response hash.
   Nonempty coefficient stages also need transfer-function-family validation;
   analog coefficient conventions must not be evaluated as a digital
   z-transform. Exported measurement must validate finite passband/anchor and
   Nyquist, avoid low-resolution extrema claims, enforce per-stage delay
   agreement rather than allowing cancellation, and remove the permissive
   2.147-second tolerance saturation.

2. **Exact target response families remain unsupported.** GSC uses an analog
   zero/pole stage with 0 zeros and 4 poles; PASC uses 4 zeros and 6 poles. The
   production corrector supports only the earlier narrow registered family.
   Broader correction begins only after blocker 1 passes and the nonminimum-
   phase design is decided by ADR.

## 6. Standing-lane health

- Raw transport capture: no live provider request or capture was performed in
  this milestone. Existing private corpus bytes remain outside both repositories.
- Integrity/replay tooling: healthy locally; complete registered gate passes.
- CI: local gate healthy; hosted cross-platform observation blocked by GitHub
  account billing/spending state.
- Security/dependencies: no dependency, credential, signing, privacy, network,
  provider-terms, license, patent/FTO, model, or coefficient boundary changed.
- Documentation/evidence: this status and the 2026-08-20 resource-invariants
  and timing-and-processing-basis reports supersede the stale claim that PR #40
  intentionally has 21 failing tests. The 2026-08-19 digital-chain result
  remains retained as historical evidence but is explicitly non-authoritative
  for exact target epochs.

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

Correct the C0 digital-chain measurement so every waveform target is joined to
the StationXML channel epoch that explicitly covers its record time:

1. require an exact waveform observation time and canonical channel identity;
2. select exactly one covering metadata epoch and retain snapshot, epoch, and
   response hashes in the machine report;
3. reject missing, ambiguous, non-covering, or source/rate-mismatched joins;
4. dispatch coefficient stages only through their declared transfer-function
   family and fail closed on unsupported analog/digital conventions;
5. validate finite passband/anchor and Nyquist, per-stage delay agreement, and
   extrema resolution without permissive tolerance saturation;
6. rerun the exact GSC/PASC target comparison, preserve the 2026-08-19 result as
   superseded evidence, execute the full gate, and record the new verdict.

Only after that evidence join and measurement contract pass should broader
response-correction support or a nonminimum-phase design ADR begin.
