# ADR-0024 - Unpaginated `STREAMS` ceiling and FDSN metadata successor

- Status: accepted
- Date: 2026-08-13
- Decision owners: project maintainer
- Related iteration/gates/risks: Iteration 0 first-region audit; DP-1; E
  transport/parser/evidence invariants; R1, R2, R6, R7, R12, R15, R16;
  SEC-001
- Supersedes: ADR-0023 only for future response-ceiling interpretation and
  successor selection; its exact registration, implementation profile,
  consumed authority, and result remain immutable

## Context

ADR-0023 registered one no-retry, no-retention, same-session
`HELLO\r`/`INFO STREAMS\r` compatibility attempt. The exact greeting matched,
the INFO command was written once, and the reader accepted 512 complete
520-byte outer frames. Every accepted frame had the exact continued header
`SLINFO *`; no final `SLINFO  ` header appeared before the registered ceiling.
The executor therefore returned `missing_final_frame`, did not enter the
miniSEED or XML parser, retained no provider content or inventory summary, and
permanently consumed the authority.

The 512-frame ceiling was a deliberately bounded project profile inherited
from the earlier offline parser work. It was not evidence of a RingServer,
SeedLink 3, or provider response-size maximum. A decision is now required so
that the failed result is not misclassified as provider corruption or retried
with an arbitrary larger allocation.

An offline review of the exact EarthScope revisions already associated with
the observed greeting found:

- RingServer `v2020.075` accepts `INFO STREAMS` before streaming and builds one
  in-memory XML document from every stream visible to the connection;
- `GetStreamsStack` applies only server-side reader limit, match, and reject
  expressions and otherwise copies the complete stream index;
- the producer slices the complete XML into 456-byte fragments inside exact
  512-byte miniSEED records, with no frame-count or XML-size limit in that send
  loop;
- it emits `SLINFO *` for every non-final record and `SLINFO  ` only after the
  complete XML has been sent;
- `libslink` `v2.7.1` recognizes a terminating INFO packet only when the last
  header byte is not `*`; and
- `slinktool` `v4.5.0`, the client named by the retained provider page, buffers
  until that terminating packet and enforces a 10 MiB XML sanity limit.

At 456 XML bytes per record, the `slinktool` ceiling corresponds to at most
22,996 records, 11,957,920 wire bytes, and a 40-byte final fragment when the
buffer is exactly full. The prior ceiling carried only 233,472 XML bytes in
266,240 wire bytes. The 10 MiB value is a client safety policy, not a protocol
or provider guarantee; the reviewed producer can construct a larger response.

Previously retained official Epos-France documentation points to
`https://seisdata.epos-france.fr/fdsnws/station/1` for complete metadata
associated with broadcast real-time streams. That service was not contacted
during this review. The same evidence lists permanent network codes `FR`,
`RD`, `RA`, `MT`, `G`, `WI`, `ND`, `CL`, `MQ`, `PF`, and `GL` and generally
excludes temporary campaigns from real-time distribution.

This is component-only source inspection plus a retained bounded observation.
Exact tagged source does not prove that the deployed plaintext binary is
identical, and discarded provider content must not be reconstructed or
guessed.

## Decision drivers

- Scientific effect: obtain exact channel metadata eventually, without
  accepting inventory or processing waveform samples.
- Critical-path latency: keep this work in audit-only tooling, outside the
  daemon, capture path, and future scientific executor.
- Reliability/failure containment: preserve the consumed attempt, avoid an
  unbounded or guessed response-size escalation, and retain typed failures.
- Determinism/replay: bind successor work to exact queries, source evidence,
  schemas, limits, fixtures, and immutable results.
- Licensing/data/patent/FTO: source was reviewed only; no source was copied,
  linked, or added as a dependency. Metadata use and raw waveform rights remain
  separate gates.
- Security/privacy: prefer the documented authenticated HTTPS metadata service
  over another unauthenticated plaintext bulk listing; retain no credentials
  or provider body by default.
- Operational cost and staffing: avoid another all-or-nothing listing whose
  completion and memory cost are unknown.
- Migration/compatibility: preserve all released ADR-0020 through ADR-0023
  readers and results; any new wire profile or schema is separately versioned.

## Options considered

### Retry the consumed 512-frame request

Rejected. The one-use authority is permanently consumed. A retry would violate
the registered policy and would add no new bound or source justification.

### Raise the SeedLink ceiling to the `slinktool` 10 MiB policy and reissue `INFO STREAMS`

Rejected for the next action. The source makes the response all-or-nothing and
unpaginated. A 10 MiB allocation would require up to 22,996 frames and nearly
12 MiB of wire data, is roughly 44.9 times the registered XML capacity, and may
still be insufficient because RingServer has no equivalent source-side cap.
No provider evidence says that this ceiling is adequate.

### Use RingServer HTTP `/streams` or `/streamids`

Deferred and not authorized. Exact RingServer source documentation describes
match and level parameters, but retained provider documentation does not
separately authorize those fixed resources. The observed interface is
plaintext, deployed configuration is unknown, and source capability alone is
not provider permission.

### Use `INFO STATIONS`

Rejected as the complete-metadata successor. It may be smaller, but it omits
the channel-level metadata needed to evaluate broadband and strong-motion
availability. It would also require a new command registration and another
plaintext one-use exchange.

