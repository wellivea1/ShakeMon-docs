# RT0 owned Windows sanitizer campaign report

## Identity and scope

- Date: 2026-08-30 America/New_York
- Gate IDs: G04; SC-RS-10
- Evidence classes: 5 for bounded generated-input sanitizer campaigns and 6
  for the runner, exact-source, cleanup, local-CI, and repository observations
- Public source commit under test:
  `8aae8ec17079e20a4b8684d55ddbb980e196dd1a`
- Public PR: #136, merged at
  `6e824b2294a525520236a92de26d6b3c0215cf86`
- Exact source and merge tree:
  `7c4967969d919bb3788df2440e335681c3638e7d`
- Machine report: `2026-08-30-rt0-owned-windows-sanitizer.json`
- Machine-report SHA-256:
  `c7bfa18a12b3409cab07423a65657ee93904022e5782cafc8bbeaa7c20af3a6a`

This report covers one owned local x64 Windows AddressSanitizer campaign for
each of the raw-activation, compressed format-2, and RT0 control/reference-host
parser targets. It is not a remote Linux campaign, long-duration fuzzing,
independent security review, candidate-host verification, provider run, or
proof that the tested code contains no memory-safety defect.

## Source change

Public PR #136 adds `tools/run-windows-rt0-sanitizers.ps1`. The helper:

- refuses any tree that is not clean and committed;
- pins nightly `nightly-2026-08-11` and `cargo-fuzz 0.13.2`;
- discovers the installed x64 MSVC AddressSanitizer runtime through `vswhere`;
- changes only the runner-process `PATH`, restoring it in `finally`;
- copies reviewed seeds into unique ignored directories under `target/`;
- fixes each target's run, input, timeout, and RSS bounds;
- deletes each generated corpus and the empty campaign parent; and
- reports source, tree, toolchain, runtime hash, target policy, and result.

The same PR corrects a latent hosted-workflow defect. The
`raw_capture_activation` matrix entry had no `max_len` even though the command
always passed `${{ matrix.max_len }}`. It now carries the harness ceiling
`262656`. README instructions name all three current RT0 targets and the local
Windows helper.

The final helper has 7,079 bytes and SHA-256
`1a421f79a0813902dd8e497f62eb4b8a996cec70e018daf45d7c78419737e896`.
The tested build used:

| Component | Exact identity |
|---|---|
| target | `x86_64-pc-windows-msvc` |
| Rust | `rustc 1.99.0-nightly (12c36e253 2026-08-10)` |
| Rustup toolchain | `nightly-2026-08-11` |
| cargo-fuzz | `0.13.2` |
| PowerShell | `7.6.4` |
| MSVC toolset | `14.51.36231` |
| ASan runtime SHA-256 | `7f901a239979c49b36a3b18ecd1843f551f94b5879585bded41a650c5b71f35f` |

No system `PATH`, Windows execution policy, ACL, indexing, sync, backup, clock,
provider, or other host configuration was changed.
The fuzz targets contain no provider or application network path. Cargo tool-
dependency network access was not instrumented, so this report makes no broader
claim about cache or registry traffic by the build tool itself.

## Final exact campaign

The default helper command ran from the clean exact source commit above and
exited 0 after all targets and cleanup:

```text
pwsh -NoProfile -File .\tools\run-windows-rt0-sanitizers.ps1
```

Every target used `-runs=100000`, `-timeout=5`, `-rss_limit_mb=1024`,
`-print_final_stats=1`, and the table's exact maximum input length. LibFuzzer's
default seed was not explicitly fixed, so new-unit and throughput figures are
observations rather than deterministic regression values.

| Target | Reviewed seeds copied | `max_len` | Executed | New units | Avg/s | Slowest | Peak RSS | Result |
|---|---:|---:|---:|---:|---:|---:|---:|---|
| `raw_capture_activation` | 6 | 262,656 | 100,000 | 2,835 | 5,000 | 0 s | 469 MiB | pass |
| `capture_v2` | 10 | 524,288 | 100,000 | 677 | 9,090 | 0 s | 349 MiB | pass |
| `rt0_control` | 16 | 262,146 | 100,000 | 1,554 | 25,000 | 0 s | 209 MiB | pass |

The aggregate is 300,000 executed units with zero crash, timeout, sanitizer
finding, or failure artifact. The tracked reviewed corpora were unchanged. The
unique generated campaign directories and their parent were absent after the
command, and the Git worktree remained clean.

The final build-specific target executable SHA-256 values were:

- `raw_capture_activation`:
  `4e6e6ff9c814a795f2fe3dc9a8900a0c18814e3fbe038cf67dae632bc911a7c6`;
- `capture_v2`:
  `f692881719031e5008b8dbdf16444eef8eaa074a80691de761be3428d05b2021`;
  and
- `rt0_control`:
  `aaedb8a58fc7063cd14d9d63445da9094212856a781cddb8884f68fbe17f44a6`.

