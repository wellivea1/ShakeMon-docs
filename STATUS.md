# Project status — 2026-09-01

This file is the current execution cursor. Historical commits, workflow runs,
experiments, and detailed evidence remain in Git history, ADRs, and canonical
reports; they are not repeated here.

```text
Software complete:          false
Operationally qualified:    false
Warning capability:         absent
Public alert distribution:  absent
Protective automation:      absent
```

## 1. Current repository state

```text
Public repository:  wellivea1/seismic-code
Public main:        51c3aa878aa29942c2a49e878f09b29d4565876b
Public tree:        d2efac7525c7e68965c280f1558c96804c7b73ac
Completion rows:    21 implemented / 25 partial / 50 not implemented
Current iteration:  Iteration 3; EXP-0018 product path partial; public reference contract next
```

Latest full local aggregate on the exact public tree:

```text
cargo xtask ci: pass
1,772 Rust tests
301 selected locked Python tests; 1 registered test deselected
23 immutable-v1 and 30 current-v2 libmseed differential cases
43,785 deterministic parser/fuzz cases over 199 corpus files
format, Clippy, docs, dependency policy, typing, workflow, and repository gates
platform: x86_64-pc-windows-msvc, Rust 1.97.0
```

Hosted execution resumed for the EXP-0015 source lineage. PR #165 run
33458363486 passed the Linux Rust-lint job, while other jobs exposed existing
cross-platform fixture assumptions: platform-sensitive locked Python audit
bytes, a Unix demo-journal hash difference, Windows absolute paths in RT0
synthetic fixtures, and two Unix timeouts. No EXP-0015 test failure was
observed. This is not a complete hosted aggregate pass; exact final-main local
`cargo xtask ci` remains the authoritative complete gate for this lineage.
PR #166 then merged under the repository's current policy while hosted run
33466947679 was still in progress. That run is not used for the EXP-0016
verdict; the complete exact-tree local gate above is the registered evidence.
PR #167 hosted run 33470793785 then failed nearly every job within one or two
seconds and exposed no failed-job log; several jobs remained queued. It did not
execute usable test evidence and is not used for the EXP-0017 source verdict.
PR #168 hosted run 33475491871 likewise marked all 24 jobs failed in six
seconds with zero executed steps. It is account-infrastructure refusal, not a
repository test result; the complete exact-tree local gate remains authoritative.
PR #169 hosted run 33479019750 repeated the same condition across all 24 jobs,
with zero executed steps. It supplies no repository test evidence.
PR #170 hosted run 33481794729 then completed as failed across 24 jobs with
zero defined or executed steps. It is the same account-infrastructure refusal,
not repository test evidence; the exact-tree complete local gate above is
authoritative.
PR #171 hosted run 33493085641 likewise did not start usable repository work.
Its check annotation explicitly attributes the failure to recent account
payment failure or the spending limit. The exact-tree local aggregate passed
and is the authoritative product-reachability evidence.

The user has standing authority for reviewed pushes and merges to the current
private public-source and internal repositories. This does not authorize public
release, repository visibility changes, export-boundary changes, provider-data
publication, or live provider contact outside an approved activation.

## 2. Product-reachable state

### Historical application

Available and user-testable:

- verified historical session opening and backend-owned replay;
- real waveform viewports, metadata, gaps, health, and provenance;
- native console Map, Products, Stations, and Lineage views;
- deterministic offline GIS context and private monitored sites;
- station detection and pick engineering products with unselected thresholds;
- a distinct qualified native-count vertical frame reaching unselected
  recursive STA/LTA candidates, without phase, event, physical-amplitude, or
  warning claims;
- reconnect, resnapshot, diagnostics, and accessibility foundations.

This is a historical research application, not an event or warning system.

### Raw acquisition foundation

Implemented under bounded component, fixture, and local-host evidence:

- schema-3 capture configuration and root topology;
- claim-aware capture and acquisition-exposure ledgers;
- ordered acquisition/session/sequence/resume ownership;
- downstream continuity generation and StationXML invalidation;
- unified shutdown, final diagnostics, and inspect-only restart classification;
- activation, result, revocation, deletion, tombstone, and ordinary-log formats;
- bounded format-2 ownership and strict compatibility readers;
- Windows host probe, remediation/verification contracts, and parser sanitizer
  infrastructure.

No RT0 provider run has occurred under the current system.

## 3. Live-testing readiness

| Level | Current state |
| --- | --- |
| H1 historical playback | Available for user testing |
| RT0 raw acquisition shadow | Software preparation advanced; commissioning remains no-go |
| RT1 live station detections/picks | Blocked by C1 and detector selection |
| RT2 live event/source shadow | Association, location, magnitude, and event authority absent |
| RT3 live impact/decision shadow | Ground motion, intensity, impact, and decision authority absent |
| RT4 local experimental alerts | Presentation seam only; no scientific decision input |

