# Security Policy

This repository is an experimental R0 research workspace. It has no public alert
service, production provider connection, credential, signing key, or automated
protective action. A successful local doctor report is not a security
certification.

## Reporting a vulnerability

When the repository is hosted on a platform with private security advisories, use
that private channel. Otherwise contact the current maintainers through a private
channel listed by the repository host before opening a public issue. Do not attach
credentials, restricted waveform data, raw capture objects, or exploitable
payloads to a public report.

Include affected commit, platform, minimal reproduction, impact, and whether the
issue can corrupt or suppress capture evidence. Maintainers should preserve the
report and affected immutable evidence, classify exposure, issue a corrective
release or rollback, and publish an incident record when disclosure is safe.

## Groundwork security controls

- unsafe Rust is forbidden;
- inputs and metadata headers have fixed size limits;
- queues and payloads are bounded;
- capture identities and objects use SHA-256;
- immutable writes refuse replacement;
- temporary and orphaned objects fail verification;
- strict TOML rejects unknown fields and real-provider enablement;
- paths inside the Git worktree are rejected for capture data;
- raw payloads are excluded from normal tracing;
- dependencies are locked and checked by `cargo deny`;
- CI requires no repository secret for pull-request validation.

These controls do not authenticate a provider, prove crash durability on every
filesystem, or validate seismological evidence. The
[R0/R1 threat and privacy model](THREAT_AND_PRIVACY_MODEL.md) records the current
trust boundaries, abuse cases, residual risks, and release-entry controls.
Component-specific provider, distribution, signing, client, scientific-model,
and operational threat models remain gated future work.

The opt-in Iteration 0 provider-audit probe is a separately bounded evidence
tool. Its plaintext public-data connection is unauthenticated, its header and
INFO inputs are size bounded, and opaque payloads are hashed in memory and
discarded. It is not approved for production ingestion or raw retention. The
production network boundary remains blocked on the threat model, trusted
transport, provider terms, and SEC-001 fuzz evidence.

The separately registered inventory-only probe uses the same unauthenticated
transport limitation but is constrained to one INFO request. It rejects
oversized or malformed framing before retaining structured inventory, discards
the original INFO JSON, sends no data-phase command, and is covered by a local
loopback mock. Those controls do not authenticate the provider or authorize
production ingestion.

The version-2 GeoNet/GEOFON metadata comparison uses a separate authenticated
HTTPS boundary accepted in ADR-0008. It performs direct platform-root Rustls
TLS 1.2/1.3 with hostname verification and HTTP/1.1-only ALPN, attempts only the
first resolved address once, and has no proxy, credential, cookie, redirect,
retry, decompression, pooling, reuse, key logging, or plaintext fallback. A
generated-CA loopback suite covers a valid exchange plus wrong-host, expired,
not-yet-valid, untrusted, and plaintext failures. Resolver/connect/deadline and
HTTP policy faults are deterministic and network-free. This is an opt-in
two-request metadata audit in `xtask`, not a daemon adapter or production trust
boundary; platform-root and revocation behavior remains operating-system
specific as documented in ADR-0008.

