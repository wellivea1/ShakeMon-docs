# France SeedLink documentation clarification v2 implementation

## Outcome

The bounded shared Rust HTTPS and documentation-executor implementation passes
at exact clean hardened commit
`f4aaf857e2234b8b6c624aaff6f4f085f99986b5`, after initial implementation
commit `81628484b5cf6e7c1b9ab8267e178ee7a9838a9c`. Live execution remains
**ineligible**: both the compiled registration hash and implementation-
checkpoint constants are empty, so the live command stops before resolver,
socket, TLS-client, or output construction.

Machine evidence:
[`2026-08-13-france-seedlink-documentation-v2-implementation.json`](2026-08-13-france-seedlink-documentation-v2-implementation.json)

This checkpoint made no network, provider, documentation, or waveform request.
It creates no region, provider, access, rights, inventory, latency,
continuity, scientific, warning, or operational claim.

## Implemented boundary

- The caller-neutral synchronous Rustls transport, injected clock, and bounded
  HTTP/1.1 parser now live directly under `provider_audit`; inventory retains a
  compatibility re-export and its historical result validation. Shared
  transport validation no longer depends on an inventory candidate or error
  type.
- The request has exact host, URL, origin-form target, and headers. The
  transport uses platform trust and hostname verification, TLS 1.2/1.3,
  HTTP/1.1-only ALPN, one DNS query, the resolver's first unique address, one
  connection, no alternate-address fallback, and monotonic phase deadlines.
- The response parser accepts bounded content-length, chunked, and close-
  delimited bodies and extracts only validated `Set-Cookie` names. Values and
  attributes never enter a persisted structure.
- The France documentation caller permits only one future exact public-page
  GET. Redirects, `Location`, authentication/proxy challenges, protocol
  upgrades, non-200 status, non-document media, compression, malformed
  cookies, empty/truncated/oversized bodies, and transport failures are
  explicit failures with zero retry.
- Temporary evidence is create-new under an exact `target/` descendant,
  strictly read back, and consists only of `body.bin` plus redacted
  `transport.json`. It excludes raw headers, cookie values/attributes,
  certificates, resolved address values, credentials, and provider data.
- The exact attempt directory is reserved after frozen request validation but
  before transport execution. A crash or storage failure therefore leaves an
  explicit incomplete path that blocks reuse rather than an apparently unused
  authority.
- Passing and failed temporary states are independently validated. Partial
  DNS/connect/TLS failure evidence can be preserved without being mistaken for
  a complete authenticated HTTP exchange. Phase evidence must be gap-free,
  serial, and inside the enclosing monotonic attempt span.

No dependency or lockfile changed. The implementation reuses the dependencies
already reviewed for ADR-0008.

## Fixture evidence

The actual fixture command passed:

```text
cargo xtask provider-audit france-doc-clarification-v2-fixture --temporary-output target/france-doc-v2-fixture-evidence
```

- Project-authored fixture body: 285 bytes; SHA-256
  `98b57905c052408cc1e7d15c386c830dbaac2dbf0c0e3ec45b5e6c0638762c84`
- Strict temporary JSON: 3,241 bytes; SHA-256
  `05c99694d21e5119143f9a4d07bd45bfd63f74deace09f4574c8d7ea9a9c5298`
- Exact request SHA-256:
  `bcab2c55c7000e04d03264d2f0ac3d192fed91843baf53ee6b1f1be4ac20c407`
- Persisted synthetic cookie names: `language`, `session-token`
- Persisted cookie values or attributes: none
- Qualification fields: all false
- Exact temporary path: hash-inspected, removed, and verified absent

The committed fixture is marked binary in `.gitattributes` so Git cannot alter
its exact bytes through platform line-ending conversion.

## Tests and failure coverage

The focused documentation suite passes 12/12. The shared transport suite passes
6/6. The exact clean aggregate passes 154/154 nextest tests with zero skipped.
Coverage includes:

- exact request bytes and absence of cookie, authorization, proxy-
  authorization, and referrer state;
- content-length, chunked, and connection-close body routing;
- cookie-name-only parsing plus malformed-cookie rejection;
- redirect, authentication challenge, protocol upgrade, status, media type,
  content encoding, and empty-body policy failures;
- truncated and oversized response rejection;
- one resolver call, first-address-only connection, connected-peer equality,
  deadline exhaustion, DNS timeout, connector timeout, plaintext rejection,
  and certificate hostname/validity/trust rejection;
- strict temporary schema, pre-request attempt reservation, complete and
  incomplete create-new refusal, byte/hash read-back, partial failure
  persistence, serial phase bounds, injected registration-window checks, and
  dirty-worktree detection; and
- all historical inventory fixtures, registration readers, and result readers.

The first aggregate after physically moving the parser found a stale fuzz-
target path and failed. The harness was corrected to include the shared parser,
then the complete gate passed before and after commit. The failed run is not
represented as passing evidence.

The first focused run after adding enclosing phase bounds also failed because
its synthetic DNS phase still used pre-span timestamps. The test evidence was
corrected to lie inside the injected attempt span before the 12-test and full-
gate passes; that failure likewise is not represented as a pass.

## Quality gates actually run

| Command | Outcome | Observed detail |
| --- | --- | --- |
| `cargo test -p xtask provider_audit::documentation::tests` | pass | 12/12 passed. |
| `cargo test -p xtask provider_audit::https::tests` | pass | 6/6 passed. |
| fixture command above | pass | Exact body and strict JSON read-back; temporary output removed. |
| `cargo xtask ci` before commit | pass | Final implementation shape passed all configured local gates. |
| `cargo xtask ci` at clean commit `f4aaf857...` | pass | 154/154 tests, doctests, Rustdoc, dependency/advisory/license/source checks, 14,181-case fuzz smoke, spelling, workflow lint, and TOML formatting passed. |
| Hosted Linux/macOS/Windows CI | not run/observed | Workflow remains committed and locally linted; no remote is configured. |
| Live France documentation retrieval | not run | Deliberately blocked pending a separately frozen registration and clean evidence checkpoint. |

## Platform limits and residual risks

- Platform trust roots, DNS order, TLS service behavior, and filesystem
  durability differ by host and filesystem; no identical power-loss guarantee
  is claimed.
- DNS resolution uses a bounded helper thread. A timed-out platform resolver
  may finish later, but its bounded channel result is discarded and no socket
  is constructed from it.
- The local generated-CA tests ran on Windows. Hosted Linux/macOS/Windows
  evidence remains unobserved.
- The official page may omit an exact public endpoint or selector. Even a
  successful documentation result cannot establish provider qualification,
  capture rights, live inventory, performance, or scientific readiness.

## Next bounded action

Commit this exact implementation evidence and pass `cargo xtask ci` from the
clean evidence checkpoint. Then freeze a new, expiring, one-request version-2
registration referencing implementation commit `f4aaf857...`, compile its
exact hash and evidence checkpoint into the executor, and pass the clean gate
again before one documentation request. Do not contact a provider endpoint,
follow a discovered link, request a waveform, select a region, activate
Iteration 0.5, or begin scientific processing.
