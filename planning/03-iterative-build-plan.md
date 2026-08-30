# Iterative Implementation Plan

_Last technical review: 2026-08-26._

## 1. Purpose

This document defines dependency order, parallel work lanes, and stage exit
gates. It does not contain session-specific instructions, test counts, current
commits, or copy-paste goal prompts. Use `internal/GOAL_PROMPT.md` for execution
behavior and `internal/STATUS.md` for the active cursor.

Implementation state is authoritative only after source, product reachability,
and the software-completion matrix agree. An iteration number is a planning aid,
not proof that all earlier work is complete.

## 2. Working rules

- Build the smallest product-reachable vertical slice that closes a real
  dependency or completion row.
- A milestone is a reviewable commit unit, not a session stopping rule.
- Do not use a downstream scientific result before its entry gate.
- Independent corpus, DSP-assurance, and implementation lanes should proceed in
  parallel when this cannot contaminate protected evidence.
- Long-lead capture, corpus, CI, security, and provenance work may continue
  across iterations.
- Tests are the normal evidence for routine engineering. Use one consolidated
  report for a material scientific comparison.
- If evidence invalidates a planning assumption, change the decision through an
  ADR rather than implementing the invalid assumption.
- Preserve readers for released capture, ledger, message, model, coefficient,
  and configuration formats.

## 3. Standing lanes

1. **Capture and corpus** — legally permitted exact capture, archive
   acquisition, integrity monitoring, corpus manifests, and exposure accounting.
2. **Scientific assurance** — reference harnesses, deterministic replay,
   protected split control, labels, and benchmark tooling.
3. **Security and quality** — CI, fuzzing, dependencies, credentials, signing,
   and urgent remediation.
4. **Documentation maintenance** — current status, requirement state, material
   ADRs, risks, and provenance. This is maintenance, not a separate milestone.

## 4. Stage map

| Iteration | Outcome | Exit gate |
|---|---|---|
| 0 | Charter, license, provider/data audit, architecture, and regional decisions | Durable boundaries accepted; no unresolved assumption prevents capture |
| 0.5 | Minimal exact transport capture | Bounded capture reconstructs admitted wire records and fails closed |
| 1 | Canonical input ledger and deterministic replay | Repeated replay produces equivalent canonical evidence with explicit clocks |
| 1.5 | Versioned corpus and protected-evaluation machinery | Corpus manifests, labels, splits, exposure, rights, and holdout controls are reproducible |
| 2 | Standards-compliant acquisition and metadata admission | Required SeedLink, miniSEED, and StationXML paths are bounded, identity-safe, and replayable |
| 3 | Causal calibration, components, and station health | DSP development-readiness Gate A passes; station eligibility is explicit and product-reachable |
| 4 | Causal detection and P/S picking | Protected primary comparison passes DSP Gate B and yields an honest baseline/challenger decision |
| 5 | Incremental multi-event association | Event identity, assignment, split/merge, and simultaneous-event gates pass |
| 6 | Probabilistic point-source location | Regional location and uncertainty are product-reachable; Vertical Slice 1 passes |
| 7 | Time-dependent magnitude | Magnitude trajectory, saturation, and growth states are scored |
| 8 | Source-based and direct observed shaking | Ground-motion/intensity products and Vertical Slice 2 pass |
| 9 | Large-event source tracks | Finite-source and geodetic tracks are implemented where data support them |
| 10 | Product fusion and alert policy | Site-outcome policy and separate lifecycle/action state machines pass |
| 11 | Signed external distribution | Versioned messages, reconnect, ordering, expiry, and recovery pass |
| 12 | Background alert service and desktop client | Full reference client is functional, accessible, and stale-safe |
| 13 | Reliability, observability, security, and packaging | Chaos, failover, SBOM/notices, and supported-platform packaging pass |
| 14 | Prospective shadow operation | Frozen candidate lineages accumulate registered prospective evidence |
| 15 | Regional and sensor expansion | A second region or sensor class repeats relevant gates without inherited confidence |

## 5. Current transition from DSP groundwork to detection

Three lanes should now advance in parallel.

### Lane A — eligibility and DSP assurance

1. expose categorical station eligibility and reasons over existing health
   observations;
2. build the whole-chain reference harness;
3. close DSP Gate A on analytical inputs and a small representative real-record
   set;
4. continue risk-based review toward DSP Gate B.

### Lane B — primary corpus and protected machinery

1. pin the Southern California development event, phase, waveform, and metadata
   sources;
2. build the minimum development continuous blocks;
3. establish exact joins, rights, split identities, and label provenance;
4. size and lock the protected primary exposure only after measured yield and
   false-pick objectives are known.

Japan and France transfer lanes may proceed concurrently. They do not block the
primary Southern California selection when unavailable; their absence remains
`insufficient evidence` for the claims they were intended to support.

### Lane C — bounded baseline engineering

1. implement the detector/picker record contracts and a transparent causal
   baseline against synthetic and development-only fixtures;
2. test state, chunking, reset, timing, and overload invariants;
3. do not tune on real development data until DSP Gate A passes;
4. do not inspect or use protected outcomes until DSP Gate B and the protected
   registration pass.

### Convergence

After Gate A and the minimum development corpus:

1. run the continuous development benchmark;
2. fix state, timing, and label/matching defects;
3. complete Gate B and freeze matching, power, latency, calibration, and
   protected access;
4. run the protected classical baseline;
5. evaluate one learned challenger under identical causal inputs and clocks;
6. select a path or retain `insufficient evidence` honestly;
7. continue directly into association.

Advanced provider aggregation, OBS/DAS support, generalized response families,
and sophisticated learned models do not block this comparison unless the
selected input representation requires them.

## 6. Iteration 0 — boundaries and decisions

Required outcomes:

- product users, non-goals, and claim limits;
- GPL-3.0-only licensing and publication boundary;
- provider, data, model, dependency, and patent/FTO inventories;
- initial threat and privacy model;
- workload profile and gate registry;
- transport-region and scientific-corpus-region ADRs.

Do not repeat provider-selection audits after a development provider and corpus
roles are decided. Later provider work uses the normal product path and records
only material changes.

## 7. Iteration 0.5 — exact capture

Required outcomes:

- bounded connection and session behavior;
- exact payload and receipt/session timing preservation;
- immutable chunks and manifests;
- no-clobber finalization and read-back;
- explicit loss, duplicate, reorder, gap, retry, outage, and storage behavior;
- operator-controlled retention and provider-rights boundary.

Captured bytes are evidence, not a semantic event stream.

