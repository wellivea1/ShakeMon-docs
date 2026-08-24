# EXP-0008 event-rich Stage-1 authorization

- Date: 2026-08-24
- Evidence class: registered historical scientific replay Stage 1 without a
  latency claim
- Frozen configuration SHA-256:
  `6edd782110e7a11f3ea6b54f84838f897eb4cd6ce3f91bf61399824d886687cd`
- Phase-observation binding SHA-256:
  `ca42154a7d0ea9d30f1ec690e133589e36c42bdae71616c139b153bd52412bba`
- Machine report:
  `2026-08-24-exp0008-event-rich-stage-1-authorization.json`

## Outcome

The persistent private output preflight created a new no-clobber directory with
terminating error behavior and verified it empty from a separate command
invocation. The exact public commit/tree, internal binding lineage,
configuration, receipt, all 33 placements, and every retained size matched
before execution.

All four bound runs executed in frozen order and exited zero. They emitted four
atomic value-free results between 1,338,112 and 4,181,102 bytes, all below the
16 MiB cap. No result was opened until all four commands and file bounds had
succeeded.

GSC retains 75,950 candidate-valid 50 Hz samples and PASC retains 39,650. Both
exceed the unchanged 30,000-sample floor. Isolated/combined station summaries,
replay groups, and scientific-output hashes match for both stations; combined
station-order schedules and decisions also match.

The frozen evaluator then exited zero and atomically wrote its 2,365-byte result,
SHA-256 `406018ef0047edfb724434592aede274ab25f7e43649c85c7c51ec0d1fbdb5cb`.
Its deterministic summary SHA-256 is
`408aa595ed0615ba56b934ca755ee179c2facb7bfa1b24a7f7666515b7629eef`.
It reports every registered Stage-1 invariant passing, both exact stations at
the floor, and `stage_two_authorized: true`.

Individual run files correctly retain `stage_two_authorized: false`; a single
run cannot authorize the comparison. Only the four-result evaluator did so.

## Verdict and limits

Registered Stage 1 **passes** and authorizes the frozen Stage-2 response and
natural-record comparison. Stage 2 has not yet run. DSP Gate A and C1 remain
`insufficient evidence` until the separately implemented and commit-bound
offline reference comparison runs and the required physical review classes are
reported honestly.

This is not detector/picker selection, protected evidence, captured or modeled
latency, warning-time evidence, warning capability, or operational
qualification. Private result paths, provider payloads, samples, arrays, and
reconstructive values remain outside Git.

## Next action

Implement and synthetically validate the frozen EXP-0002/EXP-0008 Stage-2
convention without changing its packages, shifts, edge rule, thresholds, or
review slices. Publish the public implementation and freeze its exact
commit/tree/command/package binding before opening private Stage-2 values.
