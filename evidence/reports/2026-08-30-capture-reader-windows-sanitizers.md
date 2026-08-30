# Format-1 capture-reader Windows sanitizer report

## Identity and scope

- Date: 2026-08-30 America/New_York
- Gate IDs: G04; SC-RS-10
- Evidence classes: 5 for the bounded generated-input AddressSanitizer
  campaigns and 6 for exact artifact-lineage, registration, cleanup, local-
  gate, and repository observations
- Public reviewed source commit:
  `cd1eee03712da3a05159189290c142c43cd58f0d`
- Public PR: #143, merged at
  `fe629a2542dab096802f93d2bd4adf0f1f1a11ae`
- Exact source and merge tree:
  `10b0b2852bfd9576cf21eca3df8a2890920dea9f`
- Machine report: `2026-08-30-capture-reader-windows-sanitizers.json`
- Machine-report SHA-256:
  `93872bfbd00026dbfb23fe0b707b75ac17d13b928fbe1274f71f5ef36e192604`

This report covers one owned local x64 Windows AddressSanitizer campaign for
each current format-1 capture-envelope and capture-manifest production reader.
It also records an artifact-identity audit of all 16 registered targets. It
does not change capture formats or parser semantics, prove parser-defect
absence, establish durability or recovery, authorize provider contact, replace
remote or longer campaigns or independent review, or close G04 or SEC-001.

## Why the rerun was required

The format-1 readers previously had a 2026-08-12 campaign, but both current
production source files changed afterward. `envelope.rs` changed through later
capture-ledger integration, and `manifest.rs` changed through normalization,
assembly, and reservation-aware capture work. An old binary result therefore
could not be silently inherited by the current implementation even though the
released format remained version 1.

The audit found a different outcome for the three older provider-side targets:

- `provider_audit` production parser, STREAMS XML parser, and wrapper hashes
  still exactly match the hashes in the final parser campaign record;
- `inventory_text` still uses parser SHA-256
  `c42661b316affc656298b9e8824d728e027c3804cca098ac6695efc3aa8290b8`,
  and its wrapper has not changed since that campaign lineage; and
- `http_response` still uses parser SHA-256
  `516fa8f18276acb4dd54f225e958bcac348c7de3a9872460a4b05f29a24ec49e`,
  and its wrapper has not changed since that campaign lineage.

The other 11 targets had exact-current campaigns in the immediately preceding
milestones. The only source-changed gaps were therefore `capture_envelope` and
`capture_manifest`. Artifact equality is class-6 lineage evidence, not a new
sanitizer run or a claim that future edits inherit an old result.

## Production boundaries and registration

The shared harness calls `eew_capture::decode_envelope` and
`eew_capture::verify_manifest_bytes` directly. Public PR #143:

- raises the hosted and clean-tree Windows `capture_envelope` campaign ceiling
  from the old 256-KiB development bound to 16,842,775 bytes: the 22-byte fixed
  prefix, 64-KiB header maximum, 16-MiB payload maximum, and one refusal byte;
- adds one 36-byte exact-only
  `envelope-payload-repeat:00:16777217` seed whose fallibly allocated expansion
  is 16,777,239 bytes and reaches the typed production payload-over-limit
  refusal;
- retains the existing compact 64-KiB-plus-one header declaration and direct
  fuzzer-input access to the complete registered envelope ceiling;
- adds both format-1 targets to the clean-tree Windows runner; and
- retains the manifest target's 262,144-byte harness policy and compact exact
  65,537-byte manifest-object refusal.

The manifest target's referenced chunk still delegates to the same separately
covered envelope decoder. The manifest-specific claim is the current 64-KiB
manifest admission and composite reader path, not an independent second
maximum-size envelope campaign.

Six focused harness tests bind arbitrary-input behavior, generic compact-seed
bounds, the exact payload maximum-plus-one expansion and typed refusal, exact-
only directive rejection, manifest maximum-plus-one refusal, and the reviewed
envelope and manifest success paths. No provider byte, capture format, writer,
storage policy, application path, or released reader compatibility changed.

## Toolchain and exact local campaigns

The exact committed source used pinned nightly `nightly-2026-08-11`,
cargo-fuzz 0.13.2, x86_64-pc-windows-msvc, and the MSVC ASan runtime with
SHA-256
`7f901a239979c49b36a3b18ecd1843f551f94b5879585bded41a650c5b71f35f`:

```text
pwsh -NoProfile -File .\tools\run-windows-rt0-sanitizers.ps1 -Target capture_envelope
pwsh -NoProfile -File .\tools\run-windows-rt0-sanitizers.ps1 -Target capture_manifest
```

| Target | Seeds | Encoded bytes | `max_len` | Executed | New units | Avg/s | Slowest | Peak RSS | Result |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|
| `capture_envelope` | 9 | 1,851 | 16,842,775 | 100,000 | 889 | 50,000 | 0 s | 346 MiB | pass |
| `capture_manifest` | 8 | 5,771 | 262,144 | 100,000 | 760 | 50,000 | 0 s | 191 MiB | pass |