A priority/persistence tee enters acquisition in dependency order: first prove
the durable acquisition commit point with exactly one unresolved record; then
prove reservation-aware multi-inflight byte/file accounting, active temporary-
object ownership, and the ordered authorization frontier under local fixtures.
Those reservation component slices are complete through public PR #119.
ADR-0064 registers the production successor as staged review units: claim-aware tee/
run-ledger schemas first, then the bounded acquisition-exposure ledger and local
composition, then strict application/continuity ownership. A local-mock
composition or component throughput demo cannot substitute for the later
capacity, recovery, exposure, provider-rights, retention/deletion, and
independent-review gates.

The claim-aware capture-run-ledger v2 portion of the first review unit is
complete through public PR #120. It preserves version-1 readers and claims,
binds execution mode/evidence/activation facts through every new object and
result, and keeps complete exposure false. The capture-tee/acquisition seam is
unchanged in that merged tree. The separate bounded acquisition-exposure ledger
and local capture-tee composition are now complete and locally verified as
candidate `f2753aa64cd3d0f745fc630b2dbd38905a927505`, exact tree
`efec2d1cbb658d664167d13e42da9810130b7e09`, merged without tree change through
public PR #121 at `925e9b926db2e8d0cb850925cb3d5506dc3ed5ca`. Hosted run
`33144376094` executed zero steps under the account-payment/spending-limit
refusal; the external source/contract review adds no execution evidence. The
original local report is now published through internal PR #110. Package A
configuration schema 3 and strict empty storage-root topology are implemented
by public commit `dbee69d810a167f03fe73a4f92c69009327e407e`, merged through PR
#122 at `52cb216210e9bed991983251e78ef9ac4437d525`, exact tree
`d6eaaf515e0beea2940a1dde4ea2dc4fcacb56b4`. The full local gate passes 1,590
Rust tests, 251 selected Python tests, 22 differential cases, and 34,696
deterministic fuzz-smoke cases. Hosted run `33153583336` executed zero steps.
No provider was contacted and no row state or scientific/operational claim
changed. Package B's single injected application/session/sequence/resume owner
is implemented by public commit `175b259c3f8788efccf2538298c142cf93dffc5b`,
merged through PR #123 at `800c44d02216abcc298e98f107f501fc45ceeaf3`,
exact tree `aba7a60fe12f3e280fef83a3b495d8797e0d7789`. Only ordered acquisition
commit advances durable sequence/resume/downstream state; transport failure
precedes pending drain and reconnect uses only the durable cursor. The full
local gate passes 1,607 Rust tests, 251 selected Python tests, 22 differential
cases, and 34,696 deterministic fuzz-smoke cases. Hosted run `33161576552`
executed zero steps. No provider was contacted and no row state or scientific/
operational claim changed. Package C continuity acknowledgement is recorded
below.

Package C's bounded downstream continuity hub and existing `eewd` StationXML
consumer are implemented by public commit
`c70b1bb34337477f51f9f6b9ae611ce1432e9ea0`, merged through PR #124 at
`fbe699e60cbd7b72f3c5af8721cf1b5036e595d4`, exact tree
`732026e1ef357c3ec232cbf59b467695581fe92f`. Every invalidation is acknowledged
before later-generation visibility; timeout, mismatch, or consumer failure
stops acquisition; stale StationXML work becomes explicitly unavailable while
immutable raw and metadata remain. The full local gate passes 1,614 Rust tests,
251 selected Python tests, 22 differential cases, and 34,696 deterministic
fuzz-smoke cases. Hosted run `33165826659` executed zero steps. No provider was
contacted and no row state or scientific/operational claim changed.

Package D's injected application finalization and inspect-only restart owner is
implemented by public commit `352ba7b89b4a3ce58770c3ad6be15391e76a0528`,
merged through PR #125 at `95054e933fae627ce1607bc17eb2cd7611c26252`, exact
tree `efcd8b6035af329a121d88664e12b07efeea7a72`. Clean shutdown drains and
cross-checks capture/exposure state, closes downstream continuity and the
StationXML worker, then persists one immutable topology-bound diagnostic.
Restart strictly classifies clean, recoverable, corrupt/conflicting, or
unknown/unregistered state without mutation. The full local gate passes 1,626
Rust tests, 251 selected Python tests, 22 differential cases, and 34,696
deterministic fuzz-smoke cases. Hosted run `33170642009` executed zero steps.
No provider was contacted and no row state or scientific/operational claim
changed.

Package E is explicitly dispositioned by the canonical
`evidence/reports/2026-08-28-adr0064-package-e-activation-disposition.{md,json}`
record and public PR #126, merged at
`e787defb7b7af702895d2090e2d7be33eb1c8978`, exact tree
`613136986a79590d55ce81ea91088c193b4bcfab`. ADR-0026's development-region
selection and Packages A-D software evidence do not supply a frozen provider-
rights artifact, immutable activation instance, retention/deletion/tombstone
policy, reference-host/clock/capacity profile, host recovery and long-duration
drills, named incident/operations authority, exact stop/revocation approval, or
independent security/operations review. G01-G11 therefore all remain `no_go`.
The full local aggregate retains 1,626 Rust, 251 selected Python, 22
differential, and 34,696 deterministic fuzz-smoke passes; hosted run
`33172747794` executed zero steps and supplies no test evidence. Package E is
complete only as a no-go disposition. RT0 was not started, no provider was
contacted, and the campaign has reached the explicit external provider-contact/
start-authority blocker. A later RT0 attempt requires a separate prompt and
every other hard gate must still pass.

That external authority changed on 2026-08-28 when the user explicitly
authorized RT0. The official-source refresh is now recorded in
`evidence/reports/2026-08-28-rt0-epos-france-rights-refresh.{md,json}`. It
hash-binds the current EPOS-France open/restricted-data, SeedLink, citation,
network-DOI, CC BY 4.0, and DataCite sources without retaining their bodies. It
also carries forward the provisional exact permanent-`FR` ABJF/AGO/ARGR
`00HH?.D` set. No SeedLink contact or payload request occurred. Authority alone
did not pass G01-G11; at that point the next dependency was the strict public
`eew.raw-capture.activation/1` reader, followed by the remaining local policy,
format-2, host/clock/recovery, long-run, ownership, stop/revocation, and
independent-review evidence. Only a registered no-retention preflight may
contact the SeedLink service before all-pass activation, and it may send no data
command.

That reader dependency is complete through public PR #127: exact source commit
`3eb7bbbb1fa49b164b3eb990717f55bb0d126ff4`, merged at
`fb63e366c34b43a92431f468700cd6230b184dde`, tree
`f366e117fd0fb0c13968500745cfd00696b1fecc`. The canonical report is
`evidence/reports/2026-08-28-rt0-activation-reader.{md,json}`. It adds a strict
canonical/hash-bound G01-G11 registration parser plus deterministic and hosted-
scheduled fuzz boundaries while leaving application and provider execution
disabled. The exact local aggregate passes 1,641 Rust, 251 selected Python, 22
differential, and 35,794 deterministic fuzz-smoke cases; hosted run
`33186024171` executed zero steps and supplies no evidence.

