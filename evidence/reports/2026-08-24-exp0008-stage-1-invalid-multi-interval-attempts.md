# EXP-0008 invalid multi-interval Stage-1 attempts

- Date: 2026-08-24
- Evidence class: component and harness failure without scientific output
- Frozen configuration SHA-256:
  `6edd782110e7a11f3ea6b54f84838f897eb4cd6ce3f91bf61399824d886687cd`
- Predecessor public main/tree: `0cf77d2` /
  `03a03eb7c78e0385fc23481e1813a5106987bd8b`
- Machine report:
  `2026-08-24-exp0008-stage-1-invalid-multi-interval-attempts.json`

## Outcome

All four bound Stage-1 commands were invoked in frozen order. GSC isolated,
PASC isolated, GSC then PASC, and PASC then GSC each exited nonzero after
15.797, 20.943, 32.308, and 30.846 seconds respectively. No invocation emitted
a result file. No partial result was opened, the evaluator was not invoked,
Stage 2 was not authorized or run, and no scientific outcome was observed.

The command diagnostics are retained by SHA-256 in the machine report. One
additional bound GSC diagnostic command and one direct-bound-binary diagnostic
also failed without a result. Neither is a valid Stage-1 result.

## Root cause

The runner re-captured already receipt-and-hash-verified archive records into a
single scratch capture ledger. Object-local record ordinals restart for every
provider object. When the GSC HNZ stream advanced from day 010 to day 011,
ordinal zero reused the prior capture identity with different bytes. The
capture ledger correctly raised `IdentityConflict` and failed closed.

This is a runner harness defect, not evidence of a corpus integrity failure,
station discontinuity, numerical disagreement, or scientific threshold miss.
The acquisition receipt, object hashes, stream identities, intervals, phase,
floor, edge rule, equality contract, result schema, and claim limits remain
unchanged.

## Correction and regression

Public PR #90 changes the event-rich runner to use the existing
verified-archive normalization seam. Those bytes already have receipt and
retained-object integrity provenance, so a second capture ledger would describe
an invented copy rather than their authorization. The public runner identity
and output schema do not change.

The synthetic end-to-end fixture now uses two chronological intervals. The
same six streams restart object-local ordinals on the second day and complete
all four isolated/combined run orders plus evaluation. This regression would
have reproduced the invalid private attempts before the fix.

The corrected exact tree at implementation commit `5859aa7`, merged public
main `39bda6e`, tree `95e67e117fc5508923867bc943dda80d5d0d7a33`, passes
the complete local repository gate: 1,397 tests with zero skipped, doctests,
Rustdoc, dependency policy, 22 EarthScope libmseed cases, 28,107 deterministic
fuzz-smoke cases, and repository lints. The focused release example passes
21/21. GitHub PR/main runs `32747315964` and `32747366746` both executed zero
steps because billing refused all 12 jobs; neither observed a code result.

## Verdict and next action

The attempted Stage-1 batch is **invalid harness evidence** and cannot satisfy
any engineering or scientific gate. DSP Gate A and C1 remain `insufficient
evidence`. No threshold may be changed and no result may be inferred from the
absence of output.

Freeze and merge an additive binding for corrected public main/tree/source and
the unchanged configuration/commands before a completely fresh four-run batch.
Retain this report; do not overwrite or reinterpret the invalid attempts.
