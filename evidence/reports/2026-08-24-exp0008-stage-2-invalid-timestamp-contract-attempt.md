# EXP-0008 invalid Stage-2 timestamp-contract attempt

- Date: 2026-08-24
- Evidence class: registered historical scientific-replay harness failure with
  one unopened private production artifact, no aggregate result, and no latency
  claim
- Machine report:
  `2026-08-24-exp0008-stage-2-invalid-timestamp-contract-attempt.json`

## Outcome

The merged version-4 hexadecimal-contract binding was satisfied before the
fourth private Stage-2 exporter invocation. The first two failed parents
remained empty, the third retained only its bound unopened export, and a
distinct fourth no-clobber parent was separately verified empty and outside
every Git worktree. The public commit/tree/source/package lineage, five bound
input hashes, and all 33 receipt placements passed preflight.

The exact exporter completed once with exit 0 and atomically wrote one
149,621,325-byte private production artifact, SHA-256
`ca742496d73fcf4d4bb1ba39fb035794a6cccb0901303a8b24f1540a7a8e8d6e`.
Only its existence, size, and hash were inspected; no production value was
opened.

The exact offline evaluator then exited 1 with `channel output start must be a
nonempty string`. It emitted no aggregate result and no diagnostic directory.
The fourth parent still contains only the sealed production artifact. No
partial output, Stage-2 value, or plot was opened, so no scientific outcome
exists.

## Cause and correction

Code inspection localized the refusal without reading either production
artifact. Rust's `UtcTimestamp` intentionally serializes its exact Unix-epoch
nanoseconds as a JSON integer. The Python evaluator and its synthetic production
fixtures instead required hand-authored RFC 3339 text. The underlying instant
did not change; the unreleased cross-language representation disagreed.

Public PR #96 makes every Stage-2 `*_utc` production field a bounded integer
Unix-nanosecond value or explicit null. Registered catalog `origin_utc` remains
separately parsed from UTC text. The real Rust synthetic export now recursively
checks the timestamp contract, and Python rejects the former text production
shape. Unreleased production/evaluation schemas and identities advance to
version 5.

Implementation commit `37e47a5`, merged public main `3eae31f`, and tree
`36c5ca997cbda07d4802064312fb01f14fcad7c3` pass `cargo xtask ci` with
1,400 tests and 28,107 deterministic fuzz-smoke cases, 22/22 debug and release
example tests, and the pinned Python package's 168-test, Ruff, and strict-type
gates. Hosted PR/main runs `32778071706` and `32778125278` again executed zero
steps in all 12 jobs because billing refused the runners; no hosted code result
was observed.

This correction changes no provider object, metadata epoch, Stage-1 result,
package, response/filter design, timestamp value, grid rule, criterion,
threshold, exclusion, shift, review slice, or claim limit.

## Verdict and next action

The attempt is invalid cross-language harness evidence, not a scientific fail
or pass. Stage 1 remains passed and Stage 2 remains authorized but unevaluated;
C1 remains `insufficient evidence`. Retain the sealed v3 and v4 artifacts but
do not reinterpret or reuse either. Freeze and merge a new exact version-5
binding, create an entirely new fifth private output parent, and only then
rerun the exporter and evaluator once.
