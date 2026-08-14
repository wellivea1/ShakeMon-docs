# France SeedLink documentation clarification v1

## Purpose and claim boundary

This protocol implements ADR-0017's documentation-only first stage. It permits
one bounded GET of the exact current official page discovered during the
completed candidate screen:

`https://seismology.epos-france.fr/real-time-seedlink/`

The observation may determine whether that page states enough exact current
facts to draft a separate SeedLink metadata/INFO registration. It cannot select
a region, qualify a provider, contact a provider endpoint, establish a live
inventory, authorize capture, measure latency or continuity, or make a
scientific, warning, public-candidate, or operational claim.

The authoritative machine registration is
[`2026-08-13-france-seedlink-documentation-clarification-registration-v1.json`](2026-08-13-france-seedlink-documentation-clarification-registration-v1.json).

## Immutable lineage

The version-1 and version-2 candidate screens and all earlier provider audits
remain consumed, immutable, and readable. This clarification does not retry any
screen source. The exact page above was observed only as a link during bounded
manual review; it was not requested and has no earlier byte-level evidence.

The registration identifies ADR-0017 and the exact version-2 machine result,
hash, clean result commit, and evidence limits. No fact from the unrequested
page is pre-registered as true.

## Preflight

Before DNS resolution or output construction, independently require:

1. the exact registration path, byte count, SHA-256, and clean registration
   commit;
2. an unexpired registration and clean worktree;
3. the exact decision and prerequisite-result commits and hashes;
4. absent machine-result, human-report, and temporary paths;
5. exactly one HTTPS documentation URL with no query, fragment, user info,
   non-default port, service request, or provider-data endpoint;
6. every qualification field false; and
7. no environment credential, client-certificate, cookie-jar, or proxy input.

Any mismatch stops before DNS and does not consume the request.

## Retrieval boundary

Resolve the registered hostname once through the platform resolver. Select only
the first returned address and pin that address for the one HTTPS request while
retaining the registered hostname for TLS SNI and certificate verification. Do
not try another address after failure.

Use one HTTPS GET with:

- platform trust and hostname verification;
- TLS 1.2-1.3 and HTTP/1.1;
- `Connection: close` and `Accept-Encoding: identity`;
- the frozen user agent and accept header;
- no proxy, credential, authorization header, client certificate, request
  cookie, cookie jar, redirect, retry, or fallback URL;
- a 10-second connection timeout and 30-second monotonic request deadline; and
- a 2 MiB exact raw-body cap.

Temporary headers and raw body may exist only in the exact registered
`target/` directory. If the server ignores the identity preference, only
identity or gzip is accepted. Gzip is hashed as exact raw bytes and may be
decoded only in memory under a separate 2 MiB decoded cap. Any other encoding,
limit breach, partial transfer, TLS failure, or transport ambiguity fails the
observation.

Once the GET begins, the authority is consumed regardless of outcome. Never
retry, follow a link, submit a form, or contact a host or port named by the
page.

## Response-cookie classification

Apply ADR-0016's no-state criteria. An unsolicited response cookie may be
classified `ignored_non_access_control` only for an exact public HTTP 200 whose
complete registered documentation is directly available with no redirect,
`Location`, challenge, denial, consent action, login, required state, or
unavailable content. No cookie may be sent, stored, persisted, or reused.

Retain only cookie names and their classification. Delete values, attributes,
and raw headers. Any required or ambiguous state fails the observation.

## Required extracted facts

The bounded review must record, without following any link:

1. every exact SeedLink service hostname, port, or secure URL stated by the
   page;
2. each stated protocol version;
3. each exact selector or network restriction for open permanent seismic data;
4. explicit restricted or credentialed exclusions;
5. connection, fair-use, and polling limits;
6. authentication or cookie requirements for metadata/INFO access;
7. attribution and terms references;
8. material contradictions with the frozen version-2 evidence; and
9. whether these facts are sufficient to draft a later exact provider
   registration.

Paraphrase bounded facts and retain exact identifiers, hosts, ports, selectors,
and URLs only where needed for a later wire contract. Do not retain the page or
copy extended prose.

## Verdict and result rules

The executor verdict is `pass` only when the one exact response and cleanup
obey every registered invariant. The clarification verdict is:

- `ready_for_future_provider_registration` only when an exact current public
  endpoint, compatible protocol, open-permanent-network selector, access
  boundary, and operational limits are unambiguous;
- `insufficient_evidence` when the page completes but any required fact is
  absent, conflicting, or too broad; or
- `externally_blocked` when access policy or an external clarification is
  required before the facts can be established safely.

Readiness authorizes only drafting and gating a separate registration. It does
not authorize provider contact. Every qualification field remains false.

The machine result uses schema
`eew.france-seedlink-documentation-observation/1`, is written create-new, read
back strictly, and hashed. The human report states the exact result hash and
claim limits. No favorable rerun may replace a failure.

## Retention, cleanup, and stop rules

After bounded review, enumerate the exact temporary directory, record file and
byte counts, delete it by literal path, and verify it absent. Retain no raw or
decoded page, header, cookie value/attribute, certificate, resolved address,
credential, or provider-derived data.

Stop and preserve explicit negative evidence for an unregistered URL, redirect
or `Location`, retry, alternate address, authentication/proxy/access-control
signal, required state, provider-data response, disallowed encoding, exceeded
bound, incomplete transfer, cleanup failure, or result-validation failure.

Before any later provider observation, require a new exact registration,
current source review, deterministic local fixture, failure-mode tests, strict
reader, fuzz-smoke evidence, and a full clean committed repository gate. No
scientific stage may be inferred from this protocol.
