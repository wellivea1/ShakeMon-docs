# ADR-0017 - France SeedLink documentation-first preflight

- Status: accepted
- Date: 2026-08-13
- Decision owners: project maintainer
- Related iteration/gates/risks: Iteration 0 first-region audit; DP-1; R1, R2,
  R6, R7, R10, R12, R15, R16; OQ10
- Supersedes: none; narrows ADR-0015's later-registration path for the sole
  candidate identified by documentation-screen version 2

## Context

Documentation-screen version 2 completed its 28 exact one-shot retrievals and
carried the consumed version-1 Epos-France portal observation forward without
retry. Its 48,230-byte machine result has SHA-256
`ef37818e0489f26cc967f1e42a6fb3b0734b14bf272832adddffd9cf337e5eb9`.
Exact clean result commit
`9e39e42414220bf4da6a262b91e398a93b885677` passes the full repository gate.

The screen identifies metropolitan France/Epos-France as the sole priority for
a later exact registration. Official pages jointly document public station
metadata, open SeedLink access, RLBP broadband coverage, RAP accelerometric
coverage, CC BY 4.0 reuse and redistribution for open data, phase-bearing
reference products, historical ground-motion truth, GNSS context, and regional
hazard context. They separately identify restricted temporary-network data and
an authenticated RENAG real-time GNSS path, neither of which is eligible here.

This evidence does not select a region, qualify a provider, identify a frozen
current SeedLink server or open-network selector, establish live channel
presence, authorize raw capture, or measure latency or continuity. During the
bounded version-2 review, the current Epos-France pages exposed the candidate
official documentation URL
`https://seismology.epos-france.fr/real-time-seedlink/`. That linked URL was not
contacted, and its content was not part of the frozen result. It is therefore a
discovery input suitable for a new one-shot registration, not evidence about an
endpoint or protocol.

A decision is required to prevent an unreviewed link, an older RESIF-domain
reference, or a conventional SeedLink port from being treated as provider
authority.

## Decision drivers

- Scientific effect: establish only whether a later metadata/INFO observation
  can be specified; do not acquire waveforms or begin scientific processing.
- Critical-path latency: remain an offline, synchronous R0 audit activity
  outside the daemon and every future warning-critical path.
- Reliability/failure containment: separate documentation retrieval from
  provider contact, consume each command once, fail closed, and never retry,
  redirect, widen a selector, or substitute a host.
- Determinism/replay: freeze the exact documentation URL and request contract,
  retain only bounded facts and hashes, and require append-only schemas and
  output paths for every later stage.
- Licensing/data/patent/FTO: limit any later candidate to documented open
  permanent seismic networks with exact attribution; exclude restricted
  temporary networks and authenticated GNSS. Provider-specific capture rights
  remain a later gate.
- Security/privacy: verified HTTPS, no credential, proxy, cookie transmission,
  state reuse, redirect, certificate retention, raw-header retention, or
  provider-data request.
- Operational cost and staffing: one documentation request now; at most one
  separately registered provider connection later if exact evidence supports
  it.
- Migration/compatibility: preserve all documentation-screen, EarthScope, and
  inventory-comparison registrations and results. New work uses distinct
  versioned readers and create-new paths.

## Options considered

### Select metropolitan France now

The screen is documentation evidence only. It contains no measured stream
inventory, data age, packetization, continuity, or latency, and it does not
establish capture-specific rights. Selection would silently promote a screen
to a region decision. Rejected.

### Contact a likely SeedLink host or use a conventional port

Hostnames and ports can be guessed from historical RESIF usage or common
SeedLink deployments, but the exact current service has not been frozen from
official evidence. Guessing would be endpoint probing and outcome-driven
protocol design. Rejected.

### Use the older `seismology.resif.fr` documentation reference

An earlier terms page mentions an older-domain real-time SeedLink page, while
the current reviewed Epos-France material exposed the Epos-France URL above.
Following the older reference or allowing a redirect would substitute an
unregistered source and hide migration uncertainty. Rejected.

### Register documentation retrieval and provider contact together

The provider request cannot be exact until the documentation is reviewed. A
combined registration would either contain placeholders or authorize runtime
discovery. Rejected.

### Advance Switzerland or southern California instead

The frozen screen records unresolved current stream mapping and seismic rights
for both candidates. Re-ranking them without new evidence would contradict the
registered disposition. Rejected for this lineage.

### Register one documentation-only clarification first

Freeze one exact current official page, retrieve it once under ADR-0016's
narrow no-state rules, and require its clean committed result before drafting
any provider request. Selected.

## Decision

### Documentation clarification

Create distinct version-1 registration, protocol, observation, and report
formats for a France SeedLink documentation clarification. The registration may
authorize exactly one GET to:

`https://seismology.epos-france.fr/real-time-seedlink/`

It must meet all of these constraints:

1. HTTPS only, verified platform trust and hostname, TLS 1.2 or newer, HTTP/1.1,
   `Connection: close`, and `Accept-Encoding: identity`.
2. No proxy, credential, client certificate, cookie jar, cookie transmission,
   redirect, retry, alternate address, URL variation, form submission, or
   follow-up link.
3. One DNS/connection attempt, a 10-second connection timeout, a 30-second
   monotonic request deadline, and a 2 MiB raw response cap.
4. ADR-0016 response-cookie semantics. An unsolicited cookie can be recorded by
   name and ignored only for a complete exact public HTTP 200 response with no
   access-control, required-state, consent, redirect, challenge, or unavailable
   content signal. Any ambiguity stops the observation.
