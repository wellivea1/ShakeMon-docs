# Iterative Implementation Plan

_Last reviewed: 2026-10-09 under maintainer direction and the [implementation consultation](../evidence/reports/2026-10-09-implementation-architecture-consultation.md). Workflow authority: [ADR-0081](../decisions/0081-proportionate-development-and-bounded-task-completion.md)._

## 1. Finishable tasks

Choose one usable deliverable from the current user request or STATUS. State
its acceptance checks, implement it, verify it, and deliver it. A completed
task can advance part of a release criterion without pretending that the entire
criterion is finished. Update the remaining work explicitly.

The completion matrix describes the full platform. Its incomplete verdict is
expected during development. Do not keep a task running until every row passes.
For an explicitly requested campaign, complete successive agreed deliverables
in dependency order; a missing external input is recorded once.

Do not widen a task into a new schema, verifier, framework, or scientific
strategy because a supporting tool failed. Fix the specific cause first.

## 2. Evidence proportional to the decision

| Level | Changes | Acceptance |
| --- | --- | --- |
| Routine engineering | Provider documentation, permitted retrieval, connections, metadata refresh, plumbing, UI, tooling | Focused checks/tests and a concise commit/PR description |
| Scientific input correctness | Decoder values, identity, epochs, units, timing, causal DSP, reset/continuity | Relevant differential/conformance and failure tests; inspect representative development records for the consumed path |
| Scientific evaluation | Detector selection, calibration, method/latency comparisons | Reproducible baselines, declared scope/metrics, continuous exposure, uncertainty/slices; freeze protected criteria before access |
| Deployment/qualification | External alert service, operational claims, protective action | Applicable independent review, prospective exposure, security, reliability, governance, and physical-device gates |

Engineering tests are evidence without a separate research registration.
Versioned run settings and results normally provide enough development lineage.
Scientific claims still require the evidence class and clocks in document 02.

Use focused package/consumer tests and relevant Clippy while editing. Run the
configured full aggregate once at integrated feature/milestone exit, before PR
readiness, merge or release, and after relevant cross-cutting changes. A draft
increment is not a new aggregate candidate. Repeat only for relevant changes or
failures. Documentation-only tasks use links, consistency, and diff checks.
Full-system completion, new sanitizer campaigns, and scientific replays are
not automatic checks for every edit.

## 3. Routine acquisition and the development profile

Provider documentation and public metadata discovery use ordinary bounded
tools. Keep a source reference and retrieval date where they support a decision.
Do not preregister URLs, consume one-shot authority, require a custom HTTP
executor, or open an ADR for a harmless response/format compatibility issue.
Respect authentication, access restrictions, provider limits, and data terms.

A development acquisition task uses a concise existing config/provider record:

- intended provider/network, endpoint, protocol, selectors, and allowed use;
- explicit short duration and record/byte/file/queue/retry limits;
- source/session/sequence identity and original payload integrity;
- sample time when decoded, receipt UTC, monotonic duration, and clock quality;
- gap, duplicate, reordering, reconnect/resume, stale-feed and loss dispositions;
- storage capacity, permitted local retention, credential/redaction behavior,
  and an operator stop path.

Apply the limits in code. Use bounded reconnect/backoff and repeated development
runs within the same authorized scope. A new endpoint, restricted network,
credential use, retention change, or redistribution needs its affected rights
and security check; a routine retry needs no research registration.

Correctly represent unknown clock offset/uncertainty. Raw bytes with unqualified
receipt UTC may support protocol debugging, but not trusted data age, one-way
latency, or a captured-latency claim. Sample timing and UTC/monotonic separation
remain strict. Invalid timing must be excluded from any dependent evaluation.

Definition of done for the first development acquisition integration:

1. The existing application/ingest/capture owners admit one configured source
   through an explicitly labeled development mode.
2. Focused tests cover malformed input, time/identity disagreement, overload,
   disconnect/reconnect, disk pressure, orderly stop, and honest loss reporting.
3. One permitted bounded smoke run can produce read-back-verifiable input and
   a compact summary of received/lost records, gaps, clocks, and shutdown.
4. No scientific accuracy, latency improvement, warning, or prospective
   qualification is inferred from that run.

