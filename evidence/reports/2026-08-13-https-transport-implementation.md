# ADR-0008 HTTPS transport implementation evidence

- Date: 2026-08-13
- Release stage: R0 - offline research
- Evidence class: registered synthetic/fault-injection and component evidence
- Verdict: component gates pass; final aggregate rerun is environment-blocked;
  provider execution not run

## Bounded result

The single-purpose version-2 GeoNet `NZ` versus GEOFON `CX` metadata executor
now has a synchronous direct HTTPS implementation. It uses Rustls 0.23.42 with
Ring, `rustls-platform-verifier` 0.7.0, and `httparse` 1.10.1. The command is
outside Tokio and the daemon. It performs one DNS operation, records resolver
order, selects only the first HTTPS address, opens at most one connection, and
offers only HTTP/1.1 over TLS 1.2/1.3. It does not read ambient proxy settings or
implement retry, redirect, auth, cookies, decompression, pooling, connection
reuse, key logging, or plaintext fallback.

HTTP response headers are capped at 65,536 bytes and 64 fields. Exact
Content-Length, bounded chunked, and connection-close bodies are accepted up to
8 MiB per candidate and 16 MiB total. Ambiguous or duplicate framing,
unsupported transfer coding, trailers, truncation, excess size, read timeout,
redirect/location, authentication challenge, cookie, upgrade, non-identity
encoding, wrong media type, and unregistered status fail explicitly. Original
body and certificate bytes are not persisted; hashes and normalized metadata
are the only retained forms authorized by the registration.

Every application-layer HTTP byte returned to the response reader is counted
even when framing or policy validation fails. The strict observation reader
derives `provider_bytes_received` from that counter and rejects a contradictory
summary. It also revalidates canonical timestamps, durations, row order and
identity, station/family summaries, HTTP framing and policy flags, and terminal
failure structure before an append-only result can be accepted.

No registered provider host was resolved or contacted during this milestone.
All TLS traffic was loopback with generated test identities; all parser/failure
tests and fuzzing were synthetic and network-free. This result does not select a
region, establish provider permission or waveform rights, prove availability or
latency, authorize raw capture, or provide scientific/alert capability.

## Local TLS and failure evidence

Generated-CA loopback tests cover:

- exact request bytes and permitted headers over authenticated TLS;
- TLS 1.3 and HTTP/1.1 ALPN evidence plus leaf-certificate SHA-256;
- wrong hostname, expired, not-yet-valid, and untrusted certificate failures;
- plaintext HTTP rejection without fallback;
- one resolver call, one address/connection attempt, and no second-address
  fallback;
- DNS, connect, candidate/total deadline, and first-failure stop behavior;
- deterministic serial two-candidate results using an injected manual clock;
- truncated HTTP failure evidence retaining an exact nonzero byte-receipt fact;
- redirect, auth challenge, cookie, compression, media-type, and status
  rejection without a second request.

Tests use no wall-clock sleeps or external services. The exact source-review
reader is strict, ordered, size bounded, and rejects inconsistent change flags
or any material-change verdict.

## Parser fuzz evidence

The new `http_response` target shares the production bounded HTTP/1.1 source.
Its reviewed corpus contains ten project-authored files, 651 encoded bytes, and
has SHA-256
`0f921b019d2676072527846b385292fb09cd1a81c6ba516bdf941992c2840534`.
Stable smoke schema `eew.fuzz-smoke/4` passes five targets with 50 files, 10,804
bytes, 11,894 deterministic cases, and aggregate SHA-256
`37e3cae1da98bc413807d8815898ac7ada0f8bdfd77045ac4601909abec1c260`.

The pinned Windows x86-64 AddressSanitizer command completed 100,000 executions
in one second with final coverage 619, feature count 1,366, peak reported RSS
201 MiB, and no crash, hang, timeout, or failure artifact. It ran against a
disposable corpus copy. LibFuzzer reported a final 311-input/23-KiB internal
corpus while 313 files were present at inspection; this diagnostic difference
is retained. All 303 generated files and the empty artifact directory were
removed with the verified temporary root. The ten committed seeds were never
mutated.

## Dependency and provenance evidence

Exact direct requirements introduced for ADR-0008 are:

| Dependency | Scope | Reason |
|---|---|---|
| Rustls 0.23.42 | `xtask` runtime | TLS protocol/cipher/certificate evidence and authenticated connection |
| Rustls platform verifier 0.7.0 | `xtask` runtime | Operating-system trust policy and hostname verification |
| httparse 1.10.1 | `xtask` and fuzz runtime | Bounded HTTP/1.1 header/chunk-size parsing |
| rcgen 0.14.8 | `xtask` tests only | Generated local CA and adversarial certificate cases |

Root and fuzz `cargo deny` graphs pass advisories, bans, licenses, and trusted
sources. ISC and BSD-3-Clause were added as explicit permissive dependency
allowances after the gate identified Ring/WebPKI/`untrusted`/`subtle`; this does
not choose a repository license. Duplicate-version warnings remain visible.

