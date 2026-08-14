# ADR-0008 - Inventory-comparison HTTPS transport

- Status: accepted
- Date: 2026-08-13
- Decision owners: initial maintainers
- Related iteration/gates/risks: Iteration 0 metadata comparison; R1, R2, R6,
  R7, R12, R15, R16; SEC-001; TM-01, TM-03, TM-13 through TM-15
- Supersedes: no accepted transport decision; it replaces the intentionally
  absent live adapter behind the version-1 fixture boundary

Implementation note (2026-08-13): dependency-policy validation made the
transitive ISC and BSD-3-Clause terms explicit below and in `deny.toml`. This is
a clarification of the accepted permissive-dependency decision, not a project
license selection or transport-design change.

## Context

The deterministic inventory executor needs a narrow HTTPS implementation that
can prove the exact host, resolved addresses, connected peer, negotiated TLS
version, leaf-certificate hash, HTTP framing, byte limits, and no-retry/no-
redirect behavior. It runs only as an explicit synchronous `xtask` command for
two serial GET requests. It is not a reusable provider SDK or daemon component.

The workspace supports Linux, Windows, and macOS, forbids project-authored unsafe
code, has no OpenSSL/native-TLS dependency, and must use the host trust policy
without silently honoring proxy environment variables. Tests must be entirely
local and deterministic except for bounded loopback socket behavior.

## Decision drivers

- Scientific effect: exact metadata bytes reach only the bounded channel-text
  parser; no waveform or scientific interpretation is added.
- Critical-path latency: synchronous blocking I/O is acceptable for an opt-in
  two-request audit and is kept outside Tokio and the production async path.
- Reliability/failure containment: one address attempt, one socket, explicit
  phase/candidate/total deadlines, close after one response, first failure stops.
- Determinism/replay: clock, resolver, connector, TLS configuration, and byte
  reader seams support scripted tests; a generated local CA exercises real TLS.
- Licensing/data/patent/FTO: selected crates use permissive Apache-2.0, MIT,
  ISC, or BSD-3-Clause terms accepted by the dependency policy; this does not
  decide the repository license.
- Security/privacy: full chain/hostname validation, no plaintext fallback,
  proxy, auth, cookie jar, decompression, redirects, retries, pooling, or TLS key
  logging.
- Operational cost and staffing: small synchronous module and one framing fuzz
  target instead of a general HTTP stack/runtime.
- Migration/compatibility: version-1 fixture behavior remains unchanged; live
  transport evidence uses a version-2 result reader.

## Options considered

### Reqwest blocking client with Rustls

Reqwest 0.13 exposes total/read/connect timeouts, `no_proxy`, redirect and retry
controls, remote address, and leaf-certificate evidence. It also brings an
internal async runtime, HTTP/2/pooling machinery, and does not expose the
negotiated TLS protocol through its public TLS evidence type. Exact DNS address
order and connection-attempt accounting would require deeper connector hooks.
It is rejected for this audit, not as a general judgment on Reqwest.

### Native TLS/OpenSSL or libcurl

These follow familiar platform stacks but conflict with the existing dependency
ban, add platform-specific build/runtime behavior, and make the exact no-proxy,
one-connection, certificate-evidence contract harder to prove uniformly. They
are rejected.

### Rustls with bundled Mozilla roots

`webpki-roots` gives a static, reproducible root set but ignores host-local and
enterprise roots and requires the project to ship prompt trust updates. The
registered contract requires platform trust roots, so it is rejected for live
execution. A test-only explicit root store remains appropriate for the local CA.

### Direct Rustls plus platform verifier and bounded HTTP/1.1 framing

Rustls exposes the negotiated protocol and peer certificate chain. The Rustls
platform verifier uses Windows and Apple trust APIs and uses the system CA bundle
with WebPKI on Linux. Direct `std::net` sockets make DNS, peer, timeout, attempt,
and proxy behavior visible. `httparse` safely parses bounded HTTP/1.x headers and
chunk sizes while the project owns a small fail-closed framing state machine.
This is selected.

## Decision

### Dependencies and TLS

- Production audit dependencies are Rustls 0.23.42 with the Ring provider,
  `rustls-platform-verifier` 0.7.0, and `httparse` 1.10.1. `rcgen` 0.14.8 is a
  test-only generated-CA dependency. Cargo.lock and exact direct requirements
  preserve the reviewed versions.
- Ring is Apache-2.0 AND ISC; Rustls WebPKI and `untrusted` are ISC; `subtle` is
  BSD-3-Clause. `deny.toml` names ISC and BSD-3-Clause explicitly rather than
  treating "permissive" as an implicit license rule.
- Live verification uses the platform verifier, SNI, the exact DNS hostname,
  and TLS 1.2 or TLS 1.3 only. Client authentication, early data, resumption,
  key logging, certificate compression, and plaintext fallback are disabled.
- The result records all resolved IPs in resolver order, the selected socket
  address, connected peer, negotiated TLS version/cipher suite, leaf-certificate
  SHA-256, and connection-attempt/success counts. It never records certificate
  bytes.
