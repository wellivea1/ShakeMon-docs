# Two-region inventory executor synthetic fixture evidence

- Date: 2026-08-12
- Iteration: 0 - foundations and data audit
- Milestone: strict executor/result-validator boundary for the frozen GeoNet
  `NZ` versus GEOFON `CX` metadata registration
- Evidence class: registered synthetic/fault-injection and component tests only
- Engineering verdict: **pass** for the local synthetic executor/parser/result
  boundary
- Comparison verdict: **insufficient evidence**
- Live execution verdict: **not authorized; stopped before DNS**
- Implementation commit:
  `2ff77002e4e1d49c8200303cec437cd889e8a399`
- Machine observation:
  [`2026-08-12-two-region-inventory-executor-fixture.json`](2026-08-12-two-region-inventory-executor-fixture.json)

## Claim boundary

This report establishes only that the exact frozen registration can be
validated, the live command fails closed, and two project-authored synthetic
FDSN channel-text fixtures pass through the serial executor, strict parser,
versioned observation, source/hash validator, and no-replace writer.

Neither provider inventory URL was contacted. No DNS lookup, TLS handshake,
cookie, credential, waveform request, provider byte, external capture, protected
outcome, or scientific data entered this milestone. The result does not select
a region, establish stream availability or latency, resolve provider rights,
authorize raw capture, satisfy a scientific gate, or provide earthquake warning
capability.

## Frozen inputs and output

The executor accepted only the 9,933-byte registration with SHA-256
`fdbc36c8a1f2c68fb0df3ff9434f934e617ecd43ec4e7587e2dfb64a04e9d103`.
It recomputed the two registered request hashes but did not execute the requests.

The synthetic fixture inputs were:

| Candidate shape | Bytes | SHA-256 |
|---|---:|---|
| GeoNet `NZ` synthetic channel text | 662 | `f6d62e7f48b21a1644bded534c6cbd7e750d8e90287c92665be5ecc047ac6557` |
| GEOFON `CX` synthetic channel text | 672 | `1de5cca6882f3094d80373fc12ebdbecdef0e9fa0ff48e92ff1d499e6213cce3` |

The 11,806-byte machine observation has SHA-256
`64e4718d116c6e7f3a2468019e57d7fb5800a7fc637f7a7cd911f0d72e31d773`.
It records:

- schema `eew.region-inventory-comparison-observation/1`;
- exactly two serial attempts over 10,000,000 injected monotonic nanoseconds;
- eight canonical synthetic rows and 1,334 source bytes;
- exact fixture and normalized-row hashes;
- zero resolved addresses, connections, redirects, retries, credentials, or
  failures;
- null TLS protocol and peer-certificate fields because no TLS occurred;
- `executor_verdict: pass`, `comparison_verdict: insufficient_evidence`, and all
  scientific/public qualification flags false.

The apparent station/family counts are deliberately authored fixture values and
must not be interpreted as GeoNet or GEOFON observations.

## Tests and failure behavior

The workspace increased from 78 to 100 deterministic tests. New unit, property,
and component tests cover:

- exact source identity, numeric text, sensor text, and unknown-unit retention;
- canonical ordering independent of input order;
- malformed UTF-8, header, column count, blank/trailing data, line, response,
  and row bounds;
- wrong network/channel family, invalid/non-finite/ranged numeric fields,
  invalid/non-UTC/reversed/non-overlapping epochs, and duplicate identity/epoch;
- exact serial candidate order, deterministic manual UTC/monotonic timing,
  explicit HTTP 204, and stop-after-first-failure behavior;
- injected transport failure, redirect, retry, authentication challenge,
  cookie, non-identity encoding, wrong media type/status/content length, body on
  204, and candidate deadline overrun;
- unknown, unsupported, incomplete, reordered, count-mismatched, and
  hash-mismatched result data;
- fixture-source mutation, output scoping, and no-replace behavior.

No test sleeps for ordering or uses an external network service.

## Fuzz evidence

Stable smoke schema `eew.fuzz-smoke/3` passed four targets with 40 reviewed
synthetic files, 10,153 encoded bytes, 9,432 deterministic cases, and aggregate
SHA-256
`cc8dc11d26bfe96b66b19c049d6f1edf75a5f2ed487f32b904d51e96a27a789c`.
The new `inventory_text` target contributed 10 files, 1,992 bytes, 2,454 cases,
and corpus SHA-256
`fa0909c87ac8d4dc61c8cfbad4a36adf111f57d1520952ac1209286571e0eaef`.

The pinned Windows x86-64 AddressSanitizer target built with
`nightly-2026-08-11`, cargo-fuzz 0.13.2, and `libfuzzer-sys` 0.4.13. Its first
launch returned `STATUS_DLL_NOT_FOUND` before executing the parser. After the
matching Visual Studio 18 x64 ASan runtime directory was prepended to `PATH`,
the exact command completed 100,000 executions in one second, final coverage
562, feature count 1,128, and maximum reported RSS 143 MiB, with no crash, hang,
timeout, or failure artifact. The runtime-launch failure is not counted as a
parser result.

