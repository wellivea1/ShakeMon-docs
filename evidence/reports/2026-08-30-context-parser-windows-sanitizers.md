# Context-parser Windows sanitizer report

## Identity and scope

- Date: 2026-08-30 America/New_York
- Gate IDs: G04; SC-RS-10
- Evidence classes: 5 for the bounded generated-input AddressSanitizer
  campaigns and 6 for registration, cleanup, local-gate, and repository
  observations
- Public reviewed source commit:
  `238c85551a4b45a6310c714ea513f5b26060260a`
- Public PR: #142, merged at
  `86a7a07f29831365bc1763b175ccd2f5dcdae00c`
- Exact source and merge tree:
  `2d0007ff9c9ad1970a5ccbb3cc05da428243f34f`
- Machine report: `2026-08-30-context-parser-windows-sanitizers.json`
- Machine-report SHA-256:
  `4cc6931431bc6951ca7ffb431ca482260a573f42f07c1f771025870e429e1f0b`

This report covers one owned local x64 Windows AddressSanitizer campaign for
each of the context manifest, pinned context-source inventory, and bundled
quantized context-package boundaries. It does not change parser or limit
semantics, prove parser-defect absence, validate cartographic or political
boundaries, establish an official map source, cover larger configurable source
or package limits, replace remote or longer campaigns or independent review,
or close G04 or SEC-001.

## Production boundaries and registration

The three harnesses call the current production library boundaries directly:

- `context_manifest` calls `admit_context_manifest` at the crate's active
  64-KiB manifest maximum and registers `max_len=65537`;
- `context_source_inventory` calls `admit_context_source_inventory` with the
  pinned Natural Earth source policy's 16-KiB inventory maximum and registers
  `max_len=16385`; and
- `context_package` re-hashes each candidate into an admitted manifest, calls
  `verify_context_package_bytes`, and then calls
  `decode_quantized_context_package` under the bundled 2-MiB package policy,
  registering `max_len=2097153`.

Public PR #142 adds one shared exact-only, fallible repeat-seed decoder and one
compact maximum-plus-one seed per target. A directive decodes only when its
prefix, fill byte, length, and field count exactly match the registered
boundary; malformed, below-bound, above-bound, or extra-field directives do
not allocate a large buffer. Direct libFuzzer inputs can also reach each
registered maximum-plus-one bound. Focused tests bind decoded length, current
policy limit, typed production refusal, arbitrary-input behavior without a
harness precondition, and exact-only directive rejection.

The PR also adds the standalone `context_package` cargo-fuzz binary, registers
all three targets in the hosted matrix and clean-tree Windows runner, and
documents their commands and claim boundaries. No network, provider, source
asset, production policy, parser semantic, map style, or UI behavior changed.

The source-inventory crate accepts separately configured policies through a
128-KiB compiled maximum. This campaign covers only the pinned 16-KiB Natural
Earth policy. The quantized decoder has a separate 16-MiB format-specific hard
maximum, while this campaign covers the bundled-build/fuzz policy at 2 MiB.
Neither larger-limit boundary inherits a verdict from these results.

The bundled valid-package directive expands to the exact 417,285-byte context
package with SHA-256
`245164375c795425ec7e439a6377e85f44bba9a7e8deca3b7b6f422fbb2c6bc7`
and runs its manifest verification and semantic decoding path. This is parser
path evidence only, not a correctness or fidelity verdict for the resulting
map.

## Toolchain and exact local campaigns

The exact committed source used pinned nightly `nightly-2026-08-11`,
cargo-fuzz 0.13.2, x86_64-pc-windows-msvc, and the MSVC ASan runtime with
SHA-256
`7f901a239979c49b36a3b18ecd1843f551f94b5879585bded41a650c5b71f35f`:

```text
pwsh -NoProfile -File .\tools\run-windows-rt0-sanitizers.ps1 -Target context_manifest
pwsh -NoProfile -File .\tools\run-windows-rt0-sanitizers.ps1 -Target context_source_inventory
pwsh -NoProfile -File .\tools\run-windows-rt0-sanitizers.ps1 -Target context_package
```

| Target | Seeds | Encoded bytes | `max_len` | Executed | New units | Avg/s | Slowest | Peak RSS | Result |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|
| `context_manifest` | 10 | 12,044 | 65,537 | 100,000 | 1,788 | 11,111 | 0 s | 367 MiB | pass |
| `context_source_inventory` | 12 | 2,307 | 16,385 | 100,000 | 1,910 | 1,408 | 0 s | 494 MiB | pass |
| `context_package` | 11 | 151 | 2,097,153 | 100,000 | 1,015 | 6 | 0 s | 464 MiB | pass |

Each wrapper exited 0. Across 300,000 units there were zero crashes, timeouts,
sanitizer findings, or failure artifact files. Each helper removed its copied
campaign corpus and empty campaign parent, left tracked corpora unchanged, and
restored a clean worktree.

The three local executable SHA-256 values were respectively
`a8fd4f07e3ffdc1cce931954a324a30ec69c7691ec5147b9572a6ce413213168`,
`26ad129b519d53c423bbaec6c10c5a8bc77fb71504b4700a560422349b9937bb`,
and `251a1e85bf40e201f62d3708629ddc818661ea1b7ccbb8f80f52b5f3e9e87376`.
They are local build identities, not release identities.

