# Project status — 2026-08-30

This file is the current execution cursor. Git history, ADRs, experiment records,
and reports preserve milestone history.

```text
Software complete:          false
Operationally qualified:    false
Warning capability:         absent
Public alert distribution:  absent
Protective automation:      absent
```

## 1. Repository and validation state

```text
Public repository:  wellivea1/seismic-code
Public main:        0d5c360a988decade6fe3f155c53e7d4c4ce43ab
Reviewed PR head:   222ff08fc50b9b0e2db9670e032b2bdcbd6e72a6
Exact public tree:  065e604f4d83b9ab6a7323879b2c8c7edabfe81b
Current iteration:  Iteration 3 — bounded engineering after terminal DSP Gate-A / C1 fail
Current bounded milestone: parser-security review scope and commissioning inventory mechanically complete; human roles unassigned, caller-limit dispositions next, candidate complete-no-go and payload gated
```

Next bounded action: register and resolve the `inventory_text` and
`http_response` selected repository-caller ceiling relationships before any
independent review can inherit a limit verdict. The named triage owner,
independent reviewer, independence attestation, scope acceptance, and review
execution remain separate absent human inputs; preparation is not a review or
gate pass.

On 2026-08-30 the user reaffirmed standing authority to push and merge reviewed
changes to both current private GitHub repositories without a separate
publication-approval stop. Private pushes and merges are treated as reversible
repository operations. This does not authorize making either repository public,
publishing a release/archive, widening the export boundary, or placing internal/
provider artifacts in the source repository; `policies/PUBLISHING.md` remains
authoritative for those actions.

The exact merged tree completed the authoritative local aggregate gate on one
Windows maintainer environment before publication:

```text
cargo xtask ci: pass
1,751 Rust tests, zero failed or skipped
251 self-contained locked Python tests, zero failed or skipped, one explicit
external-XSD marker deselected
the prior separate exact caller-supplied-XSD reference gate remains 252/252;
it was not rerun for this Rust-only tree and is not counted in this aggregate
42,463 deterministic offline fuzz-smoke cases over 193 reviewed corpus files
format, check, strict Clippy, doctests, rustdoc, dependency policy,
EarthScope libmseed differential verification, bundled-context verification,
and repository lints
x86_64-pc-windows-msvc, Rust 1.97.0
```

Parser-security review-scope run `33327330877` targeted exact reviewed source
head `222ff08fc50b9b0e2db9670e032b2bdcbd6e72a6` and created 24 jobs. Every job had
runner ID 0 and an empty `steps` array. Representative job `99299688355` states
that it was not started because recent account payments failed or the spending
limit needed to be increased. Public PR #145 is merged at
`0d5c360a988decade6fe3f155c53e7d4c4ce43ab`, exact tree
`065e604f4d83b9ab6a7323879b2c8c7edabfe81b`. The hosted run supplies no test,
sanitizer, coverage, cross-platform, or independent execution evidence.

The authoritative RT0-ordinary-logging aggregate was one full
`cargo xtask ci` command on the exact committed public source tree with ordinary
access to the existing advisory and Python caches and exit 0. It validates the
exact activation/control-bound typed ordinary-log emitter, strict canonical
reader, nine-field allowlist, activation/event/run limits, terminal reserve,
no-retry failure state, preopened-file adapter, exact JSON-lines bytes, and
expanded shared corpus. It does not create an actual host log file, prove
locality/ACL/retention/deletion, wire the adapter into `eewd` main, construct or
contact a provider, create activation authority, or supply operational evidence.
The prior separate exact helper command ran 100,000 AddressSanitizer units each
for `raw_capture_activation`, `capture_v2`, and the then-current `rt0_control`
target with no crash, timeout, or finding. ADR-0074 added a new reader
afterward. The exact merged tree has now rerun `rt0_control` with all 17 seeds:
100,000 units, zero crash, timeout, sanitizer finding, or artifact, 1,709 new
units, 20,000 executions/s, and 235 MiB peak RSS. Cleanup restored a clean tree.

Hosted Linux, macOS, additional-Windows, hosted-sanitizer, coverage, and second-
environment evidence remain unobserved because GitHub Actions runs 32975400886,
32975556574, 32980937732, 33131843678, and 33135244624 each created 13 jobs but
all were refused before executing any step. ADR-0045
governs this temporary maintainer policy. Merge status and local test count do
not substitute for independent review. Candidate run `33144376094` likewise
created 13 jobs with zero executed steps under the same account-payment/
spending-limit refusal and supplies no hosted test evidence. Public PR #121 is
merged at `925e9b926db2e8d0cb850925cb3d5506dc3ed5ca` without a source-tree change.
The external review accepted the component-only scope but did not rerun the
gate, so hosted and independent execution remain unobserved.

Format-2 run `33193801415` targeted exact source commit
`f490d4cd2006725d133bd7f1fdae55a7fae283ed` and created 15 jobs, including the
new `capture_v2` AddressSanitizer job. Every job executed zero steps under the
same account-payment/spending-limit refusal. Public PR #128 is merged at
`656b6da4d19742e08c2746171fbc5f0fc81fda05`, exact tree
`00a440c9ffe0e28de3f851de92797a8a8716dec3`. No hosted, sanitizer,
cross-platform, coverage, or independent execution evidence follows.

RT0-control run `33203579153` targeted exact source commit
`e02805cc039669b672f8fdd0df95b3d2cda37ccc` and created 16 jobs, including the
new `rt0_control` AddressSanitizer job. Every job completed in two to four seconds
with zero steps and no log under the same account-payment/spending-limit refusal.
Public PR #129 is merged at `09ad527a63bfbd1bf93844dc81f69b075db49392`,
exact tree `b5352e6690cb9feabd0a855d3ede5be0a5a68846`. No hosted, sanitizer,
cross-platform, coverage, or independent execution evidence follows.

RT0-deletion run `33210446852` targeted exact source commit
`cbce9d6a5f0ff057613df8b4bebb00168a4b3a1d` and created 16 jobs. Every job
completed in two to three seconds with an empty `steps` array under the same
account-payment/spending-limit refusal. Public PR #130 is merged at
`7ae078ef2763b76315e050e127e3f702d1047fea`, exact tree
`496d4d0847b92f766fff05ef1eacfd44c42b58bb`. No hosted, sanitizer,
cross-platform, coverage, or independent execution evidence follows.

RT0-format-2-owner run `33219029894` targeted exact source commit
`5fa107fb43324d1c8aecee9d813e0e409198493d` and created 16 jobs. Every job
completed in two to four seconds with zero executed workflow steps under the
same account-payment/spending-limit refusal. Public PR #131 is merged at
`9811118cf322246913e9f67bd84a6fb23881c4d9`, exact tree
`fe43ba43528cea5971da80be6a9b7c684f682986`. No hosted, sanitizer,
cross-platform, coverage, or independent execution evidence follows.

RT0-reference-host run `33281373395` targeted exact source commit
`7b275d86d66a2e429dc2f3b37b8dcd99f497cdf7` and created 16 jobs. Every job
completed in two to three seconds with an empty `steps` array under the same
account-payment/spending-limit refusal. Public PR #132 is merged at
`daa79d20f8dd802082160f3db09d24b2fb1f168b`, exact tree
`b5ad6b0402849c2df79741ba7055c6d294c41b59`. No hosted, sanitizer,
cross-platform, coverage, actual-host, or independent execution evidence
follows.

RT0-Windows-probe run `33284769441` targeted exact source commit
`dde322a98d1ea9bce3223da722e281fd2ec470d6` and created 16 jobs. Every job
completed in two to four seconds with an empty `steps` array; the inspected
annotation states that it was not started because recent account payments had
failed or the spending limit needed to be increased. Public PR #133 is merged
at `ec335f2d479d4007ed1064e714f5dc5ca0271418`, exact tree
`ecfc044f7b21f867ff622a8a60b99b287b10ef6b`. No hosted, sanitizer,
cross-platform, coverage, second-host, or independent execution evidence
follows.

RT0-Windows-verification-contract run `33288168301` targeted exact source
commit `5e52125f4b02aeba2e9bb2611fd255b8fa941ea0` and created 16 jobs. Every
job completed in two to four seconds with runner ID 0 and an empty `steps`
array; the inspected annotation states that it was not started because recent
account payments had failed or the spending limit needed to be increased.
Public PR #134 is merged at `df550de0308908e8374a65009eb357a1af387749`,
exact tree `ae0ca6bb37461e76e06cfb1c9bf4e6c2f1fb25fd`. No hosted,
sanitizer, cross-platform, coverage, second-host, or independent execution
evidence follows.

RT0-Windows-host-verifier run `33292269907` targeted exact source commit
`5333523c514335ebf03ed172ae15759bb5f33e25` and created 16 jobs. Every job
completed in two to four seconds with runner ID 0 and an empty `steps` array;
the inspected annotation states that it was not started because recent account
payments had failed or the spending limit needed to be increased. Public PR
#135 is merged at `5280f92e9617ea1dd03ecf27a686ff5c9afa648a`, exact tree
`a4ad2a2dfd64cd9e098582773eedb2c5d3819023`. No hosted, sanitizer,
cross-platform, coverage, second-host, or independent execution evidence
follows.

RT0-owned-Windows-sanitizer run `33294872611` targeted exact source commit
`8aae8ec17079e20a4b8684d55ddbb980e196dd1a` and created 16 jobs. Every job
had an empty `steps` array and the inspected annotation states that it was not
started because recent account payments had failed or the spending limit needed
to be increased. Public PR #136 is merged at
`6e824b2294a525520236a92de26d6b3c0215cf86`, exact tree
`7c4967969d919bb3788df2440e335681c3638e7d`. The hosted run supplies no
test, sanitizer, coverage, cross-platform, or independent execution evidence.
The separate exact local Windows campaign supplies bounded class-5 sanitizer
evidence only for `raw_capture_activation`, `capture_v2`, and `rt0_control`.

RT0-ordinary-logging run `33298074985` targeted exact source head
`d3635af8732f74844e3f4f76c87fb2cb817b47e7` and created 16 jobs. Every job
completed in two to eight seconds with an empty `steps` array; the inspected
annotation states that it was not started because recent account payments had
failed or the spending limit needed to be increased. Public PR #137 is merged
at `8a2b03b02a1f1763fa5af49c424215107142138d`, exact tree
`38345e07eef98b5238c2ae0a25577252cf4fe14b`. The hosted run supplies no test,
sanitizer, coverage, cross-platform, or independent execution evidence. The
new ordinary-log reader was added after the prior owned `rt0_control` campaign.

RT0-Windows-host-verifier-sanitizer run `33300448873` targeted exact reviewed
source head `3de22ab63805bccbda4d5f42e897968a216039f4` and created 17 jobs,
including the new verifier sanitizer target. Every job completed in two to
three seconds with an empty `steps` array; inspected job `99227471838` states
that it was not started because recent account payments had failed or the
spending limit needed to be increased. Public PR #138 is merged at
`0f1c906934ab275467dac809075cf0a631ee0cf2`, exact tree
`b1eb3244405fe785e2c3e09e1acd02a3cf0c67ed`. The hosted run supplies no test,
sanitizer, coverage, cross-platform, or independent execution evidence.

Configuration-Windows-sanitizer run `33302666539` targeted exact reviewed
source head `6740cae81049a015025b18838086a671d0aa383d` and created 18 jobs,
including the newly registered configuration target. Every job had runner ID 0,
completed in one to three seconds, and had an empty `steps` array. Configuration
job `99233556155` states that it was not started because recent account payments
had failed or the spending limit needed to be increased. Public PR #139 is
merged at `f6825643450dbcd7eb41d0e4a2e672f9ecbd2b04`, exact tree
`17995376cff77d16da5e584762793246f6b9ea44`. The hosted run supplies no test,
sanitizer, coverage, cross-platform, or independent execution evidence.

Capture-ledger-Windows-sanitizer run `33304147538` targeted exact reviewed
source head `06ea5f7de128d65f1f397c9ddfcee71680f85a2f` and created 20 jobs,
including the newly registered acquisition-exposure and capture-run-ledger
targets. Every job had runner ID 0, completed in two to three seconds, and had
an empty `steps` array. Target jobs `99237579336` and `99237579277` state that
they were not started because recent account payments had failed or the
spending limit needed to be increased. Public PR #140 is merged at
`e61ef20e22ea5fb22254ecc4dea23030d4b8f8c3`, exact tree
`d31671d177721790448e05e83cda213a777e0a93`. The hosted run supplies no test,
sanitizer, coverage, cross-platform, or independent execution evidence.

StationXML-Windows-sanitizer run `33305772387` targeted exact reviewed source
head `d933360e72688e25313d4a37ff28bd6008eec6f8` and created 21 jobs,
including the newly registered StationXML target. Every job had runner ID 0,
completed in two to three seconds, and had an empty `steps` array. StationXML
job `99241963394` states that it was not started because recent account payments
had failed or the spending limit needed to be increased. Public PR #141 is
merged at `4f7456656bccf956087930f41ed7df06f42b7679`, exact tree
`c685e86ca979f21329074a011464105c62f4a037`. The hosted run supplies no test,
sanitizer, coverage, cross-platform, or independent execution evidence.

Package-A run `33153583336` also created 13 jobs with runner ID 0 and zero
executed steps under the same billing/spending-limit annotation. Public PR #122
is merged at `52cb216210e9bed991983251e78ef9ac4437d525` without a source-tree
change. Its exact maintainer source/gate review found no actionable issue, but
it is not independent or cross-platform execution evidence.

Package-B run `33161576552` targeted exact source commit
`175b259c3f8788efccf2538298c142cf93dffc5b` and likewise created 13 jobs with
runner ID 0, empty runner names, and zero executed steps under the same billing/
spending-limit annotation. Public PR #123 is merged at
`800c44d02216abcc298e98f107f501fc45ceeaf3` without a source-tree change. The
maintainer review corrected the initially unbounded retained session-identity
history before the final exact-tree gate; no actionable finding remained. This
is still not independent or cross-platform execution evidence.

Package-C run `33165826659` targeted exact source commit
`c70b1bb34337477f51f9f6b9ae611ce1432e9ea0` and likewise created 13 jobs with
runner ID 0, empty runner names, and zero executed steps under the same billing/
spending-limit annotation. Public PR #124 is merged at
`fbe699e60cbd7b72f3c5af8721cf1b5036e595d4` without a source-tree change. The
maintainer review required the runtime continuity handoff to remain absent from
released acquisition-exposure `/1` serialization and added an exact canonical-
JSON regression before the final gate. No actionable finding remained. This is
still not independent or cross-platform execution evidence.

Package-D run `33170642009` targeted exact source commit
`352ba7b89b4a3ce58770c3ad6be15391e76a0528` and likewise created 13 jobs with
runner ID 0, empty runner names, and zero executed steps under the same billing/
spending-limit annotation. Public PR #125 is merged at
`95054e933fae627ce1607bc17eb2cd7611c26252` without a source-tree change. The
maintainer review added explicit capture-run-ledger tamper, mixed-root, stale
registered-live, and topology-binding coverage before publication. No
actionable finding remained. This is still not independent or cross-platform
execution evidence.

Package-E run `33172747794` targeted exact README-only disposition commit
`77d71299e60d4f1f97f3c1f468c54a6739a6ff38` and likewise created 13 jobs with
runner ID 0, empty runner names, and zero executed steps under the same billing/
spending-limit annotation. Public PR #126 is merged at
`e787defb7b7af702895d2090e2d7be33eb1c8978` with exact tree
`613136986a79590d55ce81ea91088c193b4bcfab`. The complete local aggregate passed
on that tree. The hosted run supplies no test evidence and the disposition is
not independent activation review.

Activation-reader run `33186024171` targeted exact source commit
`3eb7bbbb1fa49b164b3eb990717f55bb0d126ff4` and created 14 jobs, including the
new bounded AddressSanitizer target. Every job executed zero steps under the same
account-payment/spending-limit annotation and produced no log. Public PR #127 is
merged at `fb63e366c34b43a92431f468700cd6230b184dde`, exact tree
`f366e117fd0fb0c13968500745cfd00696b1fecc`. The complete local aggregate passed;
the hosted run supplies no test, sanitizer, coverage, or cross-platform evidence.

The software-completion command currently reports:

```text
21 implemented
25 partial
50 not implemented
completion command remains nonzero
```

The completion matrix is the authoritative row-level record.

## 2. Product-reachable application

The integrated public tree contains:

### Data and processing foundation

- bounded SeedLink 3/4, miniSEED 2/3, and exact StationXML admission;
- immutable capture, hashes, read-back verification, deterministic replay, and
  schema-2 finite duration/storage/capacity guards with excluded-frame evidence;
