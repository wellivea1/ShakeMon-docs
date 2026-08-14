# Format-1 capture-reader fuzz evidence

- Date: 2026-08-12
- Release stage: `r0_offline_research`
- Implementation commit:
  `ae3e09ab68d2c1ba8946759efc2b3335dfc8d0b4`
- Targets: `capture_envelope` and `capture_manifest`
- Evidence class: synthetic/fault-injection and component-only
- Verdict: pass for both existing format-1 reader sub-scopes; global SEC-001
  remains open
- Machine-readable evidence:
  [`2026-08-12-capture-reader-fuzz.json`](2026-08-12-capture-reader-fuzz.json)

## Claim boundary

This evidence covers the production format-1 opaque capture-envelope decoder and
manifest-plus-chunk verifier. It does not parse waveform samples, use external
capture, contact a provider, authorize raw capture, establish provider
compatibility, independently review security, or evaluate any earthquake
detection or warning capability.

The envelope harness calls exported `decode_envelope` directly. The manifest
harness splits one arbitrary byte string into a file name, manifest bytes, and
chunk bytes and calls exported `verify_manifest_bytes`. The storage-backed
`verify_manifest_file` resolves missing objects and delegates to the same parser
and integrity checks. No second format parser exists in the harness.

## Reviewed synthetic corpora

| Target | Files | Encoded bytes | Stable cases | Corpus SHA-256 |
|---|---:|---:|---:|---|
| `capture_envelope` | 8 | 1,815 | 2,008 | `61da5fb944cd20f559941b099ad21474a7eea4ef0b6399b976abcdd70440d972` |
| `capture_manifest` | 8 | 5,771 | 1,944 | `d344d0ce6960040a0e1d29741258f12a93d6833356d3ccc690c8bc705fe5d115` |

The corpora contain only project-authored synthetic bytes. They cover valid
production success paths, invalid magic and JSON, malformed and oversized
lengths, unsupported envelope/manifest/capture versions, invalid manifest file
names, strict unknown-field rejection, and integrity verification. The reviewed
valid envelope and manifest seeds both recover the exact committed 191-byte
synthetic fixture payload.

Compact `hex`, `repeat`, and manifest-repeat directives are bounded to 256 KiB.
The `manifest-repeat:20:65537` seed reaches the exact 64 KiB-plus-one manifest
rejection boundary without committing a large file. Directive bounds and valid
success paths have direct unit tests.

## Stable smoke result

The cross-platform stable command was run against exact reviewed membership:

```text
cargo xtask fuzz smoke
```

The versioned `eew.fuzz-smoke/2` report passed all three current targets: 30
files, 8,161 encoded bytes, 6,978 deterministic cases, and corpus-set SHA-256
`a6cc530f1b92a9d81191bd6c607df25331b501b2aa85b84f23bf4784e077610d`.
It checks regular files, rejects symlinks/nested/unreviewed entries, verifies
names and bytes, and applies bounded truncation, bit-flip, and suffix mutations.
It made no network connection and used no provider or external-capture data.
This finite regression gate is not sanitizer or coverage-guided evidence.

## Sanitizer campaigns

The exact implementation commit was exercised on Windows x86-64 with pinned
nightly `nightly-2026-08-11`, rustc `1.99.0-nightly
(12c36e253 2026-08-10)`, LLVM 23.1.0, cargo-fuzz 0.13.2, and
`libfuzzer-sys` 0.4.13:

```text
cargo +nightly-2026-08-11 fuzz run capture_envelope -- -runs=100000 -max_len=262144 -timeout=5 -rss_limit_mb=1024
cargo +nightly-2026-08-11 fuzz run capture_manifest -- -runs=100000 -max_len=262144 -timeout=5 -rss_limit_mb=1024
```

| Target | Seed | Runs | Time | Final coverage | Features | Final length limit | Maximum RSS | Result |
|---|---:|---:|---:|---:|---:|---:|---:|---|
| `capture_envelope` | 3,905,649,112 | 100,000 | 2 s | 887 | 1,471 | 1,547 bytes | 197 MiB | no crash, hang, or artifact |
| `capture_manifest` | 4,043,523,821 | 100,000 | 2 s | 1,049 | 1,975 | 2,533 bytes | 194 MiB | no crash, hang, or artifact |

Each campaign reported about 50,000 executions per second. The envelope run
reported a final internal corpus of 257 inputs/153 KiB. The manifest run reported
291 inputs/122 KiB while 290 files were observed on disk after exit; this
one-entry runtime/disk accounting difference is preserved rather than silently
normalized. Corpus cardinality is diagnostic, not a security metric.

