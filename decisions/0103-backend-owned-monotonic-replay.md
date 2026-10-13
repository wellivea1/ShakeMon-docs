# ADR-0103: Backend-owned monotonic replay progression

- Status: accepted
- Date: 2026-10-12
- Supersedes: ADR-0043 decision 2 and its replay-drive consequences. The platform-local framed transport decision remains in force.
- Context: [application review #176 R2](https://github.com/wellivea1/seismic-code/issues/176).
- Implementation and checked scope: [clock draft PR #178](https://github.com/wellivea1/seismic-code/pull/178), [execution-owner draft PR #179](https://github.com/wellivea1/seismic-code/pull/179), [preparation draft PR #180](https://github.com/wellivea1/seismic-code/pull/180), [publication draft PR #181](https://github.com/wellivea1/seismic-code/pull/181), [reset/control draft PR #182](https://github.com/wellivea1/seismic-code/pull/182), [persistent-site draft PR #183](https://github.com/wellivea1/seismic-code/pull/183) and [retention draft PR #184](https://github.com/wellivea1/seismic-code/pull/184).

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

Admitted replay controls use one monotonic sample to settle elapsed playback and
establish the subsequent control anchor. No fallible clock read follows the
control mutation. Elapsed playback is an independent preceding cut: a later
rejected control returns that valid delta or complete snapshot explicitly and
retains an exact retry receipt. Discontinuous reconstruction returns a fresh-epoch
snapshot; a complete snapshot suppresses any delta ahead of it. A backward/failed
replay clock pauses playback before changing the requested control; a healthy
explicit play establishes a new anchor. Store/derived-product publication failure
during advancement also pauses the motor. Transport failure retains the
continue-after-disconnect policy. Returned-error reset/load consistency is checked
below; persistent-site preparation and uncertain-effect recovery follow the checked boundary below.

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
reset, clock-control and persistent-site failure consistency; ordinary publication/forward movement is checked below.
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
and corrected without relaxing production checks. Ordinary publication is checked
below; R3 reset/clock-control/persistent sites, R4–R6 and a fresh aggregate remain.

## Prepared ordinary publication and forward cuts

Ordinary publication stages only touched identities over borrowed current
products, retaining all existing revision/lifecycle/idempotency guards. A failed
mutation latches its batch until abort. Validate the complete derived write set,
snapshot product count and delta draft/encoded capacity before commit. Returned
errors restore the prior policy state and message counter; forward movement also
restores its provisional cursor/run state. Commit installs prevalidated products
and journal entries with no fallible encoding/validation afterward. Failed motor
advancement still pauses explicitly. General reset/control/site operations remain.

Stream replay schedules from an immutable shared slice, one body at a time.
Bound each cut to 100,000 mutations independently of journal retention capacity;
staged latest-product bytes and staged journal-tail bytes are each at most 64 MiB.
Retire staged history whole only on successful commit, exposing honest catch-up
unavailability. A replay cut over delta capacity validates a complete snapshot at
the same epoch/final native sequence. The owner and framed session send that cut
through their existing persistence/signing/publication-clock paths. Current
snapshot product/message limits and publication reserve still apply. Copy a full
snapshot only for an oversized cut; no full store/journal clone occurs each tick.
Initialization uses the same snapshot path when its delta capacity is smaller
than its valid initial product set. These are encoded bounds, not measured RSS.

[Publication validation](../../target/validation/review176-r3-publication-validation-20261013.json)
binds db9ad88 and its full patch: 529 consumer passes, strict Clippy, retained
nine-channel native-state comparison and fault/retention/snapshot/timed/reconnect
checks. Three guards failed against the original production path. Broader checks
exposed large-cut framing and small-retention/initialization defects, now fixed.
The direct-motion consumer checks its ready site reference in the same snapshot
and reconstruction at the same time, preserving its 1 MiB peer limit. The timed
test accepts only queued zero-time empty heartbeats before requiring the advanced
snapshot. No scientific threshold, clock-continuity or frame limit was relaxed.
Persistent-site consistency, complete R4 budgets, R5–R6 and fresh integrated
aggregate validation remain; no completion or scientific gate promotion.

## Reconstructed reset and clock-control boundary

Build the replacement stream at a provisional generation. Move the old store,
policy state, epoch, cursor, receipts and projection stamps into a local rollback
guard; validate derived products, complete snapshot capacity and configured
reconstruction encoding before adoption. Final live-view adoption follows those
checks. Returned errors restore the moved state. Bundled loading also preserves
the original archive, schedule, summary, mode and feed on failure. The old store
and archive buffers are not cloned. This does not qualify panic or power-loss
recovery, nor roll back independent live authorities.

[Reset/control validation](../../target/validation/review176-r3-transitions-validation-20261013.json)
binds 5befc03 and its complete patch: 537 consumer passes, 14 opt-in skips, strict
Clippy, formatting and the retained nine-channel native-state comparison. Five
guards failed against the original production path. Additional checks require
one clock sample for a running rate change, exact rejected-control retries with
valid preceding progress, and a snapshot-only step without a sequence-gap delta.
The persistent-site boundary follows below; R4–R6 and fresh integrated aggregate
validation remain open.

## Persistent-site preparation and uncertain-effect recovery

Prepare the bounded registry candidate together with its product cut. For create
and replace, validate the complete staged store and configured reconstruction
before replacing the registry file, then commit the prevalidated products. For
delete, validate the replacement privacy stream and pre-decode its live feed
before persistence; only infallible adoption follows a successful write. Known
pre-write errors restore registry, products, sequence, epoch, cursor and receipts.
Failed creation does not consume an identity. Existing released formats remain.

An atomic replacement error can have an uncertain external outcome. Latch the
registry instead of claiming disk rollback. Retain last-committed native state,
return a fatal storage refusal and a snapshot qualification, and disable site
mutations in capabilities. Replay reset cannot clear the fault; configured
reconstruction refuses uncertain site state. A new owner reads and validates the
actual file. Existing reconstruction/site mismatch checks remain in force.
Site-file IO stays synchronous; this supplies no panic, power-loss, latency or
allocator/RSS qualification.

[Persistent-site validation](../../target/validation/review176-r3-sites-validation-20261013.json)
binds 164caf0 and its complete patch: 544 consumer passes, 14 opt-in skips, 27
focused passes, strict Clippy, formatting and retained nine-channel comparison.
Three create/replace/delete guards failed against previous production behavior.
Additional checks cover derived revision exhaustion, known storage refusal, lost
acknowledgements after actual create/delete replacement, exact rejected retries,
sticky latching, fresh file reload and coordinate removal after deletion reload.
These are component and historical replay checks. R4 complete retention budgets,
R5–R6 and fresh integrated aggregate validation remain open.

## Finite journals and command receipt windows

Every newly constructed protocol journal has a default 64 MiB serialized-product
limit, including ordinary replay, reset, live and reconstruction paths. Existing
whole-entry retirement and explicit catch-up refusal remain. Retain small command
fingerprints/original results separately from a 64 MiB immutable reply-data
window. Receipt metadata is capped at 4 MiB and 4,096 records, with two record
slots and byte reserve for the existing running/latest-queued preparation jobs.
Count encoded response bytes without allocating another complete JSON buffer.
Bound refusal text to 2,048 characters plus a visible truncation marker.

When reply data expires, retain the original result and recover through a current
complete snapshot without executing the command. When metadata reaches its
admission reserve, validate a fresh transport epoch from the current products
before another command mutation. Return its snapshot and refuse the triggering
old-scope command; older commands remain ineligible after metadata retirement.
Preserve original bodies, cursor, run state, rate, motor anchor and policy epoch.
Returned preparation errors preserve the old store/header/cache boundary.

A count-only cache or whole-entry byte eviction can forget a mutating command
and execute an old retry again. Retaining all identities indefinitely would
trade that defect for unbounded memory. A fresh transport scope makes expiration
explicit using existing protocol readers. Current-product copying happens only
at this rare scope retirement. The public owned response API still copies data
for delivery; shared client projection belongs to R5. No schema is added.

[Journal/receipt validation](../../target/validation/review176-r4-retention-validation-20261013.json)
binds 79227c5: 549 consumer passes, 14 opt-in skips, 28 focused passes, strict
Clippy, formatting and retained nine-channel comparison. Three original guards
failed before repair. Additional checks cover metadata-byte retirement during
running replay, original products/policy context, attempt/signed-zero retry
equivalence and content conflict refusal. Encoded bounds are not allocator/RSS
measurements. Dedicated viewport retention and actual stress/memory checks remain
R4 work; R5–R6 and fresh integrated aggregate validation also remain open.

## Ephemeral viewport cuts and separate response retention

Retain the existing waveform /1 body and one current viewport per channel. A
validated viewport cut is delivered directly and retires the preceding general
transport-journal prefix whole. A client that misses it receives explicit
catch-up refusal and needs a complete snapshot. Keep immutable captures,
scientific ledgers and current native products. Before committing, count complete
current-state capacity without allocating a whole snapshot; errors preserve the
old cut. A separate 16 MiB / 16-response window holds viewport replies. Expired
reply data preserves its small original receipt and returns current complete
state without executing the command again. Reset discards the old window.

This avoids both large display bodies in general history and a new transient
wire format/reader obligation. The cost is more complete-snapshot recovery for
lagging clients and current-state byte-counting work on each viewport request.
[Validation](../../target/validation/review176-r4-viewport-validation-20261013.json)
binds e1dc054 / [draft #185](https://github.com/wellivea1/seismic-code/pull/185): 550 consumer passes,
15 opt-in skips, 27 focused passes, strict Clippy, formatting, dependency checks
and retained nine-channel native comparison. A single matched private-development
probe sends 120 actual requests, nine channels, 8192 maximum points and 600-second
windows. Request-thread peak allocation growth falls from 1,081,951,669 to
164,533,130 bytes; retained growth from 1,062,692,634 to 145,266,132 bytes. Current
viewport accounting is identical. Sampled test-process request-phase working-set
peak falls from 3,669,315,584 to 2,691,018,752 bytes; lifetime peak remains about
4.63 GiB including preparation. Instrumented request phase takes about 30 to
61 seconds. These are scoped engineering observations, not general latency,
daemon/UI, scientific performance or whole-application memory qualification.
R5–R6, the preflight CPU cost and fresh integrated aggregate remain open.

## Immutable console handoff and projection reuse

Publish an `Arc<BackendView>` with shared product buffers. Build changed payload
buffers outside the UI read lock; clock-only deltas reuse them. Reuse decoded
projection until product, clock, epoch, connection or original display-lease
inputs change. Cache the next boundary, including future publication eligibility
and checked-clock overflow, without changing native products. Disconnect and
reconnect do not renew original expiry. A changed product buffer still rebuilds
the complete projection once; no new scientific format or decoder is introduced.

[Integrated validation](../../target/validation/review176-r5-shared-validation-20261013.json)
binds b194bf6 and [draft #186](https://github.com/wellivea1/seismic-code/pull/186) to passed Rust/Python and other revision-bound checks,
zero allocation growth across populated unchanged handoff/projection frames,
and three reviewed actual native map/held-cell/raw-waveform screenshots. The
component comparison reconstructs the former clone/decode path and excludes
rendering. Native debug p95 is 18.6 ms against the 8 ms target; release-profile,
interaction and contended-publisher qualification remain open. Sites #175 and
the backend repairs now share an integration parent. R4 preflight CPU cost remains; no scientific or operational promotion follows.

Console request coordination retains unadmitted session/recovery intent and
per-channel viewport admission. A bounded latest-viewport queue protects controls,
records supersession, and limits commands awaiting replies. Uncertain mutating
outcomes are explicit and never automatically reopened. Client-scoped command
identities survive console restart without colliding with retained backend receipts.
[Admission validation](../../target/validation/review176-r6-admission-validation-20261013.json)
binds the full local aggregate, saturation/failure/restart regressions and actual
native screenshot review to [draft #187](https://github.com/wellivea1/seismic-code/pull/187).

Complete-state viewport capacity now uses exact envelope sizes already validated
by the journal, plus the unchanged separator/header/publication reserves. Imports
count once; repeated revisions replace the old size within the prospective cut.
Checked totals commit or abort with the products. No scientific body or wire
format changes. This removes repeated serialization of unchanged payloads while
preserving complete-snapshot admission and atomic publication.
[Matched validation](../../target/validation/review176-r4-cache-validation-20261013.json)
binds c1ac17b / [draft #188](https://github.com/wellivea1/seismic-code/pull/188): 120 real retained-development requests,
handler elapsed 55.909 to 26.026 seconds and guard 29.785 seconds to 1.741 ms,
with identical retained-byte observations and retained allocation. Instrumented
component elapsed time excludes preparation, transport and rendering; one matched
probe establishes no general latency/memory, scientific or operational claim.
