# Configuration-parser Windows sanitizer report

## Identity and scope

- Date: 2026-08-30 America/New_York
- Gate IDs: G04; SC-RS-10
- Evidence classes: 5 for the bounded generated-input AddressSanitizer campaign
  and 6 for registration, cleanup, local-gate, and repository observations
- Public reviewed source commit:
  `6740cae81049a015025b18838086a671d0aa383d`
- Public PR: #139, merged at
  `f6825643450dbcd7eb41d0e4a2e672f9ecbd2b04`
- Exact source and merge tree:
  `17995376cff77d16da5e584762793246f6b9ea44`
- Machine report: `2026-08-30-configuration-windows-sanitizer.json`
- Machine-report SHA-256:
  `a4e085d50a21bb678cb03b8ad7c0ca95a6bdaec8abf9244dce645b135d446b8c`

This report covers registration and one owned local x64 Windows
AddressSanitizer campaign for the strict application-configuration parser. It
does not change parser semantics, enable a provider, prove defect absence,
replace remote/longer campaigns or independent review, or close G04/SEC-001.

## Production boundary and registration

The existing cargo-fuzz target calls
`eew_core::ValidatedConfig::from_toml_bytes` directly with a deterministic
platform-data root. That production reader rejects inputs over 64 KiB before
UTF-8/TOML deserialization, denies unknown fields, admits only supported schema
versions, and applies the same cross-field and path checks used by applications.
The deterministic smoke wrapper calls the same public production API. No new
parser or bypass was introduced.

Public PR #139 registers `configuration` in three places:

- the hosted Linux AddressSanitizer matrix;
- the clean-tree Windows sanitizer runner and its default target set; and
- the README's exact command, production-boundary list, and ceiling rationale.

The registered `max_len` is 65,537 bytes: the strict 64-KiB input ceiling plus
one byte so the target can reach both the maximum and the pre-deserialization
overbound refusal. The seven reviewed seeds were not changed. They retain 3,432
bytes, 1,793 deterministic cases, and corpus SHA-256
`1a840544cd332b165a3d0f611393f5d9d0cc54f9c886704a7d3ca7bd77af52bf`.

No configuration value, provider authority, application wiring, filesystem
root, or execution policy changed.

## Toolchain and exact local campaign

The exact committed source used pinned nightly `nightly-2026-08-11`,
cargo-fuzz 0.13.2, x86_64-pc-windows-msvc, and the MSVC ASan runtime with
SHA-256
`7f901a239979c49b36a3b18ecd1843f551f94b5879585bded41a650c5b71f35f`:

```text
pwsh -NoProfile -File .\tools\run-windows-rt0-sanitizers.ps1 -Target configuration
```

| Target | Seeds | Bytes | `max_len` | Executed | New units | Avg/s | Slowest | Peak RSS | Result |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|
| `configuration` | 7 | 3,432 | 65,537 | 100,000 | 3,209 | 5,882 | 0 s | 482 MiB | pass |

The wrapper exited 0 with zero crash, timeout, sanitizer finding, or failure
artifact file. It removed the copied campaign corpus and empty campaign parent,
left tracked corpus files unchanged, and restored a clean worktree. Cargo-fuzz's
normal empty `fuzz/artifacts/configuration` directory remained, containing zero
files. The local executable SHA-256 was
`1a5bdaf1d098e4ede33dd671ecdc2e8efc40e0bc691aca9344b2d130ae2068a2`;
it is a local build identity, not a release identity.

LibFuzzer's seed was not explicitly fixed, so new-unit, throughput, and memory
values are observations rather than deterministic regression thresholds. The
target has no provider/application network path. Build-tool cache or registry
traffic was not instrumented, so no broader network claim is made.

## Focused and aggregate validation

Focused checks passed:

- `git diff --check`;
- PowerShell syntax parsing;
- actionlint on the edited workflow;
- the offline configuration fuzz-package check;
- the exact core test for the 64-KiB-plus-one and non-UTF-8 refusals;
- all 41,132 deterministic fuzz-smoke cases; and
- the pinned-nightly configuration sanitizer build.

One authoritative `cargo xtask ci` rerun exited 0 on the exact reviewed
source/tree:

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

The first sandboxed aggregate is excluded evidence. It passed every reached
code, test, differential, and rustdoc gate, then failed before dependency
assessment because the sandbox exposed Cargo's external advisory-database lock
path as read-only. The same command was rerun on the same commit with ordinary
local filesystem access and exited 0; only that complete rerun supports the
aggregate verdict.

The software-completion command remains intentionally nonzero: 21 implemented,
25 partial, 50 not implemented, zero externally blocked, one superseded, and
zero stale rows.

## Hosted observation

GitHub Actions run `33302666539` targeted exact reviewed head `6740cae` and
created 18 jobs, including the new configuration target. Every job had runner
ID 0, an empty `steps` array, and a one-to-three-second lifetime. The annotation
for configuration job `99233556155` states that it was not started because
recent account payments failed or the spending limit needed to be increased.

This supplies no hosted Linux, macOS, second-Windows, sanitizer, coverage, or
independent execution evidence. It is an account-level runner refusal, not a
code-test result; the local evidence does not replace those absent dimensions.

## Gate and claim impact

| Boundary | Verdict | Evidence limit |
|---|---|---|
| current configuration owned sanitizer | `pass` | 100,000 local units, one host/toolchain |
| SC-RS-10 parser fuzzing | `partial` | remaining targets and review are absent |
| G04 untrusted-input security | `no_go` | SEC-001 requirements remain incomplete |
| global SEC-001 | open | other targets, remote/longer runs, triage, review, and transport remain |
| aggregate G01-G11 activation | `no_go` | no authority, provider, host, or run evidence changed |

Acquisition-exposure, capture-run-ledger, StationXML, context-manifest,
context-source-inventory, and context-package targets still lack owned Windows
sanitizer campaigns. Observed remote and longer campaigns, named parser triage,
production transport-authentication disposition, and independent security
review also remain absent.

No endpoint, DNS lookup by the target, socket, INFO or waveform command,
provider payload, credential, ACL/sync/backup/clock change, system-PATH change,
or execution-policy change occurred. No complete-exposure, durability/recovery,
latency, throughput, availability, scientific, warning, public-candidate, or
operational claim follows.

## Next bounded action

Register and run the owned Windows AddressSanitizer campaign for the bounded
`acquisition_exposure` parser target, preserving its reviewed corpus and current
registered input policy. Continue the remaining targets in dependency order;
do not substitute sanitizer evidence for the separately authority-bound host-
remediation/verifier/re-probe sequence.