The campaigns generated 249 envelope and 282 manifest mutations. After verifying
that every unexpected entry was a regular non-reparse file and that both failure
artifact directories were empty, those 531 unreviewed mutations and the two
empty directories were removed. The 16 reviewed seeds remain and both stable
hashes are unchanged.

## Tests and failure behavior

The milestone adds or extends tests for:

- arbitrary envelope/manifest harness inputs without caller preconditions;
- compact directive limits and the exact 65,537-byte manifest boundary;
- reviewed valid seeds reaching both production success paths and preserving
  all 191 fixture bytes;
- storage-independent and storage-backed verifier equivalence;
- invalid manifest names failing before any storage read;
- unsupported versions, malformed lengths, strict JSON, corrupted chunks,
  mismatched identities/hashes, and invalid content-addressed names;
- missing, extra, nested, symlinked, or unreviewed stable-corpus entries;
- deterministic per-target and aggregate corpus reports.

Errors remain typed. The byte-slice verifier cannot classify a missing object
because callers provide the chunk bytes; the storage-backed reader retains that
classification. Neither target writes capture, retains fuzz input, logs payload
bytes, nor initiates network work.

## Quality gates actually run

| Command | Outcome | Observed detail |
|---|---|---|
| `cargo xtask ci` | pass | Root/fuzz formatting, check, warning-denied Clippy, 78 nextest tests, compile-fail doctest, warning-denied Rustdoc, both dependency graphs, three-target smoke, spelling, workflow lint, and TOML validation passed. |
| `cargo xtask fuzz smoke` | pass | 30 reviewed files, 8,161 bytes, 6,978 cases, exact aggregate hash. |
| two pinned 100,000-run cargo-fuzz commands | pass | 200,000 AddressSanitizer-instrumented executions total; no crash, hang, or failure artifact. |
| `cargo llvm-cov nextest --workspace --all-features --profile ci --lcov --output-path target/coverage/lcov.info` | pass | 78 tests passed; the ignored 197,992-byte LCOV diagnostic had SHA-256 `888b1efd77d75c49ff2ddc6cc7d53355aee837a7f581c1c56b895a1dcd5862df`. |
| Remote Linux sanitizer jobs and Linux/Windows/macOS matrix | not run | Workflow is committed and statically validated, but this checkout has no remote and no remote result was observed. |
| Live-provider, waveform, scientific, and public-candidate gates | not run | Outside this bounded synthetic security milestone. |

An initial sandboxed dependency fetch failed before compilation with Windows
Schannel `SEC_E_NO_CREDENTIALS`. The same pinned registry operation succeeded
with the now-approved access; this was an environment result, not a parser
result. A pre-final `cargo xtask ci` attempt correctly rejected an unversioned
local path dependency in the separate fuzz graph. Pinning local `eew-capture` to
exact version `=0.1.0` resolved the real dependency-policy finding before the
implementation commit and the final gate passed.

## Dependencies and provenance

No new third-party crate was introduced. The separate locked fuzz package now
depends on local `eew-capture =0.1.0`, so its already-reviewed runtime dependency
graph also appears in `fuzz/Cargo.lock` and is checked by `cargo deny`. The local
path/version pairing prevents an unversioned wildcard from bypassing policy.
Cargo-fuzz 0.13.2, `libfuzzer-sys` 0.4.13, and the pinned nightly remain the
existing fuzz toolchain. The NCSA allowance remains scoped to
`libfuzzer-sys@0.4.13`; it is not a project-license decision.

## Platform limits and unresolved risks

- Local Windows sanitizer execution requires the matching Visual Studio MSVC
  AddressSanitizer runtime directory on `PATH`.
- The Linux target matrix is configured but has not been observed.
- Atomic finalization and crash durability remain filesystem-specific as
  documented in the format specification; fuzzing pure readers does not test
  power-loss durability.
- Two 100,000-run campaigns do not prove vulnerability absence or constitute an
  independent security review.
- A triage owner and longer scheduled campaign budget remain unassigned.
- Any future parser needs its own shared-entry-point boundary and evidence.
- Provider rights, viable two-region feed evidence, transport authentication,
  project licensing, Iteration 0.5 activation, and all scientific gates remain
  unresolved.

## Verdict and next bounded action

The existing format-1 envelope and manifest reader portions of SEC-001 pass their
registered local synthetic hardening checks. Together with the prior audit-parser
campaign, every untrusted parser currently present has local coverage. Global
SEC-001 and all external capture/provider gates remain open.

The next bounded action is to draft and review one exact, no-retention inventory
comparison registration for two plausible first-region candidates. It must not
retry the frozen EarthScope audit, request waveform payloads, retain provider
bytes, authorize Iteration 0.5, or begin scientific processing.