The campaign generated 186 transient corpus mutations totaling 47,590 bytes.
They were removed after their resolved paths and 40-hex generated names were
validated inside the exact corpus directory. All 10 reviewed seeds remain and
the stable corpus hash is unchanged.

## Commands and gate outcomes

Commands actually run in this milestone include:

```text
cargo test -p xtask --all-features
cargo clippy -p xtask --all-targets --all-features -- -D warnings
cargo fmt --manifest-path fuzz/Cargo.toml -- --check
cargo check --manifest-path fuzz/Cargo.toml --all-targets --locked
cargo clippy --manifest-path fuzz/Cargo.toml --all-targets --locked -- -D warnings
cargo xtask fuzz smoke
cargo xtask provider-audit compare-inventory --registration internal/audits/2026-08-12-two-region-inventory-comparison-registration.json --output internal/evidence/reports/unauthorized-live-observation.json
cargo xtask provider-audit compare-inventory-fixture --registration internal/audits/2026-08-12-two-region-inventory-comparison-registration.json --output internal/evidence/reports/2026-08-12-two-region-inventory-executor-fixture.json
cargo +nightly-2026-08-11 fuzz build inventory_text
cargo +nightly-2026-08-11 fuzz run inventory_text -- -runs=100000 -max_len=262144 -timeout=5 -rss_limit_mb=1024
cargo llvm-cov nextest --workspace --all-features --profile ci --lcov --output-path target/coverage/inventory-comparison-lcov.info
cargo xtask ci
git diff --check
```

The live comparison command exited 1 with the registered not-authorized message
and did not create `unauthorized-live-observation.json`. The fixture command
passed once; its exact second invocation exited 1 rather than replace the
observation.

The first sandboxed `cargo xtask ci` attempt reached `cargo deny` and stopped
because the Cargo advisory-database lock path was read-only. The authorized
rerun passed formatting, workspace/fuzz checks, warning-denied Clippy, all 100
tests, the compile-fail doctest, warning-denied Rustdoc, both dependency-policy
graphs, stable fuzz smoke, spelling, GitHub Actions lint, and TOML validation.
This was an execution-environment lock failure, not a dependency-policy result.

The diagnostic LCOV run passed the same 100 tests. Its ignored 263,953-byte
artifact has SHA-256
`6f26353acf36ecdde174280c4187cefea89bc16726edb3a4196500421c06dac1`.
No coverage percentage is used as scientific evidence.

An exact public export was rehearsed from evidence commit
`e50c0ba75f1c2b6093ddb1abb1871a106e35d796`. The archive contained 101 files,
was 645,120 bytes, and had SHA-256
`292698b693b51ccc4a5c8153fb90e72a01137ab4483f09329119a3879a287f65`.
It exposed exactly one Markdown file (`README.md`) and excluded `AGENTS.md`,
`internal/`, `docs/`, generated-plan, and docs-checker paths. A first run from
the raw extracted archive passed every preceding gate before `actionlint`
refused the absence of Git metadata. After the exact same bytes were committed
into a disposable Git worktree, its status was clean and `cargo xtask ci`
passed all 100 tests and remaining gates. The disposable archive and checkout
were then removed with exact-path and reparse-point guards.

## Dependencies and platform limitations

No HTTP, TLS, DNS, cookie, compression, provider, daemon, message-broker, or
scientific dependency was added. `proptest` became a direct `xtask`
development dependency but was already in the workspace lock graph. The
separate fuzz package now directly pins the existing `time` 0.3.55 parser,
adding its six locked support packages there so the fuzz target compiles the
production UTC parser source. Both `cargo deny` graphs pass; this does not choose
a repository license.

Only local Windows execution is observed. The committed CI matrix includes the
new target on Linux alongside Linux, Windows, and macOS stable tests, but no
remote run is available in this checkout. Windows sanitizer launch requires a
matching ASan runtime DLL on `PATH`. The create-new and `sync_all` evidence
writer cannot claim identical power-loss durability on every filesystem, and a
host failure during a final write can leave a partial file requiring explicit
human handling.

## Remaining blockers and decision

The executor/parser/result-validator component boundary passes. The broader
comparison remains unexecuted and `insufficient_evidence`: human and legal
approval are absent, provider/network retention rights remain unresolved, the
registration is expiring, no reviewed live HTTPS transport exists, no region is
selected, remote cross-platform evidence is unobserved, and project licensing
is unresolved.

The next bounded action is to review and select a narrow Rust HTTPS/TLS
transport contract, record its platform trust-root, hostname/certificate,
bounded-read, timeout, dependency/license, and evidence semantics in an ADR,
then implement and local-TLS-test it behind the unchanged authorization gate.
Do not execute either provider URL or authorize Iteration 0.5 in that action.
