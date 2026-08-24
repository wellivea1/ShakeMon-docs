# EXP-0008 invalid output-parent Stage-1 attempts

- Date: 2026-08-24
- Attempt sequence: third four-command batch
- Evidence class: component and orchestration failure without scientific output
- Frozen configuration SHA-256:
  `6edd782110e7a11f3ea6b54f84838f897eb4cd6ce3f91bf61399824d886687cd`
- Phase-observation binding SHA-256:
  `ca42154a7d0ea9d30f1ec690e133589e36c42bdae71616c139b153bd52412bba`
- Machine report:
  `2026-08-24-exp0008-stage-1-invalid-output-parent-attempts.json`

## Outcome

An initial diagnostic-redirection wrapper returned in approximately 0.13
seconds per entry with a null native exit code and emitted neither diagnostic nor
result files. Because the missing diagnostic parent prevents PowerShell from
launching the redirected native command, none of those four wrapper entries is
a Stage-1 invocation.

The direct retry did invoke all four bound Stage-1 commands in frozen order.
GSC isolated, PASC isolated, GSC then PASC, and PASC then GSC exited nonzero
after 62.6, 36.8, 88.3, and 87.4 seconds. Every terminal diagnostic was the same
typed operating-system `NotFound`; no result file was emitted. No partial result
was opened, the evaluator was not invoked, Stage 2 was not authorized or run,
and no scientific outcome was observed.

## Root cause

The orchestration setup used `New-Item -ItemType Directory -LiteralPath` and
then echoed its intended path. `New-Item` does not accept `LiteralPath` in this
environment. Its parameter-binding error was nonterminating, the shell returned
zero after echoing the path, and the directory never existed.

A value-free controlled reproduction returned error ID
`NamedParameterNotFound,Microsoft.PowerShell.Commands.NewItemCommand` and
confirmed that the intended directory was absent. Separate reconciliation
confirmed the bound public commit/tree, configuration hash, receipt hash, and
all 33 receipt placements and sizes. The result parent was the missing path.
The runner's atomic writer canonicalizes that parent only after building the
result, which accounts for the common terminal `NotFound` and zero files.

This is orchestration failure, not a runner-code, corpus, continuity, numerical,
or scientific result. The frozen configuration, commands, and claim limits are
unchanged.

## Correction and next action

Use `New-Item -ItemType Directory -Path ... -ErrorAction Stop` to create an
entirely new no-clobber directory in the persistent private corpus area. Verify
the directory both immediately and from a separate command invocation before
launching the unchanged four-command batch. This environment-only correction
does not require a public code change or new runner binding.

DSP Gate A and C1 remain `insufficient evidence`. Retain this report before the
fresh persistent-directory batch, and continue to prohibit the evaluator and
Stage 2 until all four result files exist within the frozen bound.