The audit framing/INFO parser, FDSN station channel-text parser, narrow HTTP/1.1
response parser, and both existing format-1 capture readers now share their
production byte boundaries with unit tests, a deterministic cross-platform
smoke runner, and pinned cargo-fuzz AddressSanitizer targets. All five current
listed parser sub-scopes have passing local sanitizer evidence.
The strict `eew.raw-capture.activation/1` reader is a sixth separately registered
untrusted-input boundary with unit tests, six reviewed corpus seeds, 1,098
deterministic smoke cases, and a pinned 100,000-run hosted AddressSanitizer job.
Hosted run `33186024171` executed zero steps under account billing/spending-limit
refusal and supplied no evidence. Exact public PR #136 now supplies one owned
local Windows AddressSanitizer campaign: 100,000 units at `max_len=262656`, no
crash, timeout, or sanitizer finding, and 469 MiB observed peak RSS.
The bounded compressed format-2 chunk/manifest/version-dispatch reader is a
seventh boundary with exact pre-allocation limits, one-member/no-trailing zlib
enforcement, canonical JSON and content-address checks, seven reviewed synthetic
seeds, and 1,265 deterministic smoke cases. Hosted run `33193801415` scheduled
its AddressSanitizer target but executed zero steps. Exact public PR #136 now
supplies one owned local Windows AddressSanitizer campaign for the current
10-seed target: 100,000 units at `max_len=524288`, no crash, timeout, or
sanitizer finding, and 349 MiB observed peak RSS. Format 2 adds no application
or provider selection and is not registered-live authority.
The activation-bound RT0 control/result/revocation/deletion/tombstone byte
readers, including embedded metrics validation, are an eighth boundary with a
256-KiB pre-deserialization limit,
canonical JSON, strict lifecycle/hash/root/name/metric relations, nine reviewed
synthetic seeds, and 1,303 deterministic smoke cases. Hosted run `33203579153`
scheduled its AddressSanitizer target but executed zero steps. Exact public PR
#136 now supplies one owned local Windows AddressSanitizer campaign for the
current 16-seed RT0 control/reference-host target: 100,000 units at
`max_len=262146`, no crash, timeout, or sanitizer finding, and 209 MiB observed
peak RSS. The writer owns only output and retention handles and
the ADR-0067 boundary itself contains no deletion executor, raw/ledger
mutation, application selection, or provider construction.
ADR-0068 adds a separate exact-object destructive capability and local attempt
owner rather than widening the immutable storage writer. The deletion trait
object exposes no raw write method, accepts only one validated name/length/hash,
rejects symlink/nonregular and detectable Unix hard-link topology, compares
opened-file/path identity, verifies exact bytes before removal, observes
absence, stops after the first missing/failure, re-inventories after mutation,
and requires durable intent plus tombstone read-back. Portable path APIs do not
prove administrator-resistant race freedom; Windows hard-link detection,
filesystem/ACL/durability qualification, real abrupt-exit recovery, and secure
erasure remain explicitly unclaimed. No application constructs the capability.
ADR-0069 adds a durable incremental format-2 owner without widening the
application/provider boundary. Exact provisional frame bytes are appended,
flushed/synced, identity-checked, and range-read back; final chunk/manifest and
exact staging removal are verified; and one chained no-clobber owner commit is
read back before acquisition commits return. Exact inventory name/kind/length
comparison detects same-size substitution. Any incomplete, corrupt, foreign,
or ambiguous state is inspect-only `recovery_required`; the reader never
repairs or deletes it. The shared `capture_v2` target has 10 reviewed files and
1,878 deterministic cases. Hosted run `33219029894` executed zero steps, but
the exact current target has the PR #136 bounded owned Windows sanitizer result
described above. The nested filesystem source may contain a
local path, so any future application must log only the bounded top-level
category/operation. No application or provider constructs this owner.
ADR-0070 adds three 64-KiB-bounded path-free reference-host/clock/observation
readers to the existing `rt0_control` untrusted boundary. Canonical artifacts
deny unknown fields and retain hashes while excluding paths, machine/user names,
ACL and mount text, provider bytes, credentials, and free-form probe errors.
The deterministic assessment preserves typed host/storage/ACL/capacity/clock/
sequence/sleep no-go reasons; only a reason-free sequence of at least two
observations creates a token, and pre-contact authority now requires that token
plus exact activation/runtime/control/root/freshness binding. The target has 12
reviewed files and 2,076 deterministic cases. Hosted run `33281373395`
executed zero steps, but the exact current 16-seed shared target has the PR #136
bounded owned Windows sanitizer result described above. No platform probe or
actual host profile exists, and no application or provider consumes the token.
ADR-0071 adds a separate Windows-only platform collector and the ninth strict
untrusted artifact boundary, `eew.rt0-reference-host-probe-result/1`. The
collector requires clean exact source, four distinct non-repository roots, new
disjoint protected/internal outputs, a 20-second platform deadline, concurrent
1-MiB stdout/stderr limits, create-new/read-back evidence writes, and no
provider constructor. Exact paths, SIDs, ACL descriptors/rules, and raw clock
output remain only in a hash-bound protected artifact outside every repository;
ordinary failure diagnostics contain only bounded categories or an exit code
plus stderr hash. The redacted 512-KiB-bounded reader revalidates exact source,
executable, script, nested profile/observation hashes, two-point sequence,
assessment, disposition, and conservative claim boundary. The shared target now
has 13 reviewed files and 2,347 deterministic cases; hosted run `33284769441`
executed zero steps. Its readers remain in the exact current 16-seed shared
target with the PR #136 bounded owned Windows sanitizer result. The retained
actual-host result is no-go for typed probe/filesystem/ACL/clock-monitor
reasons and prepared no authority. Its point facts do not prove administrator-
resistant ACLs, crash durability, backup/sync exclusion, clock accuracy, or
recovery.
ADR-0072 adds three more bounded path-free untrusted artifacts for a verify-only
Windows remediation registration, observation, and result. They bind the exact
immutable no-go, unchanged clock thresholds, target verifier, protected
remediation/rollback and sync/backup/ACL/clock policies, one external change
record, and exactly two unique observations. Incomplete inventory cannot assert
exclusion; unsafe ACL relationships and stale unavailable-clock values fail
closed. Even all-pass evidence can authorize only a fresh probe. Mutation, new
network/provider contact, prepared host authority, host qualification, and
stronger claims are structurally rejected. The shared target now has 16 files
and 3,160 deterministic cases; hosted run `33288168301` executed zero steps and
supplied no hosted sanitizer evidence. The exact current shared target has the
PR #136 bounded owned Windows sanitizer result. The platform verifier and
protected policies do not yet exist. The corrected directory handle uses
`GENERIC_WRITE` for the documented flush point check, but does not prove crash
durability.
ADR-0073 adds the strict 1-MiB canonical protected Windows-verifier input and a
separate deterministic finite-smoke target. The input embeds separately
hashable remediation/rollback plans, sync/backup/ACL/clock policies, one change
record, and two pre-existing clock samples; automatic mutation and new network/
provider contact are rejected. The Windows verifier requires an exact clean
source/tree/executable/script identity, native Cloud Files enumeration, and a
20-second/1-MiB-bounded fixed local indexing/ACL/directory-point collector. It
writes at most 4 MiB of create-new/read-back private evidence outside every
repository and revalidates only the path-free ADR-0072 result internally.
Sensitive paths, SIDs, ACL rules, inventories, plans, records, and samples do
not enter the redacted result or ordinary diagnostics. The separate target has
three reviewed files and 133 deterministic cases; hosted run `33292269907`
executed zero steps and supplies no sanitizer evidence. No real protected
policy, host change, verification result, or fresh probe exists. Cloud Files
enumeration cannot prove absence of unregistered sync tools; owner backup
inventory cannot prove absence of arbitrary copying; exact ACL and directory
flush remain point observations; and global SEC-001 stays open.
Exact public PR #138 subsequently moves the unchanged production private-input
decoder behind a shared `xtask` library wrapper used by the CLI, deterministic
smoke, and cargo-fuzz target. The registered `max_len=1048577` reaches both the
strict 1-MiB ceiling and its one-byte overbound refusal. On the exact reviewed
source, the three-seed verifier campaign completed 100,000 owned Windows
AddressSanitizer units with zero crash, timeout, sanitizer finding, or artifact;
the refactored 17-seed RT0-control regression completed another 100,000 units
with the same zero-finding disposition. Hosted run `33300448873` created 17
zero-step jobs and supplies no hosted evidence. This closes only those bounded
local exact-source gaps; it does not prove defect absence or close global
SEC-001.
Exact public PR #139 registers the existing strict 64-KiB application-
configuration parser in the hosted and clean-tree Windows sanitizer runners at
`max_len=65537`. Its unchanged seven-seed corpus completed 100,000 owned
Windows AddressSanitizer units with zero crash, timeout, sanitizer finding, or
failure artifact file. Hosted run `33302666539` created 18 runner-ID-0 jobs with
empty step lists and supplies no hosted evidence. This closes only that bounded
local exact-source gap; it does not prove defect absence, authorize a provider,
or close global SEC-001.
Exact public PR #140 registers the existing acquisition-exposure and versioned
capture-run-ledger production decoders in the hosted and clean-tree Windows
sanitizer runners at `max_len=66048`. The bound contains the 64-KiB production
object ceiling plus 512 bytes of bounded harness framing, and compact reviewed
directives reach the maximum-plus-one refusal. The unchanged eight- and 12-file
corpora each completed 100,000 owned Windows AddressSanitizer units with zero
crash, timeout, sanitizer finding, or failure artifact file. Hosted run
`33304147538` created 20 runner-ID-0 jobs with empty step lists and supplies no
hosted evidence. This closes only those bounded local exact-source gaps; it
does not prove defect absence, authorize a provider, establish exposure or
durability, or close global SEC-001.
Exact public PR #141 registers the existing StationXML admission target in the
hosted and clean-tree Windows sanitizer runners at `max_len=16777217`, the
active 16-MiB production-default document ceiling plus one refusal byte. One
30-byte exact-only compact seed reaches that boundary through fallible
allocation. The seven-file corpus completed 100,000 owned Windows
AddressSanitizer units with zero crash, timeout, sanitizer finding, or failure
artifact file. Hosted run `33305772387` created 21 runner-ID-0 jobs with empty
step lists and supplies no hosted evidence. This closes only that bounded local
default-production exact-source gap; it does not cover the separately
configurable 64-MiB compiled hard maximum, prove defect absence, authorize
metadata or provider access, or close global SEC-001.
Exact public PR #142 registers the current context-manifest, pinned source-
inventory, and bundled quantized-package policy boundaries in the hosted
and clean-tree Windows sanitizer runners at `max_len=65537`, `16385`, and
`2097153` respectively. Exact-only fallible compact seeds reach each registered
policy maximum plus one. Every target completed 100,000 owned Windows
AddressSanitizer units with zero crash, timeout, sanitizer finding, or failure
artifact file. Hosted run `33319917652` created 24 runner-ID-0 jobs with empty
step lists and supplies no hosted evidence. This closes only those bounded
local current-policy exact-source gaps; it does not cover source-inventory's
128-KiB or quantized-package's 16-MiB compiled maximum, prove defect absence or
cartographic correctness, authorize a provider, or close global SEC-001.
Exact public PR #143 reruns both source-changed format-1 capture readers on the
current implementation. The envelope target binds its 22-byte prefix, 64-KiB
header maximum, 16-MiB payload maximum, and one refusal byte at
`max_len=16842775`; one exact-only compact seed fallibly reaches the payload-
maximum-plus-one refusal. The manifest target retains `max_len=262144` and its
compact 65,537-byte manifest-object refusal. Both targets completed 100,000
owned Windows AddressSanitizer units with zero crash, timeout, sanitizer
finding, or failure artifact file. Hosted run `33322050983` created 24 runner-
ID-0 jobs with empty step lists and supplies no hosted evidence. Exact artifact
identity confirms the three frozen provider-side target campaign lineages;
this closes only the current-implementation identity gap and does not prove
defect absence, durability, provider safety, or global SEC-001.
ADR-0074 adds one 1,024-byte-bounded canonical ordinary-log event reader to the
shared `rt0_control` boundary. Its nine-field allowlist denies unknown fields
and caller-supplied event text; closed schemas/enums, validated identity and
ordinal, activation ceilings, event/run budgets, terminal reserve, and exact
canonical bytes are rechecked. The shared target now has 17 reviewed files,
419 corpus bytes, and 3,327 deterministic cases. The added reader was not
present in PR #136's 16-seed sanitizer campaign, so that result is not inherited
by the new path. The exact merged 17-seed target has since completed 100,000
owned Windows AddressSanitizer units at `max_len=262146` with zero crash,
timeout, sanitizer finding, or artifact; 1,709 new units, 20,000 executions/s,
and 235 MiB peak RSS were observed. Hosted run `33298074985` executed zero
steps and supplies no sanitizer evidence.