Those executable identities describe this local build only. They are not
release identities and are not substitutes for source, tree, toolchain, corpus,
or runtime provenance.

## Attempts excluded from the verdict

Four observations are retained but do not supply the final verdict:

1. Windows PowerShell refused the dirty pre-commit script under its existing
   execution policy before script code ran. No policy was changed and no
   campaign started.
2. PowerShell 7 then reached the helper and produced the expected dirty-tree
   refusal. This is a negative runner check, not sanitizer evidence.
3. On initial source commit
   `0748df2adf91ef7493ea599519ecdf7933d7d590`, all three targets completed
   100,000 units and exited 0, but strict mode exposed a wrapper cleanup bug:
   the empty directory enumeration was `$null`, so `.Count` caused final exit
   1. The fix wraps the enumeration as an array. Because the wrapper and source
   identity were not final, those target runs are excluded from the final
   campaign verdict.
4. The first `cargo xtask ci` invocation on the final source passed through
   rustdoc, then the execution sandbox prevented `cargo-deny` from locking the
   external Cargo advisory cache because it was read-only. That process did not
   reach the remaining gates and is excluded. The same exact command was rerun
   with ordinary access to the existing Cargo cache and completed successfully.

No excluded attempt is counted toward the 300,000-unit result.

## Exact local aggregate

One authoritative uninterrupted `cargo xtask ci` command exited 0 on source
commit `8aae8ec17079e20a4b8684d55ddbb980e196dd1a`, tree
`7c4967969d919bb3788df2440e335681c3638e7d`:

- 1,719/1,719 registered Rust Nextest cases passed, with zero failed or
  skipped;
- 251/251 selected locked offline Python cases passed, with one registered
  caller-supplied-XSD marker deselected;
- 22/22 EarthScope libmseed differential cases completed;
- 40,965 deterministic non-sanitized fuzz-smoke cases ran over 187 reviewed
  files and 74,523 bytes, corpus-set SHA-256
  `e6b1435ec09c1c1f27303d73ed3965d74b8f23dc869106d3163f5d8063ac7d4e`;
  and
- format, workspace/fuzz checks, strict Clippy, doctests, rustdoc, both
  dependency policies, bundled-context verification, Ruff, strict mypy, typos,
  actionlint, and Taplo passed.

The software-completion command separately and correctly remained nonzero:
21 implemented, 25 partial, 50 not implemented, zero externally blocked, one
superseded, and zero invalid/stale rows. This is expected continuation-required
state, not a failed milestone gate.

## Hosted observation

GitHub Actions run `33294872611` targeted the exact source commit and created 16
jobs. Every job had an empty step list and completed before obtaining a runner.
The inspected annotation states that the job was not started because recent
account payments had failed or the spending limit needed to be increased.

This supplies no hosted Linux, macOS, second-Windows, sanitizer, coverage, or
independent execution evidence. Its failure conclusion is an account-level
runner refusal rather than a code-test result; the complete local evidence does
not replace the absent hosted dimensions.

## Gate and claim impact

| Boundary | Verdict | Evidence limit |
|---|---|---|
| exact three-target owned Windows sanitizer subcheck | `pass` | evidence class 5, one bounded local campaign |
| runner isolation and cleanup | `pass` | evidence class 6, exact final command |
| G04 untrusted-input security | `no_go` | independent review and other required boundaries remain absent |
| SC-RS-10 parser fuzzing | `partial` | stronger for these three targets only |
| global SEC-001 | open | future parsers, remote/longer campaigns, named triage, transport disposition remain |
| aggregate G01-G11 activation | `no_go` | all hard gates must pass together before payload contact |

The owned-sanitizer absence is closed only for the exact current
`raw_capture_activation`, `capture_v2`, and `rt0_control` targets. In particular,
the separate `rt0_windows_host_verifier` target still has deterministic finite
smoke only. Configuration, acquisition-exposure, capture-run-ledger,
StationXML, context-manifest, context-source-inventory, and context-package
sanitizer campaigns also remain absent. No named parser-triage owner,
independent security review, observed remote Linux campaign, longer campaign,
or production transport-authentication disposition exists.

No provider was constructed or contacted; no host policy or candidate root was
changed; no real verifier registration/result or fresh probe was produced. No
complete-exposure, durability/recovery, latency, throughput, availability,
scientific, warning, public-candidate, or operational claim follows. A clean
bounded fuzz run cannot prove absence of defects.

## Next bounded action

Continue the next unblocked RT0 software-completion dependency: implement the
bounded application logging/emission boundary so it reports only registered
redacted categories and never paths, SIDs, ACLs, raw payloads, or private policy
content. Keep provider construction and activation disabled. The separate
candidate-host remediation/verifier/re-probe sequence still requires explicit
authority beyond repository publication and remains unchanged.
