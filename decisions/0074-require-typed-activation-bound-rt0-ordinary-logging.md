# ADR-0074 — Require typed activation-bound RT0 ordinary logging before application composition

- Status: accepted and implemented as a component; no actual host-bound log
  file, retention/deletion proof, RT0 application run, activation authority, or
  provider contact exists
- Date: 2026-08-30
- Decision owners: initial maintainers
- Related iteration/gates/risks: Iteration 0.5; G04, G07, G08, G10, G11;
  SC-RS-01, SC-RS-03, SC-RS-09, SC-RS-10; R7, R8, R12, R15, R16;
  SEC-001; TM-01, TM-07, TM-10, TM-12, TM-18, TM-19
- Implements: ADR-0065's ordinary-log field, redaction, locality, retention,
  upload, and no-retry ceiling without superseding its policy artifact or any
  released activation/control reader

## Context

ADR-0065 freezes ordinary RT0 logs as structured and local, retained for no
more than 24 hours, never uploaded automatically, and limited to nine field
families: schema ID, registration ID, run ID, event ordinal, bounded count or
size, clock-health enum, continuity generation, failure-category enum, and
stop-reason enum. It prohibits credentials, provider response content, raw
bytes or excerpts, payload hashes, endpoint/DNS/peer identity, restricted
metadata, paths, machine/user names, and free-form provider errors.

The public activation and control readers already bind the exact logging
contract and redaction booleans. The application did not yet have a safe way to
emit an RT0 record. `eewd`'s general tracing path accepts free-form messages and
errors and its JSON formatter adds generic metadata fields. Reusing it would
make the frozen allowlist an operator convention rather than an enforced wire
shape. The format-2 owner can also return nested filesystem errors whose source
text may contain local paths; those errors must never cross the ordinary-log
boundary.

The missing component must be usable by a later application owner while
remaining incapable of constructing a provider, choosing a path, asserting
host locality, or claiming retention compliance. It must also keep sink
failure explicit and non-retriable because a partial line can make delivery
ambiguous.

## Decision drivers

- Scientific effect: none; the boundary logs only lifecycle, health, failure,
  and bounded accounting facts and cannot process waveform science.
- Critical-path latency: one compact local JSON line and flush per selected
  aggregate event; no provider or network path enters the component.
- Reliability/failure containment: schema, run, ordinal, event count, byte
  count, and activation ceilings are enforced before emission; sink failure is
  terminal and cannot reuse an ordinal.
- Determinism/replay: records are canonical JSON and have a strict bounded
  reader; identical context, ordinal, and observation yield identical bytes.
- Licensing/data/patent/FTO: no provider data, metadata, model, coefficient, or
  derived scientific product is exposed.
- Security/privacy: no caller-supplied string is accepted by the event API;
  path and platform error sources are reduced to closed categories.
- Operational cost and staffing: host file preparation, retention/deletion,
  incident ownership, and independent review remain explicit later work.
- Migration/compatibility: introduce an output-only `/1` event family and
  preserve its reader; incompatible change requires a successor schema.

## Options considered

### Option A — Emit RT0 facts through the existing general tracing subscriber

Rejected. General tracing permits free-form messages/errors and adds formatter
fields outside ADR-0065's exact allowlist. External subscriber retention and
upload behavior is also outside the RT0 activation binding.

### Option B — Redact arbitrary strings immediately before logging

Rejected. Pattern replacement cannot reliably distinguish secrets, paths,
provider text, restricted metadata, or future error formats. A forbidden value
should be unrepresentable rather than heuristically sanitized.

### Option C — Emit no ordinary logs and rely only on final immutable results

Rejected. Final results remain authoritative evidence, but absence of bounded
local lifecycle/failure observations would violate the frozen operational
contract and make sink/application failure harder to diagnose.

### Option D — Use a typed canonical emitter plus a separately registered application sink

Selected. Closed event types enforce the field allowlist and activation limits.
A narrow application adapter writes only those canonical bytes to an already-
opened local file handle and exposes no path or network API.

## Decision

### Prepare a redaction-only context

1. `prepare_rt0_ordinary_log_context` accepts one validated activation/control
   pair and a nonzero numeric run ordinal. It rechecks activation ID/hash,
   logging-contract identity, redaction booleans, no-upload retention state,
   no-retry/single-use control, and disabled provider construction.
2. The emitted `registration_id` is the validated control-registration ID. The
   control already binds the exact activation ID and hash. The run ID is derived
   as `rt0-run-` plus a fixed-width 20-digit ordinal; callers cannot supply a
   string.
3. The context retains only safe IDs, numeric activation limits, maximum source
   count, and the non-emitted logging-contract binding. It carries no endpoint,
   selector, payload, path, principal, credential, owner name, transport, or
   provider authority.

### Make the wire shape closed and bounded

4. Each event contains only a subset of ADR-0065's nine allowed field names.
   Event semantics and units are encoded by one closed `schema_id` enum so no
   free-form metric name or nested object key is needed.