### Current RT0 blockers

1. Parser-security review commissioning is mechanically prepared but lacks:
   - a named triage owner;
   - a named independent reviewer;
   - independence attestation;
   - scope acceptance;
   - an executed review and verdict.
2. The actual Windows reference-host result remains no-go; remediation and a
   fresh passing verification have not been demonstrated.
3. No exact all-gates-pass activation instance binds the current provider,
   streams, binaries, configuration, host, clock, policies, owners, and output
   destinations.
4. No no-retention provider preflight or raw provider acquisition shadow has run.

Current canonical review inventory:

```text
evidence/reports/2026-08-30-parser-security-review-commissioning-inventory.md
```

Its verdict remains:

```text
mechanical inventory: pass
L1 caller limits:    pass
commissioning:        not_ready
independent review:   not_run
G04:                  no_go
aggregate activation: no_go
```

## 4. Scientific position

C1/DSP Gate A is closed by a terminal failed EXP-0013 result. EXP-0005 and
EXP-0008–0012 also remain terminal as registered: insufficient or failed. None
of these lineages may be retried,
threshold-weakened, shifted, interpolated, corrected after access, or
reinterpreted.

EXP-0012's exact-bound value-free planner passed, but its sole exporter emitted
no artifact: the registration required both streams to be velocity while the
preselected GSC HNZ stream is canonically typed acceleration. The result parent
remained empty and the evaluator did not run. This is terminal
`insufficient_evidence`, not a natural metric or C1 result.

ADR-0076 and EXP-0013 preregistered the distinct typed-unit successor. Public
PR #151 merged the GSC `M/S**2` acceleration and PASC `M/S` velocity
prerequisite. Its first exact-bound private attempt completed one new value-free
plan, then the sole exporter refused a valid contiguous partial edge window
before atomic serialization because its ownership helper incorrectly required
all grid slots. The result parent remained empty and the evaluator did not run.
No natural metric, plot, or human review exists; this is an invalid engineering
attempt, not a scientific or C1 verdict.

A public source-only audit also found that trailing partial edges could retain
filter state for the following window. No such bridge was emitted, inspected,
or used in a metric. Public PR #152 fixes both ownership cardinality and the
already-frozen visible-discontinuity reset semantics. Exact clean-tree local
`cargo xtask ci` passes on corrected main
`728c8dbbe87bdf8dd37d171458837b2c8fa930fb`, tree
`0c2ab3966f8f3aef252dda6b2601945d942fdf9f`. Stream, day, unit,
representation, band, threshold, split, metric, tolerance, sample floor,
review, schema, resource, and claim boundaries are unchanged.

The second bound attempt generated and validated one entirely fresh plan. A
PowerShell wrapper first stopped on Cargo's ordinary stderr before an exporter
binary start; that pre-exporter miss was retained separately and did not spend
the exporter invocation. The same bound exporter then started exactly once in
a different empty parent and stopped before serialization because deadline-
zero component assembly released packetized records' trailing windows before
later records could complete them. The parent remained empty and the evaluator
did not run. No natural metric, plot, or human review exists; the attempt is an
invalid pre-metric implementation result, and its plan, parent, and invocation
counts are now spent.

Public PR #153 changes only this bounded historical exporter to coverage-
watermark assembly followed by final flush. Causal filtering and genuine
partial-edge semantics remain unchanged, and no latency claim is added. A
synthetic regression now spans both a physical partial edge and a continuous
one-second window split across miniSEED records. Exact clean-tree local
`cargo xtask ci` passes on main
`490ed213c364d4c7b9fcc6f0271474895182a062`, tree
`588c29b3f16145496a085557a8fdc8f4cb5c9225`.

The third bound attempt used an entirely new plan and parent. The planner
completed, but the sole exporter stopped before serialization because four true
registered segment gaps fall inside one-second component windows. Coverage-
watermark assembly retained both sides, making each combined generic component
frame intentionally ineligible for continuous scalar processing. The parent
remained empty and the evaluator did not run. No natural metric, plot, or human
review exists; the attempt is an invalid pre-metric implementation result, and
its plan, parent, and invocation counts are spent.

Public PR #154 final-flushes and resets assembly at the existing exact
`records_are_continuous` boundary and at configured interval ends, so both
partial gap sides are emitted and filtered independently. It adds a true
within-window gap regression without changing any scientific boundary or
adding a latency claim. Exact clean-tree local `cargo xtask ci` passes on main
`0b60a6663021b94506b82f8adcad56f34cce3fa9`, tree
`f33710e2f1b8812eb5782d067aa9aff05642284c`.

