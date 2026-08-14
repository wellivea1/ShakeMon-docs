# Split inventory successor implementation evidence

- Date: 2026-08-13
- Iteration: 0
- Evidence class: component-only synthetic/fault-injection evidence
- Implementation commit:
  `c0155a6fad2bc5aaf26808c4e4de246bfc6d35a2`
- Decision: [ADR-0009](../../decisions/0009-split-inventory-comparison-and-candidate-failure-isolation.md)
- Registration:
  [`eew.region-inventory-comparison-registration/3`](../../audits/2026-08-13-two-region-inventory-comparison-registration-v3.json)
- Verdict: implementation and deterministic fixture pass; live comparison not
  run in this milestone

## Claim boundary

This evidence establishes only the locally deterministic version-3 metadata
audit executor and its failure controls. All fixture bytes are project-authored
and synthetic. No provider hostname was resolved or contacted, no provider byte
or waveform was requested, and no credential, certificate byte, raw HTTP body,
or protected outcome was retained.

It does not select or qualify a region or provider, establish real inventory,
availability, latency, access rights, retention rights, scientific sufficiency,
or warning capability. No earthquake detector exists.

## Implemented boundary

Exact registration-path dispatch preserves the version-1 fixture reader and
the consumed version-2 live reader without reinterpretation. Version 3 adds:

- eight exact serial family requests in frozen order, with the existing direct
  Rustls/platform-verifier/HTTP/1.1 transport reused independently for every
  request;
- 2 MiB per-response, 8 MiB per-candidate, 16 MiB total, 15,000-row
  per-response, 50,000-row per-candidate, 45-second candidate, and 90-second
  total bounds;
- candidate-local stop with accepted partial-row preservation and independent
  second-candidate continuation, plus global stop for the registered access,
  redirect, cookie, encoding, upgrade, aggregate, and total-deadline signals;
- strict single-family parsing, canonical aggregate ordering, duplicate and
  row-bound failure, exact source identity/unit preservation, and derived
  station/family/sample-rate/three-component summaries;
- bounded FDSN first-line error normalization with no later-line or raw-body
  retention. Unsafe, status-mismatched, non-ASCII, or over-input-bound text
  retains no reason, including unsafe bytes beyond the 160-byte output limit;
- a strict deny-unknown-fields observation reader that rederives request order,
  row hashes/summaries, HTTP global-stop scope, deadlines, totals, completion,
  retention facts, and all-false qualification claims;
- create-new output, file `sync_all`, exact persisted-byte read-back, and a
  second strict parse after the durable file write.

Before resolver construction, the live reader also checks the frozen LF byte
hashes for the dependency/feature contract:

| File | SHA-256 |
|---|---|
| `Cargo.toml` | `9cf0443b3986971afe3fe5e5cba3bf86502e8453a674ecffcd1260fc5dc041da` |
| `Cargo.lock` | `bab0080c3de55c1ba347a7037d98c84e4e4aaf04258e669ca1781b534654a0a7` |
| `xtask/Cargo.toml` | `a0934ad5cf3f8a09c3b5c567bc07ac705d5b85f024710b2200773a4e5b047a52` |

The fixture subtree is forced to LF by `.gitattributes`, so its exact bytes do
not depend on checkout platform line-ending defaults.

## Append-only synthetic result

Machine evidence:
[`2026-08-13-two-region-inventory-comparison-split-fixture-v3.json`](2026-08-13-two-region-inventory-comparison-split-fixture-v3.json)

- Bytes: 31,994
- SHA-256:
  `3f280d87db9d6d0fb6d20e5956c3577134b82aee45a68afd1fea637670bd7473`
- Schema: `eew.region-inventory-comparison-observation/3`
- Execution mode: `synthetic_split_fixture`
- Worktree clean before output: true
- Requests: 8/8, serial
- Synthetic response bytes: 4,298
- Candidates: 2 complete
- Rows: 24 total; 12 per candidate
- Candidate summaries: 3 station identifiers and 4 three-component groups per
  candidate; no registered family missing
- Failures: 0
- Executor verdict: `pass`
- Comparison verdict: `insufficient_evidence`
- Network access/provider bytes: false/false
- Qualification fields: all false

The GeoNet-labelled synthetic candidate aggregate row hash is
`064df39da893b3e8ff1ff414f93819aeb1f0e5952d8aa1f630ab2b9ee9339f71`;
the GEOFON-labelled synthetic candidate hash is
`13957dd8ea8d9a942359d923896a430e2dd673c1c5d26299c5639e26aebaa0f6`.
These labels exercise registered identities only and are not observations of
either provider.

A second exact CLI invocation exited 1 before execution because the fixed
evidence path already existed. The file hash remained unchanged, confirming the
command-level no-replace boundary.

## Failure and mutation coverage

The 131-test clean aggregate covers the existing workspace plus these
version-3 cases:

- exact registration, request order/hash, dependency files, and source-review
  shape;
- deterministic eight-request success and canonical aggregation;
- candidate-local HTTP 400 after accepted rows, partial-row retention, no
  retry, and independent second-candidate completion;
- first-request HTTP 500 isolation and HTTP 429 global stop;
- candidate deadline as candidate-local and total deadline as global, using an
  injected sequence clock with no wall-clock sleep;