### Review and separately register a bounded HTTPS FDSN station query

Selected as the next candidate path. It is the complete-metadata service named
by the retained provider page and supports explicit query scoping. Selection
of this design direction does not authorize a network request.

## Decision

Classify the consumed ADR-0023 outcome as
`registered_ceiling_insufficient_for_full_streams_response`. This is a bounded
client-policy failure, not evidence of corrupt provider data, an invalid first
512-frame prefix, inventory absence, or general SeedLink incompatibility.

Preserve the 512-frame limit in the released ADR-0020/ADR-0023 profiles as the
exact bound they implemented, but do not describe it as a protocol, producer,
or provider maximum. Do not mutate those parsers, registrations, or results.
A different limit or framing profile requires a new version and ADR.

Never retry or reuse the France identity registration or the France
`INFO STREAMS` registration. Do not issue another SeedLink INFO command merely
by raising a limit. Do not contact RingServer HTTP or WebSocket resources from
this decision.

The next metadata design step is an offline-only review for a separately
versioned HTTPS FDSN station query at the exact service identified by the
retained official page. That review must freeze the exact method, URL/query,
permanent-network and channel-family scope, time semantics, media type,
response/body limit, TLS policy, deadlines, retry count, no-credential policy,
temporary-network exclusions, strict parser, retention, evidence schema, and
failure behavior. Any live request then requires a new accepted ADR if the
review changes architecture, a new expiring registration, a clean committed
implementation/evidence checkpoint, and a create-only result path.

The future query must remain metadata-only. It may not select France, accept a
provider or inventory, authorize capture, request waveform or catalog data, or
begin scientific processing.

## Consequences

### Positive

- Explains the exact observed prefix using the producer's termination loop
  without guessing discarded XML or station identities.
- Prevents an arbitrary 45-fold memory/wire expansion and a prohibited retry.
- Moves the next complete-metadata question to an authenticated, documented,
  filterable service.
- Preserves every immutable registration, result, parser profile, and negative
  finding.

### Negative

- The live SeedLink stream listing remains unknown and no channel inventory is
  accepted.
- A new HTTPS query/parser registration requires additional offline review and
  implementation evidence.
- The existing 512-frame parser remains intentionally unsuitable for arbitrary
  full legacy `STREAMS` listings.

### Unknown/residual risk

- The deployed RingServer may differ from the exact public tag despite the
  matching greeting and continued-frame prefix.
- The FDSN service's current supported query parameters, response size,
  availability, rate limits, and exact metadata coverage remain unobserved.
- Official documentation may not establish every retention, attribution, or
  redistribution obligation for derived metadata and never establishes raw
  waveform capture rights by itself.
- Provider-side logging, DNS behavior, hosted cross-platform execution, and
  external security review remain outside this local evidence.

## Validation and rollback

- Registered benchmark/gate: offline source hashes, exact arithmetic, JSON
  validation, repository text checks, and `cargo xtask ci`; no provider gate is
  authorized by this ADR.
- Success criterion: the retained 512-frame result is classified without
  mutation; exact producer/client behavior and limitations are evidenced; all
  temporary source trees are deleted; and the next action remains a no-network
  FDSN design review.
- Failure/rollback trigger: source/tag/hash mismatch, arithmetic error, hidden
  provider access, provider-content reconstruction, historical artifact
  mutation, retry authorization, qualification claim, warning, or local gate
  failure. Preserve the consumed result, correct this successor in a later ADR,
  and do not contact a provider.
- Compatibility plan: released formats and readers remain unchanged. Any
  future SeedLink ceiling, HTTP resource, FDSN query, schema, or retention
  change receives a new version and preserves readers for prior artifacts.

## Provenance

- [`../evidence/reports/2026-08-13-france-seedlink-streams-info-ceiling-review.md`](../evidence/reports/2026-08-13-france-seedlink-streams-info-ceiling-review.md)
  and adjacent machine record
- [`../evidence/reports/2026-08-13-france-seedlink-streams-info-v1.json`](../evidence/reports/2026-08-13-france-seedlink-streams-info-v1.json),
  SHA-256 `04d0e78337e1ff6bf9c09d20afc9178ba9020aec2fcb37a11429c1aff6d2abd3`
- [`../evidence/reports/2026-08-13-france-seedlink-documentation-clarification-v2.json`](../evidence/reports/2026-08-13-france-seedlink-documentation-clarification-v2.json),
  SHA-256 `c4047ff86d459db467e651a7f0c4d4a71c0c8fd1c6e1cc375cd7f07c5c234985`
- [`0023-france-seedlink-streams-info-compatibility-preflight.md`](0023-france-seedlink-streams-info-compatibility-preflight.md),
  SHA-256 `f78d1ddebe543c9771881334a08e6b5aa721079f2383537523810fb08927b933`
- EarthScope `ringserver` `v2020.075`, commit
  `5739caf9ab6f4446556f613f7f9f6f91564f8209`, Apache-2.0
- EarthScope `libslink` `v2.7.1`, commit
  `75f3eae9c4da80b4c4128d137006e11bdfe82f83`, Apache-2.0
- EarthScope `slinktool` `v4.5.0`, commit
  `735eeca2fe4eeb98016c9f42cd0a06f8fb36b2e6`, LGPL-3.0-only; reviewed only,
  never copied or linked
