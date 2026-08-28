# ADR-0064 Package E — activation prerequisite disposition

## Identity and scope

- Date: 2026-08-28
- Gate IDs: G01 through G11 and SC-CR-09
- Evidence class: 6, analytical review of canonical project records and the
  exact locally gated public lineage
- Public disposition commit:
  `77d71299e60d4f1f97f3c1f468c54a6739a6ff38`, exact tree
  `613136986a79590d55ce81ea91088c193b4bcfab`
- Publication status: public PR #126 merged at
  `e787defb7b7af702895d2090e2d7be33eb1c8978`; the merge has the same exact
  tree as the reviewed source commit
- Base: public Package-D merge
  `95054e933fae627ce1607bc17eb2cd7611c26252`, tree
  `efcd8b6035af329a121d88664e12b07efeea7a72`
- Governing decision: ADR-0064, retaining ADR-0063 through ADR-0059,
  ADR-0028, ADR-0026, ADR-0002, and ADR-0045

Package E is a prerequisite disposition, not a live-activation implementation
or provider campaign. It inventories the exact missing authority, policy,
registration, host, recovery, clock, ownership, revocation, and review evidence
before any provider contact. It changes no source behavior, configuration
schema, raw format, released reader, dependency lock, provider selection,
rights assertion, retention policy, or destructive operation.

The verdict is **activation no-go**. All eleven hard gates remain no-go because
the raw-capture feasibility plan requires every gate to be evidenced before a
live spike. RT0 provider-contact authority is absent, no provider was contacted,
and no raw acquisition shadow was started.

## Canonical records reviewed

The disposition is based on the following local canonical records:

- `GOAL_PROMPT.md`;
- `audits/raw-capture-feasibility-spike-plan-v1.md`;
- `decisions/0026-initial-region-and-provider.md`;
- `decisions/0064-require-claim-aware-exposure-ledger-before-production-multiflight-capture.md`;
- `evidence/reports/2026-08-13-current-region-provider-selection.{md,json}`;
- `evidence/reports/2026-08-16-earthscope-scedc-terms-review.md`;
- the ADR-0064 Package A through D reports dated 2026-08-28;
- `planning/03-iterative-build-plan.md` and
  `planning/05-licensing-and-governance.md`;
- `policies/SECURITY.md`, `policies/THREAT_AND_PRIVACY_MODEL.md`, and
  `policies/PUBLISHING.md`; and
- `implementation/software-completion-matrix.md` and `STATUS.md`.

These records contain useful development selection, terms observations,
component contracts, injected tests, and conservative policy requirements.
They do not contain a frozen live-activation rights artifact, an activation
registration instance, a qualified reference-host campaign, named activation
owners, or independent security and operations approval. Structural schema
fields and injected software safety do not create those facts.

## Package E prerequisite disposition

