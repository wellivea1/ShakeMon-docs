# RT0 reference-host readiness foundation

## Identity and scope

- Date: 2026-08-29
- Evidence classes: 5 for registered synthetic/fault inputs and 6 for component
  tests, exact-source review, and checked host/clock/binding invariants
- Public base: `9811118cf322246913e9f67bd84a6fb23881c4d9`
- Public source commit: `7b275d86d66a2e429dc2f3b37b8dcd99f497cdf7`
- Public PR: #132, merged at
  `daa79d20f8dd802082160f3db09d24b2fb1f168b`
- Exact source and merge tree:
  `b5ad6b0402849c2df79741ba7055c6d294c41b59`
- Internal evidence base: `e48623c4a8d517565521d0dc566e0aefa07b789d`,
  tree `3e52f928b051125a2546c02ec66cc8ca6180669e`
- Decision and implementation contract: ADR-0070 and
  `../../implementation/rt0-reference-host-foundation.md`

This unit adds strict path-free reference-host and clock profile/observation
readers, a deterministic no-go assessment, a ready-only token, and mandatory
pre-contact binding. It does not probe or qualify an actual host, create an
application/provider composition or activation instance, run a recovery or
long-duration campaign, or contact a provider. No SeedLink endpoint was
contacted and no INFO or waveform command was sent.

## Exact implemented contract

The component adds three canonical schema-1 readers, each bounded to 64 KiB
before deserialization, unknown-field denying, canonical-byte enforcing, and
SHA-256 retaining:

- `eew.rt0-reference-host-profile/1`;
- `eew.rt0-reference-clock-profile/1`; and
- `eew.rt0-reference-host-observation/1`.

Host profiles bind exact OS, architecture, filesystem, mount and device hashes,
runtime role/identity, CPU/RAM/volume/allocation, checked capacity terms, safety
facts, and exactly four identity-distinct raw/ledger/output/retention root
profiles. Root facts include path-free identity and ACL hashes, inheritance,
least privilege, required access, authorized readers, and unexpected-principal
counts.

Clock profiles bind exact UTC/monotonic sources and monitor backend, ordered
valid/degraded/stop offset thresholds, uncertainty, monitor interval, holdover,
maximum observation gap, maximum cross-domain delta, and fail-closed monitor-
loss/sleep-resume rules.

Observations bind both profile hashes, exact probe implementation/evidence
hashes, contiguous UTC/monotonic sequence, re-observed host/storage/runtime/
root/ACL/filesystem facts, available capacity, typed optional probe failure, and
typed clock state. They contain no local path, machine or user name, ACL text,
mount-option text, provider byte, credential, or free-form platform error.

Assessment requires 2 through 4,096 observations and preserves deterministic
typed no-go reasons for probe failure; host/storage/ACL drift; unsafe filesystem
or ACL; insufficient capacity; clock-source drift; monitor loss or
unsynchronized state; degraded/invalid offset; invalid uncertainty or holdover;
UTC/monotonic regressions; sequence or interval gaps; cross-domain
discontinuity; and sleep/resume. It reports exact endpoints, minimum capacity,
maximum offset/uncertainty, observation-chain hash, and conservative claims.

Only an empty reason set can create `PreparedRt0ReferenceHostBoundary`; the
token keeps the exact profiles and first/latest observations and always reports
provider-contact false. `prepare_rt0_precontact_authority` now requires that
token and cross-checks profile hashes, host facts, clock sources/thresholds,
four registered root hashes and opaque handles, time ordering, observation
freshness, and fail-closed rules against the activation/control/runtime chain.

The new module contains no OS probe, filesystem/clock I/O, provider constructor,
DNS, socket, SeedLink command, credential, retry, or application-selection path.

## Exact artifacts

- ADR-0070 SHA-256:
  `d7afc6c19843d07ae70e3d513a846987ff411a9d2570cba3c7d0d7e035f6287c`
- Implementation contract SHA-256:
  `c367d6e8c7bf83eaa7080349c5f2a37bd7542b1065afbd8206ca5583db761485`
- Public reference-host source SHA-256:
  `9dcbf385870e6bfd6f9156c4e581abce5e0f140b98bb0af2a63899dcf37d8f35`
- Public RT0 control source SHA-256:
  `4b07776f08f9637943f25f4272ba37c7cd85202a8cfecf77467d3718e36504a0`
- Public RT0 control tests SHA-256:
  `c9902f63181c6b7b2a74072a9debcead9bbaeccbaae3ab23f0fe5ea03288a9d8`
- Core public API SHA-256:
  `dcaf48bc1d01205e9bdf4c07ac7817e669036943d42416e5c908ff02a4074580`
- RT0 fuzz source SHA-256:
  `d51e16e7d877a51955b957b13914ef7f127d88d955527b9242747f2b153c9444`
- Fuzz-smoke registry SHA-256:
  `17bd9288309ee605965ff116fe9ff94981574989a6c90f77736e89f3b4721e35`
- Reference-host-profile seed SHA-256:
  `b8dbb7492f6e623977eabe3fff52a1613ddc022af3b645ae193dfcb21bf2e110`
- Reference-clock-profile seed SHA-256:
  `e0868c08def4a62a30e42e417378897393ccd044d19c1b21571210a7458110a5`