5. Hash the exact raw body and review it only from temporary bounded storage or
   memory. Retain no body, decoded body, raw header, cookie value or attribute,
   certificate bytes, credential, or provider-derived data after the result is
   validated.
6. Record only the exact request/final URL, UTC and monotonic timing, status,
   content type and encoding, byte count and SHA-256, bounded cookie names and
   classification, extracted service facts, result verdict, and cleanup proof.
7. Do not contact any URL, host, port, FDSN service, SeedLink service, GNSS
   caster, catalog service, waveform service, or discovery link named by the
   page.

The exact registration must be committed and pass `cargo xtask ci` from a clean
commit before resolver or output construction. The worktree must again be clean
immediately before execution, the registration must be unexpired, and every
create-new result and temporary path must be absent. Once the request begins,
its authority is consumed regardless of outcome.

### Eligibility for a later provider preflight

The documentation result may justify drafting a separate provider registration
only if it unambiguously records all facts needed to freeze the request:

- the exact current public service hostname and port or secure URL;
- supported SeedLink protocol version or an exact compatible inventory
  mechanism;
- an exact selector that limits observation to documented open permanent
  seismic networks and excludes restricted temporary networks;
- documented connection, fair-use, attribution, and access limits; and
- no credential, cookie, agreement, or access-control step for that bounded
  metadata/INFO operation.

Before later provider contact, a successor must have its own ADR when the wire
contract changes or remains ambiguous, exact single-use registration, current
machine-readable source review, deterministic local fixture, strict result
reader, implementation and failure-mode tests, stable fuzz-smoke evidence, and
clean committed repository gate. It may authorize at most one connection and
metadata/INFO commands only. It must send no waveform-selection or data command,
retain no waveform bytes, and make no latency, continuity, coverage, rights,
region-selection, scientific, warning, or operational claim.

If the documentation omits or conflicts on any required endpoint or selector,
the result is `insufficient_evidence`; no provider request may be inferred. An
external exact clarification or a newly registered official source is then
required.

### Intentionally deferred

This decision does not authorize station queries, SeedLink connections,
waveform requests, raw capture, recurring monitoring, RENAG access, restricted
network access, provider adapters, Iteration 0.5 activation, region selection,
scientific processing, alerting, or public distribution.

## Consequences

### Positive

- Converts a discovered link into an auditable one-shot evidence step without
  treating it as a provider endpoint.
- Makes runtime discovery and guessed host/port defaults ineligible.
- Preserves the France candidate while explicitly excluding restricted and
  credentialed data paths.
- Keeps all network work bounded, append-only, and outside production code.

### Negative

- Requires another committed checkpoint before even a metadata-only provider
  observation can be registered.
- A dynamic page, redirect, ambiguous selector, or incomplete terms statement
  can stop the lineage without testing the service.
- Documentation facts can still become stale before a later observation.

### Unknown/residual risk

- The exact page may no longer exist, may require state, or may not name an
  unambiguous open-network selector.
- A documented endpoint may expose a different inventory at observation time.
- Open-data licensing may not fully answer continuous local capture,
  redistribution, privacy, or provider operational-policy questions.
- Platform DNS and trust state may differ across environments.

## Validation and rollback

- Registered gate: exact one-source registration hash and expiry; zero provider
  endpoint URLs; clean registration commit; absent outputs; one bounded HTTPS
  retrieval; strict result read-back; cleanup proof; spelling and full
  `cargo xtask ci` from the exact clean result commit.
- Success criterion: the exact page returns a directly available public 200
  response within every bound and provides enough unambiguous facts to draft a
  later exact open-network metadata/INFO registration. Every qualification
  field remains false.
- Failure/rollback trigger: redirect, retry, unregistered URL, provider contact,
  cookie/state use, authentication or access-control signal, limit breach,
  retained body/header, ambiguous endpoint/selector, restricted-network
  inclusion, or inferred qualification. Preserve the append-only failure,
  delete ephemeral material, and require external clarification or a new ADR.
- Compatibility plan: documentation screens v1/v2 and all previous provider
  audit formats remain immutable and readable. The clarification and any later
  provider observation use separate schemas, registrations, and output paths.

## Provenance

- [`../evidence/reports/2026-08-13-provider-candidate-document-screen-v2.json`](../evidence/reports/2026-08-13-provider-candidate-document-screen-v2.json),
  SHA-256 `ef37818e0489f26cc967f1e42a6fb3b0734b14bf272832adddffd9cf337e5eb9`
- [`../evidence/reports/2026-08-13-provider-candidate-document-screen-v2.md`](../evidence/reports/2026-08-13-provider-candidate-document-screen-v2.md)
- [`../audits/2026-08-13-provider-candidate-document-screen-registration-v2.json`](../audits/2026-08-13-provider-candidate-document-screen-registration-v2.json),
  SHA-256 `9a8cf0052fb835070dc5bdf4fea074d7b7c56d51d1dd6d5c837b452c47f51452`
- [`0015-post-comparison-candidate-disposition.md`](0015-post-comparison-candidate-disposition.md)
- [`0016-documentation-response-cookie-semantics.md`](0016-documentation-response-cookie-semantics.md)
- [`../planning/03-iterative-build-plan.md`](../planning/03-iterative-build-plan.md)
- [`../planning/06-risks-and-open-questions.md`](../planning/06-risks-and-open-questions.md)