5. Fifteen count/size kinds map directly to activation ceilings: records,
   original/final/temporary/staging/payload/exposure-object bytes, finalized
   files, in-flight records, both queue depths, exposure events, reconnects,
   retries, and requested streams.
6. Clock health, continuity generation, every terminal stop reason, and its
   exact derived failure category are closed enums or bounded integers. A
   terminal completion has no failure category; every non-completion reason
   has exactly one.
7. One canonical event is at most 1,024 bytes. One emitter is at most 4 MiB and
   at most the activation record ceiling plus start and terminal records, with
   a hard maximum of 4,098 events. A terminal slot and worst-case terminal bytes
   are reserved before any nonterminal emission.
8. The strict reader bounds input before parsing, denies unknown fields and
   enum values, checks identifier/ordinal/field-shape/activation limits, and
   requires exact canonical bytes. It verifies one record; the emitter and sink
   own sequence state.

### Fail closed without retry

9. The emitter starts in `awaiting_start`, admits exactly one start, then
   bounded observations, then one terminal stop. Invalid order requires the
   exact `precontact_validation_failure` stop. A limit or budget refusal
   requires the exact `registered_limit_reached` stop.
10. The emitter owns ordinals. A sink attempt consumes its ordinal before I/O.
    Sink failure becomes terminal `sink_failed`; neither the event nor its
    ordinal can be retried through that emitter.
11. Application sinks expose only a validated registration and one event
    method. Sink failures are closed, content-free categories. The registration
    binds control ID, run ID, logging-contract identity, local-only structured
    redaction, no automatic upload, and a retention ceiling no greater than the
    activation or 86,400 seconds.

### Keep application file ownership narrow

12. `eewd::rt0_logging::Rt0PreopenedLocalJsonLineSink` accepts only an already-
    opened empty regular `std::fs::File`. It cannot accept, open, retain, or
    print a path and has no socket, URL, upload, tracing, rotation, or provider
    interface.
13. Before each write it checks exact control/run identity and the next ordinal.
    It writes canonical bytes plus one newline, flushes, and enforces the same
    4-MiB ceiling. Registration mismatch, sequence mismatch, capacity, write,
    or flush failure permanently poisons the sink.
14. The sink registration is a configuration token, not host evidence. This
    milestone does not prove that a supplied file is under an ADR-0070-qualified
    root, enforce deletion within 24 hours, prevent another process from copying
    the file, or supply an incident/recovery drill. Those remain G07/G09/G11
    inputs.
15. The new adapter is compiled into the `eewd` library but is not connected to
    `main`, a provider, or registered-live execution. No activation or contact
    authority changes.

### Retain parser evidence honestly

16. Add one reviewed compact ordinary-log seed to the shared `rt0_control`
    target and route it through the production strict reader. Deterministic
    smoke is class-5 generated-input evidence, not sanitizer or independent
    security evidence.
17. The prior owned sanitizer campaign predates this reader. It is not silently
    inherited by the new path; an exact-current-source `rt0_control` sanitizer
    rerun is the next bounded security action.

## Consequences

### Positive

- Forbidden text and fields are absent from the construction API, not merely
  removed by a best-effort formatter.
- Every emitted count/size is activation-bound and every event/run/file budget
  is finite.
- Cross-run mixing, duplicate/out-of-order direct sink use, and I/O retry are
  explicit fail-closed states.
- The future application owner can inject a host-prepared file without giving
  the logging component path or provider authority.

### Negative

- The schema uses distinct fixed `schema_id` values to carry measure semantics;
  consumers must retain the complete `/1` enum table.
- A flush per selected event favors explicit failure over throughput. The
  emitter is therefore for aggregate lifecycle observations, not per-sample or
  raw-record logging.
- Host file creation, retention expiry, deletion evidence, and operator
  notification are not implemented by this boundary.

### Unknown/residual risk

- A malicious third-party implementation of the public sink trait could copy
  already-redacted events elsewhere; the production application must use only
  a reviewed registered sink.
- A preopened regular file does not itself prove non-sync storage, ACL safety,
  exclusive ownership, or 24-hour deletion.
- Crash behavior can leave a partial final JSON line; the no-retry state makes
  that ambiguity explicit but no candidate-host recovery drill exists.
- The ordinary-log reader has deterministic fuzz-smoke coverage but no
  exact-current-source sanitizer, hosted, coverage, cross-platform, or
  independent review evidence.

## Validation and rollback

- Registered gate: ADR-0065 ordinary-log component supporting G04, G07, G08,
  G10, and G11; evidence classes 5 and 6.
- Success criterion: exact activation/control/run binding; nine-field
  allowlist; closed enum/string surface; canonical bounded reader; activation,
  event, and byte ceilings; reserved terminal event; fail-closed no-retry sink;
  exact application JSON-lines output; path/error redaction; deterministic fuzz
  seed; no provider construction/contact; and complete repository gates.
- Verdict: ordinary-log construction/emission and preopened-file adapter
  component invariant `pass` at evidence classes 5 and 6. Actual host locality,
  retention/deletion, application composition, provider run, and accountable
  review are `insufficient evidence` or `no_go` as applicable.
