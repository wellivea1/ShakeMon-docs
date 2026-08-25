# EXP-0009 invalid exporter stderr-wrapper attempt

- Date: 2026-08-24
- Evidence class: pre-execution orchestration failure without an exporter
  artifact or scientific output
- Machine report:
  `2026-08-24-exp0009-invalid-exporter-stderr-wrapper-attempt.json`

## Outcome

The target-set correction binding was merged before corrected private reaccess.
A complete value-free preflight verified the exact public and internal commits
and trees, five bound documents, 12 source files, five lock/manifests, package
versions, all 33 receipt objects comprising 325,935,849 bytes, and the first
invalid attempt's single sealed artifact. A distinct new parent was created,
verified empty, and kept outside every Git worktree. No value was inspected and
no network request occurred.

The orchestration wrapper then launched the bound `cargo run` command while
capturing native output under PowerShell's terminating `ErrorActionPreference`.
Cargo completed the already-built release profile and wrote its normal progress
line to stderr. Windows PowerShell converted that line into a terminating
`NativeCommandError` before an exporter-binary start was observed or the native
exit code could be collected. The wrapper returned 1 after approximately 1.5
seconds.

A separate path-only probe found the new parent still present and completely
empty: no production export, temporary file, aggregate, or diagnostic exists.
The evaluator was never invoked. No private input access by the exporter binary,
partial output, scientific value, plot, metric, or outcome was observed. This
is a pre-exporter orchestration failure, not a registered EXP-0009 scientific
attempt.

## Correction and next action

Run the same exact bound Cargo argv with Cargo networking disabled, but set
native-command error handling to nonterminating only while collecting Cargo's
stderr; restore terminating error handling for all preconditions and
postconditions. Use a different verified-empty no-clobber parent and retire the
empty failed parent.

The public implementation, internal binding, package set, corpus, configuration,
criteria, command argv, invocation limits, alignment identity, production
science, floor, edge, thresholds, review classes, exclusions, and claim limits
do not change. This environment-only wrapper correction requires no public code
change or new execution binding. Retain this report before the fresh command.

Stage 1 remains `pass`; Stage 2 has not started under the corrected attempt and
Gate C1 remains `insufficient_evidence`. No detector/picker selection, latency,
warning-time, warning-capability, or operational claim follows.
