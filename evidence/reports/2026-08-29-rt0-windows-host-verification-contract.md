# RT0 Windows host verification-contract report

## Identity and scope

- Date: 2026-08-29 America/New_York
- Gate IDs: G04, G05, G06, G07, G09, G10; SC-CR-09, SC-RS-03,
  SC-RS-10
- Decision: ADR-0072
- Evidence classes: 5 for registered synthetic/fault cases and 6 for component,
  exact-source, API-contract, and real Windows disposable-root smoke checks
- Public source commit: `5e52125f4b02aeba2e9bb2611fd255b8fa941ea0`
- Public PR: #134, merged at
  `df550de0308908e8374a65009eb357a1af387749`
- Exact source and merge tree:
  `ae0ca6bb37461e76e06cfb1c9bf4e6c2f1fb25fd`
- Machine report:
  `2026-08-29-rt0-windows-host-verification-contract.json`
- Machine-report SHA-256:
  `41f1473513b5a3448a493836138c8378044c5a3c6ae62bcf81a05496fde9fe00`
- ADR-0072 SHA-256:
  `52b2033ce02afa8e2484382fd4e21024d279140ea7bebb0b5c042941ff42308d`
- Implementation-contract SHA-256:
  `dfbd0b4e4fe418a2335e455698c2d266d75bc440d81918aa846cea4f859c41f6`

This report covers a pure verify-only artifact contract and one corrected
Windows directory-flush point check. It is not a remediation registration,
protected policy bundle, external change record, platform verification result,
fresh host probe, host qualification, recovery/long-duration campaign,
provider run, or operational claim.

## Evidence contradiction and correction

ADR-0071's exact collector opened directory handles with `GENERIC_READ` before
calling `FlushFileBuffers`. Microsoft's API contract requires `GENERIC_WRITE`.
A disposable native diagnostic observed access-denied from the read-only handle
and success from the write-capable handle. The public sidecar now uses
`GENERIC_WRITE`; the real Windows collector smoke requires directory flush to
pass on four disposable roots and passed in the exact-tree aggregate.

The correction does not rewrite ADR-0071's source-bound result. It also does not
establish crash durability, device-cache behavior, or recovery. ACL, sync,
backup, indexing, and structured clock evidence remain separately gated.

## Exact implemented contract

Three canonical readers are added:

| Artifact | Maximum bytes | Purpose |
|---|---:|---|
| `eew.rt0-windows-host-verification-registration/1` | 131,072 | freeze exact no-go baseline, target verifier, plans, policies, and unchanged thresholds |
| `eew.rt0-windows-host-verification-observation/1` | 131,072 | retain one path-free, change-record-bound verification point |
| `eew.rt0-windows-host-verification-result/1` | 524,288 | revalidate two observations and deterministic disposition |

All readers deny unknown fields, require canonical JSON, retain SHA-256
identity, and contain no platform I/O.

The registration accepts only the exact ADR-0071 `complete_no_go` lineage and
canonical blocker set. It binds target source/tree and verifier implementation;
protected remediation/rollback plans; sync, backup, ACL, and structured clock
policies; fixed mechanism identities; and the unchanged valid-offset,
uncertainty, holdover, observation-gap, and cross-domain thresholds. It requires
exactly two observations and grants no mutation or new network/provider contact.

Each observation binds one unique protected observation and one shared exact
external change record. It records directory flush, complete sync and backup
inventories/exclusions, indexing, ACL inheritance/required-access/least-
privilege/authorized-reader/count facts, structured clock state, and typed
failure. Incomplete inventory cannot assert exclusion; unsafe ACL relationships
and stale numeric reuse under unavailable clock status are invalid.

Assessment preserves typed no-go reasons for every failed fact and for sequence,
interval, regression, cross-domain, and sleep/resume faults. An empty reason set
can yield only `complete_ready_for_reprobe`. The result must still state that no
host boundary was prepared, no mutation/contact occurred, no actual host was
qualified, and every operational/scientific claim remains conservative.

## Exact source artifacts

| Artifact | Bytes | SHA-256 |
|---|---:|---|
| `crates/eew-core/src/lib.rs` | 30,510 | `6fb7da6670db80f94cb613e9fae8d3e40e66d1646533b0e37c6f74cb58deb83a` |
| `crates/eew-core/src/rt0_windows_host_verification.rs` | 73,883 | `19530845ca9dcf72e1c8a12588b251a604de90b828bce0bfac9bcb39b7b60ec6` |
| `xtask/src/fuzz_smoke.rs` | 22,029 | `8d5ca00676f476c27d4f60c3ae0340252ac6aa9c20c3b878b1f241bbdb6504e6` |
| `xtask/src/rt0_control_fuzz.rs` | 50,298 | `10593b42d38f1e25c9ad3ced113d833670f92e5cd1f9408849200c2fc0baa803` |
| `xtask/src/rt0_reference_host_probe.rs` | 70,349 | `d09706b30604e287363182dc16815b061663e2cbb7d28af5e72eb19485925ef9` |
| `xtask/src/rt0_reference_host_probe_windows.ps1` | 10,249 | `85390a8e88154b841ef47f04d2e147d605028d33930cacdce00652525705310e` |

