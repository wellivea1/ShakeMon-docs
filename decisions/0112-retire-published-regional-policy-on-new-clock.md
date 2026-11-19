# ADR-0112 — Retire the published regional decision state on a new clock

Implemented for the scoped development producer on 2026-11-19. The separate
signed observer and regional policy relay own delivery of the terminal cut.

## Context

A stopped producer can leave a committed or acknowledged issue, update, or
expiry beyond the last cut available to its observer. A fresh host monotonic
clock cannot continue an active lease from the earlier clock. The independent
observer did confirm an active revision in a separate producer interruption.
[Producer and observer evidence](../evidence/reports/2026-11-17-recorded-native-physical-triplets.md#producer-interruption-and-durable-decision-custody)

## Options

Reopening the full original ledger preserves every committed operation. It
also makes an unpublished update the predecessor of the next expiry. A
projected checkpoint would require new client and audit semantics for how the
published view relates to that recovered state. Continuing to issue from an
older published prefix can allocate an ID already present in the unpublished
suffix.

## Decision

Verify the last complete /2 publication and pin the declaration and exact cut.
Stage and replay the acknowledged ledger only through that cut. Keep the old
ledger and its complete tail intact. Use the registered continuation and new
host clock to retire the staged owner. The resulting writer has a single
durable recovery commit and its previous published active revisions expire
with their original IDs and evidence. Future issues use a new decision
authority in the successor run.

The original run retains an immutable registered recovery digest. Only the
first retirement can be registered for that stored predecessor. The old
ordinary relay stops serving once the digest is registered. The retirement
relay replays the old publication, the new startup cut and the continued
ledger before signing the next terminal cut under the original declaration.
A receiver can reconnect with its original signer, declaration and cut. The
new policy stream uses its own declaration and normal relay.

## Scope

This covers stopped scoped observed-policy producers on local development
transport. The operator pins the predecessor and the retained retirement
artifact. The two declarations keep separate observer attachments. The clock
is a local development clock, and capability flags remain disabled.
[Signed restart result](../evidence/reports/2026-11-17-recorded-native-physical-triplets.md#signed-policy-retirement-after-producer-restart)

## Linked observer handoff

The /2 retirement signature also binds the successor declaration. The
observer can opt into one transition at an operator-selected local endpoint
using its original signer pin. It authenticates the retirement and then
requires an acknowledged snapshot under the signed successor declaration
with a distinct decision authority. The two sockets, clocks, authorities and
scoped sequences stay explicit in the observation. Interrupted transcript
reverification checks both scopes through the same admission rules. The /1
reader keeps the original signed cut available for retained data.
[Signed handoff evidence](../evidence/reports/2026-11-17-recorded-native-physical-triplets.md#signed-handoff-to-the-successor-authority)