| Prerequisite | Verdict | Existing evidence | Missing before activation |
| --- | --- | --- | --- |
| Provider rights and accountable activation authority | `no_go` | ADR-0026 accepts metropolitan France/direct EPOS-France as a development path, and dated provider-policy observations exist. | No frozen provider-specific artifact separately covers exact access, local raw-byte retention, duration, attribution, authorized readers, deletion, backup, derived statistics, redistribution, recheck date, and accountable owner for the proposed run. No person or body has granted provider-contact/start authority. |
| Immutable activation registration bound to exact configuration and binaries | `no_go` | Package A requires a structural activation path/hash for a registered-live configuration, and Package D rejects stale registered-live shape. | No released `eew.raw-capture.activation/1` reader or immutable instance binds exact config/build/binaries, provider rights, region/feed, host/filesystem/clock, limits, commands, owners, and report paths. No exact registered-live configuration exists. |
| Retention tiers, deletion policy, tombstones, and destructive safeguards | `no_go` | Finite byte/file/duration bounds, create-only evidence, no-clobber behavior, and inspect-only restart exist. | No approved hot/warm/cold disposition, expiry/deletion/tombstone procedure, backup rule, authorized-reader/access identity, encryption requirement, or destructive-operation approval/test exists. Package E performs no deletion. |
| Reference host, filesystem, and capacity envelope | `no_go` / `insufficient evidence` | Package A validates local topology and bounded capacity inputs; Package D inspects immutable state. | No selected host identity, OS/filesystem/mount/storage profile, least-privilege runtime identity, reserved-space drill, or qualified workload/capacity envelope is registered. |
| Abrupt-process-exit and recovery campaigns on the reference host | `no_go` / `insufficient evidence` | Package D covers injected owner drop, open-ledger classification, tamper, raw loss, and repeated inspect-only behavior. | No real process-abort, disk-full/quota, permission-loss, restart/resume, durability, or recovery drill has run on a registered reference host. Recovery mutation remains unauthorized. |
| Long-duration clock, sequence, continuity, and exposure drills | `no_go` / `insufficient evidence` | Typed UTC/monotonic boundaries and injected sequence, resume, continuity, exposure, and finalization tests exist. | No registered host clock monitor/thresholds, sleep/resume observation, long-duration workload, or live continuity/exposure campaign exists. |
| Secret handling and incident ownership | `no_go` | Current provider paths require no credential and production provider execution remains disabled. Canonical policies forbid secrets in source, TOML, logs, fixtures, and reports. | No selected credential source if required, least-privilege secret owner, rotation/revocation drill, named incident owner, support channel, or approved incident procedure exists for RT0. |
| Exact stop and revocation procedures | `no_go` | Finite software stop bounds and typed storage/transport failures exist; applications fail closed before registered-live transport construction. | No activation-specific start/stop authority, provider-request stop procedure, rights/terms drift revocation, credential revocation, evidence finalization, deletion/tombstone, or reauthorization procedure is approved. |
| Independent security and operations review | `no_go` | The prior external Package-A–D source/contract review accepted only the component scope and supplied no independent execution evidence. | No independent security review of the exact provider transport/parser/host/secret boundary and no independent operations review of the exact activation package or drills exists. |

The unresolved items are not converted into fabricated passes merely because
the software now has fields where future evidence could be bound. Several need
future implementation and host drills; provider rights, accountable authority,
and independent approval also require genuine external inputs.

## G01–G11 hard-gate verdicts

The feasibility plan states that the spike is `go` only if every hard gate is
evidenced. The current verdicts are:

| Gate | Verdict | Exact disposition |
| --- | --- | --- |
| G01 — provider rights | `no_go` | Dated policy observations and a CC BY development rationale do not satisfy the run-specific raw-retention, deletion, backup, access, redistribution, recheck, and accountable-review artifact. |
| G02 — selected region and exact feeds | `no_go` | ADR-0026 accepts metropolitan France/direct EPOS-France for development, correcting the older statement that no region was selected. No final activation registration fixes the exact current endpoint, protocol, selectors, stream set, metadata dependency, recordization, and unsupported tracks for RT0. |
| G03 — inventory and protocol compatibility | `no_go` | Historical bounded observations exist, including negative and development results, but no current no-retention preflight is bound to the absent activation registration and exact intended streams. |
| G04 — untrusted-input security | `no_go` | Stable/component parser, malformed-input, conformance, and deterministic/cargo-fuzz evidence exists. Remote Linux observation, longer owned sanitizer campaigns, named triage ownership, exact provider transport/authentication disposition, and independent security review remain absent. |
| G05 — clock quality | `no_go` | UTC and monotonic types exist; no reference-host clock monitor, uncertainty/holdover/sleep-resume profile, registered thresholds, or long-run clock evidence exists. |
| G06 — immutable format and reader compatibility | `no_go` | Raw format 1 preserves and verifies exact bounded objects and released readers. It remains file-heavy and uncompressed and lacks a qualified continuous format with registered clock-quality and full reconnect/gap/loss evidence. Format 2 is absent. |
| G07 — retention, access, and storage safety | `no_go` | Finite software duration/record/byte/file/reconnect/capacity bounds and topology checks exist. Retention tiers, deletion/tombstone, backup/access/encryption rules, reference-host storage drill, and incident ownership remain absent. |
| G08 — forwarding, backpressure, and loss accounting | `no_go` | Packages A–D integrate the injected acquisition owner, bounded tee, exposure ledger, continuity acknowledgements, and application finalization with exact loss accounting. Registered-live execution is still disabled; no qualified provider path or live complete-exposure evidence exists. |
| G09 — platform and recovery evidence | `no_go` | Injected fault and inspect-only restart evidence exists. No registered reference-host/filesystem, real abrupt exit, disk-full/quota, permission-loss, durability, or live restart/resume campaign exists. |
| G10 — bounded run and measured report contract | `no_go` | Strict component configuration, preflight, ledger, exposure, summary, and diagnostic schemas exist. No immutable provider-specific activation registration/result instance binds rights, exact feed, host/filesystem/clock, binaries, commands, owners, and report paths. |
| G11 — accountable activation | `no_go` | No accepted activation ADR names data/provenance, security, engineering, and operations reviewers or grants exact contact/start/stop/rollback/deletion/incident authority. |

