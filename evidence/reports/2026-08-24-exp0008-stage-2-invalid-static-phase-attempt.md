# EXP-0008 invalid Stage-2 static-phase attempt

- Date: 2026-08-24
- Evidence class: registered historical scientific-replay harness failure;
  no Stage-2 artifact and no latency claim
- Machine report:
  `2026-08-24-exp0008-stage-2-invalid-static-phase-attempt.json`

## Outcome

The merged pre-execution binding was satisfied before the first private
Stage-2 exporter invocation. A fresh no-clobber output parent was separately
verified empty and outside every Git worktree. The configuration, criteria,
receipt, and Stage-1 evaluation hashes matched, and all 33 retained receipt
placements had their registered sizes.

The exact bound exporter exited 1 with `Stage-2 production stream design
changed between frames`. It atomically emitted no production export; the output
parent remained empty. The offline evaluator did not run, no aggregate or plot
was created, and no Stage-2 value or partial output was opened.

## Cause and correction

A value-free diagnostic of the already-authorized combined Stage-1 result
showed 2–3 distinct observed phases across the five intervals for every exact
stream. The exporter had incorrectly placed output-grid phase and timing
precision inside the stream-static correction/resampling design. That timing
basis is stable within an interval but is deliberately interval-specific, as
the accepted Stage-1 phase-observation correction already records.

Public PR #93 keeps one response-correction/resampling design equality-bound per
stream and moves only output-grid phase and timing precision into an exact
per-stream, per-interval execution basis. The offline reference now decimates
each registered object on that interval's production grid. The unreleased
production/evaluation schemas and identities advance to version 2. A synthetic
two-interval fixture shifts every stream by one nanosecond and proves the split.

Corrected implementation commit `735f805`, merged public main `c9ce5e1`, and
tree `6580977b9e4ae2b3b9bc29d800fcd8c172b11f62` pass `cargo xtask ci`
with 1,400 tests and 28,107 deterministic fuzz-smoke cases, 22/22 release
example tests, and the pinned Python package's 164-test, Ruff, and strict-type
gates. Hosted run `32768176467` again executed zero steps in all 12 jobs because
the account billing/spending-limit condition refused the runners; no hosted
code result was observed.

This correction changes no provider object, metadata epoch, Stage-1 result,
reference package, filter, timestamp rule, edge guard, threshold, review slice,
or claim limit.

## Verdict and next action

The attempt is invalid harness evidence, not a scientific fail or pass. Stage 1
remains passed and Stage 2 remains authorized but unevaluated; C1 remains
`insufficient evidence`. Freeze and merge a replacement exact
commit/tree/source/package/command binding for the version-2 harness, require a
new private output parent, and only then retry once.
