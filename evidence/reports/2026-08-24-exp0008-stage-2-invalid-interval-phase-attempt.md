# EXP-0008 invalid Stage-2 interval-phase attempt

- Date: 2026-08-24
- Evidence class: registered historical scientific-replay harness failure;
  no Stage-2 artifact and no latency claim
- Machine report:
  `2026-08-24-exp0008-stage-2-invalid-interval-phase-attempt.json`

## Outcome

The merged version-2 replacement binding was satisfied before the second
private Stage-2 exporter invocation. A different fresh no-clobber output parent
was separately verified empty and outside every Git worktree. The prior failed
parent remained retained and empty. The configuration, criteria, receipt,
Stage-1 evaluation, and replacement-binding hashes matched, and all 33 retained
receipt placements had their registered sizes.

The exact bound exporter exited 1 with `Stage-2 stream execution basis changed
within an interval`. It atomically emitted no production export; the second
output parent remained empty. The offline evaluator did not run, no aggregate
or diagnostic directory was created, and no Stage-2 value, plot, or partial
output was opened.

## Cause and correction

The version-2 correction moved timing out of the stream-static scientific
design but still equality-bound it at interval scope. The execution proves that
output-grid phase and timing precision belong to each released channel frame
and may change between frames in one registered interval. This is a harness
boundary defect, not a contradiction in the frozen corpus, criteria, filters,
thresholds, exclusions, shifts, or review slices.

Public PR #94 retains one exact response-correction/resampling design per
stream, records phase and timing precision on every channel frame, and advances
the unreleased production/evaluation schemas and identities to version 3. The
offline reference remains causal at 100 Hz and is selected only at exact
production timestamps after response correction, target filtering, declared
delay, and anti-alias filtering. It does not interpolate or fit a shift.

Implementation commit `af40827`, merged public main `ad26a22`, and tree
`ada719ef1ebf0f479c48533278dc0aa37a0a87c8` pass `cargo xtask ci` with
1,400 tests and 28,107 deterministic fuzz-smoke cases, 22/22 debug and release
example tests, and the pinned Python package's 166-test, Ruff, and strict-type
gates. Thirty-one focused Stage-2 tests include frame-scoped phase and exact
timestamp-selection regressions. Hosted PR/main runs `32771148089` and
`32771200446` again executed zero steps in all 12 jobs because the account
billing/spending-limit condition refused the runners; no hosted code result was
observed.

## Verdict and next action

The attempt is invalid harness evidence, not a scientific fail or pass. Stage 1
remains passed and Stage 2 remains authorized but unevaluated; C1 remains
`insufficient evidence`. Freeze and merge a new exact
commit/tree/source/package/command binding for the version-3 frame-timing
harness, require an entirely new third private output parent, and only then
retry once. Both earlier failed parents remain immutable and cannot be reused.
