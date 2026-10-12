# ADR-0043: The local console transport is a framed platform pipe, and the clock is driven by command

- Status: accepted
- Replay decision 2 and its replay-drive consequences are superseded by [ADR-0103](0103-backend-owned-monotonic-replay.md). Decision 1 remains accepted.
- Note: originally recorded as ADR-0036, which collided with the accepted
  component-window timing ADR of that number. Renumbered on 2026-08-20; the
  decision itself is unchanged.
- Date: 2026-08-20
- Supersedes: nothing. Implements the transport choice deferred by issue #38.
- Owning specification: `planning/15` §7 (local protocol and commands).
- Evidence: `crates/eew-backend/tests/session.rs`, `crates/eew-backend/src/frame.rs`.

## Context

Issue #38 and `planning/15` deliberately leave the transport open: the protocol
is logical, and the requirement is only that whatever carries it be local,
bounded, framed, timeout aware, reconnectable, resistant to malformed and
oversized input, and independent of Rust object layout.

Two decisions were still owed. What carries the bytes, and what makes replay
time move.

## Decision 1 — a length-prefixed frame over a platform-local pipe

Bytes are carried as a four-byte big-endian length followed by that many bytes
of UTF-8 JSON. The declared length is checked against the negotiated maximum
**before** anything is allocated. That ordering is the whole reason the length
goes first: a reader that allocates what a header claims can be exhausted by
anything able to connect to it, using one small write.

The endpoint is a Windows named pipe on Windows and a Unix-domain socket
elsewhere. Both are namespaced by the filesystem rather than by a port, so:

- nothing is reachable from the network, by default or by accident;
- access is governed by ordinary filesystem permissions rather than by an
  authentication layer this protocol has not designed;
- there is no port to collide with, and no port to scan.

Loopback TCP was considered and rejected for the first of those. A port on
`127.0.0.1` is reachable by every process on the machine, and defending it would
require inventing exactly the authentication the local contract says it is not
selecting yet.

The framing is implemented generically over any byte stream, and the endpoint is
chosen in the application. That is not incidental: it is what lets the session
behaviour — negotiation, what a client is sent first, what happens to a
malformed message — be tested over an in-memory pipe, with no platform endpoint
and no spare port.

### What a malformed frame costs

A well-framed message carrying bad JSON is answered with a typed error and the
connection continues. A bad *length* closes the connection. The difference is
that after an untrustworthy length there is no way to find where the next frame
begins, and resynchronising would mean parsing arbitrary bytes as a message.

## Decision 2 — replay time advances by command, not by a backend timer

The backend owns replay time: it decides what the position is, what falls due
there, and what a client is told. What it does **not** do in this iteration is
advance that position on a timer of its own. The position moves when a command
moves it — `step`, `seek`, `reset` — and `play` is a state the clock reports
rather than a motor.

Three reasons.

It is deterministic by construction. A backend timer makes the number of
products published between two instants depend on scheduler jitter, so two runs
of one archive can disagree about what a client saw at a given position. C0's
whole argument is that replay must not do that.

It is what the console needs anyway. A GUI already has a frame clock; a console
that issues a bounded step per frame, sized by the replay rate, produces
original-time and accelerated replay that reproduce exactly, and it is the only
party that knows whether it is actually drawing frames.

And it keeps the session single-borrow. A backend advancing on its own timer
while a session waits on a read needs the two to run concurrently over one
mutable service, and the obvious implementation — cancelling a partially
completed read on a timeout — is not cancellation-safe. Reading half a frame and
abandoning it corrupts the stream. That is a real defect avoided rather than a
convenience taken.

### What this does not mean

It does not mean the backend cannot advance itself later. A live-shadow backend
must, because live data arrives whether or not anything is drawing it, and that
is a different clock with a different owner. This decision is about *replay*,
where the position is a cursor over material that already exists.

## Consequences

- `eewd serve` accepts a client, exchanges hellos, sends one coherent snapshot,
  and then answers commands. It does not push deltas nobody asked for.
- Original-time replay is the console's frame loop issuing steps. Its accuracy
  is bounded by the frame rate, and the position is exact regardless, because
  each step names a duration rather than a wall-clock instant.
- Reconnection is a fresh handshake and a fresh snapshot. There is no resumable
  session yet; the server hello states `resnapshot_required` rather than leaving
  a client to assume it, so adding one later does not require a protocol change.
- A second concurrent client is not served in this iteration. The session type
  is per-connection and holds no global state, so serving several is a matter of
  giving each a handle to the service rather than a redesign.