The reader does not create or approve an activation instance, so every hard gate
remains `no_go`. The next dependency-ordered unit is to freeze exact local rights,
retention, deletion/tombstone, access, backup/encryption, metrics/logging,
incident, and revocation contracts, then implement and qualify bounded
compressed format 2 before reference-host and payload work.

ADR-0065 completes that local-policy freeze through three exact machine inputs
and `evidence/reports/2026-08-28-rt0-local-policy-freeze.{md,json}`. It selects a
five-minute-or-shorter/4,096-record/64-MiB-original ceiling, one short-lived
hot-local tier, no backup/sync/upload, role-based least privilege, manual
intent/tombstone deletion, fixed metrics/log redaction, eight stop triggers, and
no retry or activation reuse. It assigns no person, implements no destructive or
provider path, and passes no hard gate.

The next bounded implementation dependency is ADR-0066 plus compressed format 2
with immutable exact payload preservation and strict format-1 compatibility.
Result/tombstone/revocation execution, reference-host qualification, and the no-
retention preflight remain later distinct units.

ADR-0066 and that closed-chunk component are now implemented by public source
commit `f490d4cd2006725d133bd7f1fdae55a7fae283ed`, merged through PR #128 at
`656b6da4d19742e08c2746171fbc5f0fc81fda05`, exact tree
`00a440c9ffe0e28de3f851de92797a8a8716dec3`. Canonical evidence is
`evidence/reports/2026-08-28-capture-format-v2.{md,json}`. The component stores
exact opaque payloads plus causal operational observations in bounded zlib-
compressed content-addressed chunks, preserves strict format-1 readers, and
passes checked ADR-0065 capacity arithmetic. The complete local aggregate passes
1,655 Rust, 251 selected Python, 22 differential, and 37,059 deterministic fuzz-
smoke cases. Hosted run `33193801415` created 15 jobs and executed zero steps.

This evidence passes only the format-2 closed-chunk subcheck at classes 5 and 6.
It has no incremental/open-chunk owner, application selection, provider path,
activation instance, reference-host campaign, sanitizer result, or independent
review. G06 and every G01-G11 gate remain `no_go`; no provider was contacted.

ADR-0067 and the strict control-artifact component are now implemented by public
source commit `e02805cc039669b672f8fdd0df95b3d2cda37ccc`, merged through PR #129
at `09ad527a63bfbd1bf93844dc81f69b075db49392`, exact tree
`b5352e6690cb9feabd0a855d3ede5be0a5a68846`. Canonical evidence is
`evidence/reports/2026-08-28-rt0-control-artifacts.{md,json}`. Nine canonical
schemas bind activation, exact metrics, immediate-prior result revisions,
single-use revocation, retry-chained deletion intents/tombstones, registered
storage digests, and output/retention-only no-clobber/read-back writes. The
complete local aggregate passes 1,662 Rust, 251 selected Python, 22 differential,
and 38,362 deterministic fuzz-smoke cases. Hosted run `33203579153` created 16
jobs and executed zero steps.

This evidence passes only the ADR-0067 component subchecks at classes 5 and 6.
At that tree it had no deletion executor, incremental registered-live owner,
application/provider selection, activation instance, reference-host campaign,
sanitizer result, named approvals, or independent review.

ADR-0068 and the intent-bound deletion component are now implemented by exact
public source commit `cbce9d6a5f0ff057613df8b4bebb00168a4b3a1d`, merged through
PR #130 at `7ae078ef2763b76315e050e127e3f702d1047fea`, exact tree
`496d4d0847b92f766fff05ef1eacfd44c42b58bb`. Canonical evidence is
`evidence/reports/2026-08-28-rt0-deletion-executor.{md,json}`. The deletion-only
trait exposes no raw writer; the executor requires the exact durable intent and
control chain, deletes one registered object at a time in order, stops on the
first missing/failure, verifies post-mutation inventory, and read-backs the
schema-1 tombstone before returning. It has no application, automatic expiry,
ledger mutation, provider, transport, timer, recursive API, or secure-erasure
claim.

The exact local aggregate passes 1,671 Rust tests, 251 selected Python tests, 22
differential cases, and 38,362 deterministic fuzz-smoke cases. Hosted run
`33210446852` created 16 jobs and executed zero steps. Only the ADR-0068 local
component subcheck passes at evidence classes 5 and 6. Every G01-G11 gate remains
`no_go`; no provider was contacted. The next dependency-ordered unit is
incremental registered-live format-2 ownership with provider construction still
unreachable.

ADR-0069 and the durable incremental format-2 owner are now implemented by
exact public source commit `5fa107fb43324d1c8aecee9d813e0e409198493d`,
merged through PR #131 at
`9811118cf322246913e9f67bd84a6fb23881c4d9`, exact tree
`fe43ba43528cea5971da80be6a9b7c684f682986`. Canonical evidence is
`evidence/reports/2026-08-28-rt0-format2-live-owner.{md,json}`. Exact
provisional frame bytes are flushed, synced, and read back; released
chunk/manifest bytes and exact staging removal are verified; and one chained
owner commit is read back before ordered acquisition commits are returned.
Failure preserves either provisional or unreferenced final raw state, poisons
the owner, and requires non-mutating recovery inspection.

The exact local aggregate passes 1,686 Rust tests, 251 selected Python tests, 22
differential cases, and 38,975 deterministic fuzz-smoke cases over 177 reviewed
files. Hosted run `33219029894` created 16 jobs and executed zero steps. Only
the incremental-owner subcheck passes at evidence classes 5 and 6. There is no
application/provider composition, provider-specific activation, reference-host
qualification, owned sanitizer campaign, named independent review, or live
execution. Every G01-G11 gate remains `no_go`; no provider was contacted and no
INFO or waveform command was sent.

ADR-0070 and the reference-host readiness foundation are now implemented by
exact public source commit `7b275d86d66a2e429dc2f3b37b8dcd99f497cdf7`,
merged through PR #132 at
`daa79d20f8dd802082160f3db09d24b2fb1f168b`, exact tree
`b5ad6b0402849c2df79741ba7055c6d294c41b59`. Canonical evidence is
`evidence/reports/2026-08-29-rt0-reference-host-foundation.{md,json}`. Three
strict path-free schemas bind host/clock profiles and point observations; a
deterministic assessment retains typed no-go reasons; a ready-only token needs
at least two contiguous observations; and pre-contact authority now requires
that token plus exact activation/runtime/control/root binding and freshness.