- Reference-host-observation seed SHA-256:
  `bbaefd58d0e02ed368e92e57eeb2a4b62b49c4a21819881a609e8950864164e3`

Git records 10 changed files, 2,514 additions, and 54 deletions. No dependency,
lockfile, public schema identity, capture format, or provider/application
configuration changed. Both dependency-policy gates report advisories, bans,
licenses, and sources OK with pre-existing allowed duplicate/unmatched-policy
warnings.

## Exact local validation

One final complete `cargo xtask ci` command exited 0 on exact committed source
`7b275d86d66a2e429dc2f3b37b8dcd99f497cdf7`,
`x86_64-pc-windows-msvc`, Rust 1.97.0:

- 1,698/1,698 registered Rust Nextest cases passed, zero failed or skipped;
- 251/251 selected locked offline Python cases passed, with one registered
  caller-supplied-XSD boundary explicitly deselected;
- 22/22 EarthScope libmseed differential cases completed with 12 equivalent
  accepts, 3 common rejects, 6 project-stricter rejects, and 1 contained
  reference-crash/project-reject case;
- 39,748 deterministic fuzz-smoke executions ran over 180 reviewed corpus files
  and 74,350 bytes, corpus-set SHA-256
  `417238ff3857892c6e4bcd79684def32eab32367bc11445ffc0b498d519c1223`;
  and
- format, workspace/fuzz checks, warnings-denied Clippy, doctests, warnings-
  denied rustdoc, both dependency policies, bundled-context verification, Ruff,
  mypy, spelling, workflow, and TOML gates passed.

The aggregate adds 12 Rust cases relative to ADR-0069: 10 reference-host module
tests, one control-chain integration/drift case, and one shared fuzz-harness
success-path case. Focused cases cover canonical readers and bounds, root
aliasing, capacity arithmetic, ready-token sequence, filesystem/ACL/capacity
no-go, monitor loss and stale holdover, degraded/uncertain clock, sequence/
sleep/cross-domain faults, host/storage/ACL drift, and stale activation/profile
binding.

The `rt0_control` deterministic target now has 12 reviewed files, 238 corpus
bytes, 2,076 executions, and SHA-256
`4d5f35a721603b051e9697192964e2ad1925f9f132620b3430b87ecb8e645f3f`.
Its three new project-authored inputs reach the valid host-profile, clock-
profile, and observation readers. This finite smoke evidence is not a sanitizer
campaign.

## Hosted observation

GitHub Actions run `33281373395` targeted exact source commit
`7b275d86d66a2e429dc2f3b37b8dcd99f497cdf7` and created 16 jobs. Every job
completed in two to three seconds with an empty `steps` array. The representative
annotation states: "The job was not started because recent account payments
have failed or your spending limit needs to be increased."

The hosted run supplies no Linux, macOS, second-Windows, sanitizer, coverage, or
independent execution evidence. Its failure conclusion is an account-level
runner refusal, not a code-test result, under ADR-0045. The complete local gate
does not replace that missing evidence.

## Security and qualification limitations

- The core validates caller-supplied redacted facts; it does not prove probe
  integrity or that any profile describes this machine.
- Windows ACL enumeration and interpretation, root identity capture, hard-link
  counts, reparse-point detection, directory synchronization, fixed-local
  storage, no-clobber behavior, allocation/capacity reporting, backup/indexing
  state, and filesystem crash durability remain unobserved.
- No actual UTC monitor, offset/uncertainty estimator, holdover monitor, or
  sleep/resume detector has supplied a registered observation sequence.
- No real abrupt-process-exit, permission-loss, disk-full/quota, deletion,
  recovery, or long-duration campaign has run.
- No application consumes the token, emits its bounded categories, owns expiry,
  or constructs the provider/capture chain.
- No named host, runtime account, operations/incident owner, exact activation,
  owned sanitizer campaign, or independent security/operations review exists.

## Gate and claim impact

The exact ADR-0070 schema/assessment/pre-contact-binding component subcheck
passes at evidence classes 5 and 6. Overall G05 remains `no_go` because no
actual clock profile or long-duration campaign exists. G06/G07/G09 remain
`no_go` because no exact reference-host filesystem/ACL/capacity/durability,
destructive, abrupt-exit, or recovery evidence exists. G04 remains `no_go`
because owned sanitizer and independent security review are absent. G08/G10
remain `no_go` because no application/provider composition or immutable all-
pass activation exists. G11 and every other gate remain `no_go`; aggregate
activation remains `no_go`.

No completion-matrix row changes state: counts remain 21 implemented, 25
partial, and 50 not implemented. This unit establishes no actual reference-host
qualification, provider permission or qualification, complete exposure,
registered-live end-to-end qualification, durability/recovery, latency,
throughput, availability, science, warning, public-candidate, or operational
claim.

The next bounded action is a narrow Windows reference-host probe that writes a
protected negative-first profile and observation record without provider
construction. A ready disposition may be recorded only if exact host facts pass;
otherwise the no-go result is the evidence. Registered abrupt-exit/recovery and
long-duration drills follow. Owned sanitizer, application logging/composition,
named and independent review, an exact activation, and the separately
registered no-retention preflight remain later. A waveform payload request
remains prohibited until one immutable activation genuinely passes every
G01-G11 gate.