The separately registered `eewd` adapter accepts only an already-open empty
regular file, retains no path, checks exact control/run/ordinal identity, writes
and flushes only canonical events, and permanently poisons itself on mismatch,
capacity, write, or flush failure. Its registration binds structured local-only
redaction, no automatic upload, and a retention ceiling no greater than 86,400
seconds, but remains configuration rather than host evidence. No actual file,
non-sync/ACL/exclusive-owner proof, expiry/deletion action, application wiring,
provider construction, or provider contact exists.

Exact public commit `8aae8ec17079e20a4b8684d55ddbb980e196dd1a`, merged
through PR #136 at `6e824b2294a525520236a92de26d6b3c0215cf86`, records
the three owned Windows campaigns described above. Its final helper executed
300,000 aggregate units and exited 0 after removing generated copied corpora.
Hosted run `33294872611` created 16 jobs with zero steps and supplies no hosted
evidence. This result is bounded generated-input evidence, not proof of defect
absence or an independent review.
This does not authenticate a provider, authorize external capture or provider
bytes to enter the production path, replace independent security review, or
close global SEC-001. Exact public PR #144 now binds the current StationXML,
source-inventory, and quantized-package policies, their maximum-plus-one
harness limits, and the separately compiled 64-MiB, 128-KiB, and 16-MiB maxima
in a strict canonical CI registry. Each larger maximum is dormant and
`not_run_no_inherited_verdict`; no larger-limit campaign or activation occurred.
This completes only the explicit disposition subcheck. Observed remote
campaigns, longer owned campaigns, a named triage owner, exact named independent
review preparation/execution, future parser boundaries, and any production
provider transport-authentication decision remain open.

