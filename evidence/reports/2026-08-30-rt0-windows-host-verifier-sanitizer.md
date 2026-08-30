# RT0 Windows host-verifier sanitizer report

## Identity and scope

- Date: 2026-08-30 America/New_York
- Gate IDs: G04; SC-RS-10
- Evidence classes: 5 for bounded generated-input AddressSanitizer campaigns
  and 6 for shared-source, runner, cleanup, local-gate, and repository
  observations
- Public reviewed source commit:
  `3de22ab63805bccbda4d5f42e897968a216039f4`
- Public PR: #138, merged at
  `0f1c906934ab275467dac809075cf0a631ee0cf2`
- Exact source and merge tree:
  `b1eb3244405fe785e2c3e09e1acd02a3cf0c67ed`
- Machine report: `2026-08-30-rt0-windows-host-verifier-sanitizer.json`
- Machine-report SHA-256:
  `937624688354f7e7348d6419c57f798ae565ed097489015a777d22f0f2c0eff8`

This report covers the shared production byte boundary and one owned local x64
Windows AddressSanitizer campaign for the protected Windows-verifier private
input. It also records an exact-source RT0-control regression campaign because
the same refactor redirected that fuzz binary through the shared library. It is
not a remote or long-duration campaign, independent security review, proof of
defect absence, actual host verification, host remediation, provider run, or
G04/SEC-001 closure.

## Shared production boundary

Before PR #138, the Windows-verifier private-input decoder was compiled only
inside the `xtask` binary. Deterministic smoke called that binary module, but the
separate fuzz crate could not register it as a cargo-fuzz target without
duplicating or bypassing production code.

PR #138 makes `xtask` a library plus CLI and exports only narrow wrappers:

- `xtask::run_rt0_reference_host` is the CLI's reference-host entry;
- `xtask::exercise_rt0_windows_host_verifier_fuzz_input` reaches the same
  private-input decoder used by that CLI; and
- `xtask::exercise_rt0_control_fuzz_input` preserves the existing RT0-control
  harness on the same library surface.

The binary no longer compiles private duplicate modules. The deterministic
runner and both cargo-fuzz binaries call the library wrappers. The production
private-input decoder remains a strict canonical, unknown-field-denying,
1-MiB-bounded parser with its existing nested policy, path, SID, ACL, change-
record, and clock-sample validation. No verifier behavior, host mutation
authority, or provider authority changed.

The new sanitizer `max_len` is 1,048,577 bytes: the exact 1-MiB input ceiling
plus one byte so the same target can reach the pre-deserialization overbound
refusal. Public README, the hosted matrix, and the clean-tree Windows runner all
bind that value. The reviewed three-seed corpus remains 11 bytes with SHA-256
`91486d41c24d8aaa13929046b4702a298defe35a5659a2fd6964d072006d5070`.

## Toolchain and exact local campaigns

Both commands used committed source, pinned nightly
`nightly-2026-08-11`, cargo-fuzz 0.13.2, x86_64-pc-windows-msvc, and the MSVC
ASan runtime with SHA-256
`7f901a239979c49b36a3b18ecd1843f551f94b5879585bded41a650c5b71f35f`:

```text
pwsh -NoProfile -File .\tools\run-windows-rt0-sanitizers.ps1 -Target rt0_windows_host_verifier
pwsh -NoProfile -File .\tools\run-windows-rt0-sanitizers.ps1 -Target rt0_control
```

| Target | Seeds | `max_len` | Executed | New units | Avg/s | Slowest | Peak RSS | Result |
|---|---:|---:|---:|---:|---:|---:|---:|---|
| `rt0_windows_host_verifier` | 3 | 1,048,577 | 100,000 | 1,130 | 10,000 | 0 s | 435 MiB | pass |
| `rt0_control` regression | 17 | 262,146 | 100,000 | 1,571 | 20,000 | 0 s | 213 MiB | pass |

