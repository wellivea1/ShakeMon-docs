# Development

This guide covers the non-scientific groundwork workspace. Read
[`../../AGENTS.md`](../../AGENTS.md), [`../STATUS.md`](../STATUS.md), and the
accepted ADRs before changing code.

## Toolchain

- Rust 1.97.0, installed through `rust-toolchain.toml`;
- nightly-2026-08-11 and cargo-fuzz 0.13.2 only for the separately locked
  sanitizer target;
- CPython 3.14.7 from `research/eew-reference/.python-version` and uv 0.11.17
  for the offline reference-quality gate; and
- Go only to install the pinned GitHub Actions linter.

Install the reviewed quality tools:

```text
cargo install cargo-nextest --version 0.9.143 --locked
cargo install cargo-deny --version 0.20.2 --locked
cargo install cargo-llvm-cov --version 0.8.7 --locked
cargo install cargo-fuzz --version 0.13.2 --locked
cargo install typos-cli --version 1.49.0 --locked
cargo install taplo-cli --version 0.10.0 --locked
go install github.com/rhysd/actionlint/cmd/actionlint@v1.7.12
```

No Git hook is installed automatically.

## Authoritative commands

The cross-platform Rust task runner prints each child command and propagates its
exit status:

```text
cargo xtask fmt
cargo xtask lint
cargo xtask test
cargo xtask docs
cargo xtask deny
cargo xtask check
cargo xtask python
cargo xtask ci
```

On a fresh machine, explicitly populate the exact Python package cache while
network access is available before running the otherwise network-free local
gate:

```text
cd research/eew-reference
uv sync --locked --all-extras
cd ../..
```

Generate a new immutable, machine-readable dependency/provenance observation
only when that evidence is intentionally being updated:

```text
cargo xtask provenance --output internal/evidence/reports/<new-file>.json
```

The command merges the reviewed records under
[`../provenance/`](../provenance/README.md) with the exact `Cargo.lock` and
`research/eew-reference/uv.lock` graphs. Python lock records bind exact sdists
but retain unknown license/redistribution status until separate review. The
command does not choose a project license or replace legal review.

Generate a new immutable synthetic workload estimate only from a reviewed
registration:

```text
cargo xtask workload --input internal/workloads/r0-synthetic-workloads-v1.toml --output internal/evidence/reports/<new-file>.json
```

The calculator uses implementation constants and checked integer arithmetic. It
does not measure CPU, RSS, throughput, provider rates, or scientific behavior.

Generate a new immutable expanded gate inventory only after reviewing the
registry, schemas, and canonical-source hash:

```text
cargo xtask gates --input internal/gates/gate-registry-v1.toml --output internal/evidence/reports/<new-file>.json
```

This validates provisional contracts; it does not freeze or execute a gate.
Follow [`../gates/metric-freeze-procedure.md`](../gates/metric-freeze-procedure.md)
before any protected outcome access.

`cargo xtask ci` runs the following gates:

```text
cargo fmt --all -- --check
cargo check --workspace --all-targets --all-features
cargo clippy --workspace --all-targets --all-features -- -D warnings
cargo nextest run --workspace --all-features --profile ci
cargo test --workspace --doc
RUSTDOCFLAGS="-D warnings" cargo doc --workspace --all-features --no-deps
cargo deny check
cargo deny --manifest-path fuzz/Cargo.toml check
cargo xtask fuzz smoke
UV_PYTHON_DOWNLOADS=never uv sync --offline --locked --all-extras
uv run --offline --locked --all-extras ruff format --check .
uv run --offline --locked --all-extras ruff check .
uv run --offline --locked --all-extras mypy --strict src/eew_reference tests
uv run --offline --locked --all-extras pytest -m "not requires_fdsn_stationxml_xsd"
typos --format brief
actionlint .github/workflows/ci.yml
taplo format --check --diff
```

Those Python commands run from `research/eew-reference`; the task runner sets
`UV_PYTHON_DOWNLOADS=never`. The self-contained selection is exactly 251 tests
with zero skips. For the separate exact-XSD boundary, set
`EEW_FDSN_STATIONXML_1_2_XSD` to the caller-supplied exact FDSN StationXML 1.2
XSD and run `uv run --offline --locked --all-extras pytest`; all 252 tests must
pass with zero skips.

Internal Markdown is maintained by review. There is no generated plan,
documentation-link validator, Python documentation environment, or Markdown-only
CI gate.

## Parser fuzzing

The stable, deterministic, network-free smoke command is part of
`cargo xtask ci` and runs on Linux, Windows, and macOS:

```text
cargo xtask fuzz smoke
```

The separate locked cargo-fuzz package shares the exact audit and FDSN
channel-text parser sources. Run their bounded sanitizer campaigns with:

```text
rustup toolchain install nightly-2026-08-11 --profile minimal
cargo +nightly-2026-08-11 fuzz build provider_audit
cargo +nightly-2026-08-11 fuzz run provider_audit -- -runs=100000 -max_len=524292 -timeout=5 -rss_limit_mb=1024
cargo +nightly-2026-08-11 fuzz build inventory_text
cargo +nightly-2026-08-11 fuzz run inventory_text -- -runs=100000 -max_len=262144 -timeout=5 -rss_limit_mb=1024
cargo +nightly-2026-08-11 fuzz build http_response
cargo +nightly-2026-08-11 fuzz run http_response -- -runs=100000 -max_len=262144 -timeout=5 -rss_limit_mb=1024
```