Schema 4 now wires explicitly requested development provider capture through
the existing serial SeedLink loop, finite run guard and immutable capture owner.
The CLI and daemon require an enabled development profile; validation and doctor
do not contact a provider or consume its new run directory. A three-record
EPOS-France smoke run has read-back evidence in STATUS. The daemon now owns
bounded HTTPS refresh, durable metadata views, pin-before-queue normalization and
per-record diagnostic receipts. Versioned admission now accepts the observed
EPOS-France metadata conventions. The Steim correction has independent input
reference evidence; downstream count lineage and renewed replay remain in STATUS.
Failed metadata admission preserves raw capture. Reuse the existing owners;
do not bypass RT0, relabel real input as synthetic, or add a second capture framework.

The older G01–G11 activation, independently reviewed reference host, typed
revocation/deletion procedures, and frozen RT0 policies continue to govern
their named registered RT0 mode. They are not entry requirements for the new
ordinary development profile. Independent commissioning is deferred to
registered/deployment claims, not falsely marked complete. No documentation
change grants provider rights or authorizes host mutation.

## 4. Inspectable development science

Document 09 distinguishes development, calibration, and protected data.
A private pathname is not a split role. Use data already designated development
and permitted for the intended use; record unknown roles before scientific
access. Protect personal locations, credentials, and provider material from
publication and unauthorized retention.

Development permits inspection, plots, intermediate values, debugging, and
reuse. After a bug, preserve the prior result, fix it, add a focused regression,
and repeat in a fresh output location with version/configuration/input identity.
A plot budget, serializer, wrapper, or resource refusal is an engineering result,
not a requirement to invent a new scientific method.

Keep meaningful numerical acceptance criteria. A scientific failure must be
understood or bounded before promotion; do not obtain a pass by dropping bad
slices or fitting away time errors. Genuine changes of scientific convention
need a stated rationale and evidence.

Gate A is a repeatable development-readiness check for the exact representation
the detector consumes. It retains decoder/time/units/epoch, causal filtering,
reset, validity, and independent-reference checks. It does not require complete
physical ground-motion processing when the detector consumes qualified counts.
An engineer can diagnose real development waveforms before Gate A passes;
detector tuning and scientific interpretation require a validated input path.

Gate B and protected evaluation retain frozen candidates, splits, metrics,
tolerances, access records, and independent review where required. Old frozen
experiment outcomes remain unchanged; data already inspected for development
cannot later count as untouched holdout exposure. Running a named old
registration still means following its contract. Future development work does
not inherit its one-shot/private-execution protocol.

## 5. Stable scientific dependency map

| Iteration | Outcome | Exit gate |
| --- | --- | --- |
| 0 | Charter, architecture, license, initial provider/region | No unresolved assumption blocks the intended bounded development |
| 0.5 | Exact bounded transport capture | Reconstruct admitted records; report loss and failures |
| 1 | Canonical input ledger and replay | Equivalent replay with explicit clocks |
| 1.5 | Development corpus and later protected machinery | Reproducible inputs/rights/splits; protected controls before protected use |
| 2 | Acquisition and metadata | Bounded, identity-safe SeedLink/miniSEED/StationXML paths |
| 3 | Consumed causal representation and health | Gate A passes for one supported stream/processing class |
| 4 | Detection and P/S picking | Continuous development evaluation, then protected baseline selection |
| 5 | Incremental association | Multiple hypotheses, identity, split/merge, simultaneous-event tests |
| 6 | Regional point-source location | Source uncertainty and first historical event/source vertical slice |
| 7 | Evolving magnitude | Trajectories, saturation/clipping and growth scored |
| 8 | Source-based and direct shaking | Ground-motion/intensity and site-impact vertical slice |
| 9 | Large-event tracks | Finite-source/geodetic support where warranted |
| 10 | Product fusion and alert policy | Disagreement, site outcomes, separate event/action lifecycles |
| 11 | Signed distribution | Ordering, idempotency, expiry/cancel, reconnect and recovery |
| 12 | Background service and desktop client | UI-independent, accessible, stale-safe behavior |
| 13 | Reliability, security and packaging | Failure/recovery, review, supported platforms, SBOM and packaging |
| 14 | Prospective shadow | Frozen lineages and independently reviewable exposure |
| 15 | Region/sensor expansion | Repeat affected gates without inherited confidence |

These are promotion dependencies. Development implementation may consume
explicitly labelled authored, external-reference or unselected inputs. No
scientific claim may rely on an unvalidated upstream result. Retrospective
references and assumed availability do not establish causal system detection.
The first profile uses conventional seismic input and a transparent detector;
GNSS, DAS, broader response families, finite-source expansion, and speculative
GIS do not block that slice.

