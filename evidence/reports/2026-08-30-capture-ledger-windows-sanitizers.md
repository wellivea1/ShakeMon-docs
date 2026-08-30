# Capture-ledger Windows sanitizer report

## Identity and scope

- Date: 2026-08-30 America/New_York
- Gate IDs: G04; SC-RS-10
- Evidence classes: 5 for the bounded generated-input AddressSanitizer
  campaigns and 6 for registration, cleanup, local-gate, and repository
  observations
- Public reviewed source commit:
  `06ea5f7de128d65f1f397c9ddfcee71680f85a2f`
- Public PR: #140, merged at
  `e61ef20e22ea5fb22254ecc4dea23030d4b8f8c3`
- Exact source and merge tree:
  `d31671d177721790448e05e83cda213a777e0a93`
- Machine report: `2026-08-30-capture-ledger-windows-sanitizers.json`
- Machine-report SHA-256:
  `3143a3a07c517c609754d1c323b5eaa794c904e87e13e44195a061779897b18f`

This report covers registration and one owned local x64 Windows
AddressSanitizer campaign each for the acquisition-exposure and versioned
capture-run-ledger object decoders. It does not change parser semantics, enable
a provider, prove defect absence, replace remote or longer campaigns or
independent review, establish complete exposure or durability, or close G04 or
SEC-001.

## Production boundaries and registration

The existing `acquisition_exposure` target calls
`eew_capture::verify_acquisition_exposure_object_bytes`; the existing
`capture_run_ledger` target calls
`eew_capture::verify_capture_run_ledger_object_bytes_versioned`, preserving
both version-1 and version-2 readers. Each production decoder rejects an object
over 64 KiB before unbounded work and enforces the object kind, filename,
canonical JSON, schema, hash-chain, and cross-object invariants applicable to
its boundary. The deterministic smoke wrappers call those same public
production APIs. No alternate parser or bypass was introduced.

Public PR #140 registers both targets in three places:

- the hosted Linux AddressSanitizer matrix;
- the clean-tree Windows sanitizer runner and its default target set; and
- the README's exact commands, production-boundary list, and ceiling rationale.

The registered `max_len` is 66,048 bytes. It contains the 64-KiB production
object ceiling plus 512 bytes for the bounded filename, newline, and compact
directive framing consumed by each harness. The reviewed
`exposure-repeat:` and `ledger-repeat:` seeds expand inside the harness to an
exact 65,537-byte object, so the production maximum-plus-one refusal remains
reachable without committing a large seed. Focused tests bind that behavior.

The reviewed corpora were not changed. Acquisition exposure retains eight
files, 3,070 bytes, 1,864 deterministic cases, and corpus SHA-256
`557c950cb2f695a37d6d5b9841fae5673edeb8b1e9789a73e360fb67e3761753`.
Capture-run ledger retains 12 files, 7,150 bytes, 2,932 deterministic cases,
and corpus SHA-256
`1abcfad24dace25c9c0adc5939c5952af8d88d2e59ac5d74af9cabfaaac24a5a`.
No configuration value, provider authority, application wiring, filesystem
root, or execution policy changed.

## Toolchain and exact local campaigns

The exact committed source used pinned nightly `nightly-2026-08-11`,
cargo-fuzz 0.13.2, x86_64-pc-windows-msvc, and the MSVC ASan runtime with
SHA-256
`7f901a239979c49b36a3b18ecd1843f551f94b5879585bded41a650c5b71f35f`:

```text
pwsh -NoProfile -File .\tools\run-windows-rt0-sanitizers.ps1 -Target acquisition_exposure
pwsh -NoProfile -File .\tools\run-windows-rt0-sanitizers.ps1 -Target capture_run_ledger
```

| Target | Seeds | Bytes | `max_len` | Executed | New units | Avg/s | Slowest | Peak RSS | Result |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|
| `acquisition_exposure` | 8 | 3,070 | 66,048 | 100,000 | 1,871 | 20,000 | 0 s | 259 MiB | pass |
| `capture_run_ledger` | 12 | 7,150 | 66,048 | 100,000 | 1,805 | 16,666 | 0 s | 316 MiB | pass |

Both authoritative wrappers exited 0 with zero crash, timeout, sanitizer
finding, or failure artifact file. They removed their copied campaign corpora
and empty campaign parents, left tracked corpus files unchanged, and restored a
clean worktree. Cargo-fuzz's normal empty artifact directories remained and
contained zero files.

