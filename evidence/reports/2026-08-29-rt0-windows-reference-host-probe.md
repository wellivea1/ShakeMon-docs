# RT0 Windows reference-host negative-first probe report

## Identity

- Date: 2026-08-29 America/New_York
- Gate IDs: G05, G06, G07, G09, G10; SC-CR-09, SC-RS-03, SC-RS-10
- Decision: ADR-0071
- Run ID: `rt0-windows-reference-host-20260829-01`
- Public source commit: `dde322a98d1ea9bce3223da722e281fd2ec470d6`
- Public merge: PR #133,
  `ec335f2d479d4007ed1064e714f5dc5ca0271418`
- Exact public tree: `ecfc044f7b21f867ff622a8a60b99b287b10ef6b`
- Machine result:
  `2026-08-29-rt0-windows-reference-host-probe.json`
- Machine-result SHA-256:
  `ed7eb3daaaebf8cc06357e6bd4e96a58d272be34e4705e3f2dd715560474d687`
- Evidence class: registered synthetic/fault and component tests (classes 5
  and 6), plus one direct protected actual-host point-observation sequence; no
  scientific, prospective, public-candidate, or operational evidence class is
  claimed

## Registered command

```text
cargo xtask rt0-reference-host probe \
  --run-id rt0-windows-reference-host-20260829-01 \
  --raw-root <dedicated-existing-non-repository-root> \
  --ledger-root <dedicated-existing-non-repository-root> \
  --output-root <dedicated-existing-non-repository-root> \
  --retention-root <dedicated-existing-non-repository-root> \
  --private-output <new-protected-json-outside-all-repositories> \
  --redacted-output internal/evidence/reports/2026-08-29-rt0-windows-reference-host-probe.json
```

The exact private path, root paths, SIDs, ACL text, and raw clock output are
intentionally absent from this report.

## Evidence integrity and privacy boundary

The command started only from an exactly clean worktree. It bound the source
commit/tree, executable SHA-256, and embedded platform-script SHA-256. All four
candidate roots were absolute, identity-distinct, non-nested, outside detected
repositories, and disjoint from protected evidence storage. Both output paths
were absent and written create-new with flush/sync/read-back.

The 23,409-byte protected artifact is retained outside every source repository.
Its independently rechecked SHA-256 is
`d36b3f363df3c4976583e5c7c2766ab5eb3ae9bcca7c85df3bb42b29e7b3efb9`,
which exactly matches the committed redacted result. Its byte count also
matches. It was not opened for prose inspection and its location is not
recorded here.

## Point observations

Exactly two contiguous observations were retained. The following are safe,
path-free facts from the strict machine result:

| Fact | Observation | Interpretation |
|---|---|---|
| platform/storage | Windows x86_64, fixed local NTFS | observed only; no support promise |
| roots | four identity-distinct, non-repository, non-reparse roots | local point check passed |
| access/write path | create-new, exact write/file-sync/read-back/removal and no-clobber passed | component point check passed |
| link topology | probe files reported one link | point check passed; no administrator-race claim |
| point capacity | minimum available bytes exceeded the frozen 201,326,592-byte requirement | no capacity-below-required reason |
| stability | no host, storage, ACL, sequence, UTC/monotonic, or cross-domain drift reason | two-point observation only |
| filesystem policy | directory flush, non-sync, backup-disabled, and indexing-disabled proof absent or false | unsafe; no durability claim |
| ACL policy | inheritance protection, least privilege, and authorized-reader proof absent or false | unsafe; no access qualification |
| clock | local offset/uncertainty/last-success facts unavailable | monitor unavailable; no timing claim |

Passing point facts do not override any unsafe or unavailable fact.

## Verdict

The strict core reader revalidated the canonical result and rederived:

```text
disposition:                       complete_no_go
assessment verdict:               no_go
reasons:                           probe_failure
                                   unsafe_filesystem
                                   unsafe_acl
                                   clock_monitor_unavailable
reference-host boundary prepared: false
provider contacted:               false
actual reference host qualified:  false
```

All conservative claim flags remain false except the explicit experimental
label. No endpoint, INFO command, or waveform command was used.

## Implementation and regression gates

One exact merged-tree `cargo xtask ci` invocation exited 0:

- 1,708 Rust tests passed, zero failed or skipped;
- 251 selected locked Python tests passed, one registered external-XSD test
  deselected;
- 22 EarthScope libmseed differential cases passed their registered
  dispositions;
- 40,019 deterministic fuzz-smoke cases ran over 181 reviewed corpus files;
- `rt0_control` contributed 2,347 cases over 13 reviewed files, including the
  full probe-result reader;
- format, workspace/fuzz check and strict Clippy, doctests, rustdoc, both
  dependency-policy manifests, bundled context, Ruff, mypy, typos, actionlint,
  and Taplo passed.

Hosted run `33284769441` created 16 jobs but every job had an empty step list.
One annotation states that the job did not start because of account payment or
spending-limit status. This is no hosted, sanitizer, coverage, cross-platform,
or independent execution evidence.

## Gate table

| Gate | Verdict | Evidence boundary |
|---|---|---|
| bounded probe/result-reader engineering invariant | `pass` | exact local classes 5/6 plus protected point observation |
| G05 clock quality | `no_go` | offset/uncertainty/last-success monitor unavailable; no long run |
| G06 immutable format/live compatibility | `no_go` | no activation/provider campaign or recovery/long-run evidence |
| G07 retention/access/storage safety | `no_go` | ACL and filesystem-policy blockers observed; no expiry/destructive drill |
| G09 platform and recovery | `no_go` | actual point facts now exist, but durability/abrupt-exit/disk-full/permission/recovery drills do not |
| G10 bounded run/report | `no_go` | result contract exists; no immutable all-pass activation or application owner |
| G01-G11 aggregate activation | `no_go` | every hard gate must pass together before payload contact |

SC-CR-09, SC-RS-03, and SC-RS-10 remain `partial`; software-completion counts
remain 21 implemented, 25 partial, and 50 not implemented.

## Limitations and next bounded action

This is a short negative-first observation, not a qualification campaign. It
does not establish crash durability, secure deletion, administrator-resistant
ACLs, backup/sync exclusion, clock accuracy, sleep/resume behavior, or
long-duration stability.

Next, define and implement a separate Windows host-remediation/verification
contract for the exact ACL, filesystem-policy, directory-durability, and clock-
monitor blockers. Preserve this immutable no-go baseline and do not weaken a
threshold after viewing it. Only a later safe profile may enter registered
abrupt-exit/recovery and long-duration drills. Provider construction and
waveform payload requests remain closed.
