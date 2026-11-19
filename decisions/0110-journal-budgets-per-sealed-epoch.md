# ADR-0110 — Journal budgets per sealed epoch

Proposed for retained regional development on 2026-11-19. The regional journal writer and checkpoint readers own the layout.

## Context

The 900-second loopback reached the 256 MiB decoded journal ceiling after 474.118 sample seconds. The sealed journal occupied about 52 MB. A cold successor recovered six frontiers from the confirmed prefix. The continuous regional design calls for retiring bounded storage work while scientific state stays live. [Capacity and recovery evidence](../evidence/reports/2026-11-17-recorded-native-physical-triplets.md#first-live-capacity-stop-and-confirmed-recovery) · [Runtime direction](0105-continuous-regional-runtime-and-review213.md)

## Options considered

The original whole-run quota gives a simple cumulative ceiling and terminates a lengthy healthy tape. A larger whole-run quota postpones the same stop and enlarges the amount of work governed by one counter. A process restart closes the owners and changes their monotonic clock while raw capture and history are still healthy.

The existing [sealed epoch design](0109-bounded-primary-journal-epochs.md) gives a custody boundary where the writer can finish a bounded unit of work without discarding it or resetting the processing owners.

## Decision

The opt-in `gzip_compact_epoch` mode accounts for stored, decoded and restored bytes within one epoch. The writer rolls before an event would exceed a byte budget or require a 64th segment. It seals the actual segment receipts in an immutable manifest, chains the preceding manifest hash and opens a fresh epoch. One reserved extent can hold 56 MiB of stored events and manifest, 256 MiB of decoded rows and 512 MiB of restored rows. The configured epoch count bounds the total retained bytes. The writer maintains the free-space floor and terminal reserve.

Layout /3 and checkpoint /6 identify scope-aware recovery. They use compact segment /3 and pin the same restored event bytes and global event order across each epoch. The reader verifies byte budgets independently as it streams each manifest and its referenced segments. Existing layout identifiers select their original quota and verification rules.

## Validation and rollback

The candidate `8649d96` passed the short-epoch writer test, killed-daemon checkpoint recovery and strict Clippy. The 4,805-packet retained run measures progression beyond the published stop and exercises the configured bound. The producer and reader stay opt-in while that run and the full workspace aggregate are checked. Validated finite retention with this mode still has configured capture grants and epoch count. Renewing archival custody across longer service lifetimes remains separate work.