On Windows the matching MSVC AddressSanitizer runtime DLL directory must be on
`PATH`. Never commit generated coverage mutations wholesale. Retain a crash or
hang only after review and minimization as a named deterministic regression.
See [`../implementation/fuzzing.md`](../implementation/fuzzing.md).

## Coverage

Coverage is diagnostic engineering evidence, not scientific evidence:

```text
rustup component add llvm-tools-preview
cargo llvm-cov nextest --workspace --all-features --profile ci --lcov --output-path target/coverage/lcov.info
```

CI uploads `lcov.info`; no line-coverage percentage is an EEW correctness gate.

## Runtime checks

Use the strict example configuration:

```text
cargo run -p eewctl -- config validate
cargo run -p eewctl -- doctor --json
cargo run -p eewd -- --dry-run
```

The fixture command embeds bytes from `tests/fixtures/synthetic-transport.bin`.
It uses a manual UTC/monotonic clock and contains no provider-derived waveform.
Capture paths inside the Git worktree are rejected, including command-line
overrides.

## Opt-in provider audit

The registered Iteration 0 EarthScope preflight is documented in
[`../audits/provider-data-audit-v1.md`](../audits/provider-data-audit-v1.md). It
is deliberately excluded from tests and CI:

```text
cargo xtask provider-audit earthscope-preflight --output <new-json-path>
```

This command makes one bounded public-data connection, hashes and discards four
opaque payloads at most, and writes a no-replace observation. It is not a daemon
provider adapter and must not be used as evidence of EEW latency or capability.

The separately registered inventory-only command is documented in
[`../audits/provider-inventory-query-v1.md`](../audits/provider-inventory-query-v1.md):

```text
cargo xtask provider-audit earthscope-inventory --output <new-json-path>
```

It negotiates SeedLink 4, sends one bounded `INFO STREAMS IU_ANMO *` request,
then closes without entering the data phase. Do not execute it unless its frozen
registration and provider terms remain current. Default tests exercise framing
and matched/empty behavior against loopback only.

The immutable version-1 GeoNet `NZ` versus GEOFON `CX` metadata comparison
remains synthetic-only and unauthorized:

```text
cargo xtask provider-audit compare-inventory --registration internal/audits/2026-08-12-two-region-inventory-comparison-registration.json --output internal/evidence/reports/<new-file>.json
```

That exact command validates the byte-frozen registration and exits non-zero
before resolver construction, DNS, output creation, or provider contact because
`execution_authorized` is false. Exercise the same serial executor, parser,
manual clock, result schema, and create-new writer with the committed synthetic
fixtures:

```text
cargo xtask provider-audit compare-inventory-fixture --registration internal/audits/2026-08-12-two-region-inventory-comparison-registration.json --output internal/evidence/reports/<new-file>.json
```

Fixture results say `synthetic_fixture`, `network_access: false`,
`provider_bytes_received: false`, and `comparison_verdict: insufficient_evidence`.
They do not authorize either frozen URL or select a region. See
[`../implementation/inventory-comparison-executor.md`](../implementation/inventory-comparison-executor.md).

ADR-0007 and the version-2 registration conditionally authorize one exact
metadata-only execution after its implementation, dependency, source-review,
clean-commit, and no-existing-output gates pass:

```text
cargo xtask provider-audit compare-inventory --registration internal/audits/2026-08-13-two-region-inventory-comparison-registration-v2.json --output internal/evidence/reports/2026-08-13-two-region-inventory-comparison-live-v2.json
```

The version-2 adapter is synchronous `xtask`-only Rustls HTTP/1.1. It connects
directly to only the first resolved HTTPS address, performs no retry, redirect,
proxy, authentication, cookie, decompression, pooling, or plaintext fallback,
and discards raw response and certificate bytes after bounded validation and
hashing. It is excluded from tests and CI; tests use scripted transports and a
generated local CA on loopback. Do not change the request, run it more than
once, create the output ahead of time, or treat its metadata as waveform,
latency, permission, region-selection, or qualification evidence.

## Code policy

- All crates inherit workspace lints and forbid unsafe Rust.
- Libraries return typed errors; applications add context and non-zero exits.
- No production `unwrap`, `expect`, panic, placeholder, debug-print, or ignored
  result is accepted.
- Queues are bounded. Full means explicit backpressure; closed means explicit
  channel closure; no record is silently dropped. Queue slots times maximum
  payload must not exceed 256 MiB.
- Blocking filesystem/hash work runs behind `spawn_blocking`, not on a Tokio
  executor thread. R0 uses two async workers, one serial capture consumer, and
  at most one capture blocking job from that consumer.
- Tests use injected clocks and synchronization, not sleeps for ordering.
- Raw payloads are never logged by default.

## Internal records and publication

Planning, ADRs, audits, evidence, operator guidance, and templates live under
`internal/`. Keep those records coherent, but do not create a generated aggregate
plan. Follow [`PUBLISHING.md`](PUBLISHING.md) when reviewing a future public
source export; publication is not currently authorized.