The acquisition-exposure executable SHA-256 was
`011f191d6cfeee68133a63d0fbdbf9ef3dbfbe56c0e09d036d465fd1cba87bae`;
the capture-run-ledger executable SHA-256 was
`06b432a6eb7e76884b001a9806576ef60f4583e6e52de5892ff4f46e22ff30cf`.
These are local build identities, not release identities.

LibFuzzer's seed was not explicitly fixed, so new-unit, throughput, and memory
values are observations rather than deterministic regression thresholds. The
targets have no provider or application network path. Build-tool cache or
registry traffic was not instrumented, so no broader network claim is made.

## Focused and aggregate validation

Focused checks passed:

- `git diff --check`;
- PowerShell syntax parsing;
- actionlint on the edited workflow;
- both offline fuzz-package checks;
- both exact maximum-plus-one harness/production-refusal tests;
- all 41,132 deterministic fuzz-smoke cases; and
- individual pinned-nightly builds for both sanitizer targets.

One authoritative `cargo xtask ci` execution exited 0 on the exact reviewed
source and tree:

- 1,731/1,731 Rust Nextest cases passed with zero skipped;
- 251/251 selected locked offline Python cases passed with one external-XSD
  marker deselected;
- 22/22 EarthScope libmseed differential cases completed: 12 equivalent
  accepts, three both-rejects, six project-stricter results, and one reference
  crash/project reject;
- 41,132 deterministic non-sanitized cases ran over 188 files and 74,542 bytes,
  corpus-set SHA-256
  `1074dfb6e4c644bdf5a880fa9c1d56b03ad9f6153a043fb6160deb6f4cb24f6e`;
  and
- format, workspace/fuzz checks, all-feature and fuzz Clippy, doctests,
  rustdoc, root/fuzz dependency policies, bundled Natural Earth, Ruff, strict
  mypy, typos, actionlint, Taplo, and repository lints passed.

Two attempts are excluded from evidence. Cargo-fuzz 0.13.2 rejected an
attempted two-target build invocation because it accepts one target per build;
it ran no campaign, and both individual builds subsequently passed. An earlier
capture-run-ledger command left no live process, copied corpus, or failure
artifact, but its final console statistics could not be recovered. A fresh
exact-tree campaign was run with retained output, and only that complete rerun
supports the capture-run-ledger verdict.

The software-completion command remains intentionally nonzero: 21 implemented,
25 partial, 50 not implemented, zero externally blocked, one superseded, and
zero stale rows.

## Hosted observation

GitHub Actions run `33304147538` targeted exact reviewed head `06ea5f7` and
created 20 jobs, including both newly registered targets. Every job had runner
ID 0, an empty `steps` array, and a two-to-three-second lifetime. The
annotations for capture-run-ledger job `99237579277` and acquisition-exposure
job `99237579336` state that they were not started because recent account
payments failed or the spending limit needed to be increased.

This supplies no hosted Linux, macOS, second-Windows, sanitizer, coverage, or
independent execution evidence. It is an account-level runner refusal, not a
code-test result; the local evidence does not replace those absent dimensions.

## Gate and claim impact

| Boundary | Verdict | Evidence limit |
|---|---|---|
| current acquisition-exposure owned sanitizer | `pass` | 100,000 local units, one host/toolchain |
| current versioned capture-run-ledger owned sanitizer | `pass` | 100,000 local units, one host/toolchain |
| SC-RS-10 parser fuzzing | `partial` | remaining targets and review are absent |
| G04 untrusted-input security | `no_go` | SEC-001 requirements remain incomplete |
| global SEC-001 | open | other targets, remote/longer runs, triage, review, and transport remain |
| aggregate G01-G11 activation | `no_go` | no authority, provider, host, or run evidence changed |

StationXML still needs harness hardening before an owned campaign can cover its
production boundary: its current 524,292-byte sanitizer bound is far below the
16-MiB production document ceiling, and its harness lacks an equivalent compact
repeat directive. Context-manifest, context-source-inventory, and
context-package also still lack owned Windows campaigns. Observed remote and
longer campaigns, named parser triage, production transport-authentication
disposition, and independent security review remain absent.

No endpoint, target DNS lookup, socket, INFO or waveform command, provider
payload, credential, ACL/sync/backup/clock change, system-PATH change, or
execution-policy change occurred. No complete-exposure, durability/recovery,
latency, throughput, availability, scientific, warning, public-candidate, or
operational claim follows.

## Next bounded action

Harden the StationXML fuzz harness so a compact reviewed seed reaches the
production 16-MiB document ceiling plus one refusal byte through the exact
production reader. Register that honest harness bound in hosted and clean-tree
Windows policies, then run its owned Windows AddressSanitizer campaign. Do not
misrepresent the present 524,292-byte setting as production-maximum coverage.