## 6. Near-term sequence

**Map + alert is the first product milestone. Station processing is its first engineering dependency.** Give precedence to work that makes a sensor observation usable for alerting or intensity estimation. Trace viewers and diagnostics are valuable when they expose a real eligibility, timing or coverage problem. The standing campaign retains all scientific, distribution and release criteria. [Operator parity and acceptance](../../guide/operator-parity.md) · [Regional runtime requirements](../decisions/0105-continuous-regional-runtime-and-review213.md)

1. Admit original records through the regional service. Preserve full channel identity, station epoch, response, component orientation, sample UTC and receipt boundary. Exercise discontinuities, stale and late packets, duplicates, clipping, process restart and loss on one route while the others continue. Verify which valid windows reach the detector or the ground-motion processor. Count and explain withheld windows.
2. Follow the two scientific paths from the same accepted inputs. Eligible counts may support detections, picks and a revising source. Supported calibrated components may produce PGA/PGV independently of association. Convert to intensity only on a named supported basis. Retain the model, units, footprint, age and uncertainty, and make each source revision and withdrawal visible on the map.
3. Exercise the personal map in one session. Follow the original inputs to a site assessment and a local decision. Match the card and field to the producing identity and revision through issue, update, cancellation, expiry, feed loss and reconnect. A connected service with no eligible station window or applicable policy must expose that limitation. A quiet card alone cannot pass the check. Join the applicable signed test-receiver evidence on its own clock. Keep unsupported estimates unavailable while local geography and unaffected stations remain usable.
4. Exercise Station explorer against the same samples and Network monitor against the same event, field and site revisions. Compare the two implementations on common event and catalog-unmatched or adjudicated quiet inputs. Scale, regional calibration, supported devices, accessibility, privacy, packaging and prospective qualification retain their own evidence requirements.

[STATUS](../STATUS.md) records the current blocker and next bounded action. [Integration plan](15-live-scientific-backend-console-integration-plan.md) names the owning producers and consumers.

Scientific/capture concurrency requires a truthful pending/committed/failed/unknown
persistence boundary and explicit crash-tail behavior. Reusing capture-tee code
unchanged does not establish a nonblocking scientific path. Preserve old durable
modes and receipts. Existing provider-run limits and activation rights remain;
implementing a new runtime grants no new network contact or longer run.

S2 proceeds as an independent selection lane: human labels, continuous exposure,
Gate B, frozen protected evaluation, challengers and calibration. It gates
promotion and qualified H2 claims, not labelled S3–S6 development integration.
Natural diagnostics require actual permitted coincident multi-station inputs;
authored fixtures cannot substitute for natural evidence.

Freeze lifecycle, ledger, audit, host and registration expansion except a
demonstrated defect or a consuming feature need. Do not substitute more review
preparation for unavailable reviewers. Reuse existing scientific kernels and
consumer provenance; add an intermediate schema or CLI only for an actual use.
Historical UI work serves concrete defects, accessibility and new product views;
it is not the default campaign while the regional live path remains incomplete.

## 7. Deployment gates stay strong

External alerting must retain signed revisions, ordering, expiry/cancellation,
reconnect recovery, stale-state rejection, UI-independent service behavior,
bounded overload, clock visibility, and explicit degradation. Test failure
modes at the actual distribution/device boundaries.

Independent scientific/security/operations review, appropriate prospective
exposure, accountability, rights, and release packaging apply before their
specified pilot/public/protective-action stages. A developer smoke run is not a
substitute. Registered RT0 qualification remains a separate optional evidence
campaign until its prerequisites actually pass.

## 8. Delivery record

For routine work, retain code/tests and the commit/PR description. For a
material scientific gate, retain one consolidated result/report and link it.
Update STATUS at feature/milestone delivery or a blocker change; update affected
completion rows when state, evidence or remaining work changes materially.
GOAL_PROMPT remains stable, without a cursor or chronology. Use one ADR for a
durable decision with alternatives, not for every implementation detail.
Batch publication around coherent feature milestones. Routine milestones do
not require a report; material scientific evaluations retain one consolidated
report. Keep the final campaign aggregate and evidence requirements intact.

A task is complete when its deliverable and relevant checks are complete.
A stage exits when its usable behavior, evidence, capability row, and claims
agree. Keep failures and limitations explicit without turning them into
indefinite task continuation.
