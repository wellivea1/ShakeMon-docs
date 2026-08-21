# B0/U0/H1 implementation audit and disposition

- Date: 2026-08-20
- Evidence class: 6 (component tests and analytical reasoning) for the defect
  findings; 4 (historical scientific replay, no latency claim) for the real
  archive result in section 4
- Scope: the merged B0/U0/B1/H1 implementation on public `main` at `5ed9294`
- Related: ADR-0043, ADR-0042, `2026-08-20-h1-user-testing-script.md`

## 1. Why this exists

`internal/STATUS.md` recorded **B1/H1 passed** against goal-prompt section 8.7
on 2026-08-20. A line-by-line audit of that implementation found defects that
invalidate three of the ten acceptance criteria as they were verified, and one
claim in the B0 record that was not true.

This report states what was wrong, what was done about it, and what the
acceptance position is now. The earlier verdict was recorded in good faith and
was wrong; nothing here is an argument that it was defensible.

## 2. The B0 claim that was not true

**The published schema was not the contract the implementation spoke.**

B0 recorded that `schemas/local-client/v1/protocol.schema.json` is canonical and
`eew-protocol` implements it, evidenced by the published conformance vectors
running as tests. The vectors were written against the schema, so nothing
compared the schema with what Rust actually serializes. They disagreed on six
points:

| Schema said | Rust did |
|---|---|
| no `message_type` on logical messages | tagged every message |
| `step` takes `delta_ns` (nonzero, signed) | `step_duration_ns` (positive) |
| `seek` takes `position_ns` | `seek_position_ns` |
| `open_verified_replay` takes an opaque id | takes a filesystem path |
| viewport fields flat on `arguments` | nested under `viewport` |
| no `request_catch_up` | `request_catch_up` exists |

A second implementation written from the published schema would not have
interoperated, which is the only reason to publish a schema. ADR-0042 records
the correction and the three tests that now enforce it.

## 3. Defects found, by acceptance criterion

### 3.1 "original-time, accelerated, step, and seek operation are deterministic"

Two defects, in sequence, and neither was visible to the suite.

**Play published nothing.** `play` set the backend's run state and returned no
delta, so the console was never told the clock had started. ADR-0043 decided
that original-time replay is the console's frame loop issuing steps while the
clock reports running; the console therefore never issued one. Pressing Play did
nothing at all.

**Then Play advanced exactly one frame.** With the clock update added, the
console issued its first step — and `step` set the run state to paused. The
console saw a paused clock and stopped. Observed: the clock moved from
`T+00.00` to `T+00.07` and stalled.

`step` now names a duration and leaves the run state alone, which is what
ADR-0043 had already decided. Reaching the end of the replay still pauses,
because that is the replay ending rather than the step deciding. A user reaching
for a manual step control pauses first, in the console, where the intent is
known.

**Replay length was the demo's.** The position was clamped to the bundled
scenario's forty seconds regardless of the session, and the console's transport
scrubber was a forty-second constant. A twenty-second session ran off the end of
its data at the halfway mark of its own scrubber. Both ends now take the span
from the descriptor.

**A backwards seek left the future present.** Rewinding did not remove products
scheduled after the target. Covered now by
`a_backwards_seek_starts_a_new_coherent_stream_without_future_products`.

### 3.2 "a real local archive/capture can be opened through the backend"

**The generator handed to testers wrote a descriptor that could not be opened.**
`make_demo_session` serialized `Path::file_name()`, an `OsStr`, which serializes
as a platform-tagged structure rather than a string. Every generated session
failed with `invalid type: map, expected path string`. The generator reported
success.

This is the second time the tester-facing path broke silently — the first was
the demo's opening products being unreachable from a plain play-through. The
descriptor construction has been moved into `eew_backend::demo_session`, where
the suite writes a session and then opens it. The claim is now tested rather
than asserted.

**Verification and reading were separate reads.** `verify` hashed the file from
disk and `read_session` opened it again, so a file could change between being
verified and being drawn. Verified bytes are now carried from one to the other
and consumed once.

### 3.3 "the external-reference/system-product distinction is unmistakable"

This was demonstrated once, against a fixture that should not have existed. The
bundled generator emitted an `external_reference` with magnitude 5.4 Mw at
35.77/−117.60 under the authority `SYNTHETIC-CATALOG`. Labelling the authority
synthetic does not stop a reader from reading a magnitude and a location, and
those are a fabricated reviewed catalogue value in an artifact handed to a
user — which AGENTS.md prohibits without qualification.