Exact public PR #145 adds a strict canonical parser-security review scope and
requires the same 16 target/limit pairs in the fuzz manifest, hosted sanitizer
matrix, and clean-tree Windows runner. Exact public PR #146 extends that same
invariant with shared selected-caller limits for five audit callers, six compact
maximum-plus-one cases, and exact-source Windows AddressSanitizer campaigns for
`inventory_text` and `http_response`. The current scope binds parser/repository
source paths, the exact 199-file/43,785-case corpus, campaign-limit and selected-
caller relationships, production-limit sources, the PR #144 dormant-limit
registry, required human roles, eight review questions, and non-claims. One
exact local aggregate passes 1,756 Rust tests and all other gates; hosted run
`33353271479` executed zero steps and supplies no hosted evidence.

The mechanical review inventory and L1 selected-caller byte-limit gate pass,
but commissioning remains not ready. The triage owner and independent reviewer
are unassigned; no independence attestation, scope acceptance, review
execution, finding disposition, or review verdict exists. The compact cases do
not establish an exact inventory row-count or global-parser verdict, and no
verdict is inherited by a future or unselected caller. Observed remote/longer
campaigns, transport authentication, future parsers, global SEC-001, G04, and
activation remain open.

## Supported versions

Only the current main branch and the latest released groundwork revision, if any,
receive security fixes. No stable public API or warning-service support promise
exists yet. Format-1 readers must nevertheless be retained for compatibility.
