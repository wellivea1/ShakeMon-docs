# FDSN station-text compatibility implementation evidence

- Date: 2026-08-13
- Release stage: `r0_offline_research`
- Decision: [ADR-0013](../../decisions/0013-fdsn-station-text-time-and-header-compatibility.md)
- Implementation commit:
  `897ac518fe345b3320d876f6897fe5b6604deca4`
- Evidence class: official-standard-derived synthetic fixture,
  synthetic/fault-injection, and component-only
- Machine record:
  [`2026-08-13-fdsn-station-text-compatibility-implementation.json`](2026-08-13-fdsn-station-text-compatibility-implementation.json)
- Verdict: pass for ADR-0013's bounded local parser implementation; no provider
  successor, region, capture, scientific, or operational gate was run

## Claim and access boundary

This checkpoint implements the exact station channel-text compatibility profile
accepted in ADR-0013. It made no network or provider request, used no credential,
requested no waveform, retained no provider-derived byte, and did not retry or
reinterpret either consumed live comparison. All new fixtures and fuzz seeds are
project-authored synthetic inputs derived from the public FDSN grammar.

The result does not establish what GEOFON emitted in the discarded version-3
response, why GeoNet returned HTTP 400, whether either provider conforms, or
whether either region is viable. It creates no earthquake detector and provides
no warning capability.

## Implemented boundary

The shared parser in `xtask/src/provider_audit/inventory_compare/parser.rs` now:

- accepts the three documented suffix-free FDSN UTC forms: date-only, whole
  seconds, and one through six fractional digits;
- treats suffix-free values as UTC and date-only values as midnight UTC;
- retains terminal uppercase `Z` only for historical project-authored fixture
  compatibility;
- rejects numeric offsets, lowercase `z`, surrounding whitespace, missing
  seconds, comma fractions, excess precision, invalid dates/times, and the
  unsupported leap-second spelling;
- preserves each original timestamp string while using parsed UTC instants for
  validation;
- rejects semantic duplicate identities even when two accepted timestamp
  spellings represent the same instant;
- applies inclusive overlap at both reference-interval endpoints;
- accepts exactly the `ScaleFreq` and `ScaleFrequency` headers documented by
  the station specification; and
- ignores bounded non-header comment lines without retaining their contents,
  while still requiring exactly one recognized header.

All earlier byte, line, row, identity, numeric, channel-family, and no-raw-
retention bounds remain. Versions 1 through 3 and their readers, registrations,
results, and uppercase-`Z` synthetic fixtures remain unchanged. No dependency or
lockfile changed.

## Fixtures, unit tests, and stable fuzzing

The standards-derived fixture
`tests/fixtures/inventory-compare/fdsn-station-text-forms.txt` is 1,066 bytes
with SHA-256
`86f34b73ee8d1d615098831923cc6bc078b5008a5fb84cc239bac596ddd3e1b1`.
Focused parser tests pass 20/20 and the full `xtask` unit suite passes 99/99.
Coverage includes every accepted time form, all registered rejection classes,
semantic timestamp aliases, both inclusive boundaries, both headers, bounded
comments, duplicate headers, malformed lengths, historical compatibility, and
arbitrary one-through-six-digit fractional precision.

Four reviewed seeds were added for valid FDSN forms, formal-header comments,
numeric-offset rejection, and duplicate timestamp aliases. The resulting
`inventory_text` corpus remains 19 files and 3,531 bytes with deterministic
name-and-byte SHA-256
`9a056ea1571a1f1e0bca71eb639182d6dd35cbd0fadf7b67dc8a1b2ed3f684eb`.
`cargo xtask fuzz smoke` passed 4,741 cases for this target. Across all five
targets it passed 14,181 cases from 59 files/12,343 bytes with corpus-set hash
`8f8ed8ba2b12be726b5e6deaf8a7cc9272e974cc20ea78c7956766b01929e50c`.
The stable smoke gate performs no network work and is not sanitizer evidence.

## AddressSanitizer campaign

