# EXP-0008 Stage-2 evaluation

- Date: 2026-08-24
- Evidence class: historical scientific replay without a latency claim
- Machine report: `2026-08-24-exp0008-stage-2-evaluation.json`
- Scientific Gate C1: **insufficient evidence**

## Bound execution

The observation-time binding merged internally as `17b4eb7` before a distinct
seventh private no-clobber parent was created and independently verified empty.
All five bound hashes and all 33 receipt placements passed preflight. The first
two invalid parents remained empty; the third through sixth retained only their
respective sealed, unopened production artifacts.

The version-7 exporter completed once with exit 0 and atomically emitted one
149,096,305-byte private production artifact, SHA-256
`ba5cd197e2da9e919839b467756f3dc314dc44b137aa7f7092e2f88f1dec7fd0`.
Only its existence, size, and hash were inspected before evaluation. The exact
offline evaluator then completed once with exit 0 and atomically emitted a
39,077-byte aggregate result, SHA-256
`d4300bd25556599d7f61a80f80cfd61465867cb33f140cfd04b0964adea4d0ca`,
with deterministic summary SHA-256
`55c224130c8827d2561bf718d15b8c48cac27dd2475223baf1446d09965b4e63`.
The combined private artifact size is 149,135,382 bytes under the unchanged
268,435,456-byte cap. Network access was disabled.

## Numerical result

All six instrument-response comparisons pass both the engine and corrected-
transfer limits on the fine and coarse grids. Across the six streams, the
worst fine-grid engine errors are:

- maximum magnitude: `2.6645352591003757e-15`;
- RMS magnitude: `5.166702858723123e-16`;
- absolute mean delay: `8.008325939374986e-18 s`; and
- delay spread: `3.410605131648481e-13 s`.

The worst fine-grid corrected-transfer errors are:

- maximum magnitude: `0.0004890380641913161`;
- RMS magnitude: `0.00006397127179075403`;
- absolute mean delay: `8.65409908253384e-7 s`; and
- delay spread: `0.00010242592321370263 s`.

Those component results do not establish the natural-record gate. Under the
frozen `exact-no-shift-no-interpolation/1` join, every GSC channel and canonical
axis has zero matched samples and 75,950 missing candidate timestamps; every
PASC channel and canonical axis has zero matched samples and 39,650 missing
candidate timestamps. No reference warning was emitted. The preregistered rule
classifies a missing timestamp join as `insufficient_evidence`, never pass.
No fitted shift, interpolation, changed edge, or outcome-selected exclusion was
used.

## Physical-review disposition

No plot file was emitted because no review slice has matched production and
reference samples. This is an explicit unavailable result, not an omitted bad
slice:

- quiet/noisy: zero eligible matched 60-second windows at both stations;
- catalog context: all three registered events at both stations report
  `unavailable_no_matched_production_reference_samples`;
- continuity: all 12 GSC and 8 PASC reset/recovery selections are retained, but
  zero has a review artifact;
- instrument: neither the GSC strong-motion nor PASC broadband class can be
  physically compared; and
- morphology: neither impulsive nor emergent morphology can be established.

The aggregate's automated physical-review field remains `pending`; the human
disposition is `not_performable_absent_matched_production_reference_samples`.
The frozen criteria list an absent review class as `insufficient_evidence`.

## Verdict

Stage 1 remains `pass`, and all six response-grid comparisons pass. The natural-
record Stage-2 comparison and every required physical-review class are
`insufficient_evidence`. Therefore DSP Gate A / scientific Gate C1 remains
`insufficient_evidence`.

EXP-0008 is complete under its frozen criteria. Another same-lineage retry is
not authorized: obtaining a different timestamp join would require a changed
reference convention, fitted shift, interpolation, or new registration. This
result does not select a detector or picker and makes no protected, latency,
warning-time, warning-capability, or operational claim.