The exact local aggregate passes 1,698 Rust tests, 251 selected Python tests, 22
differential cases, and 39,748 deterministic fuzz-smoke cases over 180 reviewed
files. Hosted run `33281373395` created 16 jobs and executed zero steps. Only
the schema/assessment/binding subcheck passes at evidence classes 5 and 6.
There is no platform probe, actual host or clock profile, protected observation
campaign, recovery/long-run evidence, application/provider composition, owned
sanitizer campaign, named independent review, or live execution. Every G01-G11
gate remains `no_go`; no provider was contacted and no INFO or waveform command
was sent.

ADR-0071 and the negative-first Windows reference-host probe are now implemented
by exact public source commit `dde322a98d1ea9bce3223da722e281fd2ec470d6`,
merged through PR #133 at
`ec335f2d479d4007ed1064e714f5dc5ca0271418`, exact tree
`ecfc044f7b21f867ff622a8a60b99b287b10ef6b`. Canonical evidence is
`evidence/reports/2026-08-29-rt0-windows-reference-host-probe.{md,json}`. The
collector preserves a protected local artifact outside every repository and a
strict path-free result bound to exact source/executable/script/profile/
observation hashes.

The exact result is `complete_no_go` for `probe_failure`,
`unsafe_filesystem`, `unsafe_acl`, and `clock_monitor_unavailable`. Point
capacity, fixed local NTFS, distinct non-repository roots, create-new/read-back/
file-sync/removal/no-clobber, link count, and two-point identity stability were
observed, but directory-durability, non-sync/backup/index, ACL authorization,
and clock offset/uncertainty proof remain absent. No ready boundary was
prepared; no provider was contacted and no host was qualified.

One exact merged-tree local aggregate passes 1,708 Rust tests, 251 selected
Python tests, 22 differential cases, and 40,019 deterministic fuzz-smoke cases
over 181 reviewed files. Hosted run `33284769441` created 16 jobs and every job
executed zero steps under the account-payment/spending-limit refusal.

ADR-0072's verify-only Windows host-remediation contract and corrected
directory-flush point check are now implemented by exact public source commit
`5e52125f4b02aeba2e9bb2611fd255b8fa941ea0`, merged through PR #134 at
`df550de0308908e8374a65009eb357a1af387749`, exact tree
`ae0ca6bb37461e76e06cfb1c9bf4e6c2f1fb25fd`. Canonical evidence is
`evidence/reports/2026-08-29-rt0-windows-host-verification-contract.{md,json}`.

The three strict registration/observation/result readers bind ADR-0071's exact
no-go and unchanged clock thresholds; target verifier; protected remediation,
rollback, sync, backup, ACL, and clock policies; one external change record;
and exactly two observations. Deterministic assessment can yield only
ready-for-reprobe or no-go. Mutation, new network/provider contact, reference-
host boundary, host qualification, and stronger claims are structurally false.
The Windows directory point check now uses the documented write-capable handle
and passes its four-root disposable smoke; this is not crash durability and does
not rewrite the prior evidence.

One exact committed-tree aggregate passes 1,714 Rust tests, 251 selected Python
tests, 22 differential cases, and 40,832 deterministic fuzz-smoke cases over
184 reviewed files. Hosted run `33288168301` created 16 jobs with runner ID 0
and zero steps under the account-payment/spending-limit refusal.

ADR-0073's read-only Windows host verifier and protected policy/input formats are
now implemented by exact public source commit
`5333523c514335ebf03ed172ae15759bb5f33e25`, merged through PR #135 at
`5280f92e9617ea1dd03ecf27a686ff5c9afa648a`, exact tree
`a4ad2a2dfd64cd9e098582773eedb2c5d3819023`. Canonical evidence is
`evidence/reports/2026-08-30-rt0-windows-host-verifier.{md,json}`.

The exact executable/script/source identity and 1-MiB canonical protected input
bind the ADR-0072 registration, remediation/rollback plans, sync/backup/ACL/
clock policies, external change record, and two pre-existing clock samples.
Native Cloud Files enumeration plus a fixed bounded script collect indexing,
exact ACL, and write-capable directory-point facts. Private evidence is create-
new/read-back outside repositories and the redacted result is revalidated.
Mutation, new time/network/provider contact, a prepared host boundary, and host
qualification remain false. Missing or failed facts yield complete-no-go; an
all-pass set can yield only ready-for-reprobe.

One exact committed-tree aggregate passes 1,719 Rust tests, 251 selected Python
tests, 22 differential cases, and 40,965 deterministic fuzz-smoke cases over 187
reviewed files. Hosted run `33292269907` created 16 runner-ID-0 jobs with zero
steps under the account-payment/spending-limit refusal.

No actual registration, protected policy instance, remediation/rollback/change
record, verification result, or fresh probe exists. The candidate remains
`no_go`. The next host-specific dependency is accountable protected policy
authorship plus separately authorized rollback-bound remediation, followed by
verifier execution and a fresh safe profile. That host mutation is not implied
by repository publication authority. While it remains unapproved, continue
other unblocked software-completion and standing-lane work, including owned
sanitizer and application/logging preparation, without substituting it for the
missing host evidence. Actual safe re-probe must still precede registered abrupt-
exit/recovery and long-duration qualification drills, independent review, the
separate no-retention preflight, and any immutable all-pass activation.

The owned three-target Windows sanitizer unit is now complete through exact
public source commit `8aae8ec17079e20a4b8684d55ddbb980e196dd1a`, merged
through PR #136 at `6e824b2294a525520236a92de26d6b3c0215cf86`, exact
tree `7c4967969d919bb3788df2440e335681c3638e7d`. Canonical evidence is
`evidence/reports/2026-08-30-rt0-owned-windows-sanitizer.{md,json}`. The clean-
tree PowerShell helper copied reviewed seeds to ignored unique directories and
ran 100,000 AddressSanitizer units each for `raw_capture_activation`,
`capture_v2`, and `rt0_control`; all three exited 0 with no crash, timeout, or
sanitizer finding, and cleanup restored a clean tree. The exact local aggregate
again passes 1,719 Rust, 251 selected Python, 22 differential, and 40,965
deterministic smoke cases. Hosted run `33294872611` created 16 zero-step jobs
under the account billing/spending-limit refusal and supplies no hosted
evidence.

This passes only the bounded owned-sanitizer subcheck for those three exact
targets at evidence class 5. G04 remains `no_go`, SC-RS-10 remains `partial`,
and SEC-001 remains open because the separate Windows-verifier and other
registered parser targets, observed remote and longer campaigns, named triage,
production transport disposition, and independent security review remain
absent. The next unblocked RT0 software dependency is bounded application
logging/emission with exact redaction and no provider construction. The host-
specific policy/remediation/verifier/re-probe dependency remains separately
authority-bound and unchanged.

ADR-0074's typed ordinary-log boundary is now implemented by exact public
source commits `9cdc52cc0e20ef2b62f67d909d0f815e63f4d820` and
`d3635af8732f74844e3f4f76c87fb2cb817b47e7`, merged through PR #137 at
`8a2b03b02a1f1763fa5af49c424215107142138d`, exact tree
`38345e07eef98b5238c2ae0a25577252cf4fe14b`. Canonical evidence is
`evidence/reports/2026-08-30-rt0-ordinary-logging.{md,json}`.

