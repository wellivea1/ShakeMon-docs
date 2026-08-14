# Provider-audit parser fuzz evidence

- Date: 2026-08-12
- Release stage: `r0_offline_research`
- Implementation commit:
  `bf57c259f5317326a9833505686cf833ed094ee6`
- Target: `provider_audit`
- Evidence class: synthetic/fault-injection and component-only
- Verdict: pass for the bounded audit-parser sub-scope; global SEC-001 remains
  open
- Machine-readable evidence:
  [`2026-08-12-provider-audit-parser-fuzz.json`](2026-08-12-provider-audit-parser-fuzz.json)

## Claim boundary

This evidence covers the pure bounded parser used by the opt-in Iteration 0
provider-audit client. It parses SeedLink v4 framing, station identity, bounded
INFO JSON, and bounded CRLF response lines. It does not decode waveform samples,
connect to a provider during fuzzing, authorize raw capture, establish provider
compatibility, or evaluate an earthquake-detection or warning capability.

The parser source at `xtask/src/provider_audit/parser.rs` is shared by the audit
client, unit tests, stable smoke runner, and cargo-fuzz target. The fuzz target
therefore exercises the same pure parser entry points instead of a second parser
implementation.

## Reviewed synthetic corpus

The committed corpus contains 14 named regular files totaling 575 encoded bytes.
Its deterministic name-and-byte SHA-256 is
`9f1e9b65cc00509fff4cbf59d560bc3499e0d67ecad1b1e6c30da883176eb454`.
The corpus contains no provider-derived bytes. It covers:

- valid data and INFO headers at supported boundaries;
- invalid signatures, zero payloads, oversized declared payloads, and oversized
  station identities;
- successful, error, malformed, and over-limit INFO inputs;
- valid, invalid-UTF-8, and over-limit response lines;
- empty and valid station identities in the applicable parser contexts.

Compact deterministic corpus directives represent maximum-plus-one INFO and
response boundaries without committing multi-megabyte seed files. Decoding those
directives is explicitly bounded and unit tested.

## Stable smoke result

The cross-platform stable command was run against the exact reviewed corpus:

```text
cargo xtask fuzz smoke
```

It passed 3,026 deterministic cases derived from all 14 seeds using truncation,
bit-flip, and suffix mutations. It validated the exact corpus membership and
hash, made no network connection, and used no raw provider data. This is a finite
regression gate and is not sanitizer or coverage-guided evidence.

## Sanitizer campaign

The exact implementation commit was exercised on Windows x86-64 with pinned
nightly `nightly-2026-08-11`, rustc `1.99.0-nightly
(12c36e253 2026-08-10)`, LLVM 23.1.0, cargo-fuzz 0.13.2, and
`libfuzzer-sys` 0.4.13:

```text
cargo +nightly-2026-08-11 fuzz run provider_audit -- -runs=100000 -max_len=524292 -timeout=5 -rss_limit_mb=1024
```

The AddressSanitizer-instrumented campaign completed 100,000 executions in
8 seconds using seed `1878281870`. It reported final coverage 1,346, 2,491
features, 12,500 executions per second, and 335 MiB maximum RSS. No crash, hang,
or failure artifact was produced.

libFuzzer's largest observed raw input was 122 bytes. Large decoded boundary
paths are nevertheless exercised by the reviewed compact directives and direct
unit tests. The campaign generated 750 transient corpus mutations; after the
successful result, those unreviewed files and the empty artifact directory were
removed. All 14 reviewed seeds remain, and the stable corpus hash is unchanged.

## Tests and failure behavior

The added tests and corpus cover:

- arbitrary parser input without caller preconditions;
- exact framing, payload, station-identity, INFO, and response boundaries;
- invalid signature, declared length, UTF-8, JSON, and INFO state combinations;
- bounded compact-directive decoding and rejection above its maximum;
- missing, extra, nested, or unreviewed stable-corpus entries;
- deterministic stable-corpus hashing and repeatable smoke results.

Parser errors are typed and do not discard the error category. The target does
not retain input, log raw bytes, or initiate network work.

## Quality gates actually run

| Command | Outcome | Observed detail |
|---|---|---|
| `cargo xtask ci` | pass | Root and fuzz formatting, check, warning-denied Clippy, 71 nextest tests, compile-fail doctest, warning-denied Rustdoc, both dependency-policy graphs, stable fuzz smoke, spelling, workflow lint, and TOML validation passed. |
| `cargo xtask fuzz smoke` | pass | 14 files, 575 bytes, 3,026 cases, deterministic corpus hash unchanged. |
| pinned 100,000-run cargo-fuzz command | pass | AddressSanitizer campaign completed with no crash, hang, or failure artifact. |
| `cargo llvm-cov nextest --workspace --all-features --profile ci --lcov --output-path target/coverage/lcov.info` | pass | 71 tests passed; the ignored 189,200-byte LCOV diagnostic had SHA-256 `a8f64de5a2cf96f0d219d1c9d8ce4675f5ab0b34d13078cdfcc1610e94736ec2`. |
| Remote Linux sanitizer job and Linux/Windows/macOS matrix | not run | Workflow is committed and statically validated, but no remote result was observed. |
| Live-provider, waveform, scientific, and public-candidate gates | not run | Outside this bounded synthetic security milestone. |

The first sandboxed `cargo xtask ci` attempt reached dependency policy and could
not lock the existing advisory cache. Running the identical command with the
required cache access passed. A pre-commit sanitizer attempt also failed before
target execution because the MSVC AddressSanitizer runtime was absent from
`PATH`; after prepending the matching Visual Studio runtime directory, the exact
committed campaign above passed. Neither pre-execution environment failure was
classified as a parser result.

## Dependencies and provenance

The separate locked `fuzz/` package adds only `libfuzzer-sys` 0.4.13 and depends
on no provider SDK or waveform library. `cargo-fuzz` 0.13.2 and the pinned Rust
nightly are development tools. Their source, version, hash, and license records
are preserved in the repository provenance inventory. The reviewed NCSA license
allowance is scoped to `libfuzzer-sys@0.4.13`; it is not a project-license
decision.

## Platform limits and unresolved risks

- Local sanitizer execution requires the matching MSVC AddressSanitizer runtime
  on `PATH`; the committed CI campaign runs on pinned Linux instead.
- One 100,000-run campaign does not prove vulnerability absence or constitute an
  independent security review.
- Remote CI and its Linux sanitizer job remain unobserved.
- A triage owner and longer scheduled campaign budget are still unassigned.
- Format-1 envelope and manifest readers remain outside this campaign.
- Provider rights, viable feed evidence, project licensing, Iteration 0.5
  activation, and all scientific gates remain unresolved.

## Verdict and next bounded action

The audit-parser portion of SEC-001 passes its registered local synthetic
hardening checks. Global SEC-001 remains open and external transport/capture
input remains unauthorized.

The next bounded action is to fuzz the production format-1 envelope decoder and
manifest verification entry points using reviewed synthetic corpora. It must not
accept provider data, add a production ingestion path, or begin scientific EEW
processing.