The fourth bound attempt used a wholly new plan and parent. The planner and
exporter each completed exactly once, producing one complete atomic production
artifact within the registered cap. The evaluator then ran exactly once and
stopped before an aggregate result, diagnostic, metric, or human review because
its public reader required a bare string where the frozen Rust schema emits an
internally tagged `ComponentQualityReason` object. The sealed production,
parent, plan, and all three invocation counts are spent and nonreusable. No
scientific outcome exists.

Public PR #155 strictly validates every current tagged reason variant and
derives only its stable public tag for review-context counts. It rejects unknown
variants, unexpected fields, and invalid nested values without changing the
production schema or any scientific boundary. Exact committed-tree local
`cargo xtask ci` passes on main
`f94e8f57bf1ec076f1b3e7d20057986d6b095da0`, tree
`6732ca730c87c3d85f06de53c497f7bb8f900c18`.

The additive execution binding is:

```text
evidence/experiments/EXP-0013-typed-native-passband-execution-binding.json
evidence/experiments/EXP-0013-typed-native-passband-execution-binding-2.json
evidence/experiments/EXP-0013-typed-native-passband-execution-binding-3.json
evidence/experiments/EXP-0013-typed-native-passband-execution-binding-4.json
evidence/experiments/EXP-0013-typed-native-passband-execution-binding-5.json
```

The fifth additive binding retained the immutable registration and all prior
bindings, recorded the four invalid attempts and pre-exporter wrapper miss, and
bound the corrected evaluator tree. Its wholly fresh plan, exporter, and
evaluator each completed exactly once with network disabled. Both typed streams
exceeded the sample floor, selected best lag zero, and passed coefficient
tolerance, but both failed all six frozen numerical requirements. EXP-0013 is
terminal `complete_fail`; DSP Gate A and C1 fail. Physical review is
insufficient and cannot reverse the sufficient numerical failure. Same-lineage
retry, threshold revision, stream narrowing, detector tuning or selection,
protected comparison, latency, warning, and operational claims are prohibited.
Canonical evidence:

```text
evidence/reports/2026-08-31-exp0013-typed-native-passband-evaluation.md
evidence/reports/2026-08-31-exp0013-typed-native-passband-evaluation.json
```

The required public-only audit then reproduced no specific value-independent
defect in the registered miniSEED profiles, typed scalar normalization, causal
passband, production exporter, or independent evaluator boundaries. Public PR
#156 adds a 200-sample multi-frame big-endian miniSEED 2 Steim-2 profile; the
project decoder, locked ObsPy, and official libmseed recover the exact authored
samples. It also composes the existing dual-unit SciPy fixture through the real
Python metric boundary. All factorized contracts pass, but the audit did not
yet include one committed fixture running authored miniSEED and StationXML
through the Rust production artifact into the independent evaluator. It did
not explain or reopen EXP-0013; it proposed the factorized independent-
reference strategy accepted by ADR-0077. Canonical evidence:

```text
evidence/reports/2026-08-31-exp0013-public-contract-audit.md
evidence/reports/2026-08-31-exp0013-public-contract-audit.json
```

ADR-0077 accepts the proposed composition for a genuinely new future
successor. Raw miniSEED decode remains an independently challenged, exact-
profile engineering invariant. The downstream natural comparison begins at
production-admitted integer samples and times, independently parses exact
StationXML, and recomputes typed scalar and causal-filter outputs without using
production-derived expected values. This does not make the production decoder
an unchecked oracle: every admitted private profile must have project-authored
bytes and exact production/libmseed/secondary-decoder qualification, and an
unknown profile stops before amplitudes.

Public PR #157 completed the required composed fixture. A preregistration audit
then found that its 1,024-byte INT16 records did not match the cited 512-byte
official differential case. Because record framing is part of ADR-0077's exact
profile identity, public PR #158 corrected the authored records, added record
length to the strict artifact/evaluator contract, added a fail-closed framing
mutation, and passed the complete local gate before registration. Current main
is `98c3e2dfbc75485779182611e527796be187650d`, tree
`ff5da1c0393bf584101c410014557d879c08920e`. Its deterministic bundle binds
512-byte miniSEED 2 Steim-2 big-endian multi-frame and INT16 big-endian records,
production-admitted samples/times, exact StationXML, and the actual Rust
production artifact. Locked ObsPy/SciPy independently reproduce both typed
streams; identity controls pass, perturbation controls fail, and all mutation
boundaries fail closed. The fixture manifest SHA-256 is
`5863a577bdccb7a3f2ea05fa37b702c254451333525bf616b26aa568d9e43aa8`.
This is class-5/6 project-authored evidence only. Canonical evidence:

```text
evidence/reports/2026-08-31-adr0077-composed-public-fixture.md
evidence/reports/2026-08-31-adr0077-composed-public-fixture.json
```