LibFuzzer's seed was not explicitly fixed, so new-unit, throughput, and memory
values are observations rather than deterministic regression thresholds. The
package target's observed six executions per second reflects repeated hashing,
verification, and semantic decoding of candidates including the real bundled
asset path; it remained bounded and completed rather than supplying a
performance claim. The targets have no provider or application network path.
Build-tool cache or registry traffic was not instrumented, so no broader
network claim is made.

## Focused and aggregate validation

Focused checks passed:

- `git diff --check`, root/fuzz rustfmt, and added-line spelling;
- PowerShell syntax parsing and actionlint;
- stable fuzz-package checking and warning-denied Clippy for `xtask` and fuzz;
- all 11 focused harness tests: three manifest, four source-inventory, and four
  package tests;
- all three pinned-nightly sanitizer target builds; and
- all 42,192 deterministic fuzz-smoke cases.

One authoritative `cargo xtask ci` execution exited 0 on the exact reviewed
source and tree:

- 1,743/1,743 Rust Nextest cases passed with zero skipped;
- 251/251 selected locked offline Python cases passed with one external-XSD
  marker deselected;
- 22/22 EarthScope libmseed differential cases completed: 12 equivalent
  accepts, three both-rejects, six project-stricter results, and one reference
  crash/project reject;
- 42,192 deterministic non-sanitized cases ran over 192 files and 74,670 bytes,
  corpus-set SHA-256
  `890efc31cfe37db89562585b1d514a348a2e7343cc49077118b5765bf9a0c3a2`;
  and
- format, workspace/fuzz checks, all-feature and fuzz Clippy, doctests,
  rustdoc, root/fuzz dependency policies, bundled Natural Earth verification,
  Ruff, strict mypy, typos, actionlint, Taplo, and repository lints passed.

The first sandboxed aggregate attempt reached the dependency-policy stage but
could not acquire the external Cargo advisory-database lock because that
outside-workspace path was read-only. It is excluded. The same command on the
same exact source and tree then exited 0 with ordinary local filesystem access
and is the authoritative aggregate result.

The software-completion command remains intentionally nonzero: 21 implemented,
25 partial, 50 not implemented, zero externally blocked, one superseded, and
zero stale rows.

## Deterministic corpus observations

The deterministic, non-sanitized smoke gate reports:

| Target | Files | Encoded bytes | Cases | Corpus SHA-256 |
|---|---:|---:|---:|---|
| `context_manifest` | 10 | 12,044 | 2,358 | `f7c1884b64a039d05c68e6e30658412bc2cc78974d4c36fdee76cbe7104adcb1` |
| `context_source_inventory` | 12 | 2,307 | 1,780 | `c63c20c5204bb8208fd0264313927ca55c12ee87bf224c58f818f1b6d68b2d18` |
| `context_package` | 11 | 151 | 1,357 | `897c527b4e93d749f1546b0226a67b52ea6b253085245377f633d923e2312a26` |

That gate labels external context data as present and sanitizer instrumentation
as false. It is deterministic regression evidence, not a substitute for the
three ASan campaigns.

## Hosted observation

GitHub Actions run `33319917652` targeted exact reviewed head `238c855` and
created 24 jobs, including all three newly registered targets. Every job had
runner ID 0, an empty `steps` array, and a short completed-failure lifetime.
Context jobs `99279972493`, `99279972495`, and `99279972498` each state that the
job was not started because recent account payments failed or the spending
limit needed to be increased.

This supplies no hosted Linux, macOS, second-Windows, sanitizer, coverage, or
independent execution evidence. It is an account-level runner refusal, not a
code-test result; the complete local evidence does not replace those absent
dimensions.

## Gate and claim impact

| Boundary | Verdict | Evidence limit |
|---|---|---|
| current 64-KiB context-manifest policy | `pass` | 100,000 local units, one host/toolchain |
| pinned 16-KiB source-inventory policy | `pass` | 100,000 local units, one host/toolchain |
| bundled 2-MiB context-package policy | `pass` | 100,000 local units, one host/toolchain |
| source-inventory 128-KiB compiled maximum | not run | explicitly outside the pinned target policy |
| quantized-package 16-MiB compiled maximum | not run | explicitly outside the bundled target policy |
| SC-RS-10 parser fuzzing | `partial` | larger-limit dispositions, broader campaigns, and review remain |
| G04 untrusted-input security | `no_go` | SEC-001 requirements remain incomplete |
| global SEC-001 | open | broader lineage, triage, review, and transport remain |
| aggregate G01-G11 activation | `no_go` | no authority, provider, host, or run evidence changed |

These results close the previously named current-policy local campaign gaps for
the three context targets only. The StationXML 64-MiB configurable maximum,
source-inventory 128-KiB maximum, quantized-package 16-MiB maximum, exact-current
audit of older parser campaigns, observed remote and longer campaigns, a named
parser triage owner, production transport-authentication disposition, future
parser coverage, and independent security review remain absent.

No endpoint, target DNS lookup, socket, provider payload, credential, ACL/sync/
backup/clock change, system-PATH change, or execution-policy change occurred.
No cartographic fidelity, official-boundary, complete-exposure, durability/
recovery, latency, throughput, availability, scientific, warning, public-
candidate, or operational claim follows.

## Next bounded action

Audit every remaining registered parser target against exact-current sanitizer
lineage and record explicit dispositions for the larger StationXML, source-
inventory, and quantized-package ceilings. Select and run only the next exact
uncovered production-policy boundary, then prepare the bounded evidence package
for named independent security review without treating review preparation as a
gate pass.
