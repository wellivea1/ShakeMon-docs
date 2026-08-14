# Provider candidate documentation screen v2

## Purpose and claim boundary

This protocol implements ADR-0016's successor to the immutable failed
documentation screen v1. It carries forward the one consumed Epos-France page
by exact evidence reference and permits one bounded retrieval of only the 28
official documentation URLs that v1 did not attempt. The three candidates
remain:

- metropolitan France through Epos-France;
- Switzerland through the Swiss Seismological Service and ORFEUS; and
- southern California through SCEDC and EarthScope.

The screen may identify at most one candidate that is documented well enough
to justify a later, separately registered metadata or transport observation.
It cannot select a region, qualify a provider, establish live inventory,
measure latency or continuity, establish raw-capture rights, activate Iteration
0.5, or make a scientific, warning, public-candidate, or operational claim. No
provider data endpoint is authorized.

## Immutable lineage

Version 1 remains a failed, append-only result. Its first request completed at
the exact registered Epos-France portal URL and triggered its frozen global
cookie stop. That request is consumed and must never be retried. Version 2
carries forward only its retained machine evidence:

- source identifier and exact URL;
- HTTP/TLS and monotonic timing metadata;
- body byte count and SHA-256;
- the response cookie name, without value or attributes;
- the bounded manual review and field-level evidence; and
- the fact that no body, header, cookie value, certificate, credential, or
  provider data was retained.

The authoritative v2 registration is
[`2026-08-13-provider-candidate-document-screen-registration-v2.json`](2026-08-13-provider-candidate-document-screen-registration-v2.json).
It hashes and identifies the v1 registration and result, freezes the exact 28
retrieval sources, and uses distinct schema, protocol, registration, temporary,
and result paths. No v1 file may be edited or reinterpreted.

## Retrieval boundary

Each registered retrieval source may be requested at most once using HTTPS GET
with the frozen user agent, `Accept-Encoding: identity`, no request cookie, no
cookie jar, no authentication, no proxy, no redirect, and no retry. Each body
is capped at 2 MiB and all v2 bodies together are capped at 32 MiB. Retrieval is
serial in registration order so every response can be classified before the
next request.

Temporary headers and bodies live only in the exact new directory under
`target/` long enough to hash and review them. The final record retains only
bounded response metadata, hashes, cookie names/classifications, review text,
and field dispositions. It retains no cookie value or attribute, raw header,
certificate, or response body. The temporary directory must be enumerated,
deleted by exact literal path, and verified absent.

The authorized sources are human-facing provider/network descriptions, terms,
protocol help pages without queries, and catalog, geodetic, strong-motion, or
hazard documentation. These remain forbidden:

- FDSN `query`, `extent`, or `availability` calls;
- SeedLink, WebSocket, NTRIP, DART, waveform, StationXML, miniSEED, station,
  catalog, phase, or GNSS data responses;
- form submission, generated download links, API-builder execution, or browser
  interaction;
- credentials, authentication, proxy state, or access-control bypass;
- redirects or any URL not frozen in the registration; and
- retained raw documentation or provider-derived data.

## Response-cookie classification

An unsolicited `Set-Cookie` response may be recorded as
`ignored_non_access_control` only when all ADR-0016 conditions are met:

1. HTTP 200 completed over verified HTTPS at the exact registered URL;
2. no redirect, `Location`, authentication challenge, proxy challenge,
   protocol upgrade, or access-denial status occurred;
3. the expected documentation is directly present without a follow-up request,
   login, form, consent action, or cookie use;
4. no cookie was sent, persisted, stored in a jar, or reused; and
5. bounded review finds no indication that state is required to access or
   continue accessing the content.

Only cookie names may enter the machine result. A cookie name alone cannot
prove harmlessness. Stop all remaining retrievals and preserve a failure for
authentication or proxy challenges; status 401, 403, or 407; redirect or
`Location`; required cookie/session behavior; unavailable-content consent or
cookie walls; credential requests; access-control ambiguity; provider data; or
any other registered global-stop signal. Never bypass, retry, follow, submit,
or vary the request.

## Required review fields

For every candidate, the combined carried-forward and newly retrieved evidence
must produce exactly these dispositions:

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

Each field uses `documented`, `partially_documented`, `unknown`, or `blocked`,
cites only a carried-forward or v2 registered source identifier, and includes a
bounded rationale. A documentation statement is not measured evidence.

## Verdict rules

A candidate may be `eligible_for_future_registration` only when official
documentation identifies a public station-inventory path, a separate public
real-time transport path, plausible broadband/high-rate and strong-motion
coverage, and a bounded no-credential observation. Unknown raw-retention or
redistribution terms remain explicit and prohibit capture authorization, but
do not by themselves prohibit a metadata-only registration.

Use `insufficient_evidence` when a required technical or rights field remains
unresolved but named documentation or provider clarification could change the
result. Use `externally_blocked` only when an external policy, credential,
clarification, or absent public path prevents a safe next observation. At most
one candidate may have `registration_candidate=true`; that is a priority for a
later registration, not a region selection.

The overall verdict is one of:

- `one_candidate_eligible_for_future_registration`;
- `insufficient_evidence`; or
- `externally_blocked` when every candidate has a named external blocker.

## Verification and stop rules

Before retrieval require the exact clean registration commit, an unexpired
registration, a clean worktree, and absent machine, human, and temporary output
paths. Independently validate that the carried-forward v1 source is the only
consumed source, its hashes match, it is absent from retrieval sources, the 28
retrieval URLs exactly equal v1's unattempted set, no URL belongs to a forbidden
endpoint class, and no URL or source identifier is duplicated.

After review validate JSON parsing, exact identifiers and order, all 29 source
slots, attempt counts, SHA-256 syntax, byte/time bounds, cookie classification,
source-reference closure, verdict vocabulary, at-most-one selection, false
qualification fields, and `body_retained=false`/`headers_retained=false` for
every source. Write once, read back, hash the machine result, and report the
exact clean result commit and aggregate gate.

Any registration mismatch, pre-existing output, dirty worktree, retry,
redirect, access-control signal, required state, unregistered URL, provider
data, exceeded bound, or retention failure stops the screen. Preserve the
result and negative evidence; never replace it with a more favorable run.