Current scientific capabilities and gaps:

```text
bounded detector/picker implementations: present
real-data selected detector/thresholds:   absent
multi-station association:                absent
event lifecycle:                          absent
origin/location/magnitude:                absent
P/S arrival-field producer:               absent
ground-motion/intensity authority:        absent
site-impact authority:                    absent
scientific decision lifecycle:            absent
```

EXP-0014 is the genuinely new preregistered C1 strategy. Registration SHA-256
is `13f240c8d8a6e5046a3e3699c76643962b3350351115b2aa802f0f90ca555734`.
It freezes the two exact 512-byte profiles, immutable development inputs,
admitted-sample reference boundary, unchanged numerical limits, review
classes, caps, process counts, and strict nonreuse/stop rules.

Public PR #159 implements the strict header-only profile preflight and bound
value-free planner. PR #160 adds the one-decode production directory, separates
admitted integer reference inputs from candidate scalar/filter values, and adds
the independent exact-StationXML/SciPy evaluator. Before private access, an
audit found that the preregistered diagnostic and review-aid schema fields also
needed exact validation and that EXP-0014 diagnostics needed their registered
identity. PR #161 corrects only that schema binding. Final public main is
`97b09c30ebde972d751a861bbfdafd6f0d7f48f2`, tree
`05182d8b14560d2e006f8b397512bf972b950727`. Exact-tree local `cargo xtask ci`
passes 1,761 Rust tests, 288 selected Python tests, 23 official libmseed cases,
and 43,785 deterministic fuzz cases. Both hosted runs executed zero workflow
steps because of the account-level Actions refusal; no hosted code failure was
observed.

The exact additive execution binding is
`evidence/experiments/EXP-0014-qualified-admitted-sample-typed-reference-execution-binding.json`,
SHA-256 `c7f37c08134f3897f914619c454894f9d7206fa36e01d2fa8984efd36ded399c`,
23,142 bytes. It fixes the exact merged lineage, schemas, source/package hashes,
two profiles, immutable corpus/review inputs, fresh-parent progression, caps,
nonreuse rules, and one invocation each for preflight, planner, exporter, and
evaluator. No private path, header, hash, StationXML, amplitude, prior artifact,
or outcome was opened while the implementation or binding was prepared.

After the binding merged, one fresh outside-Git attempt ran the exact header-
only preflight once with network disabled. It reverified the immutable receipt
and ten selected waveform objects, inspected 197,683 record headers, and
matched zero records to either preregistered profile. Every record reported
`unqualified_profile_fields`. The registered stop rule therefore closes
EXP-0014, DSP Gate A, and C1 at `insufficient_evidence` before planner,
production exporter, sample decode, StationXML parse, evaluator, metric, plot,
or human review. The sole complete private artifact is 15,727 bytes; no private
path, payload, record hash, or reconstructive derivative enters Git. Canonical
evidence is
`evidence/reports/2026-08-31-exp0014-qualified-admitted-sample-evaluation.{md,json}`;
the JSON report SHA-256 is
`db478c91480c9117e9f6119c6455016b0a5ea6a599c146dec42d3d0eff419e57`.

ADR-0078 and EXP-0015 then froze an all-record, value-free header inventory.
Public PRs #162 and #163 implement its strict atomic census plus the complete
registered mutation/failure-hash gate; PRs #164 and #165 repair two unambiguous
pre-existing Unix compile gates without changing scientific behavior. Final
public main is `4123672f26d96595d101adfe49da4b9981ff3b3d`, tree
`da46eda76dcd3efdfc4766ac2f594b454dc8faab`. Exact-tree local `cargo xtask ci`
passes 1,761 Rust tests, 288 selected Python tests, 23 official-libmseed cases,
and 43,785 deterministic fuzz cases.

The first bound EXP-0015 invocation is invalid and spent: an unsupported
PowerShell directory-creation parameter left the requested parent absent, and
the binary refused that precondition before opening any selected object or
entering inventory logic. Internal PR #159 retained the failure and merged the
additive replacement binding before further access. The replacement wrapper
stopped on setup errors, created one fresh verified-empty outside-Git parent,
and invoked the unchanged offline command once.

That replacement inventory reverified all ten selected objects and assigned
all 197,683 record headers exactly once to six exact signatures: 65,787 GSC and
131,896 PASC records. There were zero failures, omissions, duplicate
assignments, sample-decoder invocations, StationXML reads, or catalog reads.
The 57,134-byte atomic artifact SHA-256 is
`92fde1196be9aad27e7a13cd10a45c026b082647360a90a12df895ddb6354c52`.
EXP-0015 passes and is terminal for profile discovery only; no profile is
qualified and DSP Gate A/C1 remain unevaluated and unsatisfied. Canonical
evidence is
`evidence/reports/2026-09-01-exp0015-observed-miniseed-header-profile-inventory.{md,json}`;
the JSON report SHA-256 is
`911a5485e0f7d91fa4d9a71b30e9f64ee4283e448e0a463041b07cd09dca5d14`.

