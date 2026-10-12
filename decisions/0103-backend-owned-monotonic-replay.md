# ADR-0103: Backend-owned monotonic replay progression

- Status: accepted
- Date: 2026-10-12
- Supersedes: ADR-0043 decision 2 and its replay-drive consequences. The platform-local framed transport decision remains in force.
- Context: [application review #176 R2](https://github.com/wellivea1/seismic-code/issues/176).
- Implementation and checked scope: [draft PR #178](https://github.com/wellivea1/seismic-code/pull/178).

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

R2 is incomplete until owner servicing is isolated from slow client writes and
synchronous historical preparation, with bounded output and cancellable coherent
activation. Preserve cancellation-safe frame reads and publication/checkpoint
contracts while extracting that execution owner. R3 still owns transactional
publication, capacity, cursor, session and persistent-site failure consistency;
R4–R6 still own retention and UI coordination. No completion row or scientific
gate is promoted by this decision.