The core accepts only an exact validated activation/control pair and numeric
run ordinal, emits subsets of the frozen nine-field allowlist through closed
enums, binds all fifteen count/size measures to activation ceilings, reserves a
terminal event, and enforces 1,024-byte event, 4-MiB run, and 4,098-event hard
bounds. Sink attempts consume ordinals before I/O and are never retried. The
`eewd` adapter accepts only an already-open empty regular file and exposes no
path, tracing, network, upload, provider, rotation, or deletion interface.

Twelve focused tests and the shared deterministic target exercise the boundary.
One exact committed-tree aggregate passes 1,731 Rust tests, 251 selected Python
tests, 22 differential cases, and 41,132 non-sanitized fuzz-smoke cases over 188
reviewed files. Hosted run `33298074985` created 16 zero-step jobs under the
account-payment/spending-limit refusal and supplies no hosted evidence.

Only the ordinary-log construction/emission and preopened-file adapter
subchecks pass at evidence classes 5 and 6. No actual log file, retention or
deletion action, host-locality/ACL proof, application/provider composition,
activation, or provider contact exists. The prior owned `rt0_control` sanitizer
campaign predates the new reader and is not inherited. The next bounded action
is an exact-current-source Windows AddressSanitizer rerun for `rt0_control`,
followed by the remaining registered parser sanitizer coverage. The separate
host policy/remediation/verifier/re-probe boundary remains unchanged.

The exact-current-source ordinary-log sanitizer follow-up is now complete on
public main `8a2b03b02a1f1763fa5af49c424215107142138d`, exact tree
`38345e07eef98b5238c2ae0a25577252cf4fe14b`. Canonical evidence is
`evidence/reports/2026-08-30-rt0-ordinary-log-windows-sanitizer.{md,json}`.
The pinned clean-tree Windows helper ran only `rt0_control` with all 17 reviewed
seeds and the production ordinary-log reader present: 100,000 units at
`max_len=262146`, zero crash, timeout, sanitizer finding, or artifact; 1,709
new units, 20,000 executions/s, and 235 MiB observed peak RSS. Cleanup restored
a clean tree and no source changed.

This closes only the exact-current owned-sanitizer absence for the new reader.
G04 remains `no_go`, SC-RS-10 remains `partial`, and SEC-001 remains open for
the separate Windows-verifier and other registered targets, observed remote and
longer campaigns, named triage, transport disposition, and independent review.
The next bounded target is `rt0_windows_host_verifier`: extend the registered
runner with its exact ceiling and execute the owned campaign. The separate host
policy/remediation/verifier/re-probe authority boundary remains unchanged.

That verifier-sanitizer follow-up is now complete through exact public source
commit `3de22ab63805bccbda4d5f42e897968a216039f4`, merged through PR #138 at
`0f1c906934ab275467dac809075cf0a631ee0cf2`, exact tree
`b1eb3244405fe785e2c3e09e1acd02a3cf0c67ed`. Canonical evidence is
`evidence/reports/2026-08-30-rt0-windows-host-verifier-sanitizer.{md,json}`.
The CLI, deterministic runner, and cargo-fuzz binaries now call narrow wrappers
over the same `xtask` library implementations for the Windows-verifier private-
input decoder and RT0-control harness. The verifier target binds
`max_len=1048577`, the strict 1-MiB private-input ceiling plus one refusal byte;
no verifier, provider, contact, or host-mutation authority changed.

On the exact source, the three-seed verifier corpus completed 100,000 owned
Windows AddressSanitizer units with 1,130 new units, 10,000 executions/s,
435 MiB peak RSS, and zero crash, timeout, sanitizer finding, or artifact. The
17-seed `rt0_control` exact-source regression completed another 100,000 units
with 1,571 new units, 20,000 executions/s, 213 MiB peak RSS, and zero finding.
Both helpers removed their copied corpora and restored a clean tree. One
uninterrupted `cargo xtask ci` passed 1,731 Rust tests, 251 selected Python
tests, 22 differential cases, and 41,132 deterministic smoke cases. Hosted run
`33300448873` created 17 zero-step jobs under the account-payment/spending-limit
refusal and supplies no hosted evidence.

The exact verifier and RT0 regression sanitizer subchecks pass at evidence
class 5. SC-RS-10 remains `partial`, G04 remains `no_go`, and SEC-001 remains
open because configuration and other registered targets, observed remote and
longer campaigns, named triage, transport disposition, and independent review
remain absent. The next bounded target is `configuration`, preserving its
reviewed corpus and exact maximum-plus-one refusal. The separately authority-
bound host policy/remediation/verifier/re-probe sequence remains unchanged.

The configuration-parser sanitizer follow-up is now complete through exact
public source commit `6740cae81049a015025b18838086a671d0aa383d`, merged
through PR #139 at `f6825643450dbcd7eb41d0e4a2e672f9ecbd2b04`, exact tree
`17995376cff77d16da5e584762793246f6b9ea44`. Canonical evidence is
`evidence/reports/2026-08-30-configuration-windows-sanitizer.{md,json}`. The
existing cargo-fuzz target calls `ValidatedConfig::from_toml_bytes` directly;
the hosted matrix, clean-tree Windows runner, and README now bind
`max_len=65537`, the strict 64-KiB ceiling plus one refusal byte. Parser
semantics, provider readiness, application wiring, and the seven reviewed seeds
are unchanged.

The 7-file/3,432-byte corpus completed 100,000 owned Windows AddressSanitizer
units with 3,209 new units, 5,882 executions/s, 482 MiB peak RSS, and zero
crash, timeout, sanitizer finding, or failure artifact file. Cleanup restored a
clean tree. One complete `cargo xtask ci` rerun on the exact source passed 1,731
Rust tests, 251 selected Python tests, 22 differential cases, 41,132
deterministic smoke cases, and all remaining gates. The first sandboxed
aggregate is excluded because an external advisory-database lock was read-only;
the same command on the same commit then exited 0. Hosted run `33302666539`
created 18 runner-ID-0 jobs with empty step lists and supplies no hosted
evidence.

The exact configuration owned-sanitizer subcheck passes at evidence class 5.
SC-RS-10 remains `partial`, G04 remains `no_go`, and SEC-001 remains open for
acquisition-exposure and the other registered targets, observed remote and
longer campaigns, named triage, transport disposition, and independent review.
The next bounded target is `acquisition_exposure`, preserving its reviewed
corpus and registered input policy. The separately authority-bound host policy/
remediation/verifier/re-probe sequence remains unchanged.