The fixture is withdrawn. The distinction is now covered by
`an_external_reviewed_source_is_told_apart_by_its_geometry`, which asserts what
actually carries it: the `external_reviewed_source` geometry variant naming the
authority, the session's own evidence class travelling with it, and a `final`
lifecycle, because this system does not revise another authority's answer.

**Consequence to state plainly:** the bundled fixture no longer exercises this
path. A tester sees the external-reference card only by opening a descriptor
that names a real reviewed source.

### 3.4 Provenance surfaces described the wrong run

Found by opening a real SCEDC session and reading the Lineage panel, which said:

> Every value above comes from a bundled fixture and a project-authored
> synthetic attenuation relation.

It also named the run "Backend replay". Both were false with real recorded data
loaded, on the one screen whose entire purpose is to say where numbers came
from. The Stations panel likewise called an empty table "fixture values from the
bundled scenario", when the correct statement is that no detector computed any.

Both panels now branch on whether a session is open. This is the third instance
of the same class — a constant describing the bundled demo left in a surface
that a real session reaches — after the transport caption and the event
identifier in PR #48.

## 4. Real archive result

The path was previously exercised only against synthetic miniSEED. It has now
been run against real material.

- Session: `scedc.ci.gsc.2017010`, CI.GSC HNZ/HNN/HNE, day 2017010, a 120 s
  window from the private development corpus.
- Evidence class: `historical_scientific_replay`. No latency claim is made or
  implied; the records are archive objects with no captured server receipt.
- **55 records admitted, 0 refused.**
- Gaps reported per lane: 3 on HNZ, 2 on HNN, 3 on HNE. The console counts and
  names them rather than drawing through them.
- Viewports drew as raw counts, labelled `counts · min/max envelope`, with the
  session and its evidence class on the provenance strip.

No provider bytes, no descriptor, and no digest of private material enters the
repository. The descriptor was written outside it and is not retained here.

Station and channel *state* products do not reach the console for an archive
session, because nothing computes them. Waveform lanes come from the session's
own channel list. Section 8.7's "real station/channel products and waveform
viewports reach the console" is satisfied for viewports and for the channel
identities; there is no station-state product to receive, and the console says
so rather than showing an empty table without explanation.

## 5. Other defects fixed in the same pass

Not mapped to a section 8.7 criterion, but each is real.

- The console read frames inside a `tokio::time::timeout`. Cancelling a
  partially read frame desynchronizes the stream — the exact hazard ADR-0043
  cites as its reason for the backend design, left in the client. Reading is now
  a separate pump feeding a bounded channel.
- Command identifiers came from a shared counter read at send time, so two
  rapid requests could carry the same identifier and the second would be
  answered with the first's result. Each queued request now carries its own.
- The request queue was unbounded. It is now bounded, and a full queue is
  reported rather than silently growing.
- The Windows named pipe did not set `reject_remote_clients`. The Unix socket
  was created with default permissions; it is now 0600.
- The daemon's service instance identity defaulted to a constant, so a client
  could not tell a restart from a continuation. It is now per-process.
- An unstamped build reported `commit_sha: "unknown"` and `dirty: false`. It
  now reports forty zeros and `dirty: true`, because a build that cannot name
  its commit has not established that it is clean.
- Handshake and writes are time-bounded, so a client that connects and says
  nothing cannot hold this single-client daemon.
- `OpaqueId` deserialization bypassed its own constructor, so a value arriving
  from the wire was not bounded the way a constructed one is.
- Delta application in the client reducer could partially apply: a delta whose
  third change was refused left the first two applied. It is now all-or-nothing.

## 6. Acceptance position

**B0 passes**, with the contract enforced rather than asserted (ADR-0042).

**U0 unchanged.** The console owns no scientific state; nothing in this audit
touched that.

**B1/H1**: the ten section 8.7 criteria are now met, three of them for the first
time. The evidence is the suite at 971 tests plus the runtime observations in
sections 3 and 4 — including a real archive, which the earlier verdict did not
have.

What this does not establish is unchanged and worth repeating: no detector
accuracy, no live latency, no warning time, no alert reliability, and no
equivalence to an official system. The waveform path draws raw counts labelled
as counts. Response-corrected representations remain refused, and now fail
explicitly rather than being served as counts under another name.

## 7. Standing lesson

Every defect in section 3 that mattered was found by running the application,
not by testing it, and three of them were the same mistake: a constant that
described the bundled demo, left where a real session would reach it. The
suite cannot catch that class, because both branches are individually correct.
What catches it is opening real material and reading what the screen says.
