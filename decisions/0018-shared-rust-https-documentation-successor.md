# ADR-0018 - Shared Rust HTTPS documentation successor

- Status: accepted
- Date: 2026-08-13
- Decision owners: project maintainer
- Related iteration/gates/risks: Iteration 0 first-region audit; DP-1; R1, R2,
  R6, R7, R12, R15, R16; OQ10; cross-platform executor integrity
- Supersedes: ADR-0017's allowance to use a corrected native curl invocation
  for a successor; ADR-0017's two-stage documentation/provider boundary and all
  version-1 evidence remain in force

## Context

France SeedLink documentation clarification v1 made its one registered request.
The exact official URL returned verified HTTPS and HTTP 200 headers, but Windows
PowerShell dropped the empty native argument supplied after curl `--proxy`.
That shifted curl's option binding, prevented proof of the registered
first-address pin and body-file routing, and produced an append-only failed
result. No provider endpoint was contacted, no page content was used, temporary
material was deleted, and the request authority is consumed.

Offline reproduction confirms the local mechanism: the empty array element is
not passed to the native process, while `--proxy=` is preserved. This is not a
cybersecurity restriction or provider rejection. A successor must correct a
cross-platform executor defect without reinterpreting or rerunning the version-1
command.

The repository already contains the direct Rustls HTTPS transport accepted by
ADR-0008. It uses platform trust and hostname verification, TLS 1.2/1.3,
HTTP/1.1-only ALPN, explicit bounded DNS, first-address-only connection, direct
sockets that do not read proxy variables, exact request encoding, monotonic
deadlines, bounded HTTP framing, no retry/redirect/pooling, and generated-CA
loopback tests. Its HTTP parser is already fuzzed and supports bounded
content-length, chunked, and close-delimited bodies. It is currently nested
inside the inventory-comparison module and its request/evidence types are tied
to that caller.

## Decision drivers

- Scientific effect: retrieve one official human-facing page only; do not
  contact SeedLink, acquire waveforms, or begin scientific processing.
- Critical-path latency: remain a synchronous opt-in `xtask` command outside
  the daemon, Tokio, and every production critical path.
- Reliability/failure containment: prove the actual request bytes, resolver
  count, selected peer, response framing, and body routing in Rust without
  shell/native argument interpretation.
- Determinism/replay: reuse injected clock/resolver/connector seams and local
  generated-CA fixtures; freeze a distinct version-2 registration and result.
- Licensing/data/patent/FTO: add no dependency; preserve the previously reviewed
  Rustls/platform-verifier/httparse license and trust boundary.
- Security/privacy: no proxy environment, credential, cookie jar, redirect,
  retry, compression, certificate bytes, raw header persistence, or follow-up
  URL; retain only cookie names.
- Operational cost and staffing: one narrow shared transport seam and one
  documentation command, not a generic crawler or provider framework.
- Migration/compatibility: inventory observations versions 1-4 and clarification
  version 1 remain byte-immutable and readable.

## Options considered

### Use curl again with `--proxy=`

The equals form fixes the diagnosed empty-argument shift, but the audit would
still depend on shell/native argument encoding and external curl behavior that
ADR-0008 deliberately rejected for exact transport evidence. A fake-process
test could verify the vector but not curl's internal resolver, peer, TLS, and
body-routing evidence uniformly. Rejected for the successor.

### Treat version 1 as sufficient because HTTP 200 was observed

The body was not available for registered review, the cookie could not be
classified, and the first-address pin was not proven. Promoting headers to page
content would violate the registration. Rejected.

### Retry version 1 unchanged

Its authority is consumed and its executor defect is frozen evidence. Rejected.

### Add Reqwest or another general client

This would add dependencies and implicit runtime, pooling, redirect, DNS, and
proxy behavior while duplicating a reviewed direct transport already in the
workspace. Rejected.

### Copy the Rustls transport into a documentation module

This would make two security-critical implementations drift. Rejected.