The acquisition-exposure and capture-run-ledger sanitizer follow-up is now
complete through exact public source commit
`06ea5f7de128d65f1f397c9ddfcee71680f85a2f`, merged through PR #140 at
`e61ef20e22ea5fb22254ecc4dea23030d4b8f8c3`, exact tree
`d31671d177721790448e05e83cda213a777e0a93`. Canonical evidence is
`evidence/reports/2026-08-30-capture-ledger-windows-sanitizers.{md,json}`.
The hosted matrix, clean-tree Windows runner, and README now register both
existing targets at `max_len=66048`: the 64-KiB production object ceiling plus
512 bytes of bounded filename/newline/directive framing. Compact reviewed
directives reach an exact 65,537-byte object and the production maximum-plus-one
refusal. Parser semantics and the reviewed corpora are unchanged.

The eight-file/3,070-byte acquisition-exposure corpus completed 100,000 owned
Windows AddressSanitizer units with 1,871 new units, 20,000 executions/s, 259
MiB peak RSS, and zero finding. The 12-file/7,150-byte versioned capture-run-
ledger corpus completed 100,000 units with 1,805 new units, 16,666
executions/s, 316 MiB peak RSS, and zero finding. Both had zero crash, timeout,
or failure artifact file, and cleanup restored a clean tree. One complete
`cargo xtask ci` execution passed 1,731 Rust tests, 251 selected Python tests,
22 differential cases, 41,132 deterministic smoke cases, and all remaining
gates. Hosted run `33304147538` created 20 runner-ID-0 jobs with empty step
lists and supplies no hosted evidence.

The two exact owned-sanitizer subchecks pass at evidence class 5. SC-RS-10
remains `partial`, G04 remains `no_go`, and SEC-001 remains open. StationXML
cannot yet receive an honest production-maximum verdict because its current
524,292-byte bound is below the 16-MiB production document ceiling and its
harness has no compact repeat directive. The next bounded unit is to harden,
register, and run that exact StationXML boundary before the context targets.
Observed remote and longer campaigns, named triage, transport disposition, and
independent review remain absent. The separately authority-bound host policy/
remediation/verifier/re-probe sequence remains unchanged.

The default-production StationXML sanitizer follow-up is now complete through
exact public source commit `d933360e72688e25313d4a37ff28bd6008eec6f8`,
merged through PR #141 at `4f7456656bccf956087930f41ed7df06f42b7679`,
exact tree `c685e86ca979f21329074a011464105c62f4a037`. Canonical evidence is
`evidence/reports/2026-08-30-stationxml-windows-sanitizer.{md,json}`. The
existing target still calls `admit_stationxml` with
`StationXmlLimits::default()`. The hosted matrix, clean-tree Windows runner,
and README now bind `max_len=16777217`, the active 16-MiB production document
ceiling plus one refusal byte. One 30-byte exact-only compact repeat seed
reaches that boundary through fallible allocation; malformed and non-boundary
directives allocate nothing. Parser, limit, XSD, metadata, application, and
provider semantics are unchanged. The separately configurable 64-MiB compiled
hard maximum is outside this campaign verdict.

The seven-file/1,942-byte corpus completed 100,000 owned Windows
AddressSanitizer units with 2,039 new units, 11,111 executions/s, zero-second
slowest unit, 408 MiB peak RSS, and zero crash, timeout, sanitizer finding, or
failure artifact file. Cleanup restored a clean tree. One complete
`cargo xtask ci` execution passed 1,734 Rust tests, 251 selected Python tests,
22 differential cases, 41,387 deterministic smoke cases over 189 files, and
all remaining gates. Hosted run `33305772387` created 21 runner-ID-0 jobs with
empty step lists and supplies no hosted evidence.

The exact current default-production StationXML owned-sanitizer subcheck passes
at evidence class 5. SC-RS-10 remains `partial`, G04 remains `no_go`, and
SEC-001 remains open. The next bounded units are `context_manifest`,
`context_source_inventory`, and `context_package` in dependency order,
preserving their reviewed corpora and production decoder boundaries. The
StationXML 64-MiB disposition, observed remote and longer campaigns, named
triage, transport disposition, and independent review remain absent. The
separately authority-bound host policy/remediation/verifier/re-probe sequence
remains unchanged.

The three context-parser sanitizer follow-ups are now complete through exact
public source commit `238c85551a4b45a6310c714ea513f5b26060260a`, merged
through PR #142 at `86a7a07f29831365bc1763b175ccd2f5dcdae00c`, exact tree
`2d0007ff9c9ad1970a5ccbb3cc05da428243f34f`. Canonical evidence is
`evidence/reports/2026-08-30-context-parser-windows-sanitizers.{md,json}`. The
three production paths are registered in the hosted matrix and clean-tree
Windows runner: manifest admission at 64 KiB plus one refusal byte, the pinned
Natural Earth source-inventory policy at 16 KiB plus one, and bundled package
manifest verification plus quantized semantic decoding at 2 MiB plus one. A
shared exact-only, fallible repeat decoder and one compact seed per target bind
those current policies without changing parser or policy semantics.

Each target completed 100,000 owned Windows AddressSanitizer units with zero
crash, timeout, sanitizer finding, or failure artifact file. Manifest observed
1,788 new units, 11,111 executions/s, and 367 MiB peak RSS; source inventory
observed 1,910, 1,408/s, and 494 MiB; package observed 1,015, 6/s, and 464 MiB
while retaining the real 417,285-byte bundled-package semantic path. Cleanup
restored a clean tree. One authoritative `cargo xtask ci` passed 1,743 Rust
tests, 251 selected Python tests, 22 differential cases, 42,192 deterministic
smoke cases over 192 files, and every remaining gate. The first sandboxed
aggregate is excluded because its external advisory-database lock was read-
only; the same exact command and source then exited 0. Hosted run `33319917652`
created 24 runner-ID-0 jobs with empty step lists and supplies no hosted
evidence.

The three exact current-policy owned-sanitizer subchecks pass at evidence class
5. The source-inventory 128-KiB and quantized-package 16-MiB compiled maxima
were not run and inherit no verdict; StationXML's 64-MiB disposition also
remains open. SC-RS-10 remains `partial`, G04 remains `no_go`, and SEC-001
remains open. The next bounded unit is an exact-current sanitizer-lineage audit
of every remaining registered parser, followed by the next uncovered
production-policy campaign and bounded independent-review preparation.
Observed remote and longer campaigns, named triage, transport disposition, and
independent review remain absent. The separately authority-bound host policy/
remediation/verifier/re-probe sequence remains unchanged.