- strict capture-run-ledger v1 plus a separately exposed component-only
  priority-first exact-verifier/off-path-persistence tee with bounded zero-wait
  queues, durable terminal dispositions, cancellation-safe admission, and
  non-guessing recovery;
- a separately constructible local-mock one-unresolved acquisition composition
  that keeps resume, sequence commitment, `Captured`, and metadata behind
  verified-plus-persisted durable resolution, stops on branch loss, and requires
  normal final/capture cross-check; the live SeedLink path remains serial and
  separate;
- a separately constructible local-fixture reservation-aware multi-inflight
  component with shared exact format-1 plans, target-bound temporary identity,
  bounded exact inventory, blocking-worker activity ownership, conservative
  record/byte/file/available-space reservations, and ordered branch-loss,
  caller-cancellation, and storage-integrity withholding; production
  configuration and applications remain serial and do not construct it;
- a separately constructible durable incremental format-2 owner with exact
  provisional read-back, released chunk/manifest verification, exact staging
  removal, chained owner commits before acquisition commitment, bounded exact
  inventory, and inspect-only recovery classification; no application or
  provider path constructs it;
- content-addressed StationXML bytes and first-admission manifests plus strict
  create-only, hash-chained live-registry transition storage;
- exact bounded StationXML retrieval composition with fresh per-attempt
  deadlines, strict HTTP/media/admission policy, and durable schema-2 redacted
  attempt evidence, exercised only through injected local fixtures;
- disabled-by-default `eewd` ownership of a separately bounded metadata
  pin-before-normalization queue with exact durable-receipt re-verification,
  typed staleness/overload/failure state, draining shutdown, and fixed-size
  diagnostics; provider execution remains rejected before runtime;
- exact metadata-epoch joins, typed units and response lineage;
- sample-coverage component windows and shared immutable record ownership;
- station-local incomplete-coverage barriers;
- causal filtering, registered response correction, integer resampling,
  canonical orientation, health, coherence, and detector-input frames;
- ADR-0041 expected-stream registry, coverage frontiers, station watermarks,
  and coverage-decided historical release through the same downstream pipeline.

### Backend and historical application

- authoritative headless backend, bounded product store, journal, snapshots,
  deltas, reconnect, catch-up, and resnapshot, plus protocol-3 typed local
  state-message writer-admission evidence;
- verified historical sessions and backend-owned replay clock;
- native console with real waveform viewports, Map, Products, Stations,
  Lineage, diagnostics, accessibility, and one-command launch;
- B0, U0, B1, and H1 passed for historical UI/engineering use;
- private monitored-site registry with explicit save/edit/delete/select,
  persistence, diagnostics redaction, and value-free unavailable impact;
- GIS-0 pure camera/module boundary;
- GIS-1 deterministic bounded Natural Earth context with attribution;
- current value-free GIS-2 backend/protocol/console privacy path;
- registered GIS-3 PMTiles and GeoPackage candidates closed with negative
  results for their tested detailed-context role.

### Station detection and pick seam

- two bounded interpretable candidate methods with unselected thresholds;
- AIC onset refinement and explicit P/S assessment paths;
- `eew-station` adapter from detector-input frames to neutral detection/pick
  product contracts;
- backend publication and replay scheduling of station detections and picks;
- strict schema-1/2 readers plus schema-3 disjoint observation,
  preprocessing, handoff, adapter-compute, and total station-product timing;
- Products and Stations rendering plus exact current-schema waveform markers;
- client-local validation UTC with backend publication observed as
  host-unqualified and one-way delivery explicitly unavailable rather than
  inferred from replay time;
- no inferred channel, station, event, source, magnitude, or warning;
- external reviewed references remain distinct from system station products.

The historical application is user-testable. It is not an earthquake-event or
warning application.

## 3. Current scientific position

### 3.1 EXP-0005 and EXP-0008

EXP-0005 closes at `insufficient_evidence` because the paired frozen Stage-1
sample floor was not met.

EXP-0008 separately acquired and structurally admitted the exact event-rich
corpus. Its Stage-1 floor and engineering invariants pass. Its completed Stage-2
comparison passes all six response-grid checks but produces zero exact natural-
record reference joins under the frozen no-shift/no-interpolation convention.
The required physical-review classes therefore remain unavailable. EXP-0008 and
C1 close at `insufficient_evidence` for that lineage.

Neither result authorizes detector selection, tuning, performance reporting,
warning-time claims, or live-provider claims.

### 3.2 EXP-0009

ADR-0047 and EXP-0009 register one distinct value-independent semantic-sample
reference. It retains exact stream/window/sample identity, both timestamps, and
their precision residual.

Two pre-metric implementation attempts and one pre-exporter wrapper miss are
retained without private-value inspection. Public PRs #100 and #101 correct the
target set and remove value-dependent overlap cleanup. The exact topology
binding merged internally at `7ea3fab8a8318893157dda54790721a87e03dbc0`.

The fresh exact-bound exporter/evaluator then completed once each with network
disabled. All six response grids pass, but every one of 346,800 semantic targets
has a constant -93,000 ns residual against the frozen 2,001 ns allowance. Zero
natural channel, canonical-axis, or station comparisons are therefore
admissible. Quiet/noisy has zero eligible windows; all six catalog-context and
all 20 reset-review selections are unavailable; no plot exists.

The consolidated report is
`evidence/reports/2026-08-25-exp0009-stage-2-evaluation.{md,json}`. Machine/human
SHA-256 values are respectively
`bd83a2c6d1ec56a42d66ebb58f8b5dd0b6277e726d90f6c4c78111639239a805`
and `5b30bcf39d403bf4daef7fc018e873afdae99e1a8843495685b75d530bdfb979`.
EXP-0009 and C1 close at `insufficient_evidence`; no same-lineage retry is
authorized.

### 3.3 EXP-0010 complete failure

The exact -93,000 ns counterexample is reproducible without private data. A
project-authored two-record miniSEED case independently decodes record B
93,000 ns after record A's expected continuation, while ObsPy 1.5.0 returns one
12-sample header-only/full trace anchored at record A. Whole-object trace
topology therefore discards the record boundary needed by EXP-0009's residual.

ADR-0048 and EXP-0010 freeze a genuinely new reference identity before
implementation or private reaccess: interval, FDSN, raw-record SHA-256, and
source sample index. Each record header and timing precision is independently
verified before amplitudes; continuous signal processing does not reset at
transport boundaries. Registration SHA-256 is
`696d15cdc04d4210573bfd783e6eff3d6c61153b2c77694b15de837ccef4b260`.

A fail-closed pre-access consistency check found that the original registration
mistyped its claimed-unchanged response-grid cardinalities as `20001/5001`.
ADR-0049 preserves the original registration and adds mandatory correction 1,
SHA-256
`e034cd936c1022fb1f466578e8733c9af9cc28cd3e686f0fad30a5c97d8c82d7`,
which restores only the frozen EXP-0008/0009 `16385/4097` cardinalities. At
correction time no private EXP-0010 artifact or prior sealed artifact had been
accessed, and no threshold, production science, corpus, slice, or reference
identity changed.

Public PR #102 merged the exact record-aware Rust exporter, independent Python
reference, schema readers, and public cross-language fixture at main
`d871ea27c05369637ad7cffc93ecdfbd42cd41e5`, tree
`23d1cd95173a37902ce6e27664d238a67a550405`. The fixture passes with two
stations, two intervals, 24 records, 12 uninterrupted segments, 12 transport
boundaries, zero boundary-induced resets, and 60/60 exact mappings. The merged
tree passes the local aggregate Rust and locked Python gates. Hosted run
32892572917 executed no repository step and adds no evidence.

The required exact pre-access execution binding is
`evidence/experiments/EXP-0010-raw-record-sample-reference-execution-binding.json`,
SHA-256
`50cd954ec12c3ceef8375863ffd0427e323fbbbfef9eb6820db07e902de3a9ba`,
17,223 bytes. It binds both registration files, public commit/tree, sources,
locks, tools, Stage-1 authorization, unchanged criteria, commands, resource
caps, no-clobber order, and claim limits. No private EXP-0010 artifact or prior
sealed Stage-2 artifact had been accessed when the binding merged internally at
`cf0616d81e68f0a8861b127effd269c44d7a9e81`.

The exact-bound fresh exporter and evaluator then completed once each with
network disabled and no partial inspection. All 346,800 raw-record/sample
targets map exactly once across 6,479 records and 42 uninterrupted processing
segments. Header-only/full-decode topology agrees; 6,449 transport boundaries
cause zero signal-state resets. All six response grids pass. Both station
sample floors pass, every channel/axis has zero missing mappings, and best lag
is zero everywhere.

Every natural channel, canonical axis, and station-vector comparison still
misses the frozen normalized-RMSE and zero-lag-Pearson limits; PASC HHE/east
also misses the RMS-ratio band. The registered numerical verdict is `fail`.
Physical review remains pending with required classes unavailable and cannot
change that terminal failure. EXP-0010, DSP Gate A, and C1 close at
`fail_stage_two_numerical_threshold`; no same-lineage retry is authorized.

ADR-0050 records the invalidated assumption and adds risk R19: exact sample
identity plus response-grid agreement does not establish whole-chain natural-
signal equivalence. It selects a public-code/project-fixture stage audit before
any successor private strategy; neither implementation is declared physically
authoritative.

The consolidated report is
`evidence/reports/2026-08-25-exp0010-stage-2-evaluation.{md,json}`. Machine and
human SHA-256 values are respectively
`e0a3033f42496cc6fff4891dc4e9170d6297c7ebebe3205bbad946317384c184`
and `796150e73c6d6efd007377e2a21394cb71a8206a64cd94a305a47c6ed057349c`.

### 3.4 ADR-0050 audit, EXP-0011 registration, and public implementation

Public PR #103 completes the required public-only audit at merged main
`9811db1add2b7fa120771a869b2308d7f7ec783b`, tree
`40ef352e7fa52e1d375aa45be08d137a91e095c9`. Its 178,659-byte machine fixture
has SHA-256
`4e6555f8d2b819baeffbe7db1cab1d425b6b3465d94ebb9575c5ebc18a830a7c`
and deterministic summary SHA-256
`a8ae3bd3b6bd45189f29c4765bbc3ef981db34d506a2cd9f48edba45cebcf261`.
All 1,401 Rust and 210 locked Python tests pass locally. Hosted run
`32901249328` executed zero steps and adds no evidence.

Every passband control passes. The registered finalized reference's permanent
0.25/0.4/22/25 Hz spectral taper causes every project-authored low-transition
family to fail the frozen waveform limits, while every no-extra-prefilter
control passes. State/reset, validity, resampling, and oblique orientation are
also bound. This is a specific value-independent contract divergence; it does
not identify physical authority or causally explain a private EXP-0010 value.

ADR-0051 accepts a bounded combined-target successor. EXP-0011 is registered at
machine SHA-256
`08a086b47fd3700e5dfaf676796dc645a66349bde08b9b0413b412655e47f338`
before implementation or private access. Its finalized reference composes the
ObsPy evalresp inverse atomically with an independently designed fourth-order
0.5–20 Hz target and fixed declared delay, without water level, prefilter,
zero-mean, time taper, production coefficients, or production values. Corpus,
production DSP, exact record/sample identity, response grids, natural limits,
edges, review classes, artifact cap, and claims remain unchanged.

The audit reports are
`evidence/reports/2026-08-25-adr0050-public-stage-contract-audit.{md,json}`;
machine and human SHA-256 values are respectively
`55ef051494821d610507c30c8fd24d1a1bd947aa10bf94463f6168b29b6f637d`
and `b78a53cba0e1d6578c7c811377fa49ce175f1598d8fcc82ea01a8b5f8c74d116`.

Public PR #104 implements and gates that exact oracle at merged main
`d62e79f411a5596b35b157578c415d43e5b6ac02`, tree
`da3dfdf8fc54c9cd62a6fde4e3577d3532d26939`. All eighteen public comparisons
across the three registered root families and six signal classes pass the
frozen limits; every retained old-prefilter low-transition control and every
response/target mutation control fails. The exact local tree passes 1,402 Rust
and 226 locked Python tests plus the complete aggregate gate. Hosted run
`32905607499` created twelve jobs with zero executed steps and adds no evidence.

The separate pre-access execution binding is
`evidence/experiments/EXP-0011-bounded-target-reference-execution-binding.json`,
SHA-256
`3882d5e50f64969eb50ffb23f43801045dd00c14b5e53de6bd9a6cb1a0415ad5`,
16,940 bytes. It binds the registration, inherited lineage, merged public
commit/tree, sources, locks, tools, Stage-1 authorization, unchanged criteria,
commands, resource caps, no-clobber order, and claims. At binding authorship no
private EXP-0011 value, prior sealed artifact, provider request, or protected
slice had been accessed.

That binding merged internally at
`692e74f6293623cfb8fa4357bb6246e96881d764`. One fresh parent then passed all
receipt, Stage-1, and 33-object hash/size/placement checks. The unchanged
exporter ran once, exited zero, and atomically emitted a sealed 201,274,192-byte
artifact with SHA-256
`6db387b1c8d52ce34c9ccbc69609fc79170cf65b391b692dd21256ed2d1fa713`.
The evaluator ran once and refused before any aggregate, diagnostic, mapping
report, or metric with `evalresp did not return the exact registered FFT grid`.
The production artifact is retained but nonreusable; no partial value or prior
sealed artifact was inspected.

The contradiction is public and value-independent: default
`next_fast_len(514)` is odd `525`; ObsPy evalresp includes 50 Hz while NumPy's
odd RFFT grid ends at `49.904761904761905 Hz`. ADR-0052 therefore requires the
first even default SciPy next-fast length at or above twice the segment. Additive
correction 1 is SHA-256
`999154881a155fde430fa93be71df0952857c5c495c1acd66cd295e436306e17`,
4,429 bytes.

Public PR #105 implements the correction at merged main
`7d8eb48bad28e07d78ce0e8579a846bd6a3e76f3`, tree
`51dc419a1995cfaf376dc8f59a808d1c2c1c0b6d`. The immutable v1 fixture remains
byte-identical; corrected v2 is 40,604 bytes with SHA-256
`e2922ebb8d6a9295ef1fcdc24c309a94429570a23f86ea88703d6980d540e5f6`
and deterministic summary SHA-256
`5a6770b428c3f55bd4af8eadc48fb8a2cae28f4bafa37120af4ec016718de30d`.
The exact tree passes 1,402 Rust and 232 locked Python tests plus the complete
aggregate gate. Hosted run `32910074313` created twelve jobs with zero executed
steps and adds no evidence.

The additive corrected execution binding is
`evidence/experiments/EXP-0011-bounded-target-reference-execution-binding-2.json`,
SHA-256
`215b3ac3185c2772a5984fb10e2caa0969ebed4ee40dc5077956c59ef39bfdcc`,
21,467 bytes. It binds both registration hashes, retains the first attempt and
its production artifact as immutable and nonreusable, pins the corrected public
commit/tree, sources, locks, tools, commands, resource caps, and no-clobber
order, and records no corrected private reaccess. It merged internally at
`8eeedcbadfbc3125d876f09edefbb669c1ddd98a` before one wholly fresh corrected
attempt.

That attempt reverified the receipt, Stage-1 result, all 33 objects and
325,935,849 bytes, every bound source/input, both repositories, the nonreusable
first artifact, and an entirely new empty parent. The exporter ran once and
freshly generated a 201,274,192-byte artifact with deterministic SHA-256
`6db387b1c8d52ce34c9ccbc69609fc79170cf65b391b692dd21256ed2d1fa713`;
the first artifact was not copied, opened, or reused. The evaluator ran once
offline and again refused with `evalresp did not return the exact registered FFT
grid` before any aggregate, diagnostic directory, mapping report, or metric.
The second artifact is sealed and nonreusable; no private value or segment
length was inspected.

The second contradiction is also public and value-independent. ObsPy 1.5.0
constructs `get_evalresp_response` frequencies with `linspace`; NumPy 2.5.2
constructs RFFT frequencies with `rfftfreq`. Of 1,197 distinct even next-fast
lengths reached by project-authored native lengths 1–100,000, 344 arrays differ
by floating rounding. The first counterexample is native length 7 and `nfft=14`:
six bins differ, beginning at `7.142857142857143` versus
`7.142857142857142 Hz`. ADR-0053 selects one exact NumPy RFFT array passed
directly to ObsPy's frequency-specific API and the independent target, with no
tolerance, interpolation, or relabeling. Additive correction 2 is SHA-256
`2adc3deb7770f9cd0e820527933d292474acfb138fd582eb8935f08400e5c09e`,
6,079 bytes.

