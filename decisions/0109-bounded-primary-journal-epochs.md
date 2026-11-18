# ADR-0109 — Bounded epochs for the primary regional journal

Accepted for finite development capture on 2026-11-17. The regional ingress and checkpoint readers own this format.

## Context

With 448 KiB gzip segments, the six-station original packet plan reached the existing 63-file limit after 276 verified captures out of 357 planned. The sealed journal contained 274 confirmed station deliveries and occupied 20,047,850 bytes. A 64 MiB stored-byte ceiling applied and the writer marked the suffix unknown. [Original refusal](../../target/validation/regional-primary-journal-63-file-refusal-verified-20261117.json).

## Decision

A verified gzip capture with working-state checkpoints may set `verified_journal_maximum_epochs` from 2 through 16. One ordered writer retains the current group of up to 63 segment receipts. When a further event needs a file, the writer promotes an immutable manifest containing the previous group’s exact receipts and the preceding manifest digest. It then reserves a fresh group directory. Capture identity, station state, processing clocks and event ordinals span that handoff. Each manifest counts toward the stored-byte limit. Aggregate stored and decoded quotas, the terminal reserve, free-space floor and provider duration and record limits apply to the full run.

Checkpoint /4 authenticates the stored bytes against the caller's supplied checkpoint hash. Its reader verifies the linked manifest digests, global sequence, original data files, decoded bounds, seals and station snapshot before restoring a frontier. Prior checkpoint /1–/3 and segment /1–/2 readers keep their existing contracts. An interrupted write leaves the last confirmed checkpoint usable. A failed successor reservation retains the completed manifest, reports an unknown suffix and withholds confirmation of affected motion state. [Producer and reader contract](../../guide/reference/development-regional-ingress.md#rollover-of-the-primary-gzip-journal).

## Alternatives and scope

A larger flat receipt list would increase each repeatedly replaced checkpoint and final in-memory inventory with every finished file. Restarting the daemon at the file limit would also close scientific heads and introduce a new clock epoch during healthy processing. The selected layout bounds the mutable receipt list to one group and stores older receipts once.

At `b572b43`, the same 357-record plan crossed the former limit with 84 sealed files, all 432 motion observations and 27,244,687 total journal bytes. Reserving the successor in advance in a fresh fault-injection run preserved the existing marker and refused admission to that directory. These are finite component checks on authored localhost transport. Prospective operation and power-loss qualification remain open. [Successful rollover](../../target/validation/regional-primary-journal-epoch-rollover-20261117.json) and [handoff refusal](../../target/validation/regional-primary-journal-epoch-collision-20261117.json).