The exact-current format-1 capture-reader follow-up is now complete through
public source commit `cd1eee03712da3a05159189290c142c43cd58f0d`, merged
through PR #143 at `fe629a2542dab096802f93d2bd4adf0f1f1a11ae`, exact tree
`10b0b2852bfd9576cf21eca3df8a2890920dea9f`. Canonical evidence is
`evidence/reports/2026-08-30-capture-reader-windows-sanitizers.{md,json}`. The
lineage audit found both format-1 production reader files changed after their
2026-08-12 campaigns; the three older provider-side targets retained exact
recorded parser/wrapper hashes, and the other 11 targets had immediately
preceding exact-current campaigns.

The hosted and clean-tree Windows envelope policy now binds the 22-byte prefix,
64-KiB header maximum, 16-MiB payload maximum, and one refusal byte at
`max_len=16842775`. A 36-byte exact-only seed fallibly expands to the exact
16-MiB-plus-one payload refusal. The manifest target retains
`max_len=262144` and its compact 65,537-byte manifest-object refusal. Parser,
capture-format, provider, and application semantics are unchanged.

The nine-file/1,851-byte envelope corpus completed 100,000 owned Windows units
with 889 new units, 50,000 executions/s, 346 MiB peak RSS, and zero crash,
timeout, sanitizer finding, or failure artifact. The eight-file/5,771-byte
manifest corpus completed another 100,000 units with 760 new units, 50,000/s,
191 MiB peak RSS, and the same zero-finding disposition. Cleanup restored a
clean tree. One authoritative `cargo xtask ci` passed 1,745 Rust tests, 251
selected Python tests, 22 differential cases, 42,463 deterministic smoke cases
over 193 files, and every remaining gate. Hosted run `33322050983` created 24
runner-ID-0 jobs with empty step lists and supplies no hosted evidence.

Both exact-current capture-reader sanitizer subchecks and the 16-target current-
implementation campaign-identity audit pass at evidence classes 5/6. SC-RS-10
remains `partial`, G04 remains `no_go`, and SEC-001 remains open. The next
bounded unit is an explicit non-inheritance/current-production disposition for
the StationXML 64-MiB, source-inventory 128-KiB, and quantized-package 16-MiB
compiled maxima, followed by a bounded named independent-review inventory.
Remote/longer campaigns, triage ownership, transport disposition, and review
remain absent. The separately authority-bound host policy/remediation/verifier/
re-probe sequence remains unchanged.

The larger compiled parser-limit disposition follow-up is now complete through
public source commit `70dff201942555b3c9e2a3d3494697b282dfccdc`, merged
through PR #144 at `a1036ffbfb8495cfea3f90d4828fff941e5237a9`, exact tree
`80e7a211da16d092a07e2aee0d1fa3243179186c`. Canonical evidence is
`evidence/reports/2026-08-30-parser-limit-dispositions.{md,json}`.

The strict version-1 public registry binds the current StationXML application
default (16 MiB), pinned offline source-inventory policy (16 KiB), and bundled
offline package-verifier policy (2 MiB) to their exact shared sanitizer
`max_len` values and separately compiled 64-MiB, 128-KiB, and 16-MiB maxima.
Every larger maximum is machine-recorded as dormant, not selected by a current
repository path, and `not_run_no_inherited_verdict`. Selecting one requires a
pre-outcome registered policy change, matching harness/runner/documentation,
an exact-source campaign and complete local gate, and recorded non-inheritance
plus named independent security review. The console runtime remains tighter at
the exact 417,285-byte compiled package.

`cargo xtask parser-limit-dispositions` strictly parses and canonically
reproduces the registry, compares it with production/repository, harness, and
library constants, validates maximum-plus-one relationships and selected asset
sizes, and runs automatically in `check` and `ci`. Four mutation/invariant tests
pass. One authoritative local aggregate passed 1,749 Rust tests, 251 selected
Python tests, 22 differential cases, 42,463 deterministic smoke cases, and all
remaining gates. The first same-source aggregate is excluded because the
sandbox made the external Cargo advisory-database lock read-only; the complete
rerun with only that access restored exited 0. Hosted run `33324622163` created
24 runner-ID-0 jobs with empty step lists and supplies no hosted evidence.

The larger-limit disposition subcheck passes at evidence classes 5/6. No new
sanitizer campaign ran, so the three larger limits retain no verdict. SC-RS-10
remains `partial`, G04 remains `no_go`, and SEC-001 remains open. The next
bounded unit is the mechanically validated target/limit/corpus/campaign/triage
inventory for a named independent parser-security review; preparation is not a
review or gate pass. Remote/longer campaigns, triage ownership, production
transport disposition, future parsers, and independent review remain absent.
The separately authority-bound host policy/remediation/verifier/re-probe
sequence remains unchanged.

The parser-security review-scope inventory follow-up is now mechanically
complete through public source commit
`222ff08fc50b9b0e2db9670e032b2bdcbd6e72a6`, merged through PR #145 at
`0d5c360a988decade6fe3f155c53e7d4c4ce43ab`, exact tree
`065e604f4d83b9ab6a7323879b2c8c7edabfe81b`. Canonical class-5/6 evidence is
`evidence/reports/2026-08-30-parser-security-review-commissioning-inventory.{md,json}`.
The strict public scope binds all 16 targets to their entry-point sources,
reviewed corpus identities, campaign limits, production-limit sources, and
pinned runner policy. `fuzz/Cargo.toml`, the hosted matrix, and clean-tree
Windows runner now have identical target/limit sets; the runner includes the
three older provider-side targets without claiming a new campaign.

One authoritative local aggregate passed 1,751 Rust tests, 251 selected Python
tests, 22 differential cases, 42,463 deterministic cases, and all remaining
gates. Hosted run `33327330877` created 24 runner-ID-0 jobs with empty steps and
supplies no hosted evidence. The mechanical inventory subcheck passes, but
commissioning is not ready: no triage owner or independent reviewer is named,
no independence attestation or scope acceptance exists, and review verdict is
`not_run`.

The inventory also prevents two bounded campaigns from acquiring broader
claims: `inventory_text` is below some selected repository-caller response
ceilings and `http_response` uses fixed test limits rather than every selected
caller ceiling. The next bounded engineering unit is to register and resolve
those caller-limit relationships. Human role assignment and actual independent
review remain separate required inputs. Remote/longer campaigns, transport
disposition, future parsers, SEC-001 closure, G04, and activation remain open.

## 8. Iteration 1 — replay and ledger

Required outcomes:

- controllable virtual clock;
- original-time, accelerated, and step replay;
- canonical input ledger referencing raw capture hashes without payload copies;
- deterministic ordering;
- bounded registered fault injection;
- exact replay verification;
- machine-readable gate results.

Archive replay cannot claim captured transport latency.

## 9. Iteration 1.5 — scientific corpus lane

This lane begins as soon as rights and exact acquisition are known and may
continue in parallel with Iterations 2–4.

Required outcomes are defined in document 09:

