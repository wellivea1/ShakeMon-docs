# ADR-0108 — Lossless compression for verified regional journal segments

Accepted for finite experimental regional processing on 2026-11-17. Owners are regional ingress, persistence and recovery.

## Context

On one six-station connection the original journal reached its 64 MiB ceiling after 227 verified captures out of 357 planned. Its retained 725 records occupied 66,482,230 bytes. Frame diagnostics, health, orientation and measured motion contain repeated structured evidence. An independent per-row compression probe reproduced each original byte. [Capacity evidence](../../target/validation/verified-socket-six-station-journal-capacity-20261117.json).

## Decision

A regional descriptor may select `verified_journal_encoding: gzip` with an explicit segment size. The default remains JSONL. Each data file is a standard multi-member gzip stream of the original JSONL rows followed by one seal member. Ordinary gzip tools can read the segment. The /2 segment receipt binds the stored event byte count and digest, the decoded event byte count and digest including newlines, and the complete stored file identity. The finalization file remains plain JSONL in its reserved slot. The shadow and derived journals retain their own declarations.

The dedicated writer serializes, bounds and compresses each event and charges the stored bytes against the selected file limit and existing 64 MiB aggregate. It preserves the 8 MiB terminal reserve and free-space checks. An event has an 8 MiB decoded limit. The new layout also caps total decoded data events at 256 MiB, which covers the measured six-station cut while bounding verification work independently of compression ratio. The writer can refuse further work at either limit. Existing queue pressure and unknown-suffix semantics apply.

Checkpoint /3 verifies compressed segment order, names, lengths, stored digests, bounded decoded lines, decoded identities and the seal. It reconstructs the station cut only after verification succeeds. Original stream /1 and plain segmented /2 checkpoints keep their own readers. A resumed run may select a different output layout while its predecessor continues to be verified in its declared format.

## Alternatives and evidence

Increasing the aggregate quota would increase finite storage requirements on every instrumented run. Dropping repeated fields would require a reconstruction contract for original station and motion envelopes. Compressing a whole run at shutdown would leave the active stream and interrupted-prefix recovery at the original byte limit. Per-event gzip adds member overhead and lets the writer rotate and confirm a prefix using actual stored sizes.

At `21b53aa` all 357 originals entered the normal verified socket path. The 32 sealed data segments and terminal record occupied 27,278,513 bytes with 113,874,668 decoded event bytes. An independent standard-library reader verified every receipt. [Six-station comparison](../evidence/reports/2026-11-17-recorded-native-physical-triplets.md#six-station-compressed-journal), [process-kill recovery](../../target/validation/shadow-boundary-regional-gzip-restart-20261117.log) and [bounded storage checks](../../target/validation/shadow-boundary-regional-gzip-unit-20261117.log).

This decision covers finite development storage. Sustained operation beyond the existing run, segment-count and decoded-byte limits remains open.