- Windows/macOS use their OS trust decisions and revocation facilities as
  exposed by the verifier. Linux uses the discovered system CA bundle with
  WebPKI and has no verifier-provided revocation check. Trust-store contents and
  DNS answers are execution-host evidence, not cross-host invariants.

### Network and HTTP behavior

- The implementation is synchronous in `xtask`; it must never run on Tokio's
  executor. Future production network code requires its own async-boundary ADR.
- DNS is explicit and bounded; duplicate addresses are removed without changing
  first-seen order. Only the first address is attempted. There is no fallback,
  Happy Eyeballs race, reconnect, retry, pooling, or connection reuse.
- Proxy and `NO_PROXY` environment variables are not read. The socket connects
  directly to the recorded address while TLS verifies the registered hostname.
- Requests are exact HTTP/1.1 GETs with `Host`, the registered `User-Agent`,
  `Accept: text/plain`, `Accept-Encoding: identity`, and `Connection: close`.
  No authorization, cookie, conditional, range, or referer header exists.
- ALPN offers only `http/1.1`. Redirect statuses or `Location`, authentication
  challenges, `Set-Cookie`, non-identity encoding, unregistered status/media
  type, ambiguous length/transfer framing, and protocol upgrades fail closed.
- Response headers are capped at 65,536 bytes and 64 fields. Bodies are streamed
  into one vector only up to 8 MiB. Exact Content-Length, bounded chunked, and
  close-delimited bodies are supported; malformed/truncated/oversized framing
  fails. Raw body bytes exist only until validation/hash/normalization completes.

### Time and ordering

- Connect and every socket read/write use at most their registered phase timeout
  and the remaining 45-second candidate and 90-second total monotonic budgets.
  DNS, TCP connect, TLS handshake, request write, header read, and body read have
  separate monotonic evidence.
- A system UTC reading is for evidence labels only. Deadline arithmetic uses a
  process-monotonic clock; the two domains are never subtracted.
- Candidate two starts only after candidate one fully validates. Any first
  failure stops candidate two. The observation still writes append-only failure
  evidence and the command exits nonzero.

### Schema and intentionally deferred work

- `eew.region-inventory-comparison-observation/2` adds connected-peer, framing,
  phase, and live-retention evidence. Version 1 remains readable and synthetic-
  only; no in-place migration occurs.
- No general URL client, HTTP/2, compression, proxy, cookie jar, credential
  source, redirect engine, retry policy, daemon integration, provider plugin,
  waveform parsing, scientific worker pool, or production acquisition adapter
  is introduced.

## Consequences

### Positive

- Every allowed connection and retained transport fact is visible and testable.
- The live path cannot inherit ambient proxy, decompression, cookie, redirect,
  retry, or pooling behavior from a general client.
- Platform roots and hostname checks meet the frozen request contract without
  adding OpenSSL to the workspace.

### Negative

- The project owns an HTTP/1.1 body-framing state machine and must fuzz and
  retain it.
- Serial first-address-only connection can fail where a browser succeeds via a
  later address; this is deliberate negative evidence, not a retry trigger.
- Platform trust and revocation behavior differ across supported operating
  systems, so exact success is not guaranteed to be cross-host identical.

### Unknown/residual risk

- OS DNS APIs do not expose authoritative DNSSEC validation through this seam.
- A resolver operation may outlive a local deadline in a detached helper thread;
  its result is discarded and it cannot open a socket or write evidence.
- Third-party crates and platform verifier APIs contain reviewed unsafe/native
  internals outside the workspace's own `unsafe_code = forbid` boundary.
- The project license and complete release notices remain unresolved.

## Validation and rollback

- Registered gate: version-2 registration; unit/property tests; generated local
  CA loopback tests; scripted timeout/DNS/connect tests; HTTP framing fuzz smoke
  and sanitizer target; full `cargo xtask ci` and `cargo deny` on root/fuzz
  graphs.
- Success criterion: authorized exact requests can produce complete evidence;
  every certificate, hostname, plaintext, redirect, retry, auth, cookie,
  compression, framing, size, deadline, and no-clobber fault fails explicitly.
- Failure/rollback trigger: an unavoidable second connection, hidden retry,
  proxy use, unverifiable hostname/certificate, unsupported platform, raw-body
  retention, parser ambiguity, dependency advisory/license failure, or inability
  to preserve version-1 behavior. Remove the live module/dependencies, retain
  the ADR and negative evidence, and keep the fixture executor.
- Compatibility plan: strict schema dispatch preserves all released version-1
  artifacts; version 2 has an independent reader and output lineage.

## Provenance

- [Rustls 0.23.42 documentation](https://docs.rs/crate/rustls/0.23.42)
- [Rustls platform verifier 0.7.0 deployment considerations](https://docs.rs/rustls-platform-verifier/0.7.0/rustls_platform_verifier/)
- [httparse 1.10.1 documentation](https://docs.rs/crate/httparse/1.10.1)
- [Reqwest 0.13.4 client controls](https://docs.rs/reqwest/0.13.4/reqwest/struct.ClientBuilder.html)
- [rcgen 0.14.8 documentation](https://docs.rs/crate/rcgen/0.14.8)
- [`0007-controlled-live-metadata-comparison-authorization.md`](0007-controlled-live-metadata-comparison-authorization.md)