### Extract the existing bounded Rust transport and add a narrow caller

Move only the caller-neutral request, transport, evidence, and response seams
to a shared provider-audit module; preserve inventory-specific validation above
it; extend the parser to retain validated cookie names but never values; and add
one documentation-specific fixture/live command. Selected.

## Decision

### Shared transport boundary

Refactor the ADR-0008 implementation into a provider-audit-internal shared
module. The shared API remains crate-private and synchronous. It accepts one
validated request containing only:

- exact HTTPS host, full URL, and origin-form target;
- user agent, accept, and identity-encoding headers;
- header/body and field limits; and
- connect, stall, operation, and total monotonic deadlines.

It returns bounded response bytes plus typed transport evidence or a typed
failure. It performs one resolver call, de-duplicates while preserving resolver
order, attempts only the first address, verifies the connected peer, performs
one authenticated TLS connection, sends one exact GET, and closes. It does not
read proxy environment variables or implement fallback, redirect, retry,
cookies, authentication, compression, pooling, or arbitrary headers.

Inventory callers must preserve their existing exact request and observation
behavior. Refactoring cannot change any released schema, frozen constant,
result reader, request hash, fixture result, or validation verdict.

### Cookie-name parsing

The bounded HTTP parser may expose validated `Set-Cookie` names in response
order while retaining its existing `set_cookie_present` signal. It must:

- accept multiple `Set-Cookie` header fields without treating them as a
  duplicate singleton;
- extract only the token before the first `=`;
- reject missing, empty, non-ASCII, control-bearing, separator-bearing, or
  otherwise invalid cookie names;
- retain no value or attribute; and
- keep inventory validation fail-closed on any nonempty cookie-name list.

Property/fuzz entry points remain bounded and panic-free.

### Documentation executor

Add a narrow `xtask provider-audit france-doc-clarification-v2` command with
exact `--registration` and `--temporary-output` arguments. It accepts only the
future frozen version-2 registration and exact create-new directory under
`target/`.

Before resolver construction it validates registration path/hash/schema,
decision and predecessor identities, expiry, clean committed worktree, exact
output absence, exact HTTPS host/target, one execution, zero provider endpoint
authority, and all qualification fields false.

The live command uses the shared Rust transport with:

- host `seismology.epos-france.fr`, port 443, and target
  `/real-time-seedlink/`;
- TLS 1.2/1.3, HTTP/1.1, platform trust and hostname verification;
- `eew-iteration0-france-seedlink-doc/2.0`, registered HTML/plain accept text,
  `Accept-Encoding: identity`, and `Connection: close`;
- one resolver call, first address only, one connection, zero retry/redirect;
- 10-second connect and stall limits, 30-second operation/total limit;
- 64 KiB/64-field headers and a 2 MiB identity body;
- status 200 and exact final identity only; and
- no provider endpoint, follow-up URL, cookie transmission, credential, proxy,
  authentication, or response decompression.

On a syntactically complete response, the command creates an exact temporary
directory containing:

1. `body.bin`, the bounded identity response body; and
2. `transport.json`, a strict temporary schema containing request identity,
   UTC/monotonic phase evidence, resolver/address/connection counts, TLS
   protocol/cipher and leaf-certificate hash, HTTP status/framing/media type,
   byte/hash values, cookie names only, forbidden-header signals, zero
   retry/redirect/proxy/provider-request evidence, and retention flags.

It never writes raw response headers, cookie values/attributes, certificates,
credentials, or provider data. The selected/resolved address values may be used
in memory to prove peer equality but are omitted from the temporary and final
documentation records; only counts and equality booleans persist.

The command validates both temporary artifacts immediately after create-new
write. A bounded human review then extracts only the ADR-0017 registered facts,
writes a separate append-only final result/report, and deletes the temporary
directory by exact verified path. The final result remains all-false for
qualification even if ready for a later provider registration.

### Fixture and eligibility gates

Before a live version-2 registration can be eligible, tests must prove:

1. exact GET bytes and absence of cookie/auth/proxy/follow-up headers;
2. one resolver call, first-address-only connection, and connected-peer match;
3. body routing for content-length, chunked, and close-delimited responses;
4. cookie-name extraction without values;
5. explicit redirect, location, auth challenge, upgrade, encoding, malformed
   cookie, oversized/truncated body, timeout, alternate-address, duplicate
   output, dirty-worktree, expired-registration, and historical-reader failures;
6. temporary schema strict read-back and create-new behavior;
7. existing inventory fixtures/readers remain byte- and verdict-compatible;
8. stable HTTP fuzz smoke and full `cargo xtask ci` pass from a clean committed
   implementation checkpoint.

Only after that checkpoint may a new exact version-2 registration be committed
and clean-gated. Its one request is a new authority under the changed Rust
transport contract, not a retry or reinterpretation of the consumed v1 command.

### Intentionally deferred

This decision does not authorize the documentation request itself, SeedLink or
FDSN contact, waveform access, raw capture, recurring polling, credentials,
restricted networks, GNSS, provider adapters, region selection, Iteration 0.5,
scientific processing, alerting, or public distribution.

## Consequences

### Positive

- Eliminates shell/native argument shifting from this evidence path.
- Reuses one already reviewed transport and framing implementation across two
  narrow audit callers.
- Adds direct deterministic proof of response-body routing and cookie-name-only
  handling.
- Adds no dependency or production-daemon surface.

### Negative

- The transport types must be carefully untangled from inventory-specific
  structures without changing historical behavior.
- The project continues to own bounded HTTP/1.1 framing and direct TLS code.
- Manual bounded page review remains necessary before a final clarification
  verdict can be written.

### Unknown/residual risk

- Platform roots, DNS order, and the official page can change after fixture
  validation.
- The page may still omit an exact endpoint or open-network selector.
- A shared-transport refactor could accidentally alter inventory behavior; the
  preserved fixtures and readers are mandatory regression gates.
- Third-party TLS/native verifier internals remain outside the project's own
  unsafe-code prohibition.

## Validation and rollback

- Registered gate: shared-transport unit and generated-CA tests; exact
  documentation fixture; strict temporary reader; historical inventory
  fixtures/readers; stable fuzz smoke; dependency policy; full clean
  `cargo xtask ci`.
- Success criterion: the documentation fixture proves exact one-shot direct
  transport, body routing, cookie-name-only evidence, bounded failure behavior,
  create-new output, and no change to historical inventory results.
- Failure/rollback trigger: hidden proxy/retry/fallback, request drift, address
  mismatch, body/header/cookie leakage, historical result change, unbounded
  input, output replacement, or platform-specific shell dependency. Revert the
  successor implementation, retain ADR and negative evidence, and do not
  register live execution.
- Compatibility plan: preserve clarification v1 and every inventory schema and
  artifact unchanged. Version 2 uses distinct protocol, registration,
  temporary, fixture, observation, and report identifiers.

## Provenance

- [`0008-inventory-comparison-https-transport.md`](0008-inventory-comparison-https-transport.md)
- [`0017-france-seedlink-documentation-first-preflight.md`](0017-france-seedlink-documentation-first-preflight.md)
- [`../evidence/reports/2026-08-13-france-seedlink-documentation-clarification-v1.json`](../evidence/reports/2026-08-13-france-seedlink-documentation-clarification-v1.json),
  SHA-256 `daf99254eeac10f9adfcbd83cc6567afd67595a0e5c8da016a572e7f24eac5e1`
- [`../evidence/reports/2026-08-13-france-seedlink-documentation-clarification-v1.md`](../evidence/reports/2026-08-13-france-seedlink-documentation-clarification-v1.md)
- [`../planning/03-iterative-build-plan.md`](../planning/03-iterative-build-plan.md)
- [`../planning/06-risks-and-open-questions.md`](../planning/06-risks-and-open-questions.md)