The exact implementation commit was exercised on Windows x86-64 with stable
Rust 1.97.0, pinned `nightly-2026-08-11` (`rustc 1.99.0-nightly`), LLVM 23.1.0,
`cargo-fuzz` 0.13.2, `libfuzzer-sys` 0.4.13, and the matching Visual Studio 18
MSVC AddressSanitizer runtime:

```text
cargo +nightly-2026-08-11 fuzz build inventory_text
cargo +nightly-2026-08-11 fuzz run inventory_text target/fdsn-asan-897ac51/corpus -- -runs=100000 -max_len=262144 -timeout=5 -rss_limit_mb=1024 -artifact_prefix=target/fdsn-asan-897ac51/artifacts/
```

The campaign completed 100,000 runs in three seconds using seed `417127390`.
It reported final coverage 734, feature count 1,656, and peak RSS 197 MiB. No
crash, hang, timeout, or failure artifact was reported.

The reviewed source directory contained 19 files/3,531 bytes before and after
the campaign. libFuzzer printed 18 initial files and a final internal corpus of
380 inputs/about 47 KiB, while the disposable filesystem copy contained 397
files/49,504 bytes after completion. The reason for that accounting difference
was not established, so the evidence preserves both observations without
substituting one for the other. The artifact directory was empty. The exact
397-file disposable campaign directory was path-checked inside `target/`,
removed, and verified absent; the committed 19-file corpus hash remained
unchanged.

## Quality gates actually run

| Command | Outcome | Observed detail |
|---|---|---|
| focused station-text parser tests | pass | 20/20 passed. |
| `cargo test -p xtask` | pass | 99/99 passed. |
| `cargo nextest run --workspace --all-features --profile ci --status-level none --final-status-level fail` | pass | 138/138 passed; zero skipped. |
| `cargo xtask ci` | pass | The exact clean implementation commit passed root/fuzz formatting and check, warning-denied Clippy, 138 nextest tests, doctest, warning-denied Rustdoc, both dependency-policy graphs, five-target fuzz smoke, spelling, explicit workflow lint, and TOML validation. |
| `cargo +nightly-2026-08-11 fuzz build inventory_text` | pass | Exact clean commit built with AddressSanitizer instrumentation. |
| pinned 100,000-run `inventory_text` campaign above | pass | Completed with no reported crash, hang, timeout, or failure artifact. |
| Hosted Linux sanitizer and Linux/Windows/macOS matrix | not run | Workflow is committed and locally linted, but this checkout has no configured remote and no hosted result was observed. |
| Successor provider, waveform, scientific, and public-candidate gates | not run | Outside this offline parser checkpoint. |

The first working-tree aggregate stopped during the separate fuzz-package check
because a new private wrapper triggered warning-denied dead-code lint. It was a
pre-checkpoint compile failure, not a parser or provider result. The wrapper was
removed and the parser returned the typed validated epoch directly; the focused
tests, exact clean aggregate, and sanitizer campaign then passed. No provider
request occurred during that correction.

## Platform limits and remaining risks

- Local Windows sanitizer execution requires the matching MSVC runtime on
  `PATH`; hosted Linux sanitizer evidence remains unobserved.
- One 100,000-run campaign and deterministic tests do not prove vulnerability
  absence or provider interoperability.
- The corpus-accounting discrepancy above remains an evidence-tooling
  limitation; it did not alter the reviewed corpus or produce an artifact.
- Global SEC-001 remains partial for future untrusted parsers, longer scheduled
  campaigns, a named triage owner, and observed hosted runs.
- Provider rights, raw-capture authorization, region selection, scientific
  validation, public-release review, and operational qualification remain
  separate gates.

## Next bounded action

Before any provider access, register and preflight a version-4-or-later
metadata-only successor. It must freeze suffix-free FDSN query times, new
request and result hashes, new immutable paths and schema/protocol lineage, a
fresh source review, single-use authority, no retry, bounded authenticated
transport, and raw-body no-retention. It must not request waveform data,
authorize Iteration 0.5, select a region, or begin scientific processing.