The inventory exposed a format decision that cannot be hidden in fixture code:
197,663 records carry value 70 in Blockette 1001's reserved octet. The FDSN
SEED 2.4 manual permits the observed 89–96 microsecond corrections under its
0–99 user option, but assigns the following octet no semantics; the miniSEED 3
mapping likewise drops it. ADR-0079 therefore preserves 70 as exact opaque
legacy compatibility, never standards conformance or a scientific value.

EXP-0016 registration SHA-256
`4df1a28be6ee29e978d214488bb2d06a961fb75dc552de5ce21343b48c8ab5e0`
freezes all six signature IDs before implementation. Every one must receive
project-authored bytes and exact project/libmseed 3.5.4/ObsPy 1.5.0 sample/time
agreement. Positive cases also cover the observed sample-count, timing-quality,
and frame-count domain; fail-closed mutations bind the reserved byte without
giving it meaning. The campaign is public-only class-5 engineering evidence,
authorizes no private access, and cannot pass DSP Gate A or C1.

Public PR #166 implements and merges the immutable 30-case v2 corpus. Seven
project-authored records cover all six signatures and the complete registered
secondary domain. The project inspector, production decoder, libmseed 3.5.4,
and locked ObsPy 1.5.0 agree exactly on every required signature, sample array,
rate, and timestamp relation; all 13 registered mutation classes pass. Final
public main is `5fa67baa50722556def8cb7d8d2dda2d04eb9119`, tree
`d0df4b775de148658107ea0e1f688b3e71cd0fdb`. The 12,463-byte qualification
artifact SHA-256 is
`09c566191a9a4ba1c43f86031c217f5214b6112d4de14691ca2d3acb14a29609`.
EXP-0016 passes and is terminal for exact public raw-profile qualification only;
Gate A/C1 remain unevaluated and unsatisfied. Canonical evidence is
`evidence/reports/2026-09-01-exp0016-observed-miniseed-profile-public-qualification.{md,json}`;
the JSON report SHA-256 is
`4c007eb03d3d90676f1ff802bcb7a1f65123be979363bba1ac629537ad8f4b53`.

EXP-0017 is now preregistered as the distinct natural C1 successor. Its machine
registration SHA-256 is
`036c623dfbfcec54c08e061abf0d91327c70fc260f468216b8f01a356ec8bed2`.
It freezes all six qualified signatures and fresh EXP-0017 artifact identities
while preserving EXP-0014's two streams, five days, typed scalar convention,
causal passband, numerical thresholds, review criteria, resource caps, and
claim limits unchanged. Public PR #167, candidate
`3978c52b1d3f2b8d62d5359330f1b404f91132dd`, merged as
`55c3d45006c684bb9e855e8cb19bb5b47909903d`, tree
`e339de9f1fea4882f8b683ce56c8d3a52f64ea7a`. It implements fresh six-profile
header preflight and compact value-free plan identities. Public PR #168,
candidate `62b3a723c296f7f5757b3dd73bf9327ed736bc77`, then merged as
`909dce13093ef82366a4336e5036e8e8470d77f8`, tree
`b136f5a29b53b1385a4cfd6213c851df1d4b7d9c`. It completes the fresh split
production, admitted-integer, candidate-value, independent evaluation,
diagnostic, and review identities. The plan selects only exact interval-
intersecting records while the preflight and production header rewalks still
commit every immutable record. Production permits one full decode only after
the header topology agrees; evaluation decodes no private miniSEED and freezes
its independently reconstructed topology, StationXML scalar, and causal-filter
values before opening candidate values. Exact-tree `cargo xtask ci` passes
1,763 Rust and 299 selected locked Python tests plus every repository gate.

The additive execution binding is
`evidence/experiments/EXP-0017-observed-profile-qualified-admitted-sample-typed-reference-execution-binding.json`.
Its 26,249-byte SHA-256 is
`fa666196183c0a4f4e58e3568aa94ccd14ce71147e723177ca125c88e3c68bf3`.
It freezes the exact public tree, source/package/runtime hashes, four one-shot
commands, 16 MiB preflight/plan and 128 MiB total caps, fresh-parent sequence,
single production decode, zero evaluator raw decodes, and predecessor nonreuse.
It merged through internal PR #165 before private access. Attempt 1 then
reverified all 33 receipt objects, passed its 197,683-record preflight, created
the 2,134-row compact plan, and completed one atomic 76,618,941-byte production
export. The evaluator froze its independent StationXML/scalar/filter reference,
opened the manifest-bound candidate sidecar, and stopped at `EXP-0017 candidate
artifact summary hash disagrees` before metrics, a numerical verdict,
diagnostics, result output, or human review. Attempt 1 is invalid engineering
evidence—not a C1 result—and every invocation is spent. Its parent, artifacts,
in-memory state, and outcome are forbidden inputs. Machine evidence SHA-256 is
`94bd15be90d2e2715a102cea22172afc7dbe8a30a4e40329405882d1bb742441`.