Public PR #106 implements the exact-frequency contract at merged main
`e860e9eaaf28c3cb4beae242614fb2a5fe13e6e2`, tree
`f3c88c7fe5a5683908db6235a2167ecc6ad5c817`. Immutable v1 and v2 remain
byte-identical; v3 is 41,567 bytes with SHA-256
`13c24835e8e86c710c91a1ef4f65c2eac59297970cde57baaa4ec0a4aadcffce`
and deterministic summary SHA-256
`6229643d8451584224b312d1bba8ac89ee03446fc743b1e65d5411c8a720fbd8`.
The exact tree passes 1,402 Rust and 241 locked Python tests plus the complete
aggregate gate. Hosted run `32915211275` created twelve jobs with zero executed
steps and adds no evidence.

Additive execution binding 3 is
`evidence/experiments/EXP-0011-bounded-target-reference-execution-binding-3.json`,
SHA-256
`bf3f26b17b9b19962f5c8e9920ca4ce6516816d88feab7e626443e481e7ce5ea`,
24,205 bytes. It binds the original registration, both corrections, both
invalid attempts and nonreuse rules, the exact public commit/tree, all source
and lock hashes, the three public fixtures, commands, resource caps, and claim
limits. It merged at
`8e70d099073b98f28c23145b32e71420c9022b27`, tree
`b933232c14fef1a7bf19caf1b6687a0051bf99c5`, before any further private
access.

The one post-binding attempt passes every value-free preflight, freshly
generates the deterministic 201,274,192-byte production export without reusing
either prior artifact, and completes the exact-frequency evaluator once while
offline and without partial inspection. All 346,800 targets map exactly once,
header/full topology agrees, 6,449 transport boundaries cause zero signal-state
resets, the bounded-target processor runs once for each of 42 segments, and all
six response grids pass. Every one of the 14 registered natural
channel/axis/station slices nevertheless fails the frozen normalized-RMSE and
zero-lag-Pearson limits; PASC HHE/east also fails the RMS-ratio band. EXP-0011,
DSP Gate A, and C1 therefore close at registered
`fail_stage_two_numerical_threshold`, with no same-lineage retry and no
completion-row change. Full class-4 evidence is in
`evidence/reports/2026-08-25-exp0011-stage-2-evaluation.{md,json}`.

### 3.5 Terminal scientific disposition

```text
retain EXP-0005, EXP-0008, and EXP-0009 as distinct insufficient lineages
→ retain EXP-0010 as a distinct terminal numerical failure
→ retain the completed ADR-0050 public audit and its narrow claim boundary
→ retain merged ADR-0051 and the EXP-0011 pre-implementation registration
→ retain merged public PR #104 and its complete local entry gate
→ retain the first exact binding and pre-metric grid-refusal attempt
→ retain ADR-0052 and correction 1
→ retain merged public PR #105 and its complete local gate
→ retain merged additive binding 2 and the second pre-metric grid refusal
→ retain ADR-0053 and correction 2
→ retain merged public PR #106 and its complete local gate
→ retain merged additive binding 3 and the sole valid fresh execution
→ retain EXP-0011 as a distinct terminal numerical failure
→ keep C1-dependent detector tuning and selection closed
→ require a genuinely new pre-registered strategy for any scientific successor
```

Do not:

- reopen, reinterpret, or reuse any EXP-0008 or EXP-0009 sealed artifact;
- fit a shift, interpolate, relabel a timestamp, or choose exclusions by outcome;
- change corpus, station, interval, floor, edge, threshold, response chain, or
  review class;
- add another EXP-0009 interpretation after its valid scientific result.
- retry EXP-0010, revise its thresholds, or reinterpret its completed result.
- retry EXP-0011, revise its thresholds or target, reuse any of its three
  production artifacts, or reinterpret its completed result.

### 3.6 SC-RA-07 typed station-product timing

ADR-0054 is implemented by public commit
`d709c264d928fcdc5d1498ca705c78512c19f12d`, merged through PR #107 at
`5a4b5e87a11093859c5006d605511e3fd2e79fbf`, exact tree
`e05106d2c181716bcdc81560c79b46d4bc3880a6`. Detection-candidate and phase-pick
schema 3 now require one contiguous process-monotonic timeline derived from the
validated detector-input boundaries and injected station clock. It separates
observation accumulation, preprocessing compute, adapter handoff, adapter
compute through completed refinement, and arrival-to-product total; separate
UTC creation boundaries are never used for duration arithmetic. Strict
versions 1 and 2 remain readable and cannot carry the schema-3 timing field.

At the PR #107 tree, the local protocol remained version 2. Its versioned
client-local sidecar retained message identity, replay `generated_utc`, and
client validation UTC while recording backend publication and one-way delivery
as explicitly unavailable. It refused a measured duration without an observed
publication boundary, disciplined endpoint clocks, uncertainty bounds, and
exact UTC agreement. The console showed the typed disjoint intervals or clearly
labelled legacy fields and displayed no invented latency.

That exact tree passed the complete local gate: 1,416 Rust tests, 241
locked Python tests, and 28,107 deterministic offline fuzz-smoke cases. GitHub
Actions run 32922335453 created 12 jobs, each with zero steps and the account
billing/spending-limit annotation; no hosted repository code executed. The
engineering verdict is `pass` at evidence classes 5 and 6. SC-RA-07 remains
`partial` because instrumented backend publication, a monitored cross-process
clock relation, external delivery, and device render/audio boundaries do not
exist. No detector, threshold, corpus, coefficient, scientific verdict,
latency-performance claim, or warning capability changed.

The SC-RA-08 source audit found that live `eewd` has no StationXML owner while
offline normalization union-scans an arbitrary caller slice. ADR-0055 therefore
registers one atomically active immutable snapshot, pin-before-normalization,
identical-content freshness confirmation without a DSP reset, exact staleness,
failure retention, and explicit forward-only rollback. It authorizes no provider
request and makes no live metadata claim.

ADR-0055's first deterministic slice is implemented by exact public commit
`363c33632ad5f9e30d471ca42c29ca981f3ec0e9`, merged through PR #108 at
`94f946331bea00352e331a7d0f5b0f0b68813921`, exact tree
`3b55dc6e7fc41bfa1f06867b076cb766e7fdde10`. The bounded process-local registry
binds immutable snapshot provenance UTC to an injected retrieval-monotonic
boundary, rejects mismatched, out-of-order, stale-at-activation, incomplete,
wrong-profile, and over-capacity candidates before activation, and pins one
exact active version before normalization. Identical bytes confirm freshness
without changing the content version; changed bytes and explicit rollback create
strictly increasing versions. Equality at the stale cutoff refuses a new pin
while already pinned work keeps its exact snapshot. The verified-capture test
drives the registry pin through the single-snapshot normalizer with no fallback.

ADR-0055's second deterministic slice is implemented by exact public commit
`4893f3a98031f40926f34575564d902d1f249786`, merged through PR #109 at
`646e2c853892c35a3ff9463b42a955011621134f`, exact tree
`b05f7470267b617409d9a990e528c5740ceb241c`. The network-free filesystem
boundary stores exact StationXML bytes under their raw SHA-256, writes one
strict first-admission provenance manifest without rewriting it on later
confirmation, and appends canonical per-registry-session transition records
under deterministic ordinal names. Every write is create-only and read back;
successful transitions require a verified stored snapshot. Strict readers
re-admit original bytes and reject noncanonical or unknown JSON, tampering,
unsafe names, temporary or orphan entries, count overruns, missing predecessors,
record-hash discontinuity, active-version/content discontinuity, and immutable
conflicts. Whole-store verification retains only streaming per-session state
rather than every decoded transition. Restart still begins metadata-unavailable
until a fresh candidate is admitted.

ADR-0055's third deterministic slice is implemented by exact public commit
`18e1a47328f67fb67942c4d0b6b2061614e6df00`, merged through PR #110 at
`c5a0905c945e3195409e404286172e549241d503`, exact tree
`f8f971c41fa145083ae42e3671a8615e6508bb0f`. One explicit retrieval profile binds
provider, endpoint, source URL, required-source/registry identity, exact DNS
host and origin-form target, user agent, parser/resource bounds, and
caller-selected refresh interval and timeout budgets. Every attempt builds
fresh absolute deadlines in the transport's monotonic domain and requires one
HTTP/1.1 200 `application/xml` response with identity coding and no redirect,
authentication challenge, cookie, upgrade, compression, retry, proxy, or
plaintext fallback. ETags remain hashed opaque header evidence, never content
identity.

The controller proposes each registry change on a clone, stores and reads back
exact admitted content, atomically appends one canonical schema-2 redacted
attempt/transition record, and only then replaces visible in-memory state. A
failed snapshot write records a typed storage failure when transition storage
remains available; a failed transition write leaves the prior registry visible.
Identical content preserves its first-admission manifest and records new
retrieval provenance in the confirmation transition. Strict readers retain
schema-1 compatibility, verify mixed schema-2 retrieval/schema-1 rollback
chains, and require every registry-processed candidate snapshot to remain in the
store, including candidates rejected by registry selection.

The exact tree passes the uninterrupted local aggregate gate: 1,449 Rust tests,
241 locked Python tests, 22 libmseed differential cases, and 28,107 deterministic
offline fuzz-smoke cases with corpus-set SHA-256
`f10e057cbb4168c03799cf2ec42f87c776fda250949a7c82dff5597d5754b4a8`.
The initial aggregate exposed the pre-existing two-pass fuzz determinism test
above its unchanged 60-second timeout. Reusing one exact mutation buffer and
running the same two complete 28,107-case passes on exactly two scoped threads
preserved case bytes, order, count, and threshold while reducing that test to
about 29.6 seconds. Windows Defender separately refused one generated parallel
rustdoc JavaScript file with OS error 225; the final exact gate passed with one
Cargo build job and no security-setting or source change.

GitHub Actions run 32936426761 created 12 jobs; all completed with zero steps,
no logs, and the account payment/spending-limit refusal, so no hosted repository
code executed. The SC-RA-08/SC-AD-02 engineering verdict is `pass` at evidence
classes 5 and 6 without changing either `partial` row state or the 20/26/50
completion counts. No provider was contacted and no provider data, detector,
threshold, coefficient, scientific result, latency claim, completion claim, or
warning capability changed.

ADR-0055's fourth deterministic slice is implemented by exact public commit
`38b9bd4835941125f959ab02db638f8afd135b37`, merged through PR #111 at
`688ce0ab1695440a36d71cf7299d4d24c8850842`, exact tree
`5299df88c9b52b1dd5fa56fc8e4d49e2c100b3f6`. The backward-compatible
configuration defaults live StationXML execution to disabled and rejects
`enabled = true` before runtime. `eewd` owns a separate bounded metadata queue,
pins one active snapshot synchronously only after a durable capture receipt,
and then reopens and verifies that exact manifest before normalizing solely
through the retained pin. Queue pressure, missing/stale metadata, clock or
registry failure, and a closed worker remain typed metadata-path outcomes and
cannot undo or suppress raw capture.

Only injected local-fixture transport may execute. A network-labelled transport
is refused before its executor is called. The worker drains accepted records on
shutdown, retains no payload or StationXML body in its fixed-size summary, and
does not restore process-monotonic freshness after restart. Explicit rollback
is durable and forward-only; already queued records keep their earlier pin.
Eight deterministic ownership tests cover disabled production configuration,
pin/activation races, refresh failure and exact staleness, queue saturation with
capture continuity, rollback, restart, bounds, and the network execution lock.

The exact merged tree passes 1,458 Rust tests, 241 locked Python tests, 22
libmseed differential cases, and 28,107 deterministic offline fuzz-smoke cases.
GitHub Actions run 32941653107 created 12 jobs; every job has an empty step list,
no runner assignment, and the account billing/spending-limit annotation, so no
hosted repository code executed. The SC-RA-08/SC-AD-02 engineering verdict is
`pass` at evidence classes 5 and 6 without changing either `partial` row state
or the 20/26/50 completion counts. No provider was contacted and no external
data, detector, threshold, coefficient, scientific result, latency claim,
completion claim, or warning capability changed.

ADR-0056's network-free XSD slice is implemented by exact public commit
`b5acef794b0645a9eb2e9650c31230d735aa4360`, merged through PR #112 at
`c06f1c84d4cec2dda29329e2ca57681342220ef6`, exact tree
`584ab9c76ddb1000c7631312347ebcdd56656785`. The public tree pins the official
FDSN StationXML 1.2 schema at tag `v1.2`, commit
`0f948e2a665e183ad2171e0c0efa8daa84e0b0dd`, 86,162 bytes, and SHA-256
`5d5ce5e6fd26510f87a15bce194894bfaacd3e38a8d04ee26123e8a07da56096`,
but commits no XSD because upstream redistribution rights remain unknown.

The caller-supplied exact schema is checked before fixture access. Locked lxml
6.1.2/libxml2 2.11.9 runs only in the offline research package with network,
DTD loading, entity resolution, recovery, and huge-tree mode disabled. Thirteen
project-authored cases and one value-free oracle are bounded, hash-bound,
strictly inventoried, deterministic, and atomically written without clobber.
Their final quadrants are 2 XSD-valid/semantically admitted, 2 XSD-valid/
project-rejected, 9 XSD-invalid/semantically rejected, and zero XSD-invalid/
semantically admitted.

The first Rust cross-check exposed two real divergences: production admitted
`Created` before required `Source` and an undeclared FDSN-namespace root child.
The project preflight now enforces required root cardinality and sequence before
the reviewed decoder, advancing its identity to
`stationxml-rs/0.2.4+eew-preflight/2`; the final cross-language gate has zero
registered mismatch.

The exact merged tree passes 1,460 Rust tests, 252 locked Python tests, 22
libmseed differential cases, and 28,107 deterministic offline fuzz-smoke cases,
with zero test skips. GitHub Actions run 32947248324 created 12 jobs, all with
zero steps and no runner assignment under the account billing/spending-limit
refusal; no hosted repository code executed. The canonical report is
`evidence/reports/2026-08-26-stationxml-xsd-conformance.{md,json}`; its human
and machine SHA-256 values are respectively
`a4a1c22e7543788e714351d2b023f9bed60d132692179dccfa0888cfeeb20bea` and
`32acaed5ac0ba2438dfba9e999c59b63851cba9037624ad23fb029902f255a17`. The
SC-RA-08/SC-AD-02 engineering verdict is `pass` at evidence classes 5 and 6,
but both rows remain `partial`: provider authorization/live evidence,
operational metadata qualification, and downstream scientific integration are
still absent. No provider, external payload, detector, threshold, coefficient,
latency claim, scientific claim, warning capability, or completion count
changed.

ADR-0057 is implemented by exact public commit
`6030720f5af8ce14743282c5399a8ecb2470d65a`, merged through PR #113 at
`d27e065b760911cadd4cee7e3783741c2714d117`, exact tree
`aa3bd1ef95812357c614387d32f6d933c0d48fc6`. Protocol version 3 requires one
typed `local_state_message_writer_admission` record on every current snapshot
and delta while strict protocol-1/2 readers remain executable and reject the new
field. The IO-free backend creates unstamped drafts; the session preflights,
obtains one injected host UTC/process-monotonic reading, stamps, validates, and
then enters the bounded frame writer. Clock failure or monotonic backstep writes
no state frame; timeout after admission does not become delivery, and committed
state remains recoverable by reconnect snapshot.

The current daemon honestly publishes `host_unqualified`: UTC offset,
uncertainty, and synchronization source are absent. The console retains replay
generation, observed backend publication, and client validation as separate
boundaries and reports one-way delivery as unavailable under an unmonitored
clock relation. Runtime publication evidence does not enter product envelopes,
the product store, or the semantic journal. External signed publication,
delivery, UI-frame presentation, audio, and protective action remain
unavailable.

The exact merged tree passes 1,468 Rust tests, 252 locked Python tests, 22
libmseed differential cases, and 28,107 deterministic offline fuzz-smoke cases,
with zero test skips. GitHub Actions run 32955526490 created 12 jobs; every job
has zero steps, runner ID 0, and the account billing/spending-limit annotation,
so no hosted repository code executed. The canonical report is
`evidence/reports/2026-08-26-backend-publication-boundary.{md,json}`; its human
and machine SHA-256 values are respectively
`e927aaece072f80287ba7abc91e6a8cee6a91cebf9e88fb96cc4b7d67dcdd424` and
`7f97bf42d022f42c0aebd3eb52048e0a04388f47e799afdac818f475f786881a`.
The bounded SC-RA-07 engineering verdict is `pass` at evidence classes 5 and 6,
but the row remains `partial` and the 20/26/50 completion counts do not change.
No latency-performance, warning-time, scientific, or operational claim follows.

