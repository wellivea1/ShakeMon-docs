# RT0 ordinary-log Windows sanitizer report

## Identity and scope

- Date: 2026-08-30 America/New_York
- Gate IDs: G04; SC-RS-10
- Evidence classes: 5 for one bounded generated-input AddressSanitizer campaign
  and 6 for exact-source, runner, cleanup, and repository observations
- Public source commit under test:
  `8a2b03b02a1f1763fa5af49c424215107142138d`
- Exact source tree:
  `38345e07eef98b5238c2ae0a25577252cf4fe14b`
- Ordinary-log reviewed source head:
  `d3635af8732f74844e3f4f76c87fb2cb817b47e7`
- Machine report: `2026-08-30-rt0-ordinary-log-windows-sanitizer.json`
- Machine-report SHA-256:
  `b9c379464bafe58a7c84fe3b23d903e1f7774646786c55b97af842c9fd921d47`

This report closes the owned-Windows-sanitizer absence only for the exact
current shared `rt0_control` target, including ADR-0074's newly added production
ordinary-log reader. It is not a longer or remote campaign, independent review,
proof of defect absence, actual application log, provider run, host
qualification, or G04/SEC-001 closure.

## Exact campaign

The registered clean-tree helper ran from public main with only the target that
contains the new reader:

```text
pwsh -NoProfile -File .\tools\run-windows-rt0-sanitizers.ps1 -Target rt0_control
```

The runner confirmed exact source/tree identity before building. It copied all
17 reviewed seeds into one unique ignored campaign directory, including the
19-byte compact ordinary-log seed routed through the production reader. The
reviewed corpus is 419 bytes with SHA-256
`53930b5673d8c11f0fcf022be1b7543b48ec552fc8669c9b86264f515e158526`.

The campaign used:

| Component | Exact identity |
|---|---|
| target | `x86_64-pc-windows-msvc` |
| Rust | `rustc 1.99.0-nightly (12c36e253 2026-08-10)` |
| Rustup toolchain | `nightly-2026-08-11` |
| cargo-fuzz | `0.13.2` |
| ASan runtime SHA-256 | `7f901a239979c49b36a3b18ecd1843f551f94b5879585bded41a650c5b71f35f` |
| target executable SHA-256 | `b78e4294031dd3dfd685a838e360460bad431e1da1e886fe4fd0ee5c89c68025` |

The exact target result was:

| Target | Seeds | `max_len` | Executed | New units | Avg/s | Slowest | Peak RSS | Result |
|---|---:|---:|---:|---:|---:|---:|---:|---|
| `rt0_control` | 17 | 262,146 | 100,000 | 1,709 | 20,000 | 0 s | 235 MiB | pass |

The wrapper and target exited 0 with zero crash, timeout, sanitizer finding, or
failure artifact. The copied generated corpus and empty campaign parent were
removed, tracked corpora were unchanged, and the public worktree was clean.
LibFuzzer's default seed was not explicitly fixed, so new-unit, throughput, and
peak-memory figures are observations rather than deterministic regression
values.

The target executable is a local build identity only. It is not a release
identity and does not replace source, tree, toolchain, corpus, or runtime
provenance.

## Source and ordinary-log binding

The current `xtask/src/rt0_control_fuzz.rs` harness has SHA-256
`054d4c61134463f04d5dc84a7f00bcf71fd233c651809bf7d1a523b8e14e0852`.
It dispatches the reviewed compact seed through
`eew_core::rt0_logging::read_canonical_rt0_ordinary_log_event`, whose component
source has SHA-256
`ad45f9def972dc670d50361f340011754c78a27001823dfa09b7f8602d2a0b69`.
The observed LibFuzzer discovery output included the `eew_core::rt0_logging`
deserialization visitor, confirming that the current reader was instrumented
and reached during this campaign.

The clean-tree runner itself is unchanged at SHA-256
`1a421f79a0813902dd8e497f62eb4b8a996cec70e018daf45d7c78419737e896`.
It changed only its process-local `PATH` while executing and restored it in
`finally`. No system `PATH`, execution policy, ACL, indexing, sync, backup,
clock, provider, or other host policy was changed.

The fuzz target contains no provider or application network path. Cargo tool-
dependency network access was not instrumented, so this report makes no broader
claim about cache or registry traffic by the build tool itself.

## Exact-source aggregate context

The sanitizer campaign changed no source or tracked corpus, so the exact-source
`cargo xtask ci` result already recorded by the ordinary-logging report remains
the applicable aggregate and was not redundantly rerun:

- 1,731/1,731 Rust Nextest cases passed with zero skipped;
- 251/251 selected locked offline Python cases passed with one external-XSD
  marker deselected;
- 22/22 EarthScope libmseed differential cases completed; and
- 41,132 deterministic non-sanitized smoke cases ran over 188 reviewed files
  and 74,542 bytes, corpus-set SHA-256
  `1074dfb6e4c644bdf5a880fa9c1d56b03ad9f6153a043fb6160deb6f4cb24f6e`.

The software-completion state remains 21 implemented, 25 partial, 50 not
implemented, zero externally blocked, one superseded, and zero stale rows.

## Hosted and contact accounting

GitHub Actions run `33298074985` created 16 jobs for the ordinary-log reviewed
head, but every job executed zero steps under the account-payment/spending-limit
refusal. It supplies no hosted test, sanitizer, coverage, cross-platform, or
independent evidence.

The local target used no endpoint, DNS lookup, socket, INFO or waveform command,
provider payload, credential, or actual application log. No ACL, sync, backup,
clock, execution-policy, or system-path mutation occurred.

## Gate and claim impact

| Boundary | Verdict | Evidence limit |
|---|---|---|
| exact-current `rt0_control` owned Windows sanitizer | `pass` | 100,000 bounded local units, one toolchain/host |
| ordinary-log reader owned-sanitizer absence | closed for this exact source/campaign | no broader defect-absence claim |
| SC-RS-10 parser fuzzing | `partial` | other registered targets and review remain |
| G04 untrusted-input security | `no_go` | SEC-001 requirements remain incomplete |
| global SEC-001 | open | remote/longer campaigns, triage, review, transport, and other targets remain |
| aggregate G01-G11 activation | `no_go` | no authority, host, provider, or run evidence changed |

The separate `rt0_windows_host_verifier`, configuration, acquisition-exposure,
capture-run-ledger, StationXML, context-manifest, context-source-inventory, and
context-package targets still lack owned sanitizer campaigns. Observed remote
Linux and longer campaigns, named parser triage, independent security review,
and the production transport-authentication disposition also remain absent.

No complete-exposure, durability/recovery, latency, throughput, availability,
scientific, warning, public-candidate, or operational claim follows.

## Next bounded action

Extend the clean-tree Windows sanitizer runner to the separate
`rt0_windows_host_verifier` target, register its exact input ceiling, and run an
exact-current-source owned campaign. Keep the protected host-remediation and
provider-contact authority boundaries unchanged.