Public-only diagnosis reproduced Python/Rust scientific-notation spelling
divergence. PR #169 repairs only the sidecar integrity check by hashing exact
manifest-bound serialized core bytes. It merged as
`04cfd2f523a6e741bd6ffa98218056a5a21979ce`, tree
`b009e00da67b922658b3df0fec762d9e91750b2b`; exact-tree `cargo xtask ci`
passes 1,763 Rust and 300 selected locked Python tests. No scientific boundary
changed. Additive binding 2 is
`evidence/experiments/EXP-0017-observed-profile-qualified-admitted-sample-typed-reference-execution-binding-2.json`,
SHA-256
`953ed7c233771f89cd24ea967eedadebce5214ca7fbd059b78a7d675ebb5d026`.
It merged through internal PR #166 before a wholly fresh attempt 2. That
attempt again passed receipt reverification, the 197,683-record preflight,
compact planning, and one atomic 76,618,941-byte production export. Its
evaluator passed the repaired serialized-summary boundary, froze the
independent reference, opened candidate values, and stopped at `EXP-0017
comparison failed: production passband basis changed` before any metric,
diagnostic, result, review, or scientific verdict. Attempt 2 is invalid and
spent. Machine evidence SHA-256 is
`2410bd8df02bdb6a20f015e45589162c51f0f4c2e73f0b770ff9bd94d2456cf8`.

Public-only diagnosis isolated an ambiguous global ObsPy response lookup at a
touching StationXML epoch boundary. PR #170 instead validates the response
attached to the exact channel epoch already selected by the enumerator and
adds a public adjacent-epoch regression. No scientific boundary changed. It
merged as `f7b15913a674905d06f6706557ba930fc0d7672a`, tree
`3fa3f1bb0cd048bc9478801c9ac4ad46cc7a3413`; exact-tree local
`cargo xtask ci` passes 1,763 Rust and 301 selected locked Python tests.
Additive binding 3 is
`evidence/experiments/EXP-0017-observed-profile-qualified-admitted-sample-typed-reference-execution-binding-3.json`,
SHA-256
`0968e868be47a87e2724b68cabdcfcf05cac2a2b032feeaf5989ccd416c45ccc`.
It merged through internal PR #167 before a wholly fresh attempt 3. Receipt,
preflight, compact planning, and production passed exactly. The evaluator
validated both sidecars, froze its independent reference, passed the repaired
epoch boundary, and reached both stream metrics plus an in-memory numerical
verdict. Required diagnostic generation then exceeded the 57,574,723 bytes
remaining under the immutable total artifact cap. Atomic cleanup left no
diagnostic directory or aggregate result; no metric, numerical verdict, or
human review is observable.

The cap enforcement worked as registered. The cap-violation stop rule kills
the attempt, and missing complete metric/review evidence closes EXP-0017, DSP
Gate A, and C1 at terminal `insufficient_evidence`. Canonical evidence is
`evidence/reports/2026-09-01-exp0017-observed-profile-qualified-admitted-sample-evaluation.{md,json}`;
JSON SHA-256 is
`cfc4435fda389a7814ab5d9fe53f6027e3de2f1936ac506abd5cf07b71d02b64`.
There is no same-lineage retry, cap increase, diagnostic-selection/encoding
change, detector selection, or EXP-0017 private-artifact reuse.

ADR-0080 now supersedes ADR-0076 only for future first-detector development and
selects a materially distinct qualified count-domain representation. Exact
six-profile admitted integers are cast to `float64` counts and processed by the
same native causal 0.5–20 Hz band without sensitivity division. Exact units,
sensitivity, response, epoch, gain, source ownership, and reset lineage remain
mandatory provenance and state boundaries. Both streams remain required; the
output makes no physical-amplitude or detector-performance claim.

EXP-0018 preregisters the product-reachable Rust frame, station adapter to the
existing recursive STA/LTA candidate with `ThresholdBasis::Unselected`,
independent SciPy reference, strict per-stream metrics, and a public worst-case
bounded 32-artifact review contract beneath the unchanged 128 MiB total cap.
ADR SHA-256 is
`b2b9c60d9b2b553369bc54ea38c7f6f9aea057727e4cffe42aeb2d5a8f91b754`;
review-criteria SHA-256 is
`4e19722cc35819528d8bbb3b75d6a1514eda0a7bf19ed261d79c4c42012258a9`;
machine-registration SHA-256 is
`ba15e7a1306cdc84acd135bdfa719c0b33eb527b2c0d1ad2086f75eb0f3df664`.
Registration itself authorizes no private access. The exact internal package
must merge before public implementation; public source, complete local gate,
public merge, and a separate exact execution binding must then precede one
fresh private sequence.

