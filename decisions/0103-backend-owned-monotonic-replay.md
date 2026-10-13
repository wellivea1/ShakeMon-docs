# ADR-0103: Backend-owned monotonic replay progression

- Status: accepted
- Date: 2026-10-12
- Supersedes: ADR-0043 decision 2 and its replay-drive consequences. The platform-local framed transport decision remains in force.
- Context: [application review #176 R2](https://github.com/wellivea1/seismic-code/issues/176).
- Implementation and checked scope: [clock draft PR #178](https://github.com/wellivea1/seismic-code/pull/178), [execution-owner draft PR #179](https://github.com/wellivea1/seismic-code/pull/179) and [preparation draft PR #180](https://github.com/wellivea1/seismic-code/pull/180).

## Decision

The daemon owns running replay progression. Play starts a backend motor; the
console sends play, pause, rate, seek and deliberate manual-step controls.
Rendering and console closure do not supply scientific-time increments.
Playback continues after client disconnection, pauses at the end, and requires
explicit play after a discontinuous seek. Low-level deterministic component
callers can retain explicit-position control without enabling the daemon motor.

Use an injected process-monotonic clock and one position/rate anchor. Compute
elapsed rational-rate progress from that anchor with bounded integer arithmetic,
preserving fractional progress across short servicing intervals. Host UTC is not
an elapsed-time input. Original archive/sample times, native product bodies,
publication-writer admission and live leases retain their existing boundaries.

Successful replay controls first settle elapsed replay time. Their returned
changes include that preceding cut in sequence order, or a complete fresh-epoch
snapshot for discontinuous reconstruction. A backward/failed replay clock pauses
playback; a healthy explicit play establishes a new anchor. Store/derived-product
publication failures during advancement also pause the motor. Transport failure
retains the continue-after-disconnect policy. This does not establish
failure-atomic cursor/store changes.

## Alternatives and evidence

The previous console-frame policy made progression depend on rendering, rejected
frame requests and console survival. Its stated determinism rationale conflated
publication cuts with native state at a fixed replay target. The canonical
forward release operation and exact native-state comparisons permit varying
servicing intervals while retaining the same target state. Transport identifiers
and publication times remain separate evidence.

An explicit pause-on-disconnect policy was considered. Continued backend playback
matches the background-service ownership contract and is now the chosen policy;
operator pause remains available. This is experimental replay behavior, not an
operational warning or latency qualification.

## Implementation boundary and remaining work

The first increment supplies the backend motor, daemon/session tick servicing and
console control change. Deterministic clock tests and an actual daemon reconnect
regression cover this boundary; delivery records bind their checked source.

The execution-owner boundary below isolates transport and checkpoint waits.
The preparation boundary isolates historical work and checks returned-error
activation rollback. Preserve cancellation-safe frame reads and publication/
checkpoint contracts. R3 still owns general transactional publication, capacity,
cursor, reset and persistent-site failure consistency;
R4–R6 still own retention and UI coordination. No completion row or scientific
gate is promoted by this decision.

## Execution-owner output boundary

The daemon moves its configured service into one execution task. That task
serializes controls and lifecycle/replay servicing. The connection consumes an
ordered mailbox and owns frame reads, signing, writes and checkpoint waits;
none of these waits borrows scientific state. The endpoint still admits one
console at a time. Existing explicit-position component/session callers remain.

Bound each mailbox to 16 queued batches and 64 MiB of encoded payload including
the currently writing batch, its checkpoint and reserved publication metadata.
The byte ceiling admits one maximum-size snapshot with its private checkpoint.
This is encoded retention accounting, not an allocator/RSS measurement. Overflow
closes the lagging connection and requires a fresh snapshot; the owner continues.
Retire a disconnected command stream after enqueueing its final response.

Take each checkpoint at the same owner cut as its queued messages. The writer
acknowledges checkpoints serially before the associated state frames. A cancelled,
timed-out or failed wait latches the reconstruction writer when its outcome is
unknown. Keep one small shared clock gate for writer admission, sampling only
after checkpoint acknowledgement and draft preflight, immediately before frame
encoding/signing. Hold no clock mutex during disk or transport IO.

This output boundary alone does not establish preparation isolation, atomic
activation, cursor/store/site transitions, complete application byte bounds,
measured memory/latency, or multi-client operation. The preparation dependency
below supplies a separately checked activation cut.

[Execution-owner validation](../../target/validation/review176-r2-owner-validation-20261012.json) binds the full checked patch: 509 consumer passes, strict Clippy, retained nine-channel comparison and blocked-writer/overflow/order/publication/signed-refusal faults. The component comparison retains the borrowed-session stall as its negative case. The first broad run exposed a test helper using a fresh receipt-clock epoch per signed frame; retaining one clock per connection fixes the fixture without changing production continuity checks. This is correctness evidence, with no performance or captured-latency qualification.

## Historical preparation and activation boundary

The daemon owner admits historical opens and retains command identity while one
cooperative blocking worker verifies input, reads the archive and prepares the
existing scientific products. Retain at most one running job and one latest
queued replacement. Reset, bundled-session loading, backward seek and a newer
admitted open supersede pending preparation. Signal cancellation through file
chunks, archive records and bounded scientific record/decision groups; wait for
that worker to return before starting its replacement. Cancellation returns no
partial prepared result. This supplies no hard cancellation deadline for file IO
or an individual calculation already in progress.

An admitted open survives connection loss. Deliver the successful state cut to
the current connection and the terminal receipt only to its originating/retrying
connection generation; retain that receipt for an exact-content retry. Changed
content under the same command identity is refused. Low-level deterministic
component callers retain synchronous preparation through the same producer.

Activation moves the old replay state into a private staging service, installs
the owned prepared result and validates feed/reset, clock rebasing, publication
draft capacity and configured private reconstruction encoding. Returned errors
restore the old state; success retains the new state at one owner cut. Archive
buffers and the old product store move without a full-store clone. Authorities,
sites, writer clock and persistence handles remain with the original owner.
This does not qualify panic/power-loss recovery or general R3 transitions.

[Preparation/activation validation](../../target/validation/review176-r2-preparation-validation-20261012.json)
binds source 33c8fe1 and the complete checked patch: 1,155 core/consumer passes,
strict Clippy, retained nine-channel native-state comparison and slow-work,
supersession, one-worker, retry, connection-change, cooperative-cancellation and
feed/capacity/clock rollback faults. Initial fixture and lint errors are recorded
and corrected without relaxing production checks. R3 ordinary publication,
cursor/reset and persistent sites, R4–R6 and a fresh integrated aggregate remain.