- strict safe first-line normalization, later-line discard, truncation,
  status mismatch, invalid UTF-8, Unicode/unsafe-byte rejection, and arbitrary
  byte/reason-bound properties;
- no rejected network/channel value copied into persisted diagnostics;
- strict result unknown-field rejection, global-policy rederivation,
  diagnostic-shape rejection, non-upgradable retention/qualification fields,
  create-new refusal, and persisted-byte read-back.

Existing tests continue to cover generated-CA TLS success/failure, first-address
only, no fallback, bounded HTTP framing, timeout, parser, fixture integrity,
capture, configuration, bounded channels, and graceful shutdown behavior.

## Fuzz evidence

Stable `eew.fuzz-smoke/4` passed all five targets:

- 55 reviewed synthetic files;
- 11,188 encoded bytes;
- 13,097 deterministic cases;
- corpus-set SHA-256
  `811a46bc351a7bf526ea48146aa1a26878578d4e2987c9fbba5a4bbd16d3a990`.

The expanded `inventory_text` row contains 15 files, 2,376 bytes, 3,657 cases,
and SHA-256
`ed4853044f0467cc76739552b79a56463efc855cd4583c24a73199f5f0e8cb1c`.

The pinned Windows x86-64 AddressSanitizer target built successfully. The first
launch returned `STATUS_DLL_NOT_FOUND` before parser execution. With the
installed Visual Studio 18 x64 ASan runtime prepended to `PATH`, the final
current-code campaign completed 100,000 executions in three seconds: coverage
700, feature count 1,625, peak reported RSS 157 MiB, and no crash, hang,
timeout, or failure artifact. LibFuzzer reported 377 final inputs/44 KiB while
the disposable directory held 385 files/45,986 bytes. Guarded cleanup removed
the verified disposable corpus and empty artifact directory; the 15 committed
seeds remained unchanged.

## Commands and gate outcomes

Commands actually run include:

```text
cargo fmt --all
cargo check -p xtask --all-targets --all-features
cargo test -p xtask successor --all-features
cargo test -p xtask fdsn_error --all-features
cargo test -p xtask --all-features
cargo clippy -p xtask --all-targets --all-features -- -D warnings
cargo xtask fuzz smoke
cargo +nightly-2026-08-11 fuzz build inventory_text
cargo +nightly-2026-08-11 fuzz run inventory_text <disposable-corpus> -- -runs=100000 -max_len=262144 -timeout=5 -rss_limit_mb=1024 -artifact_prefix=<disposable-artifacts>
cargo xtask ci
cargo xtask provider-audit compare-inventory-fixture --registration internal/audits/2026-08-13-two-region-inventory-comparison-registration-v3.json --output internal/evidence/reports/2026-08-13-two-region-inventory-comparison-split-fixture-v3.json
```

Gate outcomes:

| Gate | Outcome |
|---|---|
| Root and fuzz formatting | pass |
| Workspace/fuzz all-target checks | pass |
| Workspace/fuzz Clippy with warnings denied | pass |
| Nextest CI profile | pass, 131/131 |
| Doctests | pass, including one compile-fail check |
| Rustdoc with warnings denied | pass |
| Root/fuzz advisory, ban, licence, and source policy | pass with visible duplicate/unmatched-allow warnings |
| Stable five-target fuzz smoke | pass |
| Typos, Actions lint, and TOML formatting | pass |
| Windows AddressSanitizer, exact current parser | pass, 100,000 executions |
| Fixed synthetic fixture and strict read-back | pass |
| Second fixed-path invocation | expected refusal; exit 1 and bytes unchanged |
| Hosted Linux/macOS/Windows CI | not run/observed |
| Linux sanitizer matrix | not run/observed |
| Version-3 official-source recheck | not run in this implementation milestone |
| Version-3 live provider comparison | not run in this implementation milestone |

One pre-format aggregate attempt stopped at the formatting check and was
corrected with `cargo fmt --all`. A later sandboxed aggregate reached dependency
policy and stopped only because the user Cargo advisory lock path was read-only;
the exact rerun with that required access passed. The final clean-checkpoint
aggregate passed from implementation commit `c0155a6...`.

## Dependencies, platform limits, and residual risks

No third-party dependency was introduced. Version 3 reuses the exact Rustls
0.23.42, Ring, `rustls-platform-verifier` 0.7.0, and `httparse` 1.10.1 graph
accepted by ADR-0008.

`sync_all` establishes the file-level guarantee exposed by the host and
filesystem; the implementation does not claim identical power-loss or
directory-entry durability across filesystems. Windows sanitizer execution
requires an external matching MSVC ASan runtime on `PATH`. Live trust roots,
DNS answers, TLS behavior, service behavior, and timing remain platform- and
observation-specific and were not tested here.

Provider terms, raw waveform retention/redistribution rights, the repository
licence, remote CI, and global SEC-001 operations remain unresolved. The next
registered step is a fresh eight-document official-source recheck after this
evidence is committed and the clean aggregate passes again. Only then may the
single version-3 live command be considered; it remains metadata-only and can
still end in `insufficient_evidence`.
