# ADR-0009 - Split inventory comparison and candidate failure isolation

- Status: accepted
- Date: 2026-08-13
- Decision owners: project maintainer
- Related iteration/gates/risks: Iteration 0 provider/region audit; R1, R2,
  R6, R7, R12, R15, R16; SEC-001
- Supersedes: for a new version-3 lineage only, ADR-0007/ADR-0008's
  one-request-per-candidate and first-candidate-failure-stops-all rules; all
  version-1 and version-2 registrations, code readers, and evidence remain
  immutable

## Context

The authorized version-2 comparison was executed exactly once from clean commit
`113fc342f156d1f1340387b1bbd3817231e4a307`. DNS, TCP, authenticated TLS, and
HTTP/1.1 completed for the exact GeoNet request. GeoNet returned HTTP 400 with a
410-byte `text/plain` body. The body hash was retained, the body itself was not,
and the executor correctly wrote failure evidence without retrying. The frozen
global stop rule left GEOFON unattempted.

The official GeoNet documentation reviewed before and after the observation
still documents the individual query parameters, comma-separated channel
selectors, wildcard selectors, and channel-level text output. It also advises
splitting requests that may be too large. Because the raw error body was
intentionally discarded and no bounded error summary was normalized, the
evidence cannot distinguish a request-size limit, a current service defect, or
another rejected parameter combination. The version-2 result therefore
contradicts the planning assumption that one broad request would provide a
diagnosable two-candidate observation, without contradicting ADR-0008's HTTPS
transport decision.

Maintainer authorization in the active project objective permits bounded FDSN
station queries and replacement comparisons through new registrations. It is
not provider permission, legal advice, a redistribution licence, or permission
to retry version 2.

## Decision drivers

- Scientific effect: obtain comparable station/channel metadata for the four
  registered families without treating counts as region selection.
- Critical-path latency: this remains synchronous, opt-in R0 audit tooling; its
  timings are transport evidence and never warning-latency claims.
- Reliability/failure containment: each family request is independently exact,
  bounded, and non-retryable; one candidate cannot erase evidence from an
  independent candidate.
- Determinism/replay: fixture transports must exercise exact request order,
  partial-candidate retention, candidate-local continuation, global stop, row
  aggregation, and canonical output without external services or sleeps.
- Licensing/data/patent/FTO: only public station metadata is requested; waveform
  access, raw retention, CX rights, and the project licence remain unresolved.
- Security/privacy: platform-validated HTTPS and ADR-0008's no-proxy/no-cookie/
  no-credential controls remain; raw bodies and certificate bytes remain
  unretained.
- Operational cost and staffing: at most eight serial one-connection requests,
  still one explicit maintainer command rather than a daemon or recurring job.
- Migration/compatibility: version 3 receives new registration, protocol,
  observation, fixture, source-review, and result paths; version-2 code and
  evidence are never reinterpreted.

## Options considered

### Retry or edit version 2

This could expose the transient error body or change the selector, but it would
violate the single-use registration and append-only result contract. It is
rejected.

### Register the same broad requests again

This preserves the old executor shape but does not address the documented
large-request warning, missing safe error summary, or global-stop loss of the
second candidate. It is rejected.

### Abandon GeoNet immediately

The live observation proved that the documented host, DNS, TLS, and HTTP path
are reachable, while official documentation still supports the requested
station parameters. One under-diagnosed HTTP 400 is insufficient evidence to
discard the candidate. It remains eligible for a narrower metadata audit but
not selected or qualified. This option is rejected for now.

### Split by channel family and isolate candidate-local failures

Create four exact requests per candidate, one each for `BH?`, `HH?`, `BN?`, and
`HN?`. Preserve the original 8 MiB aggregate candidate and 16 MiB total body
bounds by limiting each response to 2 MiB. Stop the remaining requests for a
candidate after its first failure, retain any already-validated rows, and then
run the other candidate unless a frozen global-stop condition applies. Parse
only a bounded, strict first-line FDSN error summary while retaining the full
body hash and no raw body. This is selected.

## Decision

Create `eew.region-inventory-comparison-registration/3` and protocol version 3
with a new identifier, validity window, request hashes, fixture path, source
review, and append-only result path. It conditionally authorizes one execution
of eight serial HTTPS GETs after implementation, local tests, fuzz evidence,
clean commit, full repository gate, and current official-source review pass.

### Request and resource boundaries

- Request order is GeoNet `BH?`, `HH?`, `BN?`, `HN?`, then GEOFON `BH?`,
  `HH?`, `BN?`, `HN?`.
- Each exact request permits one DNS operation, one first-address connection
  attempt, no fallback, no retry, no redirect, and `Connection: close`.
- Each response body is limited to 2 MiB. Each candidate remains limited to
  8 MiB and 50,000 normalized rows; the whole execution remains limited to
  16 MiB and the existing 90-second monotonic deadline.
