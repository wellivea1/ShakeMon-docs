# ADR-0111 — Bounded observed policy publication epochs

Accepted for the retained regional development path on 2026-11-19. The observed
policy producer, stopped replay, and signed relay jointly own this format.

## Context

The 900-second retained run confirmed all direct-motion batches. The observed
policy published its maximum 512 cuts after charging about 16 MB, leaving
the rest of the grid history outside the signed transcript. A separately
bounded decision owner still governs acknowledged revisions and leases.
[Measured capacity](../evidence/reports/2026-11-17-recorded-native-physical-triplets.md#direct-motion-through-the-full-retained-plan)

## Options considered

A larger flat directory postpones the per-run ceiling and enlarges directory
scans and the admission budget together. Closing the run and restarting the
policy owner creates a new experimental authority and changes the active
lease clock. Fixed ranges of cut ordinals let the readers locate the original
bytes deterministically and keep the existing cut hash chain as the custody
sequence.

## Decision

The opt-in observed policy declaration /2 specifies two to sixteen epochs of
one to 512 cuts each. Each directory has independent publication byte and
object quotas. Each cut still names the exact previous cut, including across
epoch boundaries. Its immutable objects are promoted before the cut. The
writer checks headroom for a complete cut before acknowledging a revision. The relay
checks directory placement, verified objects and the complete preceding
decision view before advancing. Earlier verified evidence remains available
for actions such as expiry. The declaration pins the original configuration
and the result pins the exact declaration. The durable decision ledger stays
in the publication root and keeps its own authority and quota.

Stopped replay regenerates the cuts, contents and ledger and compares the
exact bytes under the original clocks. The original flat declaration keeps
its existing reader. Conditional source decision publication uses its
existing declaration and storage. This mode keeps the configured epoch
count and remains finite. Archive renewal, process restart of the producing
decision owner and operational qualification remain separate work.

## Validation

The authored integration verified expiry across a cut boundary using earlier
evidence. A separately launched receiver authenticated nine cuts, including
three issue and expiry pairs, and recovered the terminal cut in a fresh
session. The retained loopback authenticated all 1,170 cuts across three epochs and
matched every cut in stopped replay. The full aggregate passed on the exact
tree published as `8a2d066`. [Authored evidence](../evidence/reports/2026-11-17-recorded-native-physical-triplets.md#signed-policy-publication-across-storage-epochs)
