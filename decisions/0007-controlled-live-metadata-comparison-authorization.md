# ADR-0007 - Controlled live metadata-comparison authorization

- Status: accepted
- Date: 2026-08-13
- Decision owners: project maintainer
- Related iteration/gates/risks: Iteration 0 provider/region audit; R1, R2,
  R6, R7, R12, R15, R16; SEC-001
- Supersedes: only the execution disposition of the version-1 two-region
  registration; that frozen registration and its synthetic evidence remain
  immutable and unauthorized

## Context

The version-1 GeoNet `NZ` versus GEOFON `CX` inventory registration fixed two
metadata-only requests but deliberately recorded `execution_authorized: false`.
Its deterministic executor and fixture evidence now pass. On 2026-08-13 the
project maintainer explicitly authorized a controlled, read-only live provider
comparison, including DNS, ordinary validated TLS, the two exact station-
metadata requests, and retrieval of current official provider documentation.

Maintainer authorization is necessary repository governance evidence, but it is
not legal advice, provider permission, a redistribution license, or permission
to bypass access controls. The comparison remains R0 audit tooling outside the
daemon and production capture path.

## Decision drivers

- Scientific effect: observe current metadata reality without treating station
  counts as region selection or beginning waveform/scientific processing.
- Critical-path latency: no production critical path exists; audit timings are
  transport evidence only and are not warning-latency claims.
- Reliability/failure containment: exactly two serial requests, one connection
  attempt each, no retry, no redirect, strict byte/time limits, stop on first
  failure.
- Determinism/replay: all normal tests remain network-free; live results retain
  hashes and normalized rows but no raw HTTP body.
- Licensing/data/patent/FTO: public metadata access is reviewed separately for
  each provider; raw waveform rights and the project license remain unresolved.
- Security/privacy: validated HTTPS and hostname checks are mandatory; no
  credentials, cookies, proxies, raw-body files, or caller-IP collection by the
  repository.
- Operational cost and staffing: a one-shot maintainer command, not a daemon,
  recurring monitor, provider adapter, or service.
- Migration/compatibility: the version-1 registration/result reader is retained;
  authorization uses a new version-2 lineage and append-only output.

## Options considered

### Keep the comparison unauthorized

This preserves the old disposition but leaves the highest-priority Iteration 0
question unobserved after its local executor is complete. It is rejected because
the maintainer has now supplied the missing governance authorization.

### Mutate the version-1 registration

Changing `execution_authorized`, dates, or review fields in place would destroy
the evidence contract and invalidate its recorded SHA-256. This is rejected.

### Authorize a broad provider or waveform program

General FDSN, SeedLink, waveform retention, recurring capture, and selector
widening require provider-specific registrations and later activation gates.
They are not needed for the current metadata comparison and are rejected.

### Create a superseding, single-use metadata registration

This preserves history and narrows the maintainer authorization to auditable
requests, limits, code, sources, output, and stop rules. This is selected.

## Decision

Create `eew.region-inventory-comparison-registration/2` with a new identifier,
hash, validity window, result path, and explicit lineage to version 1. It may
authorize one execution only after all of the following are true:

1. ADR-0008's HTTPS/TLS transport is implemented and locally tested;
2. the exact registration and executor are committed in a clean worktree;
3. the authoritative repository gate passes;
4. official provider sources are retrieved again, hashed, and reviewed for
   material endpoint/terms changes;
5. the command can honor every frozen selector, limit, and retention rule.

Execution may resolve and connect only to the two registered HTTPS hosts and
send only their exact GET requests. It may retain normalized station/channel
metadata, hashes, phase timing, DNS/TLS/HTTP evidence, and failures. It must not
retain raw response bodies after validation or request waveform, event,
availability, dataselect, SeedLink, GNSS, or restricted data.

This ADR does not authorize Iteration 0.5, raw capture, a provider adapter,
region selection, scientific processing, public distribution, or an alert.

## Consequences

### Positive

- The prior authorization blocker is removed without rewriting frozen evidence.
- A single failed provider remains honest negative evidence with exact limits.
- Provider contact and retained evidence are attributable to one accepted
  maintainer decision and one registration.

### Negative

- The provider may observe the caller IP and request metadata.
- Current service behavior and terms can drift after this bounded observation.
- No raw body is retained, so byte-level reprocessing depends on the recorded
  hash and normalized result rather than deterministic raw replay.

### Unknown/residual risk

- GEOFON/CX waveform rights remain ambiguous; this metadata authorization does
  not resolve them.
- GeoNet's documented real-time stream access may still require provider contact.
- Platform trust policy and DNS remain dependent on the execution host.

## Validation and rollback

- Registered gate: version-2 registration validation, authorization-before-DNS
  tests, local TLS/failure tests, `cargo xtask ci`, and append-only result
  validation.
- Success criterion: at most one exact serial attempt produces a strict
  observation or explicit failure while all forbidden access/retention counts
  remain zero.
- Failure/rollback trigger: selector widening, second connection/retry,
  plaintext fallback, certificate/hostname bypass, proxy use, raw persistence,
  unexpected auth/cookie/redirect/compression, or a changed material source.
  Stop, preserve negative evidence, and supersede this registration if needed.
- Compatibility plan: retain version-1 registration and observation readers;
  never reinterpret its `execution_authorized: false` field.

## Provenance

- Maintainer instruction received 2026-08-13 in the controlled project session.
- [`../audits/two-region-inventory-comparison-v1.md`](../audits/two-region-inventory-comparison-v1.md)
- [`../audits/2026-08-12-two-region-inventory-comparison-registration.json`](../audits/2026-08-12-two-region-inventory-comparison-registration.json)
- [`0002-iteration-0-provider-audit-boundary.md`](0002-iteration-0-provider-audit-boundary.md)
- [`0008-inventory-comparison-https-transport.md`](0008-inventory-comparison-https-transport.md)
