# RT0 Windows reference-host negative-first probe

Status: implemented bounded probe; observed candidate disposition `no_go`.
Evidence: registered synthetic/fault and component tests (classes 5/6), plus
one direct protected actual-host point-observation sequence. This is not host
qualification, a recovery or long-duration campaign, provider contact, RT0
activation, live capture, or an operational claim.

ADR-0071 owns this boundary. Exact public source commit
`dde322a98d1ea9bce3223da722e281fd2ec470d6` merged through private public-source
PR #133 at `ec335f2d479d4007ed1064e714f5dc5ca0271418`; both resolve to tree
`ecfc044f7b21f867ff622a8a60b99b287b10ef6b`.

## Public implementation

`xtask/src/rt0_reference_host_probe.rs` owns the Windows-only command and
privacy split. `xtask/src/rt0_reference_host_probe_windows.ps1` is embedded at
compile time and supplies bounded Windows-native facts. `eew-core` owns the
canonical result type and strict untrusted reader; the shared `rt0_control`
fuzz target exercises that reader.

The command requires:

- one bounded lowercase run ID;
- four existing absolute raw/ledger/output/retention directories;
- one new protected JSON path outside every detected repository; and
- one new redacted JSON path directly under `internal/evidence/reports`.

Before any platform observation it requires a clean source worktree, hashes the
source commit/tree, current executable, and embedded script, rejects roots in
the workspace or any detected worktree/bare repository, opens their exact
storage identities, rejects aliases and nesting, and rejects private-evidence
overlap. It never constructs a provider or performs network I/O.

## Bounded Windows observation

Exactly two observations are taken. Each root gets a deterministic hidden probe
file opened with create-new, exact bytes, flush and file sync, exact read-back,
a second create-new no-clobber check, native link-count observation, and exact
removal. PowerShell obtains only local OS/architecture/resource, volume,
allocation, directory-flush, attribute, ACL, runtime SID, and Windows Time
facts. Its stdout and stderr are concurrently drained to fixed 1-MiB limits and
the process is killed after 20 seconds.

The local sidecar uses Windows APIs for physical-memory, allocation-unit,
volume-identity/flags, directory flush, and file link count. It runs with no
profile and no interactive input. On failure the ordinary Rust diagnostic
contains only a bounded category or process exit code plus stderr SHA-256, not
the platform text.

## Evidence custody and canonical result

The protected create-new artifact retains exact paths, SIDs, ACL descriptors
and rules, and raw local clock output. It is bounded to 4 MiB, serialized
canonically, flushed, synced, read back, and retained outside all repositories.
Only its SHA-256 and byte count enter the internal record.

The path-free `eew.rt0-reference-host-probe-result/1` record is bounded to
512 KiB and binds:

- run ID, exact source commit/tree, executable hash, and script hash;
- probe interval, protected-evidence hash/length/custody flag;
- canonical host/clock profile hashes and two observation hashes;
- the exact nested path-free profiles and observations;
- the deterministic assessment and complete-ready/complete-no-go disposition;
- whether the ready-only boundary was prepared; and
- provider-contact, actual-host-qualification, and conservative claim flags.

The shared core reader denies unknown fields and noncanonical/overbound bytes,
revalidates every nested artifact and hash, requires exact run-bound IDs and
sequences, rederives the assessment, calls the ready-only constructor, and
requires all disposition fields to agree. The deterministic fuzz target now has
13 reviewed RT0-control files and 2,347 stable cases; the full aggregate has 181
files and 40,019 cases.

## Observed result

Run `rt0-windows-reference-host-20260829-01` used the exact source commit and
tree above. The machine result is
`../evidence/reports/2026-08-29-rt0-windows-reference-host-probe.json`, SHA-256
`ed7eb3daaaebf8cc06357e6bd4e96a58d272be34e4705e3f2dd715560474d687`.
It binds a separately retained 23,409-byte protected artifact, SHA-256
`d36b3f363df3c4976583e5c7c2766ab5eb3ae9bcca7c85df3bb42b29e7b3efb9`.
The protected path and contents are not recorded.

The two observations were stable and contiguous. They confirmed fixed local
NTFS, four distinct non-repository roots, reparse-point absence, required
create/write/sync/read/remove access, no-clobber behavior, single-link probe
files, filesystem quiescence during each point check, and point capacity well
above the frozen required-available threshold. They did not establish safe
directory-flush/durability, sync-folder exclusion, backup exclusion, indexing
exclusion, ACL inheritance protection, least privilege, authorized readers, or
a usable clock offset/uncertainty monitor.

The exact deterministic disposition is `complete_no_go` with reasons:

- `probe_failure`;
- `unsafe_filesystem`;
- `unsafe_acl`; and
- `clock_monitor_unavailable`.

No ready boundary was prepared. `provider_contacted` and
`actual_reference_host_qualified` are both false; every claim remains
conservative.

## Validation evidence

One exact merged-tree `cargo xtask ci` invocation exited 0 on Windows with:

- 1,708/1,708 Rust Nextest cases, zero skipped;
- 251 selected locked Python tests, one registered external-XSD marker
  deselected;
- 22 pinned EarthScope libmseed differential cases: 12 equivalent accepts,
  three common rejects, six project-stricter rejects, and one reference crash
  with project rejection;
- 40,019 deterministic fuzz-smoke executions over 181 reviewed files, set
  SHA-256
  `0c07c524b5e1a5146fb522ef8afaf30808433db3b4bca1cafcb5dec318f6e0ee`;
- format, check, strict Clippy, doctests, rustdoc, dependency policy, bundled
  context verification, Python Ruff/mypy, typos, actionlint, and Taplo gates.

Hosted run `33284769441` targeted the source commit but all 16 jobs had empty
step lists under the account-payment/spending-limit refusal. It is not hosted
test, sanitizer, coverage, cross-platform, or independent evidence.

## Gate and next-action boundary

The collector/result-reader implementation invariant passes. Candidate-host
qualification fails closed. SC-CR-09, SC-RS-03, and SC-RS-10 remain `partial`;
matrix counts remain 21/25/50. G05, G06, G07, G09, G10, every other G01-G11
gate, and aggregate activation remain `no_go`.

The next bounded action is a separate remediation/verification contract for the
observed filesystem, ACL, and clock blockers. It must establish what can be
safely configured and measured on Windows without weakening the frozen
thresholds, then produce a new observation. Abrupt-exit/recovery and
long-duration drills remain downstream of a safe candidate profile. No waveform
payload request is authorized.