ADR-0058 is implemented by exact public commit
`e2156a0a55a510ef0e48a4828314b59a825908b8`, merged through PR #114 at
`6d7b6404478cc95a0e41aee73d89431ba90282c6`, exact tree
`df605c3bc1386fe70c2b2f550e0779d239eaee5c`. CPython 3.14.7, uv 0.11.17,
both setup actions, and every lock artifact are pinned. `cargo xtask python`
and the aggregate run locked/offline Ruff format and lint, strict mypy, and the
explicit 251-test self-contained selection with zero skips; the separate exact
caller-supplied-XSD gate passes all 252 tests with zero skips. No Python package
enters production.

Provenance schema 2 validates 567 records: 504 Cargo packages, 35 Python
packages, 22 curated records, and six internal references. Each Python record
binds its exact PyPI sdist URL, size, and SHA-256; license expression and
redistribution remain unknown pending separate review. GitHub Actions run
`32959834289` created 13 jobs, but each had runner ID 0 and zero steps under the
account billing/spending-limit refusal, so it supplies no hosted evidence.

The canonical execution report is
`evidence/reports/2026-08-26-python-quality-gate.{md,json}`; its human and
machine SHA-256 values are respectively
`8f50b298437f43bb75ab543d228209b9c1c9abad0386f6798bf04be9ebdb3f71` and
`551f5d426a99531672682775ad953460b9973dcc9837687649c9e2463db5adf9`.
The immutable provenance inventory SHA-256 is
`d8bff0650f66990defc3b352c8899a66878e1cdd0f17844cc22009db60aaf2dc`.
SC-QG-03 passes at evidence class 6 and moves from `partial` to `implemented`;
completion counts are now 21/25/50.

ADR-0059 is implemented by exact public commit
`055a112134e75ae1ed87b1a00e59fbd303c1567f`, merged through PR #115 at
`fa27d1c85f2448d6864c4f33cc5899e8e3d36c0e`, exact tree
`9e4c750845706a19fbcc867a450aad2ecb5cf174`. Every enabled SeedLink run now
requires strict schema-2 finite duration, record, byte, file, staging, reserve,
capacity-warning, and capacity-stop bounds. The shared path performs empty-root
and complete-capacity preflight before provider contact, independently probes
quiet waits, checks projected budgets before each write, verifies inventory
after each durable receipt, and records an already received refused frame as
excluded without persisting it. Format 1 and all released readers are unchanged;
summary schema 2 explicitly withholds complete-exposure status.

The canonical execution report is
`evidence/reports/2026-08-26-capture-run-safety.{md,json}`; its human and machine
SHA-256 values are respectively
`8d079acdf5bc47de79395fffae26860a581bc1c6e69c812297f6f087cc63bde0` and
`7cd386364a2e49f89018589bbacc06b2f1ca6c8c7f75bb152fc99ad9e0e36411`.
The fresh 568-record provenance inventory SHA-256 is
`6600406a7ca5ea4ad41f1b127f67bf6943da07a1db9a22b2940d0a83c655c160`.
The software slice passes at evidence classes 5 and 6, but SC-CR-09 remains
`partial` and completion counts stay 21/25/50. GitHub Actions run `32967083037`
created 13 jobs with zero steps under the account billing/spending-limit
refusal, so it supplies no hosted evidence.

ADR-0060 is implemented by exact public ledger commit
`62cf272118a8c3dad2bbfe1fd1d9c62c4453194b`, merged through PR #116 at
`565094552a5c0c5137461d5718391ac8ea398704`, and exact tee/fuzz commits
`3e65aa891965d6eb26eb3033bf130fb9af0b02c6` and
`bf342b935dc866f18ae6c41d887476fca1350169`, merged through PR #117 at
`dbcfb385eed8592057e5db70632962a77cf80498`, final tree
`74a01b186899f0975ced41293ce710b003bf371a`. The separate component durably
admits one stamped record, offers the same allocation first to a bounded non-
scientific verifier and then to off-path format-1 persistence, retains every
terminal branch outcome in strict ordered hash chains, closes on canceled
admission, and recovers unknown shutdown state without guessing success. The
strong verifier cross-checks persisted capture against all stamped transport
metadata. Version 1 rejects stronger-than-class-5/6 evidence and always
withholds complete exposure.

The canonical execution report is
`evidence/reports/2026-08-26-priority-capture-tee.{md,json}`; its human and
machine SHA-256 values are respectively
`92241a8a963e8d566752b5c4446b9a17a2752add46c62cfc49a1fa433479e94f` and
`3b9cd8d6964cb24b0bf0262c12d385beedad4fe80f7e78bff85ee9bdcbd8afbe`.
The fresh 568-record provenance inventory SHA-256 is
`50dbe34a4557a427a96a09116a1898ca30b842449647b8bf7e7588597837acd1`.
The exact local 1,506-Rust/251-Python/29,955-fuzz aggregate passes at evidence
classes 5 and 6. GitHub Actions runs `32975400886` and `32975556574` each
created 13 zero-step jobs under the account billing refusal and supply no
hosted evidence. SC-RA-05, SC-RA-06, and SC-RS-09 remain implemented;
SC-CR-09 and SC-RS-03 remain partial; completion counts stay 21/25/50.

ADR-0061 is implemented by exact public commit
`30af8710fa08e7cb523d0846705308548f3dd1f0`, merged through PR #118 at
`6636fc57b390b4f8f3901cc0b42e7d770c322299`, exact tree
`aa2c01b58928ab541275a972af6e1def7dae8522`. The private acquisition seam now
accepts either the unchanged released serial client or a separately constructed
one-unresolved local-mock tee. Only a verified priority fingerprint plus a
persisted raw receipt may advance sequence, resume, counters, waveform
observation, `Captured`, or metadata. Priority loss retains raw-only evidence;
persistence loss retains no raw; either loss stops intake without retry or
reconnect. Overlap and capacity refusal before submission create no admission.
Cancellation after admission drains without acquisition commit; cancellation
during admission requires explicit non-guessing recovery. Successful shutdown
requires a normal final and exact ledger/capture cross-check.

The canonical execution report is
`evidence/reports/2026-08-26-single-unresolved-capture-tee.{md,json}`; its human
and machine SHA-256 values are respectively
`b7462c9d65b51e763d6a559220b56333e9461da990bff22e789855a38419e16f` and
`146a979984d47d89135924d6ee164bfd0816a51da8ae90ef6df8b7659f70db91`.
The fresh 568-record provenance inventory SHA-256 is
`fef9ea7dfe0d5792372ecb6b1d77460ac9b7e41578104d83bac388dca759f0d6`.
The exact local 1,518-Rust/251-Python/29,955-fuzz aggregate passes at evidence
classes 5 and 6. GitHub Actions run `32980937732` created 13 zero-step jobs
under the account billing refusal and supplies no hosted evidence. SC-RA-05,
SC-RA-06, and SC-RS-09 remain implemented; SC-CR-09 and SC-RS-03 remain
partial; completion counts stay 21/25/50.

ADR-0062 and the pre-release ADR-0063 correction are implemented by exact
public commit `4258be51cb0426d22fb22a2db90eb1a173b472c1`, merged through PR
#119 at `957124bc6b7f3e571f0bc7103847d449cb22e344`, exact tree
`a77dc60ef605adeb9571ad5583fa544d996d56e8`. Format-1 planning and writing use
one path; final names/bytes and released readers remain unchanged. New
temporary names bind the complete intended-final-name SHA-256 while legacy and
new abandoned names remain recognized incomplete state. A bounded exact raw-
root inventory rejects unknown, wrong-size, impossible, unowned, wrong-target,
multiple, or overbound objects.

The serial persistence worker now gives the blocking closure ownership of an
exact ordinal/plan activity lease, so async abort cannot falsely declare the
filesystem idle. The local-only multi-inflight wrapper requires matching
finite record bounds, at least two in flight, branch queues equal to that
bound, at most 4,096 records/8,193 inventory objects, the existing 256-MiB
queued-payload ceiling, and a maximum payload covered by every storage-policy
minimum. It reserves cumulative original, conservative finalized, final-file,
pending-payload, staging, operator, and remaining-space budgets before durable
admission.

Completions remain contiguous. The first branch loss closes intake and
withholds every later success. ADR-0063 makes caller-cancelled success and
pre-return storage-integrity withholding distinct from branch loss and prior
loss; a post-completion inventory failure revokes any tentative, unreturned
commit. Normal shutdown drains every admission and requires an idle exact
inventory, normal ledger final, and exact capture cross-check. Cancellation
during admission requires recovery, and a mid-write orphan remains retained
and prevents successful shutdown. Production configuration, `eewd`, `eewctl`,
and the released SeedLink adapter remain serial and unchanged.

The canonical execution report is
`evidence/reports/2026-08-27-reservation-aware-multiflight-capture.{md,json}`;
its human and machine SHA-256 values are respectively
`3bf503f95215abb688e6ecb503445093a789aa4bc5e876af619c3205a6279d6c` and
`755e5d01e40e8298143c10a7b9b5d1e1c3afcef324fd625396bb55db6a173280`.
The fresh 568-record provenance inventory SHA-256 is
`fd533b13f944bf6db439d1c38ca59dd3b164dd3dd316e95f623082cd8dfb8292`.
The exact local 1,542-Rust/251-Python/29,955-fuzz aggregate passes at evidence
classes 5 and 6. GitHub Actions run `33131843678` created 13 zero-step jobs
under the account billing refusal and supplies no hosted evidence. SC-RA-05,
SC-RA-06, and SC-RS-09 remain implemented; SC-CR-09 and SC-RS-03 remain
partial; completion counts stay 21/25/50.

ADR-0064's first implementation unit is merged as exact public commit
`86faddf241a7de0bb6a97b35c4dec5b046989b00`, PR #120, merge
`6a02eb03ed1baa14866078fdf2192da1af8d6b22`, exact tree
`767d7532e5e35099884fe00d465743346c8a6ad2`. Capture-run-ledger version 2
adds mutually exclusive injected-local-fixture and structurally registered-
live execution contexts. Local fixtures admit only class-5/6 evidence; the
registered-live shape requires prospective evidence plus one canonical
activation-registration ID and hash. `provider_contacted` is derived from the
mode. Structural construction does not establish provider rights or prove
contact, and every test remained local.

The exact context is bound through start, admission, resolution, final,
verification, recovery, and raw-capture cross-check objects. Complete exposure,
all-observed-boundaries-accounted, science, and warning claims remain false.
The released version-1 reader remains strict and version-1-only; new version-
dispatching full and standalone readers preserve the original version-1 types
and claims. Four reviewed seeds reach every version-2 object success path
through the production dispatching reader. Production configuration, the
capture-tee/acquisition seam, `eewd`, `eewctl`, and the released serial adapter
remain unchanged.

The canonical execution report is
`evidence/reports/2026-08-27-claim-aware-capture-ledger-v2.{md,json}`; its human
and machine SHA-256 values are respectively
`ca87b32de051bd2b08aac2724a425a0fbd3a018d11e291f4fe00c9286717cb5c` and
`bdbf55014de492ed6643ca8faa6a00943a0f44966d9ba55b89b480bf5ad0b80e`.
The fresh 568-record provenance inventory SHA-256 is
`c5d6d3592eaeb0a8ab367bf506aa6f4e7a2d65369c46b08233ca8385b8ece2e2`.
The exact local 1,552-Rust/251-Python/31,039-fuzz aggregate passes at evidence
classes 5 and 6. GitHub Actions run `33135244624` created 13 zero-step jobs
under the account billing refusal and supplies no hosted evidence. SC-RS-09
remains implemented; SC-CR-09 and SC-RS-10 remain partial; completion counts
stay 21/25/50.

ADR-0064's second bounded implementation unit is merged as exact public-source
commit `f2753aa64cd3d0f745fc630b2dbd38905a927505` through PR #121 at
`925e9b926db2e8d0cb850925cb3d5506dc3ed5ca`, tree
`efec2d1cbb658d664167d13e42da9810130b7e09`. It adds strict bounded
`eew.acquisition-exposure.start/1`, `event/1`, `final/1`, and
`verification/1` objects with canonical bytes, immutable create-only storage,
read-back, a hash chain, fixed-width contiguous events, and non-guessing
recovery. Complete received frames receive an explicit sequence classification
and terminal or tee-admission disposition; duplicates and conflicts reference
the earlier exact fingerprint; and no acquisition commit crosses an earlier
branch or storage-integrity withholding.

The local `ExposureTrackedCaptureTeeIngress` composes identity-distinct empty
raw, claim-aware capture-run-ledger-v2, and exposure roots. It reserves exposure
headroom before reading another frame, links every admitted ordinal to exact tee
admission and resolution facts, invalidates continuity before returning a
committed discontinuity/reset/wrap, stops after the first branch/storage loss,
and performs an independent three-way normal-final cross-check. Complete
oversized frames and pre-admission refusals are terminally accounted. The
released configuration, `eewd`, `eewctl`, and serial provider path remain
unchanged; all tests use injected local fixtures, no provider is contacted, and
complete exposure plus every science, warning, latency, throughput, and
operational claim remain false.

The canonical execution reports are
`evidence/reports/2026-08-28-acquisition-exposure-ledger.{md,json}` with fresh
schema-2 provenance at
`evidence/reports/2026-08-28-acquisition-exposure-ledger-provenance.json`.
The exact local aggregate passes 1,575 Rust tests, 251 selected offline Python
tests, 22 libmseed differential cases, and 32,903 deterministic fuzz-smoke cases
over 145 reviewed corpus files. The new eight-seed `acquisition_exposure`
target contributes 1,864 cases and has corpus SHA-256
`557c950cb2f695a37d6d5b9841fae5673edeb8b1e9789a73e360fb67e3761753`;
the complete corpus-set SHA-256 is
`70b7234223efb6183521ce132f039f36b7b6df2fbfa68de8dec3b410bb98128e`.
The fresh 568-record provenance inventory SHA-256 is
`5ae96c45873be1d2ca80a7306c0cb28098d8310ca97a61ac90bb364c69794b38`.
The human and machine report SHA-256 values are respectively
`c8378b88b25d8a9365951a891682a4c355f084eb1cbe14f32bd07e1182226e0f` and
`bab653d6e357882a452c87b2679e92fb6b6827deea52966c527e670dd23b3cde`.
This class-5/6 slice changes no matrix state: SC-CR-09, SC-RS-03, and SC-RS-10
remain partial; SC-RS-09 remains implemented; counts stay 21/25/50. Run
`33144376094` created 13 zero-step jobs under GitHub's billing/spending-limit
refusal, so no hosted test evidence is claimed. The separately merged external
report accepts the unit within its component-only scope and adds no independent
execution evidence.

ADR-0064 Package A is implemented by exact public commit
`dbee69d810a167f03fe73a4f92c69009327e407e`, merged through PR #122 at
`52cb216210e9bed991983251e78ef9ac4437d525`, exact tree
`d6eaaf515e0beea2940a1dde4ea2dc4fcacb56b4`. Configuration schema 3 binds the
accepted `reserved_multi_inflight` mode, equal branch queues, finite
admission/shutdown and exposure bounds, raw and ledger-parent roots, fixed
ledger children, execution/evidence mode, and structural registered-live
activation identity. Schemas 1 and 2 remain provider-disabled compatibility
readers; schema 3 rejects legacy permission assertions and raw-only overrides.

The strict empty-root topology rejects path overlap, filesystem aliases,
repository containment, symlink/junction/reparse ancestry, read-only roots,
identity replacement, partial children, and nonempty or unexpected state. It
never selects, deletes, rewrites, moves, truncates, or promotes retained data.
`eewd` and `eewctl` refuse Package-A provider execution before transport
construction; schema-3 dry-run/doctor may only create or reverify the empty
topology. The configuration parser and structural activation fields create no
provider-rights or contact authority.

The canonical reports are
`evidence/reports/2026-08-28-adr0064-package-a-topology.{md,json}` with fresh
schema-2 provenance at
`evidence/reports/2026-08-28-adr0064-package-a-topology-provenance.json`.
Human, machine, and provenance SHA-256 values are respectively
`de32dc6c7798dc213e52d42e0d69f291d9b3a099f22977152798c0daa4483d72`,
`355cde55f4a75671ae340c30f5bf7bc5a4a7d51ef0459d9ff3c6599d59d72063`, and
`66a3202ad3ea08c98c9c69408aa8869c9c1187799d52668949d2cafd55209eaa`.
The exact local aggregate passes 1,590 Rust tests, 251 selected offline Python
tests, 22 libmseed differential cases, and 34,696 deterministic fuzz-smoke
cases over 152 reviewed corpus files. The new seven-seed configuration target
contributes 1,793 cases. This class-5/6 slice changes no matrix state:
SC-CR-09, SC-RS-03, and SC-RS-10 remain partial; counts stay 21/25/50.