Because all are hard gates, mixed component progress does not change the final
activation verdict. `no_go` is used for the gate decision; “insufficient
evidence” explains why empirical host and long-duration gates cannot pass.

## Exact public validation and hosted observation

The public Package-E change is a ten-line README disposition. Exact tree
`613136986a79590d55ce81ea91088c193b4bcfab` completed one full
`cargo xtask ci` command with exit 0 on `x86_64-pc-windows-msvc`, Rust 1.97.0:

- 1,626/1,626 registered Rust Nextest cases passed, zero failed or skipped;
- 251/251 selected locked offline Python tests passed; one caller-supplied-XSD
  boundary was explicitly deselected by the registered aggregate;
- 22/22 EarthScope libmseed differential cases passed;
- 34,696 deterministic offline fuzz-smoke executions over 152 corpus files and
  61,592 bytes passed, with corpus-set SHA-256
  `45e96fe36dc5e48bc099db6ae9cabad21a36887776bd50cfc7d3a1e8bcd96ca6`;
  and
- formatting, workspace/fuzz check and strict Clippy, doctests, rustdoc, both
  dependency policies, bundled-context verification, Ruff, mypy, spelling,
  workflow, and TOML gates passed.

This reruns and preserves the Package-D software evidence; it does not create a
stronger activation, host, rights, or operational evidence class.

GitHub Actions run `33172747794` targeted exact source commit
`77d71299e60d4f1f97f3c1f468c54a6739a6ff38` and created 13 jobs. Every job had
runner ID 0, an empty runner name, and zero steps. GitHub annotated the jobs:
“The job was not started because recent account payments have failed or your
spending limit needs to be increased. Please check the 'Billing & plans'
section in your settings”. The run supplies no hosted test, sanitizer,
coverage, Linux, macOS, or independent execution evidence and is not a code-test
failure under ADR-0045.

## Claims, matrix state, and RT0 blocker

This disposition changes no completion-matrix row: 21 items remain implemented,
25 partial, and 50 not implemented, with SC-CR-09, SC-RS-03, and SC-RS-10
remaining partial. It establishes no complete exposure, provider permission,
latency, throughput, recovery, availability, scientific, warning, public-
candidate, or operational claim.

Package E is complete only as an honest prerequisite disposition. Live
activation remains no-go. RT0 is not authorized by the goal prompt or any
canonical activation artifact. The immediate hard blocker is explicit external
provider-contact/start authority; satisfying that authority alone would still
not make the other G01–G11 gates pass.

Before RT0 can be reconsidered, a future bounded campaign must produce and
review the exact rights artifact, activation registration and instance,
retention/deletion/tombstone policy, reference-host/clock/capacity profile,
abrupt-exit/recovery and long-duration drills, secret/incident ownership,
stop/revocation procedure, and independent security/operations decisions. A
future prompt must separately and explicitly authorize provider contact. Until
then, applications remain fail-closed and no provider contact is permitted.