The aggregate is 200,000 units with zero crash, timeout, sanitizer finding, or
failure artifact. Each wrapper removed its copied generated corpus and empty
campaign parent; tracked corpora remained unchanged and the worktree was clean.
LibFuzzer's default seed was not explicitly fixed, so new-unit, throughput, and
peak-memory figures are observations rather than deterministic regression
values.

The local executable SHA-256 values were:

- `rt0_windows_host_verifier`:
  `b9f26409a07d1320c7dcd597dc78173fff488c48aaf83d1ccccd4a049860cbf4`;
  and
- `rt0_control`:
  `691cbd82394958987b03f10bb5263ca193a61a49e90160c186f5388093425fbc`.

These are local build identities, not release identities. The target contains
no provider or application network path. Build-tool cache/registry traffic was
not instrumented, so no broader network claim is made.

## Focused and aggregate validation

Focused checks passed 16 `xtask` library tests and 228 binary tests, all 41,132
deterministic fuzz-smoke cases, warnings-denied workspace/fuzz Clippy, and the
pinned-nightly sanitizer build. This verifies that the relocated modules retain
their existing unit tests and that the deterministic corpus calls the same
library wrappers as cargo-fuzz.

One authoritative uninterrupted `cargo xtask ci` command exited 0 on the exact
reviewed source/tree:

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

The software-completion command remains intentionally nonzero: 21 implemented,
25 partial, 50 not implemented, zero externally blocked, one superseded, and
zero stale rows.

## Excluded development attempt

The first dirty-tree focused check is not evidence. Moving only the verifier
module initially exposed one test dependency on the existing RT0-control
baseline fixture, while the fuzz check attempted a registry update blocked by
the network-restricted sandbox. The final source moves the unchanged
RT0-control harness to the same library, resolves the fuzz lock offline, and
passes every focused and aggregate gate above. Nothing from the incomplete
attempt contributes to the verdict.

## Hosted observation

GitHub Actions run `33300448873` targeted exact reviewed head `3de22ab` and
created 17 jobs, including the new verifier target. Every job had an empty
`steps` array and completed in two to three seconds. The inspected annotation
for job `99227471838` states that it was not started because recent account
payments failed or the spending limit needed to be increased.

This supplies no hosted Linux, macOS, second-Windows, sanitizer, coverage, or
independent execution evidence. It is an account-level runner refusal, not a
code-test result; the exact local evidence does not replace those absent
dimensions.

## Gate and claim impact

| Boundary | Verdict | Evidence limit |
|---|---|---|
| shared CLI/deterministic/cargo-fuzz source | `pass` | exact source and component tests |
| current Windows-verifier owned sanitizer | `pass` | 100,000 local units, one host/toolchain |
| current RT0-control regression sanitizer | `pass` | 100,000 local units, one host/toolchain |
| SC-RS-10 parser fuzzing | `partial` | remaining targets and review are absent |
| G04 untrusted-input security | `no_go` | SEC-001 requirements remain incomplete |
| global SEC-001 | open | other targets, remote/longer runs, triage, review, and transport remain |
| aggregate G01-G11 activation | `no_go` | no host, authority, provider, or run evidence changed |

The configuration, acquisition-exposure, capture-run-ledger, StationXML,
context-manifest, context-source-inventory, and context-package targets still
lack owned Windows sanitizer campaigns. Observed remote and longer campaigns,
named parser triage, production transport-authentication disposition, and
independent security review also remain absent.

No endpoint, DNS lookup by a target, socket, INFO or waveform command, provider
payload, credential, ACL/sync/backup/clock policy change, system-PATH change, or
execution-policy change occurred. No complete-exposure, durability/recovery,
latency, throughput, availability, scientific, warning, public-candidate, or
operational claim follows.

## Next bounded action

Register and run the owned Windows AddressSanitizer campaign for the bounded
configuration parser target, preserving its existing corpus and exact
maximum-plus-one refusal. Continue the remaining registered targets in
dependency order; do not substitute sanitizer results for the separate
authority-bound host-remediation/verifier/re-probe sequence.