- Failure/rollback trigger: any API accepts free-form event text; canonical
  output contains a forbidden field; counts bypass activation ceilings; a sink
  failure can retry/reuse an ordinal; cross-run/out-of-order records are
  written; a path or source error is exposed; provider authority appears; or an
  unproved file/retention state is called qualified. Remove application use and
  retain the `/1` reader and prior ADR-0065/0067 artifacts.
- Compatibility plan: preserve the `/1` schema-ID enum and reader for any
  emitted record. Add a successor identity and ADR for an incompatible field or
  semantic change; never rewrite prior log-derived incident evidence.

## Implementation record — 2026-08-30

Exact public source commits
`9cdc52cc0e20ef2b62f67d909d0f815e63f4d820` and
`d3635af8732f74844e3f4f76c87fb2cb817b47e7` merged through private
public-source PR #137 at
`8a2b03b02a1f1763fa5af49c424215107142138d`; the final head and merge resolve
to tree `38345e07eef98b5238c2ae0a25577252cf4fe14b`.

Eleven focused core/application tests cover context and retention registration,
the exact allowlist and canonical reader, all activation-bound measures, every
stop/failure mapping, event and byte reserve, pre-start misuse, sink failure and
no retry, exact JSON-lines bytes, content-free file/I/O failures, cross-run
mixing, and out-of-order direct sink calls. The shared fuzz harness adds one
reader success-path test.

One exact committed-tree `cargo xtask ci` aggregate with ordinary advisory-
cache access passed 1,731 Rust tests with zero skipped, 251 selected offline
Python tests, 22 EarthScope libmseed differential cases, and 41,132
deterministic fuzz-smoke cases over 188 reviewed files. The shared `rt0_control`
target now has 17 files, 419 bytes, 3,327 cases, and SHA-256
`53930b5673d8c11f0fcf022be1b7543b48ec552fc8669c9b86264f515e158526`.
Formatting, checks, warnings-denied Clippy and rustdoc, doctests, both dependency
policies, bundled context, Ruff, mypy, spelling, workflow, and TOML checks pass.

An initial 1,731-test aggregate on commit `9cdc52c` was excluded because the
new reviewed seed had not been added to the deterministic corpus allowlist; its
only failure was that exact registry mismatch. Commit `d3635af` corrects it. A
separate final-tree sandbox run passed through rustdoc but was excluded when
the read-only Cargo advisory-database lock prevented `cargo deny`; the same
unchanged command completed with ordinary existing-cache access.

Hosted run `33298074985` targeted exact head `d3635af`. All 16 jobs completed
with empty step lists in two to eight seconds. The inspected annotation states
that jobs were not started because recent account payments failed or the
spending limit needed to be increased. It supplies no hosted, sanitizer,
coverage, cross-platform, or independent evidence.

No endpoint, DNS lookup, socket, INFO command, waveform command, provider
payload, credential, actual host log file, retention action, or host mutation
was used by this milestone.

## Post-implementation sanitizer supplement — 2026-08-30

The exact merged source commit
`8a2b03b02a1f1763fa5af49c424215107142138d`, tree
`38345e07eef98b5238c2ae0a25577252cf4fe14b`, subsequently completed the owned
Windows `rt0_control` campaign with the new production ordinary-log reader and
all 17 reviewed seeds present. The pinned helper ran 100,000 units at
`max_len=262146` with zero crash, timeout, sanitizer finding, or failure
artifact; it observed 1,709 new units, 20,000 executions/s, and 235 MiB peak
RSS, then removed the copied corpus and restored a clean tree.

This closes the bounded exact-current-source sanitizer absence identified in
Decision 17 and the original residual-risk record. It does not prove defect
absence or provide remote, longer-duration, hosted, cross-platform, independent,
host-retention, application-run, or provider evidence. G04 remains `no_go`,
SC-RS-10 remains `partial`, and SEC-001 remains open. Canonical evidence is
`../evidence/reports/2026-08-30-rt0-ordinary-log-windows-sanitizer.{md,json}`.
The next registered target is the separate `rt0_windows_host_verifier` boundary.

## Provenance

- `0065-freeze-conservative-rt0-local-data-lifecycle-and-observability.md`
- `0067-require-activation-bound-rt0-control-artifacts-before-live-ownership.md`
- `0070-require-observed-reference-host-readiness-before-rt0-precontact-authority.md`
- `../implementation/rt0-ordinary-logging.md`
- `../policies/rt0-metrics-logging-contract-v1.json`
- `../policies/rt0-incident-revocation-procedure-v1.json`
- `../policies/SECURITY.md`
- `../policies/THREAT_AND_PRIVACY_MODEL.md`
- `../policies/PUBLISHING.md`
- `../evidence/reports/2026-08-30-rt0-ordinary-logging.{md,json}`
- `../evidence/reports/2026-08-30-rt0-ordinary-log-windows-sanitizer.{md,json}`