ADR-0064 Package B is implemented by exact public commit
`175b259c3f8788efccf2538298c142cf93dffc5b`, merged through PR #123 at
`800c44d02216abcc298e98f107f501fc45ceeaf3`, exact tree
`aba7a60fe12f3e280fef83a3b495d8797e0d7789`. One injected owner now holds the
transport/session, acquisition-exposure writer, claim-aware reservation tee,
speculative and durable sequence state, durable resume state, bounded pending,
wire-identity, and session-identity state, continuity generation, downstream
commit boundary, and shutdown state. Network-labelled and registered-live
execution remain rejected before ledger construction; no provider was
contacted.

Every complete injected frame is serially received and terminally refused or
admitted before another can become unaccounted. Only the ordered
`acquisition_committed` prefix advances durable sequence, resume, capture
counters, or downstream commit publication. Transport failure is durable before
pending drain; reconnect occurs only after that drain and only from the last
durable cursor. Branch loss cannot advance resume or reconnect. Committed
discontinuity, reset, and legacy wrap invalidate before publication; duplicate,
conflict, overlap, bound, capacity, and event-write outcomes remain explicit.

The canonical reports are
`evidence/reports/2026-08-28-adr0064-package-b-acquisition-owner.{md,json}`.
Their human and machine SHA-256 values are respectively
`893662985e11af8973016fd7ceecf64e08e6e32f4f45159e3133bcdbf3f46849` and
`7695401e64d2bb37871b0af302c6f10d535e2846acdd1170d4e929d05680a95c`.
The exact local aggregate passes 1,607 Rust tests, 251 selected offline Python
tests, 22 libmseed differential cases, and 34,696 deterministic fuzz-smoke cases
over 152 reviewed corpus files. This class-5/6 slice changes no matrix state:
SC-CR-09, SC-RS-03, and SC-RS-10 remain partial; counts stay 21/25/50. Hosted
run `33161576552` executed zero steps and supplies no test evidence.

ADR-0064 Package C is implemented by exact public commit
`c70b1bb34337477f51f9f6b9ae611ce1432e9ea0`, merged through PR #124 at
`fbe699e60cbd7b72f3c5af8721cf1b5036e595d4`, exact tree
`732026e1ef357c3ec232cbf59b467695581fe92f`. One bounded
`AcquisitionContinuityHub` now delivers versioned commit and invalidation
commands to a nonempty, unique consumer set under a finite acknowledgement
deadline equal to capture admission. Mismatch, consumer error, or timeout
poisons the hub and stops acquisition before later-generation visibility.

The existing `eewd` StationXML owner is the sole active consumer. Its FIFO
barrier turns queued or active older-generation work into explicit unavailable
outcomes, clears stale current-result state, rejects later old-generation
commits, retains immutable raw and metadata objects, and acknowledges before
acquisition continues. Waveform, station, detector, event, ground-motion,
policy, and alert names remain inert contract slots. Acquisition-exposure
capture-admission JSON remains schema `/1` and excludes the runtime continuity
field by regression test.

The canonical reports are
`evidence/reports/2026-08-28-adr0064-package-c-continuity.{md,json}`.
Their human and machine SHA-256 values are respectively
`29e3ac6b697d44a2bad1e9919f61442c09442e0676f8fe4762f767646cd72450` and
`aee4d77f2872a58abcada33e5631ed62227ffba3fdfc01a9e621d1c1ee6c04a0`.
The exact local aggregate passes 1,614 Rust tests, 251 selected offline Python
tests, 22 libmseed differential cases, and 34,696 deterministic fuzz-smoke cases
over 152 reviewed corpus files. This class-5/6 slice changes no matrix state:
SC-CR-09, SC-RS-03, and SC-RS-10 remain partial; counts stay 21/25/50. Hosted
run `33165826659` executed zero steps and supplies no test evidence.

ADR-0064 Package D is implemented by exact public commit
`352ba7b89b4a3ce58770c3ad6be15391e76a0528`, merged through PR #125 at
`95054e933fae627ce1607bc17eb2cd7611c26252`, exact tree
`efcd8b6035af329a121d88664e12b07efeea7a72`. One injected application owner
closes intake, reconciles and drains admitted work, verifies the capture-run and
exposure ledgers plus raw references, finalizes every continuity consumer, and
persists one immutable topology-bound final diagnostic before clean return.

Restart opens existing roots only and classifies clean finalized, recoverable
incomplete, conflicting/corrupt, or unknown/unregistered state. Repeated
inspection performs no mutation, chooses no newest object, invents no
resolution, and contacts no provider. `eewctl provider inspect` exposes the
versioned classification; `eewctl provider capture` and `eewd` inspect before
any storage preparation and still refuse registered-live execution.

The canonical reports are
`evidence/reports/2026-08-28-adr0064-package-d-application-finalization.{md,json}`.
Their human and machine SHA-256 values are respectively
`a15ce93384e10db578b4b0cf4feb1d0a7766b71600e94ec71782dcf337353d49` and
`0d0ccbfcc4ff7ae2f418711413b3c390eb86823820b1b41209549a6097195474`.
The exact local aggregate passes 1,626 Rust tests, 251 selected offline Python
tests, 22 libmseed differential cases, and 34,696 deterministic fuzz-smoke cases
over 152 reviewed corpus files. This class-5/6 slice changes no matrix state:
SC-CR-09, SC-RS-03, and SC-RS-10 remain partial; counts stay 21/25/50 with zero
stale rows. Hosted run `33170642009` executed zero steps and supplies no test
evidence.

ADR-0064 Package E is dispositioned by exact public README commit
`77d71299e60d4f1f97f3c1f468c54a6739a6ff38`, merged through PR #126 at
`e787defb7b7af702895d2090e2d7be33eb1c8978`, exact tree
`613136986a79590d55ce81ea91088c193b4bcfab`. The canonical evidence is
`evidence/reports/2026-08-28-adr0064-package-e-activation-disposition.{md,json}`;
its human and machine SHA-256 values are respectively
`ebeaaec6fd3b7225561fc535a66e3a15d75c091b320e41555b87c8ca50dbf1d5` and
`c7a9bc6f49218198e9e8d8cc29189a29f83f2da4ad3f48dfc9f27ed25065331a`.

The class-6 record corrects the old region-selection status: ADR-0026 accepts
metropolitan France/direct EPOS-France as a development path. That selection
does not supply an exact RT0 activation. At the Package-E disposition point no
frozen run-specific provider-rights artifact, activation reader or instance,
bounded compressed format-2 component, retention/deletion/tombstone policy,
reference-host/clock/capacity profile, host
abrupt-exit/recovery and long-duration drills, named secret/incident/operations
owners, exact stop/revocation approval, or independent activation security/
operations review existed. The reader and closed-chunk format-2 component are
now present together with the ADR-0065 local policy and ADR-0067 control
artifacts as recorded below. The immutable activation instance, deletion
executor, incremental registered-live owner, reference-host/clock/capacity and
recovery/long-run evidence, named owners/approvals, owned sanitizer result, and
independent reviews remain absent. Every G01-G11 hard gate remains `no_go`.

The exact public tree passes 1,626 Rust tests, 251 selected offline Python
tests, 22 libmseed differential cases, and 34,696 deterministic fuzz-smoke cases
over 152 reviewed corpus files. Hosted run `33172747794` executed zero steps and
supplies no test evidence. The disposition changes no matrix state: SC-CR-09,
SC-RS-03, and SC-RS-10 remain partial; counts stay 21/25/50. It establishes no
provider rights, complete exposure, recovery, latency, throughput, science,
warning, public-candidate, or operational claim.

On 2026-08-28 the user explicitly authorized RT0. The canonical follow-up is
`evidence/reports/2026-08-28-rt0-epos-france-rights-refresh.{md,json}`; its
human and machine SHA-256 values are respectively
`5b2a365e4d28410ea51d3b0bca28b7439bf78f2e7cbb6b3fcd30df6835950ffa`
and `6563df09807e337b6a47167424f6066b56801bc14eff327878e405357386c504`.
Five official EPOS-France pages, the CC BY 4.0 legal code, and the FR DataCite
record were fetched as exact bytes, hashed in memory, and discarded. The
refresh confirms the open-data/attribution basis, permanent `FR` SeedLink
service, DOI `10.15778/RESIF.FR`, and the provisional exact ABJF/AGO/ARGR
`00HH?.D` set. No SeedLink endpoint was contacted and no payload was requested.

User contact/start authority is now present, but all G01-G11 activation gates
remain `no_go`: named accountable acceptance of the frozen rights/retention
policy, the current no-retention preflight, immutable activation instance,
registered-live format-2 ownership, reference host/clock/filesystem,
recovery/long-run evidence, named owners/approvals, application expiry/logging,
owned sanitizer result, and independent security/operations review remain
absent. Detector selection,
association, and downstream science also remain closed until a genuinely new
stream class passes the frozen C1 prerequisite.

The strict activation reader is implemented by public source commit
`3eb7bbbb1fa49b164b3eb990717f55bb0d126ff4`, merged through PR #127 at
`fb63e366c34b43a92431f468700cd6230b184dde`, exact tree
`f366e117fd0fb0c13968500745cfd00696b1fecc`. The canonical evidence is
`evidence/reports/2026-08-28-rt0-activation-reader.{md,json}`; its human and
machine SHA-256 values are respectively
`6374bd313915b23ca9b0be6806cffb518efd8725e3d9fdd2969da88efb769d24` and
`cc1e5f3560900bf9c97dc1a651528825141106d0a7abdf4036d2442133a80371`.

The reader strictly binds canonical/hash-verified rights, feed, software, host,
clock, format, limit, retention, operations, metrics/logging, review, G01-G11,
and conservative claim fields. Cross-field checks cover station/selector pairs,
storage and output identities, tombstone format, capacity arithmetic, access/
backup/encryption, owners, and redaction. It validates structure only and does
not prove evidence or enable execution. The exact local aggregate passes 1,641
Rust tests, 251 selected Python tests, 22 differential cases, and 35,794 fuzz-
smoke cases over 158 files. Hosted run `33186024171` executed zero steps. No
matrix row changes state, every hard activation gate remains `no_go`, and no
provider contact or payload request occurred.

ADR-0065 now freezes the conservative RT0 local data-lifecycle and observability
ceiling without creating live authority. The canonical evidence is
`evidence/reports/2026-08-28-rt0-local-policy-freeze.{md,json}`; its human and
machine SHA-256 values are respectively
`f521064c6ff798b3fb058b35a50395ca7ef3588347c434bb64a2e9cc9c14b5a2` and
`ab1fa4faf98a7ccaf82794221070d22c6e057542eb60e85e47bc25cf2b81a58d`.
Exact machine artifacts bind rights/retention
`38ee2ed14dc74122df29e4f547998112b074a5877e025194de89db7d61e4a6cb`,
metrics/logging
`c0863cee680a65007a6fc0cfc9171e9ebdd123d44ea4c9eaacda200b4b98b759`,
and incident/revocation/deletion
`2e0815e8af8dda9204574a27a8d6c7b1dcadcf002fcdabb21f9d850de7d523fe`.

The selected ceiling is one five-minute-or-shorter, 4,096-record, 64-MiB-
original run in one ACL-restricted hot-local tier; raw expiry is 24 hours after
activation freeze and manual whole-object deletion is due within a four-hour
grace. Backup, sync, upload, automatic deletion, secure-erasure claims, raw
redistribution, raw/path/credential logging, retry, and same-registration reuse
are prohibited. Fixed metrics, histogram buckets, attribution, role IDs, eight
stop triggers, revocation, and intent/tombstone ordering are hash-bound.

The policy deliberately assigns no person, selects no host, and implements no
result, logging, revocation, or destructive path. Its local-policy
subcheck passes, but every G01-G11 gate remains `no_go`; counts stay 21/25/50.
No provider contact or payload request occurred.

ADR-0066 and bounded compressed capture format 2 are implemented by exact public
source commit `f490d4cd2006725d133bd7f1fdae55a7fae283ed`, merged through PR #128 at
`656b6da4d19742e08c2746171fbc5f0fc81fda05`, exact tree
`00a440c9ffe0e28de3f851de92797a8a8716dec3`. Canonical evidence is
`evidence/reports/2026-08-28-capture-format-v2.{md,json}`; its human and machine
SHA-256 values are respectively
`a8b89c89feec86b5da8ee06684ac118d7aae5df62547509b3782a87b4534513c` and
`965ca2a4e6a5f4410f55e386445c2d0c4e673d6353025361c0349b4b15b758e9`.

The component preserves exact opaque payloads in bounded zlib-compressed,
content-addressed closed chunks with causal clock/transport/parser/continuity/
exposure observations, strict manifests, conservative claims, no-clobber plus
read-back, and unchanged format-1 readers. Checked ADR-0065 maximum arithmetic
reserves 98,687,576 finalized bytes, 20,139,422 largest temporary bytes, and 40
files, all within the frozen ceilings. The exact local aggregate passes 1,655
Rust tests, 251 selected Python tests, 22 differential cases, and 37,059 fuzz-
smoke cases over 165 files. Hosted run `33193801415` executed zero steps.

The closed-chunk format-2 subcheck passes at evidence classes 5 and 6. It has no
open/incremental writer, application selection, acquisition commit, provider
execution, reference-host campaign, owned sanitizer campaign, or independent
review. G06 and every other G01-G11 gate therefore remain `no_go`; counts stay
21/25/50. No provider contact or payload request occurred.

### Current-lineage supplement — ADR-0067 RT0 control artifacts

ADR-0067 is implemented by exact public source commit
`e02805cc039669b672f8fdd0df95b3d2cda37ccc`, merged through PR #129 at
`09ad527a63bfbd1bf93844dc81f69b075db49392`, exact tree
`b5352e6690cb9feabd0a855d3ede5be0a5a68846`. Canonical evidence is
`evidence/reports/2026-08-28-rt0-control-artifacts.{md,json}`; its human and
machine SHA-256 values are respectively
`74b49088957b85e619ba30ec933623b2cd8c7a1b38facf3b4ea406e6849fe3d3` and
`1fb79f7a5de2233a2f7aef8673c9ec91db0fd7eef344d2154672f755cfcc06e3`.

The component adds nine canonical activation-bound schemas, exact fixed metrics,
immediate-prior result revisions, single-use revocation, retry-chained deletion
registrations/intents/tombstones, registered storage-digest matching, and
output/retention-only create-new/read-back writers. It has no raw/ledger handle,
deletion executor, application selection, registered-live owner, transport, or
provider path.

The exact local aggregate passes 1,662 Rust tests, 251 selected Python tests, 22
differential cases, and 38,362 deterministic fuzz-smoke cases over 174 files.
The RT0 target contributes 1,303 cases over nine project-authored seeds. Hosted
run `33203579153` created 16 jobs, including the RT0-control sanitizer target,
but every job executed zero steps.

The control-artifact subchecks pass at evidence classes 5 and 6. G07 remains
`no_go` without the deletion executor, reference-host ACL/capacity facts, named
incident owner, and destructive/recovery drills. G10 remains `no_go` without an
immutable provider-specific activation, incremental live owner, and actual run
result. G04/G11 and all other gates remain `no_go`; counts stay 21/25/50. No
SeedLink endpoint was contacted, no INFO or data command was sent, and no
provider, exposure, deletion/recovery, latency, throughput, availability,
science, warning, public-candidate, or operational claim changed.

### Current-lineage supplement — ADR-0068 RT0 deletion executor

ADR-0068 is implemented by exact public source commit
`cbce9d6a5f0ff057613df8b4bebb00168a4b3a1d`, merged through PR #130 at
`7ae078ef2763b76315e050e127e3f702d1047fea`, exact tree
`496d4d0847b92f766fff05ef1eacfd44c42b58bb`. Canonical evidence is
`evidence/reports/2026-08-28-rt0-deletion-executor.{md,json}`.
Its human and machine SHA-256 values are respectively
`1d9ada9b7900bb744a7c23f89deda1d86c8e11f6bb48627a25daf9f3681b9051`
and `731a93d183e997b6b4ab7a5351ee553db40513a9b44dbb8913fa166bb51f357f`.

The component adds a deletion-only trait object that exposes no raw writer,
bounded exact length/hash verification and one-name removal, stable file/path
identity checks, ordered stop-on-missing/failure behavior, post-mutation
inventory verification, and read-back-durable schema-1 tombstones. It has no
application constructor, automatic expiry service, ledger mutation, provider,
transport, timer, recursive API, or secure-erasure claim.

The exact local aggregate passes 1,671 Rust tests, 251 selected Python tests, 22
differential cases, and 38,362 deterministic fuzz-smoke cases over 174 files.
Hosted run `33210446852` created 16 jobs but every job executed zero steps.