- Southern California primary scientific corpus;
- Japan large-event transfer corpus where terms and access permit;
- France low-seismicity/provider transfer corpus;
- reproducible event, pick, waveform, metadata, and exposure registries;
- chronological, station, source-family, and transfer holdouts;
- label uncertainty and adjudication;
- immutable split and protected-access control;
- rights, citation, and retention manifests.

The primary selection can proceed with transfer strata predeclared
`insufficient evidence`. Cross-region, large-event, or public-candidate claims
cannot.

## 10. Iteration 2 — acquisition and normalization

Required outcomes:

- provider-generic bounded SeedLink 3/4 support for selected profiles;
- miniSEED 2/3 differential and fuzz evidence;
- complete FDSN identity and sequence state;
- exact StationXML epoch and response provenance;
- explicit gap, overlap, duplicate, late, timing, and data-age state;
- product-reachable capture, verification, and normalization;
- no silent unit, response, identity, or security fallback.

Use maintained standards libraries where they reduce correctness risk. A native
implementation needs differential, fuzz, and conformance justification.

## 11. Iteration 3 — causal DSP and station health

Required outcomes:

- original digital and explicitly typed physical representations;
- bounded component grouping and orientation;
- causal passband and supported response processing;
- stable causal resampling with visible delay and validity;
- clipping, saturation, stuck, spike, timing, continuity, and metadata-state
  observations;
- station/provider health aggregation over declared dependencies;
- a station eligibility interface with categorical reasons and lineage.

DSP Gate A in document 10 must pass before real-data detector tuning or a
scientific development benchmark. A bounded baseline implementation and
synthetic state tests may proceed in parallel. DSP Gate B must pass before
protected model selection.

Do not calibrate numeric health weights from synthetic data. Initial downstream
admission may use explicit categorical eligibility and conservative fallback
rules that are separately scored.

## 12. Iteration 4 — detection and phase picking

Follow documents 08–11.

Required outcomes:

- distinct candidate-detection and phase-pick records;
- transparent classical causal baseline;
- continuous primary-region development and protected evaluation;
- false picks per station-hour and unmatched-detection review;
- P/S timing distributions and uncertainty calibration;
- observation wait separated from compute latency;
- one justified learned challenger with production-equivalence checks;
- explicit selection/fallback decision or `insufficient evidence`.

Do not use event-window benchmark accuracy as the selection gate. Transfer
results are reported separately and do not become a hidden prerequisite for
primary-region implementation.

## 13. Iteration 5 — association and event identity

Required outcomes:

- incremental bounded multi-hypothesis tracking;
- probabilistic or scored pick assignments;
- birth, update, split, merge, supersession, cancel, retire, and expiry;
- P/S and source-class evidence without conflating event identity;
- simultaneous events, dense aftershocks, blasts, teleseisms, edge geometry,
  and bad-station tests;
- one canonical event-identity authority.

A multi-station picker may provide declared observations, but it does not
replace association unless an ADR and paired benchmark establish a simpler
combined architecture.

## 14. Iteration 6 — location and Vertical Slice 1

Required outcomes:

- fast regional point-source location;
- versioned travel-time model and station corrections;
- robust outlier handling;
- origin, depth, horizontal uncertainty, and coverage/sharpness metrics;
- out-of-region fallback;
- stable revisions and catastrophic-error reporting.

Vertical Slice 1:

```text
recorded waveform
→ causal picks
→ multi-event association
→ point-source location
→ explicitly provisional magnitude
→ site distance and arrival estimate
→ policy simulator
→ versioned console decision
```

This proves plumbing and timing decomposition, not alert accuracy.

## 15. Iteration 7 — magnitude

Required outcomes:

- time-dependent magnitude distribution;
- independent observations and correlation-aware fusion;
- explicit lower-bound, growing, clipping, and saturation states;
- revision stability and catastrophic underestimation sentinels;
- reference magnitude scales and uncertainty preserved;
- production and offline refinement separated.

## 16. Iteration 8 — ground motion and Vertical Slice 2

Required outcomes:

- source-based PGA, PGV, selected spectral acceleration, and intensity products;
- direct observed-motion propagation independent of source association;
- site information and uncertainty where available;
- observed and predicted products kept separate until explicit fusion;
- causal real-time intensity distinct from finalized intensity;
- threshold probability calibration and spatial/population scorecards.

Vertical Slice 2:

```text
captured or modeled-latency waveform
→ picks and direct envelopes
→ event and source products
→ magnitude trajectory
→ predicted and observed shaking
→ site exceedance probability
→ versioned alert decision
```

## 17. Iteration 9 — large events

Implement finite-source, line-source, and real-time GNSS tracks only where the
selected region and data justify them. Keep point-source, finite-source,
geodetic, and direct-motion tracks independently scoreable. Test unilateral and
bilateral rupture, clipping, offshore geometry, sparse networks, and growing
ruptures.

## 18. Iterations 10–12 — policy, distribution, and client

### Product fusion and policy

- fuse like products, not source solutions with shaking fields;
- preserve disagreement;
- decide on site-specific probability and timing;
- separate human notification from fixed-asset protective action;
- implement issue, update, escalate, expand, downgrade, cancel, and expire.

### Distribution

- language-neutral versioned schemas;
- stable event and revision IDs;
- signatures, expiry, replay protection, reconnect, catch-up, and idempotency;
- QuakeML-RT, CAP, MQTT, or webhooks only at appropriate boundaries.

### Desktop client

Begin only after detection through ground-motion products exist and are scored.
The background service must work without the visible UI. Required features
include saved locations, policy profiles, visual/audio/spoken alerts, P/S timing,
uncertainty, observed versus predicted shaking, finite rupture, station/data-age
health, replay/scenario mode, waveform inspection, accessibility, and stale-alert
protection.

## 19. Iteration 13 — reliability and packaging

Required outcomes:

- end-to-end latency and data-age observability;
- queue, stream, model, event, decision, and client health;
- process, disk, network, GPU, gateway, and client fault injection;
- secure updates, key ownership, SBOM, notices, signed artifacts, and provenance;
- supported-platform packages and clean-install tests;
- explicit degraded modes and no silent failure.

## 20. Iterations 14–15 — prospective evidence and expansion

Frozen candidate lineages run side by side. A new candidate does not rewrite the
old candidate's record. Prospective time, independent review, and operational
approval cannot be simulated.

A second region, low-cost sensor class, OBS network, GNSS source, or DAS array
must receive its own identity, timing, calibration, dependency, privacy, and
validation package. Do not inherit confidence from the first region.

## 21. Iteration completion checklist

An iteration closes when:

- required product behavior is reachable;
- relevant engineering invariants pass;
- research targets have honest verdicts;
- registered slices and negative results are reported;
- clocks and evidence class are explicit;
- overload, degradation, recovery, and rollback are tested;
- provenance, rights, security, and risks are current;
- the completion matrix and `STATUS.md` agree with the implementation.