- Connect and stalled read/write bounds remain 10 and 15 seconds. Each
  candidate retains the existing 45-second monotonic deadline across all four
  of its requests.
- Each response parser accepts only the family named by that exact request.
  Aggregate identity/epoch duplicates fail the candidate rather than silently
  replacing or merging rows.

### Failure scopes

A request failure always stops the remaining requests for that candidate and
is never retried. The executor proceeds to the next candidate after a
candidate-local DNS, connection, TLS, timeout, status, media, framing, parser,
size, or row failure, provided no global condition is present and total time
remains.

The complete execution stops immediately on failed registration/source/worktree
preconditions; an HTTP 401, 403, 407, or 429; an authentication challenge;
`Set-Cookie`; redirect status or `Location`; protocol upgrade; non-identity
content encoding; evidence that credentials, proxying, raw retention, or access-
control bypass would be required; or exhaustion of the total deadline. These
conditions are not converted into a second candidate request.

This failure isolation is not a retry: the candidates have different registered
hosts, networks, and requests. A failed candidate remains failed even when the
other candidate succeeds. The command exits nonzero if any request fails or any
candidate is incomplete.

### Bounded error normalization

For an HTTP error with a bounded `text/plain` body, version 3 may inspect at
most 16,384 bytes and persist only a strict first-line diagnostic matching
`Error <observed-status>: <safe ASCII reason>`. The reason is whitespace-
collapsed, limited to 160 bytes, and restricted to a documented safe character
set. Otherwise the result records `unrecognized_or_unsafe` without provider
text. Body length and SHA-256 remain mandatory. The raw body and all later
lines are discarded.

This parser is an untrusted boundary and must share production code with unit,
property, fixture, stable fuzz-smoke, and sanitizer coverage before live use.

### Intentionally deferred

Version 3 does not add station service pagination, response-level StationXML,
availability/dataselect/SeedLink access, waveform parsing, provider adapters,
automatic candidate discovery, retries, scheduling, capture, scientific
processing, region selection, or public distribution.

## Consequences

### Positive

- A broad provider rejection no longer consumes the independent candidate's
  only evidence opportunity.
- Family-specific responses are smaller and their accepted rows have an exact
  selector provenance.
- A safe normalized error reason can distinguish common FDSN rejection classes
  without retaining the raw error page.
- Partial success is preserved honestly instead of converted to an empty
  candidate.

### Negative

- The maximum normal execution opens eight short serial connections instead of
  two, increasing provider request count and TLS overhead.
- The observation schema and fixture are more complex because request and
  candidate outcomes are separate.
- A 45-second candidate deadline may leave later families unattempted after
  slow earlier responses; that is explicit negative evidence, not a reason to
  expand the deadline after viewing outcomes.

### Unknown/residual risk

- Splitting may not resolve GeoNet's HTTP 400 because its exact cause remains
  unknown.
- GEOFON/CX metadata accessibility does not resolve waveform retention or
  redistribution rights.
- Platform trust, DNS answers, service limits, and provider behavior can differ
  by execution host and time.
- Eight requests are still one time-limited observation, not continuous
  availability or real-time feed evidence.

## Validation and rollback

- Registered gate: exact version-3 registration/hash validation; authorization
  before resolver construction; scripted split/partial/global-stop fixtures;
  generated-CA transport tests; error-parser properties/fuzz/sanitizer; strict
  result read-back; and `cargo xtask ci` from a clean commit.
- Success criterion: the fixture deterministically attempts all eight requests,
  aggregates exact bytes/rows, proves no retry, and covers candidate-local and
  global stops; a live run, if reached, writes one strict append-only result.
- Failure/rollback trigger: version-2 behavior changes, unbounded allocation,
  raw error persistence, duplicate replacement, second attempt of a failed
  request, continuation after a global stop, credential/proxy/cookie/redirect
  behavior, or inability to prove exact request order. Keep ADR-0009 and the
  negative evidence, remove version-3 execution authorization, and retain the
  earlier readers.
- Compatibility plan: dispatch by exact registration path and schema; version 1
  remains unauthorized/fixture-readable, version 2 remains consumed/readable,
  and version 3 never overwrites either result.

## Provenance

- [`../evidence/reports/2026-08-13-two-region-inventory-comparison-live-v2.md`](../evidence/reports/2026-08-13-two-region-inventory-comparison-live-v2.md)
- [`../evidence/reports/2026-08-13-two-region-inventory-comparison-live-v2.json`](../evidence/reports/2026-08-13-two-region-inventory-comparison-live-v2.json)
- [`0007-controlled-live-metadata-comparison-authorization.md`](0007-controlled-live-metadata-comparison-authorization.md)
- [`0008-inventory-comparison-https-transport.md`](0008-inventory-comparison-https-transport.md)
- [GeoNet FDSN access documentation](https://www.geonet.org.nz/data/access/FDSN)
- [FDSN station service 1.1](https://www.fdsn.org/webservices/fdsnws-station-1.1.pdf)
