# France SeedLink documentation clarification v2

## Purpose and claim boundary

This protocol implements ADR-0018 and permits exactly one bounded HTTPS GET of
the current official human-facing page:

`https://seismology.epos-france.fr/real-time-seedlink/`

The retrieval may establish whether the page itself states enough exact facts
to draft a separate metadata-only SeedLink registration. It does not select a
region, qualify a provider, contact a provider endpoint, establish inventory,
authorize capture, measure latency or continuity, or make a scientific,
warning, public-candidate, or operational claim.

The authoritative machine registration is
[`2026-08-13-france-seedlink-documentation-clarification-registration-v2.json`](2026-08-13-france-seedlink-documentation-clarification-registration-v2.json).
It is 2,977 bytes with SHA-256
`25f588be6ac63a2c07b69bc1ad153dc2545ac5d4faca1dd652b882b7b9a78553`,
compiled into the executor before any live eligibility exists.

## Immutable lineage and implementation evidence

Clarification v1 remains consumed, failed, immutable evidence. It made its one
request but could not prove body routing because of the diagnosed Windows
PowerShell native-argument shift. It was neither a provider rejection nor a
cybersecurity restriction, and this version does not reinterpret or rerun that
command.

The version-2 request is a new authority under ADR-0018's direct Rustls
transport. Its registration binds:

- decision commit `c013e4089aca36b28997c8e682993c76aca6692e`;
- hardened implementation commit
  `f4aaf857e2234b8b6c624aaff6f4f085f99986b5`;
- implementation-evidence checkpoint
  `15c4e449917a2346f6c13e98d12ccd97435df3c2`;
- the exact machine and human implementation-evidence byte counts and hashes;
  and
- v1 result commit `fa6cbe1249d9aaba9be9bbac0c09ad0c47c4c305`
  and SHA-256
  `daf99254eeac10f9adfcbd83cc6567afd67595a0e5c8da016a572e7f24eac5e1`.

The exact clean implementation and evidence checkpoints each passed
`cargo xtask ci` with 154/154 nextest tests and zero skipped. Hosted matrix
evidence remains unobserved.

## Preflight and authority consumption

Before resolver construction, require all of the following:

1. the exact registration path, compiled SHA-256, strict schema, active UTC
   interval, and one-retrieval authority;
2. exact decision, implementation, evidence, and immutable-predecessor
   identities;
3. a clean committed worktree;
4. the exact registered create-new temporary path under `target/`, absent at
   preflight;
5. the exact HTTPS host, URL, and origin-form target;
6. one DNS query, one first-address attempt, one connection, and zero retry,
   redirect, proxy, credential, request-cookie, follow-up, or provider-endpoint
   authority; and
7. every qualification field false.

A mismatch stops before reserving the attempt path and does not consume the
request. After those checks, the executor reserves the exact temporary
directory immediately before transport work. From that reservation onward,
the authority is consumed or uncertain regardless of HTTP outcome, process
interruption, or storage failure. An incomplete directory must never be
treated as unused authority or replaced.

## Exact retrieval contract

Use the shared synchronous Rust transport with:

- platform trust and hostname verification, TLS 1.2/1.3, and HTTP/1.1-only
  ALPN;
- one platform resolver call, resolver-order de-duplication, and only the first
  address attempted;
- verified equality between the selected and connected peer without retaining
  either address value;
- `GET /real-time-seedlink/`, the frozen host, user agent, accept header,
  `Accept-Encoding: identity`, and `Connection: close`;
- 64 KiB and 64-field header bounds, a 2 MiB identity-body bound, 10-second
  connect/read-write limits, and a 30-second monotonic operation limit; and
- no alternate-address fallback, pooling, plaintext fallback, compression,
  arbitrary header, proxy environment, credential, client certificate,
  authorization, request cookie, cookie jar, retry, redirect, or follow-up
  request.

Only HTTP 200 with an HTML or plain-text identity body is acceptable. A
redirect or `Location`, authentication/proxy challenge, protocol upgrade,
non-document content, non-identity encoding, malformed cookie name, framing
ambiguity, truncation, size breach, timeout, or transport failure is explicit
negative evidence. Never retry, follow a discovered link, submit a form, or
contact a host or port named by the page.

## Temporary evidence and cookie boundary

The exact reserved directory may contain only:

1. `body.bin`, the bounded identity body after a complete accepted response;
   and
2. `transport.json`, strict version-2 request, timing, redacted transport,
   HTTP, retention, failure, and all-false qualification evidence.

The executor retains no raw headers, cookie values or attributes, certificate
bytes, resolved address values, credentials, or provider data. It may retain
validated response-cookie names only. A cookie name alone never proves that
state is optional. Bounded review may classify names as ignored
non-access-control state only if the registered page is fully available in the
single direct HTTP 200 response with no login, consent action, challenge,
denial, redirect, unavailable content, or required state. Otherwise the
clarification is insufficient or externally blocked.

## Registered bounded review

Without resolving or following any additional URL, record only facts explicitly
present in the returned page:

1. exact SeedLink service hostname, port, path, or secure URL;
2. stated SeedLink protocol version;
3. exact selector or network identifiers for open permanent seismic data;
4. restricted, temporary, credentialed, GNSS, or other excluded networks;
5. stated connection, polling, and fair-use limits;
6. stated authentication or state requirement for metadata/INFO access;
7. bounded attribution or terms references;
8. material contradictions with the immutable candidate-screen evidence; and
9. whether an exact later provider registration can be drafted without an
   assumption.

Paraphrase bounded prose. Retain exact identifiers, hosts, ports, selectors,
and URLs only where needed for a later wire contract. Do not retain the page or
extended third-party prose in the final record.

## Verdict, cleanup, and stop rules

The executor verdict is `pass` only if the one transport and strict temporary
read-back satisfy the registered invariants. The clarification verdict is:

- `ready_for_future_provider_registration` only when the page unambiguously
  states a current public endpoint, compatible protocol, open-permanent-network
  selector, access boundary, and applicable limits;
- `insufficient_evidence` when the response completes but a required fact is
  absent, ambiguous, or conflicting; or
- `externally_blocked` when external access policy or clarification is needed.

Readiness authorizes drafting only. It does not authorize provider contact.
Every qualification field remains false.

After bounded review, write and strictly validate append-only internal machine
and human results, enumerate the exact temporary directory, record file and
byte counts, delete it by literal verified path, and verify absence. Retain no
raw page, raw header, cookie value/attribute, certificate, resolved address,
credential, or provider-derived data.

Stop after any single attempt. Preserve explicit negative evidence for a
transport/HTTP failure, partial or incomplete output, cleanup failure, or
result-validation failure. A later provider observation requires a different
accepted decision, exact registration, local fixtures, strict reader, failure
tests, and clean committed gate. No scientific stage may be inferred from this
protocol.
