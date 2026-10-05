# ADR-0087 — Acknowledged lifecycle state in the reference client

- Status: accepted for experimental engineering implementation
- Date: 2026-10-05
- Decision owners: project implementation under the active maintainer campaign
- Related scope: ADR-0085/0086, ADR-0057, planning/15 S3/S5, SC-SP-06/SC-RA-12
- Supersedes: none

## Concrete gap and alternatives

The backend retains lifecycle state but does not publish it. Its existing store
applies publication mutations individually, and catch-up retains individual
mutations. Per-event envelopes would require a transaction boundary across
parent/child replacement mutations and every catch-up cut. Reconstructing the
allocator from remaining records would also fail after pruning.

Select one bounded whole-authority view per acknowledged state. Each journal
entry and delta carries one complete checkpoint, so split/merge visibility is
atomic during normal delivery, catch-up and resnapshot. Per-event source products
remain separate scientific work. No new broker or generic transaction framework.

## Decision

1. The core worker returns the exact committed owner with its receipt. The
   backend adopts it only after storage and acknowledgement barriers. This
   replaces revision-by-revision cache mutation and preserves empty/pruned
   checkpoints, namespace, allocation, lineage and recorded clocks exactly.
2. Add a clock-free recorded-checkpoint reader using the existing invariant
   checks. The client validates canonical encoding, configured bounds, namespace,
   evidence class and checkpoint hash. It never recovers a clock or derives a
   scientific source. Released record/checkpoint/commit encodings stay unchanged.
3. A new `eew.backend-lifecycle.view/1` payload travels as a `diagnostic_event`
   envelope through the existing version-3 local protocol. It identifies a
   complete acknowledged bookkeeping state, not a located event or alert. The
   console gives it a typed lifecycle panel. Existing frozen message readers
   and vectors remain unchanged; advertise the new payload contract.
4. Include registration identity, local journal generation/head, checkpoint
   identity, current writer configuration, storage and lease-clock degradation. Preserve
   recorded timestamps/deadlines and clock epochs. Host UTC and data age remain
   unqualified; present lease validity is not inferred by a client countdown.
   Source solutions and warning capability are explicitly unavailable.
5. A mode-incompatible owner remains retained but its records are not projected
   into the new mode. The view explains the mismatch. Storage failure retains
   the last acknowledged state with explicit degradation; rejected persistence
   never becomes a published event revision.
6. Poll/adopt and expire due leases in a bounded background tick, including while
   no console is connected. Submit expiry only when a retained deadline is due;
   no periodic empty commits. Reader futures must survive ticks after a partial
   frame. Writer deadlines and reconnect recovery remain in force.
7. Before publishing a view, validate its envelope and configured resource bounds.
   A refused view does not partly change the protocol store. Keep durable state
   and make publication failure explicit; never discard a committed checkpoint
   or silently claim that an old projection is current.
   The session writer also enforces a smaller peer-negotiated frame limit; a
   peer unable to receive the state is refused rather than given partial records.
8. When lifecycle projection is attached, bound ephemeral transport retention by
   64 MiB of serialized product bytes in addition to the existing entry count.
   Whole-entry eviction raises the advertised catch-up floor; older clients
   require resnapshot. Immutable lifecycle journals are untouched. This bound
   is byte accounting for retained payloads, not a measured RSS/latency claim.
   A retained catch-up batch that exceeds one configured frame also requests
   resnapshot without changing the journal or dropping part of a checkpoint.
9. An explicit daemon demo adds one authored bookkeeping birth with a two-second
   lease only in a new absent root. Its configuration and evidence identity name
   this synthetic demonstration. Existing roots and predecessor chains refuse
   the flag; ordinary restart does not add a birth.

## Evidence and limits

Use authored lifecycle, clock, persistence/failure and framed-session tests:
pre-ack exclusion, full replacement visibility, allocator/pruning preservation,
catch-up/resnapshot, restart/continuation, corruption/resource refusal, mode
mismatch, degradation, partial-frame ticks, UI projection and accessible text.
The [publication/failure checks](../../crates/eew-backend/src/service/lifecycle_view/tests.rs),
[framed-session checks](../../crates/eew-backend/tests/session.rs),
[native daemon tests](../../apps/eewd/tests/lifecycle_restart.rs) and
[accessible client checks](../../apps/eew-console/src/a11y.rs) own the engineering regressions.
Run the integrated aggregate for the final candidate. [STATUS](../STATUS.md) owns exact hashes.

These are local component/synthetic/fault results. No C1/H2, association, source
accuracy, latency, public warning or protective-action qualification is claimed.
Hostile mutation, signatures, physical power loss and cross-platform qualification
remain separate gates. No provider access, protected evaluation or rights change.