The adjacent superseding machine provenance observation is
[`2026-08-13-https-transport-provenance.json`](2026-08-13-https-transport-provenance.json):
schema `eew.provenance-inventory/1`, 195 total records including 174 locked Cargo
packages, 420,710 bytes, SHA-256
`d4628118a6921f47ed623553fec9a3ea9b434554618e2095a8c2f9404c80cdfd`.
It remains an R0 inventory, not an SBOM, legal opinion, notice bundle, or project
license selection.

## Commands and gate outcomes

Commands actually run include:

```text
cargo check -p xtask --all-targets --all-features
cargo test -p xtask provider_audit::inventory_compare::live --no-fail-fast
cargo clippy -p xtask --all-targets --all-features -- -D warnings
cargo test -p xtask --no-fail-fast
cargo check --manifest-path fuzz/Cargo.toml --all-targets --offline
cargo xtask fuzz smoke
cargo xtask ci
cargo xtask deny
cargo +nightly-2026-08-11 fuzz run http_response <disposable-corpus> -- -runs=100000 -max_len=262144 -timeout=5 -rss_limit_mb=1024 -artifact_prefix=<disposable-artifacts>
cargo xtask provenance --output internal/evidence/reports/2026-08-13-https-transport-provenance.json
cargo llvm-cov nextest --workspace --all-features --profile ci --lcov --output-path target/coverage/https-transport.lcov
git diff --check
typos --format brief
```

Observed outcomes:

| Gate | Outcome | Evidence |
|---|---|---|
| Root/fuzz format, check, Clippy | pass | Warnings denied; all targets/features compile. |
| Local transport/failure tests | pass | Twelve focused live/TLS tests. |
| Workspace nextest | pass | 117/117 tests. |
| Doctest/Rustdoc | pass | One compile-fail doctest; warnings denied. |
| Root/fuzz dependency policy | pass | Advisories, bans, licenses, and sources pass after explicit ISC/BSD review. |
| Stable fuzz smoke | pass | 50 files and 11,894 cases with exact aggregate hash. |
| HTTP AddressSanitizer | pass | 100,000 executions; no failure artifact. |
| Diagnostic LLVM coverage | pass | 117/117 tests; ignored 404,857-byte LCOV SHA-256 `26bf3b4893f2f4c282079520c3d07db1930cb84b969945a384cb0f4d873530d7`. |
| Spelling/workflow/TOML lint | pass as individual gates | `typos`, `actionlint`, and `taplo format --check --diff` all pass. |
| `cargo xtask ci` aggregate | blocked by execution environment | Formatting, root/fuzz all-target checks and Clippy, 117/117 nextest, doctest, and warning-denied Rustdoc passed. The managed sandbox then made Cargo's advisory-database lock read-only. The required escalated rerun was refused because the Codex account reached its execution-credit limit. |
| Linux/macOS/Windows hosted CI | not run/observed | Workflow is configured; this checkout has no observed remote result. |
| Live comparison/provider bytes | not run | Deliberately pending clean commit and official-source recheck. |

An earlier aggregate `cargo xtask ci` reached `cargo deny` after all compile,
test, doctest, and Rustdoc gates passed, but the sandbox could not download
target-specific metadata. The exact escalated deny gate then found the missing
ISC/BSD allowlist entries. The policy and ADR were corrected and both current
dependency graphs passed. The final aggregate rerun again passed every gate
through Rustdoc, then stopped only because the managed sandbox made the advisory
lock read-only; the requested escalated rerun was rejected at the Codex account
execution-credit boundary. This is not a dependency-policy failure, but the
aggregate gate has not produced a zero exit and live eligibility is therefore
withheld.

## Platform limitations and residual risks

- Windows and macOS use the platform verifier's operating-system trust
  decisions; Linux uses discovered system roots with WebPKI. Revocation and
  trust-store behavior are not identical across platforms.
- The platform resolver exposes no DNSSEC evidence. A timed-out resolver helper
  may finish after its result is discarded, but it cannot open a socket.
- Atomic source/result create-new semantics are filesystem dependent; no raw
  HTTP body is written through this transport.
- The first-address-only policy can fail where a general browser succeeds; that
  is deliberate negative evidence, not permission to retry.
- Local fuzzing and generated-CA tests do not prove vulnerability absence or
  replace independent review. Remote Linux sanitizer and supported-OS CI results
  remain unobserved.
- Provider/network retention and redistribution rights, CX formal rights,
  project licensing, public-history provenance, operator ownership, and region
  selection remain unresolved.

## Next bounded action

The implementation and this evidence are committed at
`3dd8e87504214c2c7d80e1ddf87f6bb2441593d8`. Pass `cargo xtask ci` from the clean
current checkpoint once Cargo advisory-lock access is available.
Immediately before any provider contact, retrieve and hash the eight exact
registered official sources into the fixed strict source-review record. Stop for
any material endpoint, access, terms, rights, selector, limit, or retention
change. Only if the review passes may the exact two serial metadata GETs execute
once into the fixed create-new result. Do not retry, widen, request waveform,
authorize Iteration 0.5, select a region from metadata alone, or begin scientific
processing.