## 5. Immediate execution order

### Live-data lane

```text
L1. PASS — selected inventory_text/http_response caller limits and exact campaigns.
L2. Commission and execute the independent parser-security review.
L3. Apply approved reference-host remediation and rerun the existing verifier.
L4. Run the bounded no-retention preflight and freeze an exact activation.
L5. Execute one minimal RT0 raw acquisition shadow only after every gate passes.
```

The next gate is **L2**. It requires named human assignments that remain absent.
While those inputs are pending, perform only separately authorized L3 host work
and continue the preregistered scientific lane; do not add another parser-
review preparation layer.

### Scientific lane in parallel

```text
S1. PASS — retain EXP-0012 terminal evidence; ADR-0076/EXP-0013 preregistered.
S2a. PASS — EXP-0013 dual-unit public prerequisite merged and locally gated.
S2b. INVALID — first EXP-0013 attempt stopped before artifact or metric; PR #152
     repairs the public partial-edge ownership/state boundary and passes locally.
S2c. INVALID — second EXP-0013 attempt stopped before artifact or metric; PR
     #153 removes packet-boundary-dependent loss from the offline exporter.
S2d. INVALID — third EXP-0013 attempt stopped before artifact or metric; PR
     #154 resets assembly at exact true-gap and interval boundaries.
S2e. INVALID — fourth attempt produced one sealed artifact but the evaluator
     stopped before metrics on its public quality-reason schema reader; PR #155
     repairs the strict tagged-object reader and passes locally.
S2f. FAIL — the fifth-bound attempt completed, but both streams failed all six
     frozen numerical requirements; EXP-0013 is terminal and nonretriable.
S3. PASS — public-only audit reproduced no value-independent defect; PR #156
     strengthens decode and evaluator composition contracts and the report
     proposes a factorized independent-reference strategy.
S4a. PASS — ADR-0077 accepts profile-qualified decode plus an independently
      recomputed admitted-sample typed reference.
S4b. PASS — PRs #157/#158 compose exact-framing authored raw/metadata through
      the actual Rust artifact and independent evaluator; all invariants pass.
S4c. PASS — EXP-0014 preregisters the corrected public hashes, two exact
      profiles, admitted-sample reference, unchanged limits, and nonreuse rules.
S4d1. PASS — PR #159 implements and merges distinct header-only profile-
       preflight and bound value-free plan identities with cross-language
       agreement, semantic flag predicates, no-clobber output, and caps.
S4d2. PASS — PRs #160/#161 implement, gate, and merge distinct production,
       evaluation, diagnostic, and review identities over admitted integers.
S4e1. PASS — exact additive execution binding freezes final public main, all
       inputs, commands, caps, invocation counts, and nonreuse boundaries.
S4e2. INSUFFICIENT — the sole bound preflight inspected 197,683 headers and
       admitted zero exact profiles; every amplitude-bearing stage remained off.
S4f1. PASS — ADR-0078 accepts a separate value-free profile-discovery boundary;
       EXP-0015 preregisters the exact all-record header-only inventory.
S4f2. PASS — PRs #162/#163 implement, harden, and merge the distinct EXP-0015
       inventory; PRs #164/#165 restore exact-lineage Unix compilation.
S4f3. INVALID/PASS — the first invocation failed before inventory; the retained
       additive replacement binding merged before one fresh successful run.
S4f4. PASS — all 197,683 headers were assigned exactly once to six signatures
       with zero forbidden accesses or failures. This passes profile discovery
       only; no profile, Gate A, or C1 is qualified.
S4g1. PASS — ADR-0079 and EXP-0016 freeze all six exact signatures, classify
       reserved 70 as opaque legacy compatibility, and bind the three-decoder
       relations, secondary domain, mutations, caps, and claim limits.
S4g2. PASS — PR #166 implements, gates, and merges all six exact signatures,
       seven positive records, three-decoder relations, the complete secondary
       domain, and 13 mutations without private access. EXP-0016 is terminal.
S4g3. PASS — EXP-0017 preregisters the distinct natural C1 attempt with all six
       qualified signatures, unchanged science, fresh identities, and strict
       predecessor nonreuse before any new private amplitude access.
S4h1. PASS — PR #167 implements and locally gates fresh EXP-0017 six-profile
       preflight and compact value-free plan identities without private access.
S4h2. PASS — PR #168 implements, locally gates, and merges fresh split
       production, admitted/candidate, evaluation, diagnostic, and review
       identities over the compact commitments without framework churn.
S4h3. INVALID/REPAIRED — binding 1 merged; attempt 1 passed preflight, plan,
       and production but hit a cross-language float-text summary invariant
       before metrics or verdict. PR #169 fixes exact serialized-core hashing.
S4h4. INVALID/REPAIRED — binding 2 merged; attempt 2 passed preflight, plan,
       production, and the repaired summary boundary but hit an ambiguous
       StationXML epoch-response lookup before metrics or verdict. PR #170
       validates the exact enumerated channel response and passes locally.
S4h5. INSUFFICIENT — binding 3 merged; attempt 3 passed receipt, preflight,
       plan, production, both repaired evaluator boundaries, and reached metric
       computation. Required diagnostics exceeded the immutable artifact cap;
       atomic cleanup left no emitted result or review. EXP-0017 is terminal.
S4h6. PASS — ADR-0080 and EXP-0018 preregister a genuinely distinct qualified
       count-domain C1 strategy, both streams, all six profiles, unchanged band,
       complete metadata/reset lineage, strict metrics, and bounded review.
S4i1. PARTIAL — public PR #171 implements and locally gates the exact normalized
       profile identity, product-reachable Rust count frame, and narrow station
       adapter to unselected recursive STA/LTA candidates. The public cross-
       language fixture, plan, exporter/evaluator, diagnostic/review path, and
       worst-case artifact-cap proof remain before any execution binding or
       private access.
S5. Only after a new C1 path passes, select one transparent detector/P-picker
     baseline on the registered development exposure.
S6. Implement association, point-source location, magnitude state, and arrivals.
S7. Add ground motion, intensity, impact, decision, and live-shadow products.
```

