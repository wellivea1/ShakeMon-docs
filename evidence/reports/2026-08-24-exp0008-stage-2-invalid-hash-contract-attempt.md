# EXP-0008 invalid Stage-2 hash-contract attempt

- Date: 2026-08-24
- Evidence class: registered historical scientific-replay harness failure with
  one unopened private production artifact, no aggregate result, and no latency
  claim
- Machine report:
  `2026-08-24-exp0008-stage-2-invalid-hash-contract-attempt.json`

## Outcome

The merged version-3 frame-timing binding was satisfied before the third
private Stage-2 exporter invocation. Both earlier failed parents remained
retained and empty. A distinct third no-clobber parent was separately verified
empty and outside every Git worktree. The public commit/tree/source/package
lineage, five bound input hashes, and all 33 retained receipt placements passed
preflight.

The exact exporter completed once with exit 0 and atomically wrote one
149,659,640-byte private production artifact, SHA-256
`0307ccacb45daf8844d8067b501694816d5e379e2d6a97a7d89bdc4772d89618`.
Only its existence, size, and hash were inspected; no production value was
opened.

The exact offline evaluator then exited 1 with `resampling FIR hash must be a
nonempty string`. It emitted no aggregate result and no diagnostic directory.
The third parent still contains only the sealed production artifact. No partial
output, Stage-2 value, or plot was opened, so no scientific outcome exists.

## Cause and correction

Code inspection localized the refusal without reading the production artifact.
Rust's generic `ContentHash` derives tuple serialization and therefore emitted
a 32-byte JSON array for the resampling FIR identity. The language-neutral
Python boundary correctly requires one canonical 64-character lower-case
hexadecimal string. The Rust synthetic exporter had not asserted serialized
hash shapes, while the Python fixture hand-authored the canonical string and
therefore did not expose the disagreement.

Public PR #95 serializes every nested Stage-2 `*_sha256` identity as canonical
hexadecimal or explicit null while retaining typed response-correction and
resampling equality before serialization. The real Rust synthetic exporter now
recursively checks the complete serialized hash contract, and Python rejects
the former tuple shape. Unreleased production/evaluation schemas and identities
advance to version 4.

Implementation commit `d1c79ca`, merged public main `238ace5`, and tree
`a25ef2bf8de5850fc9375300068b0e5d81aeb08a` pass `cargo xtask ci` with
1,400 tests and 28,107 deterministic fuzz-smoke cases, 22/22 debug and release
example tests, and the pinned Python package's 167-test, Ruff, and strict-type
gates. Hosted PR/main runs `32775571518` and `32775620583` again executed zero
steps in all 12 jobs because billing refused the runners; no hosted code result
was observed.

This correction changes no provider object, metadata epoch, Stage-1 result,
package, response/filter design, timestamp rule, criterion, threshold,
exclusion, shift, review slice, or claim limit.

## Verdict and next action

The attempt is invalid cross-language harness evidence, not a scientific fail
or pass. Stage 1 remains passed and Stage 2 remains authorized but unevaluated;
C1 remains `insufficient evidence`. Retain the sealed v3 artifact but do not
reinterpret or reuse it. Freeze and merge a new exact version-4 binding, create
an entirely new fourth private output parent, and only then rerun the exporter
and evaluator once.
