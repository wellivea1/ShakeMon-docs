# RT0 ordinary-log application boundary

## Purpose

This document is the implementation cursor for ADR-0074. The public component
turns one validated RT0 activation/control pair into canonical redacted
ordinary-log events and lets `eewd` write those bytes to one externally
prepared file handle. It does not create a live acquisition application,
provider transport, host qualification, or retention proof.

## Composition order

1. Verify the immutable `eew.raw-capture.activation/1` bytes.
2. Verify or prepare the matching `eew.rt0-control-registration/1`.
3. Prepare one ordinary-log context with a nonzero numeric run ordinal.
4. Prepare a sink registration with a positive local retention ceiling no
   greater than both the activation ceiling and 86,400 seconds.
5. Separately prove the intended file belongs to a qualified local non-sync
   root, is ACL-restricted, is empty/create-new for this run, and has a
   registered expiry/deletion owner. This step is not implemented here.
6. Pass only the preopened empty regular `File` and validated sink registration
   to `Rt0PreopenedLocalJsonLineSink`.
7. Construct one `Rt0OrdinaryLogEmitter`; emit one start, selected aggregate
   bounded/clock/continuity observations, and one terminal stop.
8. Reconcile the emitter's value-only status with the immutable final result.
   Ordinary logs never replace the result, ledger, revocation, incident, or
   tombstone artifacts.

Do not route RT0 observations through the daemon's generic tracing formatter.
Do not pass a path, source error, payload, hash, endpoint, metadata identity,
principal, or owner string into an ordinary-log event.

## Wire contract

Each compact canonical JSON object contains only a valid subset of:

```text
schema_id
registration_id
run_id
event_ordinal
bounded_count_or_size
clock_health_enum
continuity_generation
failure_category_enum
stop_reason_enum
```

`schema_id` is a closed `/1` enum and carries the exact event/measure meaning.
`registration_id` is the control-registration ID. `run_id` is derived from the
numeric run ordinal. No other string can be introduced by the caller.

Per-event bytes are capped at 1,024. Aggregate canonical bytes plus newline
delimiters are capped at 4 MiB. The event count is the activation maximum-record
count plus start and terminal events, capped at 4,098. A nonterminal event is
refused before it consumes the reserved terminal count or byte allowance.

The strict reader accepts one canonical event without a newline. A JSON-lines
reader must split framing, reject an incomplete/malformed line, verify each
event with the exact prepared context, and independently check the contiguous
sequence if it did not obtain events from the emitter/sink lifetime.

## State and failure rules

- `awaiting_start` accepts only `run_started`.
- `active` rejects another start and accepts bounded, clock, continuity, or one
  terminal observation.
- invalid sequencing requires `precontact_validation_failure`;
- an activation/event/byte/continuity ceiling requires
  `registered_limit_reached`;
- `stop_required` accepts only its exact terminal reason;
- a sink attempt consumes its ordinal before I/O;
- sink registration, capacity, write, or flush failure enters `sink_failed`;
- `terminal` and `sink_failed` reject every later call.

The application file sink independently checks control ID, run ID, and next
ordinal before write. Any failure poisons the sink. It never retries, truncates,
rotates, replaces, or deletes the file.

## Deliberately absent authority and evidence

The context and sink report provider contact/construction and automatic upload
as false. They contain no provider or network method. The application module is
not called by `eewd` main and no configuration enables it.

A validated sink registration says what a future deployment must enforce; it
does not prove:

- the file is on local fixed non-sync storage;
- ACL or authorized-reader state;
- exclusive process/handle ownership;
- deletion by the retention deadline;
- crash/power-loss durability or partial-line recovery;
- incident notification or revocation completion; or
- independent security/operations acceptance.

These gaps keep G07/G09/G10/G11 and aggregate activation `no_go`.

## Current evidence

Public PR #137, source head
`d3635af8732f74844e3f4f76c87fb2cb817b47e7`, merge
`8a2b03b02a1f1763fa5af49c424215107142138d`, and exact tree
`38345e07eef98b5238c2ae0a25577252cf4fe14b` implement the boundary.

The exact local aggregate passes 1,731 Rust tests, 251 selected Python tests, 22
libmseed differential cases, and 41,132 deterministic fuzz-smoke cases over 188
files. The ordinary-log seed is part of the shared `rt0_control` target. This is
component and generated-input evidence at classes 5/6, not an actual RT0 log,
host-retention result, or operational qualification.

The exact merged tree subsequently completed 100,000 owned Windows
AddressSanitizer units for the 17-seed current `rt0_control` target at
`max_len=262146`: zero crash, timeout, sanitizer finding, or artifact; 1,709 new
units, 20,000 executions/s, and 235 MiB observed peak RSS. The wrapper removed
its copied corpus and restored a clean tree. This closes only the bounded exact-
current-source sanitizer absence for the new reader; it is not defect-absence,
hosted, remote, longer-duration, or independent evidence.

Canonical evidence is
`../evidence/reports/2026-08-30-rt0-ordinary-logging.{md,json}` and
`../evidence/reports/2026-08-30-rt0-ordinary-log-windows-sanitizer.{md,json}`.

## Next bounded dependency

Extend the clean-tree Windows runner to the separate
`rt0_windows_host_verifier` target, register its exact input ceiling, and run an
exact-current-source owned campaign. Then continue the remaining registered
parser sanitizer targets while the separate host policy/remediation authority
boundary remains unresolved.