The deletion-executor component subcheck passes at evidence classes 5 and 6.
G07 remains `no_go` without named ownership, reference-host ACL/capacity/
filesystem facts, application emission, and expiry/destructive drills. G09
remains `no_go` without a real abrupt-process-exit/recovery campaign on the exact
filesystem. G04/G10/G11 and every other gate remain `no_go`; counts stay
21/25/50. No SeedLink endpoint was contacted, no INFO or data command was sent,
and no provider, complete-exposure, reference-host deletion/recovery, latency,
throughput, availability, science, warning, public-candidate, or operational
claim changed.

### Current-lineage supplement — ADR-0069 durable incremental format-2 owner

ADR-0069 is implemented by exact public source commit
`5fa107fb43324d1c8aecee9d813e0e409198493d`, merged through PR #131 at
`9811118cf322246913e9f67bd84a6fb23881c4d9`, exact tree
`fe43ba43528cea5971da80be6a9b7c684f682986`. Canonical evidence is
`evidence/reports/2026-08-28-rt0-format2-live-owner.{md,json}`. Its human and
machine SHA-256 values are respectively
`4019a42773633cf21a3368861d9126006abeb2747d186507f1dd0b70f7f792ce`
and `9283c12d32e204a7d90183ed0cb0971250edc31207af05580833c7d565221927`.
ADR-0069 and the implementation contract have SHA-256 values
`0b563cd8de4cb4d9cd8ee6e510231c4e590e30406087f467ff259dda86ea2f0a`
and `ffdb605698619c2adb1d8201c194071041620fefc6e40d2dee598dc730090147`.

The component shares the exact closed-format record codec, durably appends and
reads back one target-bound provisional prefix, verifies and finalizes the
released chunk/manifest, removes only the exact verified staging object, and
reads back a chained owner commit before returning ordered acquisition commits.
Raw/staging/inventory identities are bound, raw and ledger identities are
distinct, exact inventory names/kinds/lengths are compared, and same-size
substitution is detected. Any ambiguous or failed transition poisons the owner
and remains `recovery_required`; inspection never repairs, resumes, truncates,
promotes, deletes, or finalizes.

The exact local aggregate passes 1,686 Rust tests, 251 selected Python tests, 22
libmseed differential cases, and 38,975 deterministic fuzz-smoke cases over 177
reviewed files. The shared `capture_v2` target now contributes 1,878 cases over
10 reviewed files. Hosted run `33219029894` created 16 jobs but every job
executed zero steps.

The ADR-0069 incremental-owner subcheck passes at evidence classes 5 and 6.
SC-CR-09, SC-RS-03, and SC-RS-10 remain `partial`; counts stay 21/25/50. Every
G01-G11 gate and aggregate activation remain `no_go` without reference-host
filesystem/ACL/capacity/clock and recovery/long-run evidence, owned sanitizer
and independent review, named authority, application/provider composition, and
one immutable all-pass activation. No SeedLink endpoint was contacted; no INFO
or data command was sent; and no provider, complete-exposure, reference-host
durability/recovery, latency, throughput, availability, science, warning,
public-candidate, or operational claim changed.

### Current-lineage supplement — ADR-0070 reference-host readiness foundation

ADR-0070 is implemented by exact public source commit
`7b275d86d66a2e429dc2f3b37b8dcd99f497cdf7`, merged through PR #132 at
`daa79d20f8dd802082160f3db09d24b2fb1f168b`, exact tree
`b5ad6b0402849c2df79741ba7055c6d294c41b59`. Canonical evidence is
`evidence/reports/2026-08-29-rt0-reference-host-foundation.{md,json}`. Its human
and machine SHA-256 values are respectively
`7e4af617b80a31d90c5f7b21db77066ccdc653f2ea1f3d98ca4f544c8440047c`
and `a391709fdb6b9ccaec6ef87cc9a2234bfca8d082b0dfab2d615234c4cd16248f`.
ADR-0070 and the implementation contract have SHA-256 values
`d7afc6c19843d07ae70e3d513a846987ff411a9d2570cba3c7d0d7e035f6287c`
and `c367d6e8c7bf83eaa7080349c5f2a37bd7542b1065afbd8206ca5583db761485`.

Three strict path-free 64-KiB schemas bind exact host, four-root ACL/capacity,
clock-threshold, and repeated observation facts while excluding paths,
machine/user names, ACL/mount text, provider bytes, credentials, and free-form
probe errors. A deterministic assessment retains typed host/storage/ACL/
filesystem/capacity/clock/sequence/time/sleep no-go reasons. Only a reason-free
sequence of at least two observations creates the ready token. RT0 pre-contact
authority now requires that token and exact activation/runtime/control/four-root
binding, profile time order, latest-observation freshness, and fail-closed clock
rules.

The exact local aggregate passes 1,698 Rust tests, 251 selected Python tests, 22
libmseed differential cases, and 39,748 deterministic fuzz-smoke cases over 180
reviewed files. The shared `rt0_control` target now contributes 2,076 cases over
12 reviewed files. Hosted run `33281373395` created 16 jobs but every job
executed zero steps.

The ADR-0070 schema/assessment/binding subcheck passes at evidence classes 5
and 6. It does not implement a platform probe or qualify an actual host. SC-CR-
09, SC-RS-03, and SC-RS-10 remain `partial`; counts stay 21/25/50. Every
G01-G11 gate and aggregate activation remain `no_go` without an exact protected
host/clock profile and observation campaign, filesystem/ACL/capacity/durability
and recovery/long-run evidence, owned sanitizer and independent review, named
authority, application/provider composition, and one immutable all-pass
activation. No SeedLink endpoint was contacted; no INFO or data command was
sent; and no provider, complete-exposure, actual-host qualification,
durability/recovery, latency, throughput, availability, science, warning,
public-candidate, or operational claim changed.

### Current-lineage supplement — ADR-0071 Windows negative-first host probe

ADR-0071 is implemented by exact public source commit
`dde322a98d1ea9bce3223da722e281fd2ec470d6`, merged through PR #133 at
`ec335f2d479d4007ed1064e714f5dc5ca0271418`, exact tree
`ecfc044f7b21f867ff622a8a60b99b287b10ef6b`. Canonical evidence is
`evidence/reports/2026-08-29-rt0-windows-reference-host-probe.{md,json}`; the
implementation contract is `implementation/rt0-windows-reference-host-probe.md`.
The human and machine evidence SHA-256 values are respectively
`defbeace1967f5e47566de113da1758fb4cb5733ff9c7cd51b177bfa967d02fa`
and `ed7eb3daaaebf8cc06357e6bd4e96a58d272be34e4705e3f2dd715560474d687`.
ADR-0071 and the implementation contract SHA-256 values are respectively
`c4a97180a4f31f99468d0e7ff516df79c37764394ee28999c4a4b90a80f03ebf`
and `436f62bba80d4048ebcdd7686c51a5da4d8670898c2d06d4657e3a54f8e5e378`.

The Windows-only collector requires an exact clean source tree; four existing
absolute, identity-distinct, non-nested, non-repository raw/ledger/output/
retention roots; and disjoint create-new protected/internal outputs. It takes
exactly two observations, bounds the local platform sidecar to 20 seconds and
1 MiB per output stream, and exercises create-new/write/file-sync/read-back/
remove, no-clobber, link count, directory flush, volume/capacity, ACL, runtime,
and clock facts without constructing a provider.

The exact protected artifact remains outside every repository. Its 23,409-byte
length and SHA-256
`d36b3f363df3c4976583e5c7c2766ab5eb3ae9bcca7c85df3bb42b29e7b3efb9`
match the strict path-free result; the path, SIDs, ACL text/rules, and raw clock
output are not recorded. The canonical result SHA-256 is
`ed7eb3daaaebf8cc06357e6bd4e96a58d272be34e4705e3f2dd715560474d687`.
Its shared 512-KiB reader revalidates exact source/executable/script/nested
hashes, two run-bound observations, deterministic assessment, ready-only
constructor result, and conservative claim boundary. The `rt0_control` corpus
now has 13 reviewed files and 2,347 deterministic cases.

The actual-host result is `complete_no_go` for `probe_failure`,
`unsafe_filesystem`, `unsafe_acl`, and `clock_monitor_unavailable`. It confirms
adequate point capacity, fixed local NTFS, four distinct non-repository roots,
required create/write/sync/read/remove/no-clobber behavior, one-link probe
files, and stable two-point identities. Directory-durability, non-sync/backup/
indexing policy, ACL inheritance/least privilege/authorized readers, and a
usable offset/uncertainty/last-success clock monitor remain unproved or false.
No ready boundary was prepared, no provider was contacted, and no actual host
was qualified.

One exact merged-tree aggregate passes 1,708 Rust tests, 251 selected Python
tests, 22 libmseed differential cases, and 40,019 deterministic fuzz-smoke cases
over 181 reviewed files. Hosted run `33284769441` created 16 jobs but every job
executed zero steps.

The bounded collector/result-reader implementation subcheck passes at evidence
classes 5 and 6 plus one direct protected point-observation sequence. Candidate-
host qualification is `no_go`. SC-CR-09, SC-RS-03, and SC-RS-10 remain
`partial`; counts remain 21/25/50. G05/G06/G07/G09/G10 and every other G01-G11
gate remain `no_go`; aggregate activation remains `no_go`. No INFO or waveform
command, complete exposure, durability/recovery, latency, throughput,
availability, science, warning, public-candidate, or operational claim changed.

### Current-lineage supplement — ADR-0072 Windows host verification contract

ADR-0072 is implemented by exact public source commit
`5e52125f4b02aeba2e9bb2611fd255b8fa941ea0`, merged through PR #134 at
`df550de0308908e8374a65009eb357a1af387749`, exact tree
`ae0ca6bb37461e76e06cfb1c9bf4e6c2f1fb25fd`. Canonical evidence is
`evidence/reports/2026-08-29-rt0-windows-host-verification-contract.{md,json}`;
the implementation contract is
`implementation/rt0-windows-host-verification-contract.md`. The human and
machine evidence SHA-256 values are respectively
`7eeb93cb30997b05e89d30cef4f30359bba0a3fc61c31d2fb692fc323426e088`
and `41f1473513b5a3448a493836138c8378044c5a3c6ae62bcf81a05496fde9fe00`.
ADR-0072 and the implementation contract SHA-256 values are respectively
`52b2033ce02afa8e2484382fd4e21024d279140ea7bebb0b5c042941ff42308d`
and `dfbd0b4e4fe418a2335e455698c2d266d75bc440d81918aa846cea4f859c41f6`.

Three strict, canonical, bounded readers describe the verify-only registration,
one observation, and the two-observation result. They pin ADR-0071's exact
`complete_no_go` baseline and four reason codes, unchanged clock sources and
thresholds, exact target source/tree/verifier, protected remediation and
rollback plans, protected sync/backup/ACL/clock policies, and one exact external
change record. Missing or incomplete inventory, unsafe ACL relationships, and
unavailable clock values fail closed. Deterministic assessment can produce only
`ready_for_reprobe` or no-go; even the former authorizes only a fresh probe.
Host mutation, new network/provider contact, a prepared-host boundary, actual-
host qualification, and stronger claims are structurally rejected.

The Windows directory flush point check now opens the directory with the
documented write-capable access required by `FlushFileBuffers`. A disposable
native diagnostic reproduced access-denied for zero/read-only access and
success for `GENERIC_WRITE`; the four-root real Windows collector smoke passes.
This corrects one API point check. It does not establish crash/power-loss
durability, rewrite the protected ADR-0071 result, or remove the retained
`unsafe_filesystem` reason.

One exact committed-tree `cargo xtask ci` aggregate passes 1,714 Rust tests,
251 selected Python tests, 22 libmseed differential cases, and 40,832
deterministic fuzz-smoke cases over 184 reviewed files. The shared `rt0_control`
target now has 16 reviewed files and 3,160 cases. Hosted run `33288168301`
created 16 jobs with runner ID 0 and zero executed steps under the account-
payment/spending-limit refusal.

The contract/directory-point-correction subcheck passes at evidence classes 5
and 6. No actual verification registration/result, protected policy bundle,
remediation/rollback/change record, read-only platform verifier, fresh probe,
or host qualification exists. The candidate remains `complete_no_go` and every
G01-G11 gate plus aggregate activation remains `no_go`. SC-CR-09, SC-RS-03,
and SC-RS-10 remain `partial`; counts remain 21/25/50. No INFO or waveform
command, complete exposure, durability/recovery, latency, throughput,
availability, science, warning, public-candidate, or operational claim changed.

### Current-lineage supplement — ADR-0073 read-only Windows host verifier

ADR-0073 is implemented by exact public source commit
`5333523c514335ebf03ed172ae15759bb5f33e25`, merged through PR #135 at
`5280f92e9617ea1dd03ecf27a686ff5c9afa648a`, exact tree
`a4ad2a2dfd64cd9e098582773eedb2c5d3819023`. Canonical evidence is
`evidence/reports/2026-08-30-rt0-windows-host-verifier.{md,json}`; the
implementation record is `implementation/rt0-windows-host-verifier.md`. The
human and machine evidence SHA-256 values are respectively
`f4505b0d0c60ab874f58b1ad1c4e8b0a8737cc60a75c56056c72cffb0c95777b`
and `fa1878e1bcb0c2a76e758a217f29d3f7182129c3f11782850c56b5c91547918a`.
ADR-0073 and the implementation record SHA-256 values are respectively
`278c7564c4673bdbe799e7f64b597223490d80a0799f290ee3dac3cd9bb99cc6`
and `d50f48fab81a04ff6f41aa380ad88f895d016b4322e85ffbf9319af0ea876dbc`.

The verifier requires a clean committed tree and binds exact source/tree,
current executable, embedded script, ADR-0071 baseline, and ADR-0072
registration. Its canonical 1-MiB protected input contains separately hashable
remediation/rollback plans, sync/backup/ACL/clock policies, one external change
record, and two pre-existing clock samples. Automatic mutation, new network/
time/provider contact, prepared-host authority, and actual-host qualification
are false. Failed changes and missing facts preserve typed no-go.

Native `StorageProviderSyncRootManager` enumeration supplies registered Cloud
Files roots without provider construction/contact. Protected policies supply
complete declared non-Cloud and owned-backup inventories. A fixed 20-second,
1-MiB-bounded local script reads indexing and exact ACL facts and performs the
write-capable directory-flush point check on four exact roots. It changes no ACL,
attribute, service, sync, backup, or clock state. Sensitive paths, SIDs, rules,
inventories, plans, change records, and samples remain in a create-new/read-back
4-MiB-bounded private artifact outside all repositories; the path-free result is
strictly revalidated after write.

One exact committed-tree `cargo xtask ci` aggregate passes 1,719 Rust tests,
251 selected Python tests, 22 libmseed differential cases, and 40,965
deterministic fuzz-smoke cases over 187 reviewed files. The separate verifier
target has three reviewed files, 11 bytes, 133 cases, and SHA-256
`91486d41c24d8aaa13929046b4702a298defe35a5659a2fd6964d072006d5070`.
Hosted run `33292269907` created 16 runner-ID-0 jobs with zero steps under the
account-payment/spending-limit refusal.

The read-only verifier and protected format subchecks pass at evidence classes
5 and 6. No actual protected policy instance, verification registration/result,
external change record, remediation, fresh probe, or host qualification exists.
The candidate remains `complete_no_go`; every G01-G11 gate and aggregate
activation remain `no_go`. SC-CR-09, SC-RS-03, and SC-RS-10 remain `partial`;
counts remain 21/25/50. No INFO or waveform command, complete exposure,
durability/recovery, latency, throughput, availability, science, warning,
public-candidate, or operational claim changed.

### Current-lineage supplement — owned RT0 Windows sanitizer campaigns

Exact public source commit
`8aae8ec17079e20a4b8684d55ddbb980e196dd1a`, merged through PR #136 at
`6e824b2294a525520236a92de26d6b3c0215cf86`, exact tree
`7c4967969d919bb3788df2440e335681c3638e7d`, adds the clean-tree Windows
sanitizer helper and restores the missing `raw_capture_activation` hosted
`max_len`. Canonical evidence is
`evidence/reports/2026-08-30-rt0-owned-windows-sanitizer.{md,json}`. The human
and machine report SHA-256 values are respectively
`93070040799b4bc5f264162a262f02824b9c13f14750de24e6191d8123b53e80`
and `c7bfa18a12b3409cab07423a65657ee93904022e5782cafc8bbeaa7c20af3a6a`.

