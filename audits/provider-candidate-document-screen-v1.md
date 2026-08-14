# Provider candidate documentation screen v1

## Purpose and claim boundary

This protocol implements ADR-0015's one bounded documentation-only screen. It
compares three serious region/provider pairs before any new station,
availability, SeedLink, waveform, or catalog service endpoint is contacted:

- metropolitan France through Epos-France;
- Switzerland through the Swiss Seismological Service and ORFEUS; and
- southern California through SCEDC and EarthScope.

The screen may identify at most one candidate that is documented well enough
to justify a later, separately registered metadata/transport observation. It
cannot select a region, qualify a provider, establish live inventory, establish
latency or continuity, authorize waveform retention, or activate Iteration
0.5. Every scientific, warning, public-candidate, and operational qualification
field remains false regardless of the result.

Search-engine discovery and human-readable opens of official pages occurred
before registration solely to choose a bounded source set. No provider data
endpoint was contacted, no response body was retained, and those discovery
views are not byte-level evidence. The machine registration freezes the only
retrievals that may produce byte hashes for this screen.

## Frozen inputs

The authoritative registration is
[`2026-08-13-provider-candidate-document-screen-registration-v1.json`](2026-08-13-provider-candidate-document-screen-registration-v1.json).
It fixes:

- the three candidate identities and exact official HTTPS documentation URLs;
- one GET per source with zero retries and no unregistered fallback;
- response, time, byte, redirect, credential, proxy, and retention bounds;
- the field-level evidence dispositions and permitted verdict vocabulary;
- create-new internal result paths; and
- the rule that no downloaded body enters Git or remains after manual review.

The registration is immutable after commit. A typo, redirect, source failure,
or materially changed document is evidence; it is not permission to vary a URL
or retry. A successor registration is required for any changed source set.

## Retrieval boundary

Each exact documentation URL may be retrieved once using HTTPS GET with the
registered user agent, `Accept-Encoding: identity`, no cookies, no
authentication, no proxy, no redirect, and no retry. Each response is capped at
2 MiB and the aggregate is capped at 32 MiB. Retrievals are independent: one
source failure does not suppress the other registered sources, but it leaves
the affected field unknown unless another registered source directly supports
it.

Downloaded bodies exist only in a new directory under `target/` long enough to
calculate byte length and SHA-256 and to perform manual review. The final
machine record retains only response metadata, the hash, bounded review text,
and the reviewed field dispositions. The human report may paraphrase but must
not copy substantial source text. The temporary directory must be enumerated,
deleted by exact literal path, and verified absent. Headers, certificates,
credentials, cookies, and data-service responses are not retained.

The following are documentation pages, not authorized service requests:

- provider and network descriptions;
- terms, attribution, and data-policy pages;
- protocol/service documentation without a query;
- catalog, geodetic, strong-motion, and hazard documentation; and
- documentation-only service roots that render human help text without query
  parameters.

The following remain forbidden:

- FDSN `query`, `extent`, or `availability` calls;
- SeedLink, WebSocket, NTRIP, DART, waveform, station, or catalog data access;
- form submission, generated download links, or API-builder execution;
- credentials, authentication challenges, cookies, or access-control bypass;
- redirects or URLs not frozen in the registration; and
- raw waveform, StationXML, miniSEED, catalog, phase, GNSS, or provider-derived
  payload retention.

## Required review fields

For every candidate, the machine result contains exactly these dispositions:

1. public station-inventory path;
2. separately documented real-time transport path;
3. plausible broadband or high-rate coverage;
4. plausible strong-motion coverage;
5. public access;
6. attribution;
7. local raw-byte retention;
8. redistribution;
9. catalog and phase reference data;
10. instrumental ground-motion truth;
11. GNSS support;
12. regional-hazard evidence; and
13. compatibility with a bounded, no-credential future observation.

Each disposition uses one of `documented`, `partially_documented`, `unknown`,
or `blocked`, cites only registered source identifiers, and states a bounded
rationale. `documented` means only that the cited current official page makes
the narrow statement; it is not measured evidence.

## Verdict rules

A candidate may be `eligible_for_future_registration` only when official
documentation identifies both a public station-inventory path and a separate
public real-time transport path, plausibly covers broadband/high-rate and
strong-motion instruments, and permits a bounded no-credential observation.
Unknown retention or redistribution terms must remain explicit and prevent any
capture authorization, but they do not prevent a metadata-only registration.

Use `insufficient_evidence` when documentation leaves a required technical or
rights field unresolved but a named external clarification could change the
result. Use `externally_blocked` only when an external policy, credential,
provider clarification, or absent public path prevents any safe next
observation. At most one candidate can be marked
`registration_candidate=true`; the choice is a documentation-screen priority,
not a region selection.

The overall screen verdict is:

- `one_candidate_eligible_for_future_registration` when exactly one candidate
  is marked for a later registration;
- `insufficient_evidence` when no candidate is selected but at least one could
  progress after named documentation or provider clarification; or
- `externally_blocked` only when all candidates have named external blockers.

## Verification and stop rules

Before retrieval, require the exact clean registration commit and an absent
create-new result path. After review, validate JSON parsing, schema identifiers,
the exact candidate/source inventory, SHA-256 syntax, byte bounds, verdict
vocabulary, source-reference closure, at-most-one selection, false
qualification fields, and `body_retained=false` for every source. Hash the
machine result and record its exact clean commit and `cargo xtask ci` outcome in
the human report.

Stop and preserve a failure when any URL redirects, authentication or cookies
are requested, content exceeds a bound, the body resembles provider data
rather than documentation, a source is fetched twice, output already exists,
the worktree is dirty at execution, or manual review would require retaining
restricted content. Do not replace a failed result or mutate the registration.
