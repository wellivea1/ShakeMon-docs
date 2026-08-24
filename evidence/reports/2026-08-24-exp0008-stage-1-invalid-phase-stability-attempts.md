# EXP-0008 invalid phase-stability Stage-1 attempts

- Date: 2026-08-24
- Attempt sequence: second four-command batch
- Evidence class: component and harness failure without scientific output
- Frozen configuration SHA-256:
  `6edd782110e7a11f3ea6b54f84838f897eb4cd6ce3f91bf61399824d886687cd`
- Predecessor public main/tree: `39bda6e` /
  `95e67e117fc5508923867bc943dda80d5d0d7a33`
- Machine report:
  `2026-08-24-exp0008-stage-1-invalid-phase-stability-attempts.json`

## Outcome

The second fresh batch invoked all four bound Stage-1 commands in frozen order.
GSC isolated, PASC isolated, GSC then PASC, and PASC then GSC each exited
nonzero after 30.399, 13.669, 33.420, and 33.392 seconds. No result file was
emitted. No partial result was opened, the evaluator was not invoked, Stage 2
was not authorized or run, and no scientific outcome was observed.

## Root cause

The corrected verified-archive seam removed the prior capture identity conflict.
The remaining typed failure reported that one stream registration changed
between intervals. A value-free field-name diagnostic found exactly one changed
field: `observed_phase_nanos`. Metadata snapshot and epoch, response, role,
physical units, rate, declared phase, timing basis and quantum, azimuth, and dip
all remained stable.

Observed miniSEED record start phase is an interval observation. It is not the
static identity of the configured stream, and it cannot silently replace the
registered declared phase. Treating it as a required byte-identical static field
incorrectly killed valid multi-interval evidence before the replay could report
phase barriers or candidate denominators.

This is a runner harness defect, not evidence of metadata drift, corpus failure,
phase-label truth, numerical disagreement, or a scientific threshold miss. The
frozen configuration and every claim limit remain unchanged.

## Correction and regression

Public PR #91 compares only static registration fields between intervals and
retains `observed_phase_nanos_by_stream` on every interval. It requires that the
observation map contain exactly the registered streams and folds each station's
phase observations into the isolated/combined station-summary equality hash
under domain `eew-gate-a-event-rich-station-summaries-v2`.

The two-interval synthetic fixture deliberately shifts all six second-interval
streams by one nanosecond. All four run orders and evaluation pass while the
output reports phase maps `0` and `1`. Declared phase and replay phase/barrier
semantics are not weakened.

Corrected implementation commit `454d454`, merged public main `b66c4a9`, exact
tree `80bce08af9ece2656d0432c2034cad293b5bec39`, and source SHA-256
`24655bea9b2c24978b0892fb5e74a8d2339f58d2c2c968d97386f710a0d24f85`
pass the complete local gate: 1,397 tests with zero skipped, doctests, Rustdoc,
dependency policy, 22 EarthScope libmseed cases, 28,107 deterministic
fuzz-smoke cases, and repository lints. The focused release example passes
21/21. GitHub PR/main runs `32750055826` and `32750107957` executed zero steps
because billing refused every job; neither observed a code result.

## Verdict and next action

The second batch is **invalid harness evidence**. DSP Gate A and C1 remain
`insufficient evidence`; no floor, threshold, interval, phase, or result may be
inferred from the absence of output.

Freeze and merge an additive exact binding for the phase-observation correction
and unchanged configuration/commands before a completely fresh four-run batch.
Retain both invalid-attempt reports without overwriting or combining their typed
causes.