On the exact clean source, PowerShell 7.6.4, pinned nightly
`nightly-2026-08-11`, cargo-fuzz 0.13.2, MSVC toolset 14.51.36231, and ASan
runtime SHA-256
`7f901a239979c49b36a3b18ecd1843f551f94b5879585bded41a650c5b71f35f`
ran 100,000 units per target. `raw_capture_activation` used
`max_len=262656` and observed 469 MiB peak RSS; `capture_v2` used
`max_len=524288` and observed 349 MiB; `rt0_control` used
`max_len=262146` and observed 209 MiB. All 300,000 units completed with zero
crash, timeout, or sanitizer finding. The helper removed its copied generated
corpora, tracked corpora remained unchanged, and the worktree was clean.

One authoritative uninterrupted `cargo xtask ci` command on the same exact
source exited 0: 1,719 Rust tests, 251 selected Python tests, 22 libmseed
differential cases, and 40,965 deterministic non-sanitized smoke cases over 187
reviewed files passed with the formatting, static-analysis, documentation,
dependency-policy, and repository gates. Hosted run `33294872611` created 16
zero-step jobs under the account-payment/spending-limit refusal and supplies no
hosted evidence.

The exact three-target owned Windows sanitizer subcheck passes at evidence
class 5. The separate `rt0_windows_host_verifier` and other registered parser
targets still lack sanitizer campaigns; remote/longer observation, named
triage, production transport disposition, and independent security review
remain absent. G04 and aggregate activation remain `no_go`; SEC-001 remains
open. SC-CR-09, SC-RS-03, and SC-RS-10 remain `partial`; counts remain
21/25/50. No provider contact, host mutation, complete exposure, durability/
recovery, latency, throughput, availability, science, warning,
public-candidate, or operational claim changed.

### Current-lineage supplement — ADR-0074 RT0 ordinary logging

Exact public source commits
`9cdc52cc0e20ef2b62f67d909d0f815e63f4d820` and
`d3635af8732f74844e3f4f76c87fb2cb817b47e7`, merged through PR #137 at
`8a2b03b02a1f1763fa5af49c424215107142138d`, exact tree
`38345e07eef98b5238c2ae0a25577252cf4fe14b`, implement ADR-0074's typed
activation/control-bound ordinary-log emitter and preopened-file adapter.
Canonical evidence is
`evidence/reports/2026-08-30-rt0-ordinary-logging.{md,json}`. The human and
machine report SHA-256 values are respectively
`0e453b9947ccac858cfb5bafc23bae13c0fa159c0b31a7bc853ccd3d39d49ae3`
and `48a6f7010719f93b2a3355b5fde37fc7afc2d07f711484090b6e0e63632badf8`.

The component revalidates the exact activation/control pair, derives run IDs
from numeric ordinals, admits only subsets of the frozen nine fields through
closed enums, activation-binds fifteen measure kinds, reserves the terminal
event, and enforces 1,024-byte event, 4-MiB run, and 4,098-event hard limits.
The emitter owns ordinals; sink attempts consume them before I/O and cannot be
retried. The application adapter accepts only an already-open empty regular
file and exposes no path, generic tracing, network, upload, provider, rotation,
or deletion interface.

Twelve focused tests pass. One exact committed-tree aggregate passes 1,731
Rust tests, 251 selected Python tests, 22 libmseed differential cases, and
41,132 deterministic non-sanitized smoke cases over 188 reviewed files. The
shared `rt0_control` target has 17 files, 419 bytes, 3,327 cases, and corpus
SHA-256 `53930b5673d8c11f0fcf022be1b7543b48ec552fc8669c9b86264f515e158526`.
Hosted run `33298074985` created 16 zero-step jobs and supplies no hosted
evidence.

The exact merged tree subsequently completed the current 17-seed
`rt0_control` Windows AddressSanitizer campaign. Its 100,000 bounded units at
`max_len=262146` produced zero crash, timeout, sanitizer finding, or artifact;
observed values were 1,709 new units, 20,000 executions/s, and 235 MiB peak RSS.
The wrapper removed its copied corpus and restored a clean tree. Canonical
evidence is
`evidence/reports/2026-08-30-rt0-ordinary-log-windows-sanitizer.{md,json}`;
human and machine SHA-256 values are respectively
`4724274d0616f4ffad3e71276cb7b84454027e6fca0776edc261f6e3541bc44c`
and `b9c379464bafe58a7c84fe3b23d903e1f7774646786c55b97af842c9fd921d47`.

The ordinary-log construction/emission and preopened-file adapter component
subchecks pass at evidence classes 5 and 6. No actual log file, host-locality/
ACL proof, expiry/deletion result, application/provider composition,
activation, or provider contact exists. The new reader's exact-current bounded
owned sanitizer absence is closed, but remote/longer campaigns, other targets,
triage, and independent review remain. SC-RS-01, SC-RS-03, and SC-RS-10 remain
`partial`; counts remain 21/25/50. G01-G11 and aggregate activation remain
`no_go`; SEC-001 remains open. No complete exposure, durability/recovery,
latency, throughput, availability, science, warning, public-candidate, or
operational claim changed.

### Current-lineage supplement — shared Windows-verifier sanitizer boundary

Exact public source commit
`3de22ab63805bccbda4d5f42e897968a216039f4`, merged through PR #138 at
`0f1c906934ab275467dac809075cf0a631ee0cf2`, exact tree
`b1eb3244405fe785e2c3e09e1acd02a3cf0c67ed`, converts `xtask` to a shared
library/CLI boundary. The CLI, deterministic smoke, and cargo-fuzz binaries now
reach the same Windows-verifier private-input decoder and RT0-control harness;
no verifier, provider, contact, or host-mutation authority changed. The new
verifier target binds `max_len=1048577`, the strict 1-MiB private-input ceiling
plus one refusal byte.

On x64 Windows with pinned nightly `nightly-2026-08-11`, cargo-fuzz 0.13.2,
and ASan runtime SHA-256
`7f901a239979c49b36a3b18ecd1843f551f94b5879585bded41a650c5b71f35f`,
the three-seed verifier corpus completed 100,000 units with 1,130 new units,
10,000 executions/s, 435 MiB peak RSS, and zero crash, timeout, sanitizer
finding, or artifact. The exact-source 17-seed `rt0_control` regression also
completed 100,000 units with 1,571 new units, 20,000 executions/s, 213 MiB peak
RSS, and zero finding. Both helpers exited 0, removed copied corpora and their
empty parents, left tracked corpora unchanged, and restored a clean worktree.

One authoritative uninterrupted `cargo xtask ci` command on the reviewed
source passed 1,731 Rust tests, 251 selected locked Python tests, 22 libmseed
differential cases, and 41,132 deterministic smoke cases over 188 files.
Hosted run `33300448873` executed zero steps and contributes no hosted evidence.
Canonical evidence is
`evidence/reports/2026-08-30-rt0-windows-host-verifier-sanitizer.{md,json}`;
human and machine SHA-256 values are respectively
`5b83709b0d25de41db0ea002add57dd08471e4def47b2348d814bb0258be1e2f`
and `937624688354f7e7348d6419c57f798ae565ed097489015a777d22f0f2c0eff8`.

The exact Windows-verifier and RT0-control owned sanitizer subchecks pass at
evidence class 5. SC-RS-10 remains `partial`; `configuration`, acquisition-
exposure, capture-run-ledger, StationXML, context-manifest, context-source-
inventory, and context-package campaigns plus remote/longer observation,
named triage, transport disposition, and independent review remain absent.
G04 and aggregate activation remain `no_go`; SEC-001 remains open. No host,
provider, exposure, science, warning, or operational claim changed.

### Current-lineage supplement — configuration-parser Windows sanitizer

Exact public source commit
`6740cae81049a015025b18838086a671d0aa383d`, merged through PR #139 at
`f6825643450dbcd7eb41d0e4a2e672f9ecbd2b04`, exact tree
`17995376cff77d16da5e584762793246f6b9ea44`, registers the existing strict
application-configuration target in the hosted sanitizer matrix, clean-tree
Windows runner, and README command/boundary list. The target calls
`ValidatedConfig::from_toml_bytes` directly. Its `max_len=65537` is the strict
64-KiB ceiling plus one refusal byte; parser semantics, provider readiness,
application wiring, and the seven reviewed seeds are unchanged.

On x64 Windows with pinned nightly `nightly-2026-08-11`, cargo-fuzz 0.13.2,
and ASan runtime SHA-256
`7f901a239979c49b36a3b18ecd1843f551f94b5879585bded41a650c5b71f35f`,
the 7-file/3,432-byte corpus completed 100,000 units with 3,209 new units,
5,882 executions/s, zero-second slowest unit, 482 MiB peak RSS, and zero crash,
timeout, sanitizer finding, or failure artifact file. The helper removed its
copied corpus and campaign parent, left tracked corpora unchanged, and restored
a clean worktree.

One complete `cargo xtask ci` rerun on the exact source passed 1,731 Rust tests,
251 selected locked Python tests, 22 libmseed differential cases, 41,132
deterministic smoke cases, and all quality/dependency/repository gates. The
first sandboxed aggregate is excluded because it failed only when Cargo could
not lock a read-only external advisory-database path; the same command on the
same commit then exited 0 with ordinary local filesystem access. Hosted run
`33302666539` executed zero steps and contributes no hosted evidence. Canonical
evidence is
`evidence/reports/2026-08-30-configuration-windows-sanitizer.{md,json}`;
human and machine SHA-256 values are respectively
`064a3236354e70e7056337d8f89dbb0386eda086cc5ed6147597a1901b60f4c8`
and `a4e085d50a21bb678cb03b8ad7c0ca95a6bdaec8abf9244dce645b135d446b8c`.

The exact configuration owned-sanitizer subcheck passes at evidence class 5.
SC-RS-10 remains `partial`; acquisition-exposure, capture-run-ledger,
StationXML, context-manifest, context-source-inventory, and context-package
campaigns plus remote/longer observation, named triage, transport disposition,
and independent review remain absent. G04 and aggregate activation remain
`no_go`; SEC-001 remains open. No host, provider, exposure, science, warning,
or operational claim changed.

### Current-lineage supplement — capture-ledger Windows sanitizers

Exact public source commit
`06ea5f7de128d65f1f397c9ddfcee71680f85a2f`, merged through PR #140 at
`e61ef20e22ea5fb22254ecc4dea23030d4b8f8c3`, exact tree
`d31671d177721790448e05e83cda213a777e0a93`, registers the existing
`acquisition_exposure` and `capture_run_ledger` targets in the hosted sanitizer
matrix, clean-tree Windows runner, and README command/boundary list. The
targets call `verify_acquisition_exposure_object_bytes` and
`verify_capture_run_ledger_object_bytes_versioned` directly. Their
`max_len=66048` contains the 64-KiB production object ceiling plus 512 bytes
for bounded filename/newline/directive framing; compact repeat seeds reach an
exact 65,537-byte object and therefore the production maximum-plus-one refusal.
Parser semantics, application wiring, and the reviewed corpora are unchanged.

On x64 Windows with pinned nightly `nightly-2026-08-11`, cargo-fuzz 0.13.2,
and ASan runtime SHA-256
`7f901a239979c49b36a3b18ecd1843f551f94b5879585bded41a650c5b71f35f`,
the eight-file/3,070-byte acquisition-exposure corpus completed 100,000 units
with 1,871 new units, 20,000 executions/s, 259 MiB peak RSS, and zero finding.
The 12-file/7,150-byte versioned capture-run-ledger corpus completed 100,000
units with 1,805 new units, 16,666 executions/s, 316 MiB peak RSS, and zero
finding. Both observed zero-second slowest units and zero crash, timeout, or
failure artifact file. The helpers removed copied corpora and campaign parents,
left tracked corpora unchanged, and restored a clean worktree.

One complete `cargo xtask ci` execution on the exact source passed 1,731 Rust
tests, 251 selected locked Python tests, 22 libmseed differential cases, 41,132
deterministic smoke cases, and all quality/dependency/repository gates. An
invalid attempted two-target cargo-fuzz build and an earlier capture command
whose final console output could not be recovered are excluded; individual
builds passed and a fresh fully logged capture campaign supplies the verdict.
Hosted run `33304147538` executed zero steps and contributes no hosted evidence.
Canonical evidence is
`evidence/reports/2026-08-30-capture-ledger-windows-sanitizers.{md,json}`;
human and machine SHA-256 values are respectively
`7897b4f2916f6afeff430643988b738744f9cbee31eb2d81e2bcca6f1efaa5cc`
and `3143a3a07c517c609754d1c323b5eaa794c904e87e13e44195a061779897b18f`.

The exact acquisition-exposure and versioned capture-run-ledger owned-
sanitizer subchecks pass at evidence class 5. SC-RS-10 remains `partial`;
StationXML first needs an honest production-maximum harness boundary, and the
three context targets still lack owned campaigns. Remote/longer observation,
named triage, transport disposition, and independent review remain absent.
G04 and aggregate activation remain `no_go`; SEC-001 remains open. No host,
provider, exposure, science, warning, or operational claim changed.

### Current-lineage supplement — StationXML Windows sanitizer

Exact public source commit
`d933360e72688e25313d4a37ff28bd6008eec6f8`, merged through PR #141 at
`4f7456656bccf956087930f41ed7df06f42b7679`, exact tree
`c685e86ca979f21329074a011464105c62f4a037`, binds the existing StationXML
target to the 16-MiB `StationXmlLimits::default()` production document ceiling
plus one refusal byte. The hosted matrix, clean-tree Windows runner, and README
now use `max_len=16777217`. One 30-byte exact-only compact seed expands through
fallible allocation to 16,777,217 bytes; non-boundary directives do not allocate.
Direct fuzzer inputs may also reach the registered maximum. Parser, limit, XSD,
metadata, application, and provider semantics are unchanged.

On x64 Windows with pinned nightly `nightly-2026-08-11`, cargo-fuzz 0.13.2,
and ASan runtime SHA-256
`7f901a239979c49b36a3b18ecd1843f551f94b5879585bded41a650c5b71f35f`,
the seven-file/1,942-byte corpus completed 100,000 units with 2,039 new units,
11,111 executions/s, zero-second slowest unit, 408 MiB peak RSS, and zero
crash, timeout, sanitizer finding, or failure artifact file. The helper removed
its copied corpus and campaign parent, left tracked corpora unchanged, and
restored a clean worktree.

One complete `cargo xtask ci` execution on the exact source passed 1,734 Rust
tests, 251 selected locked Python tests, 22 libmseed differential cases, 41,387
deterministic smoke cases, and all quality/dependency/repository gates. Hosted
run `33305772387` executed zero steps and contributes no hosted evidence.
Canonical evidence is
`evidence/reports/2026-08-30-stationxml-windows-sanitizer.{md,json}`; human and
machine SHA-256 values are respectively
`7c2aac8bfa9b1eb54fa489bae831dca88d769223eefe1d805216465d3fc2ddfa`
and `fd7f92d2aacc58a08c89877715742b3e927424d6ccac6ba18000bd0a1799a0ea`.

The exact current default-production StationXML owned-sanitizer subcheck passes
at evidence class 5. The configurable 64-MiB compiled hard maximum was not run
and inherits no verdict. SC-RS-10 remains `partial`; the three context targets,
remote/longer observation, named triage, transport disposition, and independent
review remain absent. G04 and aggregate activation remain `no_go`; SEC-001
remains open. No metadata, provider, exposure, science, warning, or operational
claim changed.

### Current-lineage supplement — context-parser Windows sanitizers

Exact public source commit
`238c85551a4b45a6310c714ea513f5b26060260a`, merged through PR #142 at
`86a7a07f29831365bc1763b175ccd2f5dcdae00c`, exact tree
`2d0007ff9c9ad1970a5ccbb3cc05da428243f34f`, registers the existing
`context_manifest` and `context_source_inventory` boundaries plus a standalone
`context_package` cargo-fuzz target in the hosted sanitizer matrix, clean-tree
Windows runner, and README command/boundary list. One shared exact-only,
fallible repeat decoder and three compact seeds reach the registered maximum-
plus-one refusals without committing large corpus objects. Parser, policy,
source-asset, network, application, map-style, and UI semantics are unchanged.

On x64 Windows with pinned nightly `nightly-2026-08-11`, cargo-fuzz 0.13.2,
and ASan runtime SHA-256
`7f901a239979c49b36a3b18ecd1843f551f94b5879585bded41a650c5b71f35f`,
each target completed 100,000 units with zero crash, timeout, sanitizer finding,
or failure artifact file. `context_manifest` used 10 files/12,044 encoded bytes
at `max_len=65537`, added 1,788 units, averaged 11,111 executions/s, and peaked
at 367 MiB RSS. `context_source_inventory` used 12 files/2,307 bytes at
`max_len=16385`, added 1,910 units, averaged 1,408 executions/s, and peaked at
494 MiB. `context_package` used 11 files/151 bytes at `max_len=2097153`, added
1,015 units, averaged six executions/s, and peaked at 464 MiB while retaining
the real 417,285-byte bundled-package semantic path. Each slowest unit rounded
to zero seconds. Cleanup removed copied corpora and campaign parents, preserved
tracked corpora, and restored a clean worktree.