The three compact success seeds have SHA-256 values:

- registration:
  `5277466c369eeed9164f8420373488bd0c6447c24b47edeb25e70fc9de361aca`;
- observation:
  `9d360301cc4ca3c576704f32182be74518ddd00f5064d3a9140e483ad1144285`;
  and
- result:
  `e4a3a1d4d38183a56891de7ad374b2b70385783e21797ac5eae7b7045e1d0ebb`.

Git records nine changed files, 2,188 additions, and 34 deletions. No dependency,
lockfile, capture format, provider configuration, credential, model,
coefficient, or scientific path changed.

## Exact local validation

One final complete `cargo xtask ci` command exited 0 on the exact committed
source and tree above, `x86_64-pc-windows-msvc`, Rust 1.97.0:

- 1,714/1,714 registered Rust Nextest cases passed, zero failed or skipped;
- 251/251 selected locked offline Python cases passed, with one registered
  caller-supplied-XSD marker deselected;
- 22/22 EarthScope libmseed differential cases completed with 12 equivalent
  accepts, three common rejects, six project-stricter rejects, and one contained
  reference-crash/project-reject case;
- 40,832 deterministic fuzz-smoke executions ran over 184 reviewed files and
  74,512 bytes, corpus-set SHA-256
  `d7e5ed3a79d210ae685242877f0bc1f6cd6d641f39fc9adc8d84cdda80c2314a`;
  and
- format, workspace/fuzz checks, strict Clippy, doctests, rustdoc, both
  dependency policies, bundled-context verification, Ruff, mypy, typos,
  actionlint, and Taplo passed.

The `rt0_control` target has 16 files, 400 bytes, 3,160 executions, and SHA-256
`29123f0d7fc890a9f97fa553243d3db945e84a781e420855356ec7ccc9e63158`.
Its three new reviewed inputs reach every new reader success path. The finite
smoke is not sanitizer evidence.

Six new Rust cases comprise five core contract tests and one shared fuzz-harness
test. They exercise exact baseline/threshold binding, ready-for-reprobe-only
success, typed no-go retention, unknown/noncanonical/overbound/tampered input,
policy and external-change linkage, duplicate protected evidence, incomplete
inventory, and authority refusal. The existing real Windows collector smoke now
also asserts the corrected directory flush on all four roots.

## Hosted observation

GitHub Actions run `33288168301` targeted the exact source commit and created 16
jobs. Every job had runner ID 0, ran zero steps, and completed in two to four
seconds. The inspected annotation states that the job was not started because
recent account payments failed or the spending limit needed to be increased.

This supplies no Linux, macOS, second-Windows, sanitizer, coverage, or
independent execution evidence. Its failure conclusion is an account-level
runner refusal rather than a code-test result; the complete local gate does not
replace that missing evidence.

## Gate and claim impact

| Boundary | Verdict | Evidence limit |
|---|---|---|
| verify-only contract and directory point-fix invariant | `pass` | classes 5/6 only |
| actual platform verification | `insufficient evidence` | no verifier or policy instance |
| candidate-host qualification | `no_go` | ADR-0071 baseline remains controlling |
| G05 clock quality | `no_go` | no structured monitor, offset/uncertainty, or long run |
| G07 retention/access/storage | `no_go` | no protected policy/change record or safe ACL/backup/sync result |
| G09 platform/recovery | `no_go` | no fresh probe, abrupt exit, disk/permission, or recovery drill |
| G01-G11 aggregate activation | `no_go` | every hard gate must pass together before payload contact |

SC-CR-09, SC-RS-03, and SC-RS-10 remain `partial`; completion counts remain 21
implemented, 25 partial, and 50 not implemented. No provider was constructed or
contacted, no new clock-source query was initiated, no INFO or waveform command
was sent, and no host state was changed by this milestone.

No actual reference-host, complete-exposure, recovery, latency, throughput,
availability, scientific, warning, public-candidate, or operational claim
follows.

## Next bounded action

Implement a narrow read-only Windows platform verifier and protected policy
formats that instantiate ADR-0072. It must retain paths, SIDs, ACL text, sync/
backup inventory, clock-source details, plans, and change records outside every
repository; refuse missing facts; initiate no host mutation or network contact;
and emit `complete_no_go` unless every registered fact passes.

Only a separately authorized, rollback-bound remediation may change the host.
After that change record exists, run the verifier and then a fresh exact-source
ADR-0071-compatible host probe. Recovery and long-duration qualification remain
downstream of a genuinely safe re-probe.