Each wrapper exited 0. Across 200,000 units there were zero crashes, timeouts,
sanitizer findings, or failure artifact files. Each helper removed its copied
campaign corpus and empty campaign parent, left tracked corpora unchanged, and
restored a clean worktree.

The local executable SHA-256 values were
`5a6f27516a54d195b1dbd66cc32d19caac248b798c8e5a7b647f226bd33f0abc`
for the envelope target and
`f36ab454900aeb59f3af95468c9a08353cc8d9064c411e33b4dc9787592a11e4`
for the manifest target. They are local build identities, not release
identities.

LibFuzzer's seed was not explicitly fixed, so new-unit, throughput, and memory
values are observations rather than deterministic regression thresholds. The
targets have no provider or application network path. Build-tool cache or
registry traffic was not instrumented, so no broader network claim is made.

## Focused and aggregate validation

Focused checks passed:

- `git diff --check`, root/fuzz rustfmt, and added-line spelling;
- PowerShell syntax parsing and actionlint;
- all six capture-harness tests;
- stable and pinned-nightly builds for both fuzz targets;
- warning-denied Clippy for `xtask` and the fuzz package; and
- all 42,463 deterministic fuzz-smoke cases.

One authoritative `cargo xtask ci` execution exited 0 on the exact reviewed
source and tree:

- 1,745/1,745 Rust Nextest cases passed with zero skipped;
- 251/251 selected locked offline Python cases passed with one external-XSD
  marker deselected;
- 22/22 EarthScope libmseed differential cases completed: 12 equivalent
  accepts, three both-rejects, six project-stricter results, and one reference
  crash/project reject;
- 42,463 deterministic non-sanitized cases ran over 193 files and 74,706 bytes,
  corpus-set SHA-256
  `41705308484d113586a6c6470bd258579a32e5447c8d109a47a2097e65d97854`;
  and
- format, workspace/fuzz checks, all-feature and fuzz Clippy, doctests,
  rustdoc, root/fuzz dependency policies, bundled Natural Earth verification,
  Ruff, strict mypy, typos, actionlint, Taplo, and repository lints passed.

The software-completion command remains intentionally nonzero: 21 implemented,
25 partial, 50 not implemented, zero externally blocked, one superseded, and
zero stale rows.

## Deterministic corpus observations

The deterministic, non-sanitized smoke gate reports:

| Target | Files | Encoded bytes | Cases | Corpus SHA-256 |
|---|---:|---:|---:|---|
| `capture_envelope` | 9 | 1,851 | 2,279 | `33907b3a2b8ca8585540597aca93c931c5dfb0124ef38828c7f7054e6088bec5` |
| `capture_manifest` | 8 | 5,771 | 1,944 | `d344d0ce6960040a0e1d29741258f12a93d6833356d3ccc690c8bc705fe5d115` |

That gate labels external capture data and sanitizer instrumentation as false.
It is deterministic regression evidence, not a substitute for the two ASan
campaigns.

## Hosted observation

GitHub Actions run `33322050983` targeted exact reviewed head `cd1eee0` and
created 24 jobs. Every job had runner ID 0, an empty `steps` array, and a short
completed-failure lifetime. Capture jobs `99285624441` and `99285624671` each
state that the job was not started because recent account payments failed or
the spending limit needed to be increased.

This supplies no hosted Linux, macOS, second-Windows, sanitizer, coverage, or
independent execution evidence. It is an account-level runner refusal, not a
code-test result; the complete local evidence does not replace those absent
dimensions.

## Gate and claim impact

| Boundary | Verdict | Evidence limit |
|---|---|---|
| current format-1 envelope header/payload policy | `pass` | 100,000 local units, one host/toolchain |
| current format-1 manifest policy and reader path | `pass` | 100,000 local units, one host/toolchain |
| all 16 registered target implementation identities | `pass` | current campaigns or exact frozen artifact identity |
| larger configurable parser-limit dispositions | incomplete | no verdict silently inherited |
| SC-RS-10 parser fuzzing | `partial` | broader campaigns, triage, transport, and review remain |
| G04 untrusted-input security | `no_go` | SEC-001 requirements remain incomplete |
| global SEC-001 | open | broader evidence, ownership, review, and transport remain |
| aggregate G01-G11 activation | `no_go` | no authority, provider, host, or run evidence changed |

These results close the exact-current local campaign gap for the two changed
format-1 readers only. StationXML's configurable 64-MiB maximum, source-
inventory's 128-KiB maximum, and the quantized package's 16-MiB maximum still
need explicit non-inheritance and current-production-policy dispositions.
Observed remote and longer campaigns, a named parser triage owner, production
transport-authentication disposition, future parser coverage, and independent
security review remain absent.

No endpoint, target DNS lookup, socket, provider payload, credential, ACL/sync/
backup/clock change, system-PATH change, or execution-policy change occurred.
No complete-exposure, durability/recovery, latency, throughput, availability,
scientific, warning, public-candidate, or operational claim follows.

## Next bounded action

Record explicit non-inheritance and current-production-policy dispositions for
the StationXML 64-MiB, source-inventory 128-KiB, and quantized-package 16-MiB
compiled maxima. Then assemble the exact target/limit/corpus/campaign/triage
inventory for a named independent parser-security review without treating
review preparation as a gate pass.