One authoritative `cargo xtask ci` execution on the exact source passed 1,743
Rust tests, 251 selected locked Python tests, 22 libmseed differential cases,
42,192 deterministic smoke cases over 192 files, and every quality/dependency/
repository gate. An earlier sandboxed aggregate is excluded because the
external Cargo advisory-database lock was read-only; the same command on the
same source and tree then exited 0 with ordinary local filesystem access.
Hosted run `33319917652` created 24 runner-ID-0 jobs with empty step lists and
contributes no hosted evidence.

Canonical evidence is
`evidence/reports/2026-08-30-context-parser-windows-sanitizers.{md,json}`;
human and machine SHA-256 values are respectively
`79c3d883cc02cf90683e9ce9fb427aedbef4d18babe1d395f2a9d92057bfa0ba`
and `4cc6931431bc6951ca7ffb431ca482260a573f42f07c1f771025870e429e1f0b`.

The exact current 64-KiB manifest, pinned 16-KiB source-inventory, and bundled
2-MiB context-package owned-sanitizer subchecks pass at evidence class 5. The
source-inventory 128-KiB and quantized-package 16-MiB compiled maxima were not
run and inherit no verdict; StationXML's configurable 64-MiB disposition also
remains open. SC-RS-10 remains `partial`; exact-current audit of older parser
campaigns, remote/longer observation, named triage, transport disposition,
future parsers, and independent review remain absent. G04 and aggregate
activation remain `no_go`; SEC-001 remains open; counts remain 21/25/50. No
provider, host, cartographic, science, warning, or operational claim changed.

### Current-lineage supplement — format-1 capture-reader Windows sanitizers

Exact public source commit
`cd1eee03712da3a05159189290c142c43cd58f0d`, merged through PR #143 at
`fe629a2542dab096802f93d2bd4adf0f1f1a11ae`, exact tree
`10b0b2852bfd9576cf21eca3df8a2890920dea9f`, closes the exact-current
campaign gap for the format-1 envelope and manifest readers. Both production
files changed after their 2026-08-12 campaigns. The hosted and clean-tree
Windows envelope ceiling is now 16,842,775 bytes: 22 fixed-prefix bytes, the
64-KiB header maximum, the 16-MiB payload maximum, and one refusal byte. One
36-byte exact-only seed fallibly expands to a 16-MiB-plus-one declared-payload
input. The manifest target retains its 262,144-byte harness ceiling and compact
65,537-byte manifest-object refusal. Parser and capture-format semantics are
unchanged.

On x64 Windows with pinned nightly `nightly-2026-08-11`, cargo-fuzz 0.13.2,
and ASan runtime SHA-256
`7f901a239979c49b36a3b18ecd1843f551f94b5879585bded41a650c5b71f35f`,
the nine-file/1,851-byte envelope corpus completed 100,000 units with 889 new
units, 50,000 executions/s, zero-second slowest unit, 346 MiB peak RSS, and zero
crash, timeout, sanitizer finding, or failure artifact. The eight-file/5,771-
byte manifest corpus completed another 100,000 units with 760 new units,
50,000/s, zero-second slowest unit, 191 MiB peak RSS, and the same zero-finding
disposition. Cleanup removed copied corpora and campaign parents, preserved
tracked corpora, and restored a clean worktree.

One authoritative `cargo xtask ci` execution on the exact source passed 1,745
Rust tests, 251 selected locked Python tests, 22 libmseed differential cases,
42,463 deterministic smoke cases over 193 files, and every quality/dependency/
repository gate. Hosted run `33322050983` created 24 runner-ID-0 jobs with
empty step lists and contributes no hosted evidence. Canonical evidence is
`evidence/reports/2026-08-30-capture-reader-windows-sanitizers.{md,json}`;
human and machine SHA-256 values are respectively
`96b5259906e71d4d57b07db38e9910b8175c129d31716d5badfce0b5ca6e6d37`
and `93872bfbd00026dbfb23fe0b707b75ac17d13b928fbe1274f71f5ef36e192604`.

The artifact audit also confirms that `provider_audit`, `inventory_text`, and
`http_response` retain the exact production parser and wrapper identities from
their recorded campaigns; the other 11 targets had immediately preceding
exact-current campaigns. All 16 registered targets therefore pass the current-
implementation campaign-identity subcheck at evidence classes 5/6. This is not
a new run for the three frozen targets and does not close SC-RS-10, G04, or
SEC-001. At that lineage, the StationXML/source/package larger-limit
dispositions, remote/longer observation, named triage, transport disposition,
future parsers, and independent review remained absent. Aggregate activation
remained `no_go`; counts remained 21/25/50. No provider, host, capture
durability, science, warning, or operational claim changed.

### Current-lineage supplement — larger parser-limit dispositions

Exact public source commit
`70dff201942555b3c9e2a3d3494697b282dfccdc`, merged through PR #144 at
`a1036ffbfb8495cfea3f90d4828fff941e5237a9`, exact tree
`80e7a211da16d092a07e2aee0d1fa3243179186c`, adds the strict canonical
`eew.parser-limit-dispositions/1` registry and `cargo xtask
parser-limit-dispositions` invariant. The registry binds the current 16-MiB
StationXML application default, 16-KiB pinned offline source inventory, and
2-MiB bundled offline package-verifier policy to their exact maximum-plus-one
sanitizer limits and separately compiled 64-MiB, 128-KiB, and 16-MiB maxima.
The console runtime remains tighter at its exact 417,285-byte package.

Every larger maximum is explicitly dormant, unselected by current repository
paths, and `not_run_no_inherited_verdict`. A future selection first requires a
registered pre-outcome policy change, matching harness/hosted/Windows-runner/
documentation updates, an exact-source campaign and complete local gate, and
recorded non-inheritance plus named independent review. The verifier denies
unknown fields, duplicates, noncanonical bytes, constant drift, broken maximum-
plus-one relationships, weakened false flags/requirements, and selected map
assets above policy. Four focused mutation/invariant tests pass.

One authoritative `cargo xtask ci` run on exact source passed 1,749 Rust tests,
251 selected locked Python tests, 22 libmseed differential cases, 42,463
deterministic smoke cases over 193 files, and every quality/dependency/
repository gate. The first same-source run is excluded because its sandbox made
the external Cargo advisory-database lock read-only; the complete rerun with
only that access restored exited 0. Hosted run `33324622163` created 24 runner-
ID-0 jobs with empty step lists and supplies no hosted evidence. Canonical
evidence is `evidence/reports/2026-08-30-parser-limit-dispositions.{md,json}`;
human- and machine-report SHA-256 values are respectively
`d04527e02ef871ede7d00333dc0104784069151e37173c539d794fcebde25dde`
and
`15e30e2cd64ce5f15d7a780e1919cf384b116f2d007e9c7778e74dabc0b64a42`.

The three-limit disposition subcheck passes at evidence classes 5/6. No larger-
limit campaign ran and no larger limit gains a sanitizer verdict. SC-RS-10
remains `partial`; G04 and aggregate activation remain `no_go`; SEC-001 remains
open; counts remain 21/25/50. Remote/longer campaigns, named triage ownership,
the exact inventory and execution of named independent review, production
transport disposition, and future parser coverage remain absent. No provider,
host, science, warning, or operational claim changed.

### Current-lineage supplement — parser-security review commissioning inventory

Exact public source commit
`222ff08fc50b9b0e2db9670e032b2bdcbd6e72a6`, merged through PR #145 at
`0d5c360a988decade6fe3f155c53e7d4c4ce43ab`, exact tree
`065e604f4d83b9ab6a7323879b2c8c7edabfe81b`, adds the strict canonical
`eew.parser-security-review-scope/1` inventory and `cargo xtask
parser-security-review-scope` invariant. It binds all 16 targets to their fuzz
entry points, review source paths, corpus identities, campaign limits,
production-limit sources, and pinned hosted/Windows policy. The fuzz manifest,
hosted matrix, and clean-tree Windows runner now contain identical 16-target
sets and limits; the runner gains the previously manual `provider_audit`,
`inventory_text`, and `http_response` entries. No parser, target, corpus, or
campaign verdict changed.

The public scope is 18,771 bytes, SHA-256
`d64b1fd060efad95ebaaafd81c80f67d2a2eb111bab8bdcb93263f2a3ddb0658`.
Canonical internal evidence is
`evidence/reports/2026-08-30-parser-security-review-commissioning-inventory.{md,json}`;
human and machine SHA-256 values are respectively
`c08a8b3cfb6116eaa4e22f8d42ccbade5000405fc63afc78181c383d01d28d1b`
and
`ddb01acbbaadb28ae9c634fd3542171435ee88a7bc085d9b38f322f2b74fb4ab`.
The machine record hash-binds every cited campaign artifact and retains all 16
100,000-unit local Windows campaign identities without converting bounded
results into proof of defect absence.

The inventory deliberately records that `inventory_text` is bounded below some
selected repository-caller response ceilings and `http_response` uses fixed
test limits rather than every selected caller ceiling. Those campaigns retain
their bounded verdicts but supply no exact-largest-caller limit verdict. The
three PR #144 larger-limit dispositions remain dormant and
`not_run_no_inherited_verdict`.

One authoritative `cargo xtask ci` run on exact source passed 1,751 Rust tests,
251 selected locked Python tests, 22 libmseed differential cases, 42,463
deterministic cases over 193 files, and all remaining quality/dependency/
repository gates. The first same-source attempt is excluded because its
sandbox exposed Cargo's external advisory lock read-only after every reached
gate, including 7m16s Rustdoc, passed; the identical clean-source rerun with
ordinary lock access exited zero. Hosted run `33327330877` created 24 runner-
ID-0 jobs with empty step lists and supplies no hosted evidence.

The mechanical review-inventory subcheck passes at evidence classes 5/6.
Commissioning is `not_ready`: triage owner and reviewer names, accountable
identities, acknowledgement, independence attestation, scope acceptance, and
review output are all absent. Independent review is `not_run`; SEC-001 remains
open, SC-RS-10 remains `partial`, and G04/aggregate activation remain `no_go`.
Counts remain 21/25/50. No provider contact, host mutation, exposure,
durability, latency, throughput, availability, science, warning,
public-candidate, operational, or defect-absence claim changed.

## 4. Software-completion critical path

Immediate host-specific action: obtain accountable protected sync, backup, ACL,
and clock-policy choices plus separate authorization for rollback-bound external
remediation. Only after exact plans/registration and a change record exist may
the verifier run and a fresh exact-source probe re-observe the candidate before
registered abrupt-exit/recovery and long-duration qualification drills.
Repository push/merge authority does not authorize those host changes. While
that boundary remains unapproved, continue other unblocked software-completion
and standing-lane work—resolve the two bounded caller-limit relationships and
prepare the exact human commissioning registration in dependency order without
inventing owner/reviewer identities or treating it as host evidence.
The authorized no-retention preflight remains separate; no waveform payload
request may occur until every G01-G11 gate passes.

```text
S1. Retain the terminal EXP-0011/C1 failure and keep real-data detector tuning
    and selection closed until a genuinely new C1-passing stream class exists
S2. PUBLICATION SLICE COMPLETE / TIMING PARTIAL — authoritative backend writer
    admission is typed; cross-process delivery and device presentation remain unavailable
S3. PERSISTENCE SLICE COMPLETE — exact snapshots and transition records are
    create-only, read back, bounded, and strictly verified
S4. DAEMON OWNERSHIP SLICE COMPLETE — disabled-by-default metadata ownership
    pins after durable capture and before bounded normalization without blocking capture
S4a. XSD CONFORMANCE SLICE COMPLETE — hash-pinned offline reference, no schema redistribution
S5. BLOCKED UNTIL A FUTURE C1 PASS — select/calibrate a transparent detector/picker baseline
S6. Build bounded multi-hypothesis association
S7. Produce point-source origin/location, explicit depth/magnitude state,
    uncertainty, and P/S arrival fields
S8. Publish the revisioned event/source slice through backend and console
S9. Add station ground motion, source prediction, direct nowcast,
    observation update, intensity, and monitored-site impact
S10. Add separate event and local experimental decision lifecycles
S11. Measure one live provider profile and run live shadow
S12. Complete reliability, signing, packaging, cross-platform, and release work
```

The first major product milestone after C1 is:

```text
station detections and P picks
→ multi-hypothesis association
→ point-source origin/location
→ explicit magnitude state
→ P/S arrival fields
→ backend product revisions
→ historical console replay
```

Do not divert into learned models, finite-fault inversion, another detailed-map
format, or broad UI polish before that transparent vertical slice exists.

## 5. Standing lanes

```text
Raw capture/integrity: authority, policy, format 2, control/deletion/live-owner, binding, probe, verify-only verifier, typed ordinary-log component, all 16 current campaign identities, larger-limit dispositions, and canonical review scope present; all payload gates still no-go
CI/replay/corpus: 1,751 Rust/local and 251 Python gates healthy; 42,463 corpus cases; run 33327330877 had zero executed steps
Security/remediation: no SeedLink contact/payload; mechanical parser-review inventory passes, but caller-limit relationships, real protected policy/remediation/verification/re-probe, actual log retention, recovery/long-run drills, named triage/reviewer identities, transport disposition, and independent review remain
```

### H1 user testing

Continue testing:

- session opening and refusal;
- waveform/map/station synchronization;
- units, gaps, unavailable states, and provenance;
- replay, seek, reconnect, and stale behavior;
- monitored-site privacy and deletion;
- diagnostics, accessibility, scaling, and performance.

These observations are UX/engineering evidence, not scientific validation.

### UI and GIS maintenance

GIS-0, GIS-1, and the current value-free GIS-2 path are complete. The detailed-
context candidates tested by EXP-0006 are killed for that role.

Permit only:

- concrete regressions;
- high-impact accessibility or user-testing fixes;
- product views required by the event, source, shaking, site-impact, and
  decision stages;
- a new map-package lineage only after a demonstrated need and new registration.

### Cross-language contract discipline

Before any future private Rust-exporter/Python-evaluator lineage, require one
public synthetic end-to-end fixture with multiple stations, multiple intervals,
phase differences, nonzero warm-up, boundary-overlap cases, exact Rust JSON,
exact Python ingestion, expected target indices, and complete aggregate output.
Private execution should evaluate science rather than discover serialization or
contract wiring.

## 6. Major missing software

Still absent or incomplete:

- C1-passing natural waveform stream class;
- authorized provider/live metadata evidence and operational metadata qualification;
- provider-authorized activation instance plus end-to-end application/provider
  composition, actual ordinary-log file/retention ownership, reference-host
  capacity/clock campaigns, abrupt-process-exit recovery qualification, secret
  and incident ownership, and independent operations/security review;
- selected and calibrated detector/picker baseline;
- continuous false-pick and timing evaluation;
- multi-station association and event-hypothesis lifecycle;
- origin, hypocenter, depth, and magnitude authority;
- production P/S arrival fields;
- station PGA/PGV observations;
- source-based shaking prediction;
- direct observed-motion nowcast;
- observation update and explicit fusion;
- production MMI/JMA intensity products;
- available monitored-site impact;
- scientific decision lifecycle;
- measured live scientific profile and live shadow;
- active opt-in local experimental notification delivery;
- signed external distribution;
- integrated chaos/recovery/degraded-mode qualification;
- signed config/model artifacts, SBOM, reproducible builds, installers,
  upgrades/rollback, supported-OS package smoke tests, sanitizers, and coverage.

Most remaining work is unimplemented software, not an external blocker.

## 7. Review and record discipline

- one primary failure domain per PR;
- normally remain below about 2,500 changed non-generated source lines;
- routine engineering uses code, tests, and a PR;
- one ADR only for a durable decision with material alternatives;
- one registration and one consolidated report per scientific comparison;
- preserve negative evidence;
- do not repeat experiment history in this status file;
- update the completion matrix when a criterion actually changes state;
- hosted evidence remains unobserved until jobs execute.

## 8. Current claim boundary

```text
Software complete:          false
Operationally qualified:    false
Warning capability:         absent
Public alert distribution:  absent
Protective automation:      absent
```

The console remains:

```text
EXPERIMENTAL REPLAY / RESEARCH SOFTWARE
NOT AN OFFICIAL EARTHQUAKE WARNING SOURCE
DO NOT USE FOR PROTECTIVE ACTION
```

Do not activate live provider science or protective notifications at this
cursor.
