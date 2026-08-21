# ADR-0042 — A session change is a new stream, and the canonical schema is enforced against the wire

- Status: accepted
- Date: 2026-08-20
- Decision owners: project maintainer
- Related iteration/gates/risks: Iteration 3, B0, U0, B1/H1, ADR-0043,
  SC-RS-01, SC-WN-01
- Supersedes: none; corrects two properties ADR-0043 assumed but did not secure

## Context

ADR-0043 selected a framed platform pipe and a command-driven replay clock, and
the B0/U0/H1 packages implemented them. A subsequent line-by-line audit of that
implementation found that two properties everything else rests on were assumed
rather than secured.

**The canonical schema and the implementation had drifted.** B0's claim was that
`schemas/local-client/v1/protocol.schema.json` is the canonical contract and
`eew-protocol` implements it. The published conformance vectors were run as
tests, but the vectors were written against the schema, so nothing compared the
schema with what Rust actually serializes. They disagreed on six points: logical
messages carried no `message_type` tag, `step`/`seek` named different argument
fields in each (`delta_ns` and `position_ns` against `step_duration_ns` and
`seek_position_ns`), `open_verified_replay` took an opaque identifier in the
schema and a filesystem path in Rust, the viewport request was flat in one and
nested in the other, and `request_catch_up` existed only in Rust. A second
implementation written from the published schema would not have interoperated
with this one, which is the entire purpose the schema was published for.

**Loading a session continued the previous stream.** Opening an archive left the
bundled demo's products in the store and appended the session's products to the
same sequence, so a console held two unrelated worlds at once and had no way to
tell which of its products described the material in front of it. The same
defect on a backwards seek left products from the future present after a rewind.

## Decision 1 — a replay discontinuity starts a new stream epoch

Opening a session, loading the bundled scenario, and seeking backwards each mint
a new stream epoch, build a fresh store from the material that belongs at the
target position, and hand the client a coherent snapshot rather than a delta.

A delta says "this changed". Between two different sessions nothing changed:
the previous products did not become other products, they stopped being about
anything. A client asked to reconcile that as an increment would have to decide
for itself which of its held products the new session had silently replaced, and
any rule it picked would be a rule the backend never stated.

The epoch is what makes the discontinuity legible rather than merely correct. A
command still addressed to the old epoch is refused, because it was written
against state that no longer exists — a seek to the demo's twelve-second mark
means something different in an archive that starts in 2017.

## Decision 2 — the canonical schema is checked against serialized Rust

Three tests enforce it: every published conformance vector must land on the same
side of the JSON Schema as it does of the Rust validator; every command shape
Rust can construct must serialize inside the schema; and every logical message
must validate against the message union with its tag present.

The schema is now the contract in the sense the word requires — a second
implementation written from it interoperates — rather than a document that
described an earlier intention. The alternative considered was generating one
from the other. It was rejected because the schema is the language-neutral
artifact a reviewer reads, and generating it from Rust would make Rust the
contract and the schema a report about it.

### What this does not mean

It does not mean the wire format is frozen. It means a change to either side
that the other does not follow fails the suite instead of being discovered by
whoever wrote the second implementation.

## Consequences

- `BackendService` carries a stream generation; `CommandOutcome` gains an
  optional snapshot, and the session writes it before the command result.
- A client follows the epoch from any snapshot it receives. The console does
  this; a client that does not will have its next command refused rather than
  silently applied to a stream it is not in.
- `open_verified_replay` names a filesystem path in both the schema and Rust,
  bounded at 4096 bytes and refused if it carries a newline or a NUL. It is not
  an opaque identifier: the identifiers this system mints exclude the space that
  a Windows path routinely contains.
- The demo scenario's forty-second duration no longer bounds a real session.
  Replay length comes from the descriptor's own span, at both ends: the backend
  clamps the position to it and the console's transport is sized from it.
- `step` names a duration and does not change the run state. ADR-0043 already
  decided that original-time replay is the console's frame loop issuing steps;
  a step that also paused made that impossible, and the console's play button
  advanced the clock by exactly one frame before stopping itself.