### Historical UI lane

Continue user testing. Accept only concrete correctness, accessibility,
provenance, unavailable-state, and new-product integration work. Broad GIS,
map-format, speculative dashboard, and alert-visual work is not a current
priority.

## 6. Anti-churn controls

- Every PR names the exact gate, completion row, defect, or review finding it
  advances.
- One primary failure domain per PR; ordinary PRs remain reviewable.
- Routine implementation uses tests. ADRs require a durable decision;
  experiment records require a scientific comparison or protected/private
  access.
- Use one consolidated internal evidence update per material gate, not one per
  source commit or parser target.
- `STATUS.md` contains only current state, blockers, and next actions.
- `GOAL_PROMPT.md` contains only current execution instructions.
- Detailed SHAs, run IDs, and historical results belong in canonical evidence
  reports and Git history.
- After caller-limit resolution, commission the review rather than adding
  another preparation layer.
- Do not infer capability from test count, schema count, PR count, or document
  volume.

## 7. Claim and stop boundary

Provider contact remains disabled until one exact activation instance and every
applicable hard gate pass. An RT0 result would establish raw acquisition only,
not science or warning capability.

When a human or external input is missing, complete all parallel unblocked work,
record the precise input once, and leave a clean resumable checkpoint. EXP-0014
is terminal and cannot add, substitute, or relax a profile. EXP-0015 is also
terminal after passing only its registered header-discovery prerequisite. Its
six signatures are retained without sample values or private paths, and no
further same-lineage private invocation is authorized.

ADR-0079 and terminal EXP-0016 preserve reserved value 70 as opaque legacy
compatibility and qualify all six exact public raw profiles without a natural-
waveform claim. EXP-0017 now preregisters the distinct natural successor under
machine registration SHA-256
`036c623dfbfcec54c08e061abf0d91327c70fc260f468216b8f01a356ec8bed2`.
PR #167 has merged its fresh preflight and compact value-free plan identities.
PR #168 merged its fresh production, split admitted/candidate, independent
evaluation, diagnostic, and review identities. Attempts 1 and 2 under bindings
1 and 2 are invalid. PRs #169 and #170 merged the exact-byte summary and exact-
epoch response-selection repairs. Binding 3 then merged before attempt 3,
which closed terminal `insufficient_evidence` at the registered diagnostic cap.
Do not retry, enlarge the cap, change review/encoding, or open/reuse any
EXP-0017 or private EXP-0012, EXP-0013, or EXP-0014 amplitude-bearing artifact
or outcome. ADR-0080 and EXP-0018 freeze the genuinely distinct qualified
count-domain strategy. Public PR #171 merged the exact profile identity,
product-reachable count frame, and narrow unselected-recursive-STA/LTA station
seam. Implement and locally gate the remaining cross-language fixture, plan,
exporter, independent evaluator, bounded diagnostic/review path, and artifact-
cap proof without private access. A separate exact binding may merge only after
that complete public tree. Detector selection remains unauthorized.
