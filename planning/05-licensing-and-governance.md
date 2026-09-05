# Licensing, Governance, Release Stages, and Claim Control

_Last technical review: 2026-08-13._

This document is an engineering governance plan, not legal advice. Obtain qualified legal review before distributing a public alert service, integrating ambiguous dependencies, or implementing patented/possibly patented methods.

## 1. Adopted licensing strategy: GPL-3.0-only

ADR-0010 selects the GNU General Public License version 3 only, expressed as
`GPL-3.0-only`, for project-authored repository material unless a file says
otherwise. The accepted decision is not an invitation to reopen the former
Apache-clean-core versus integrated-copyleft choice during routine work.

This choice requires:

- the unmodified official GPLv3 text at root `LICENSE`;
- SPDX metadata in every project Cargo package and dependency-policy checks that
  fail if the expression disappears or changes;
- Corresponding Source and installation-information handling whenever GPLv3
  sections 4-6 apply to a conveyed source or binary release;
- inbound contributions under `GPL-3.0-only`, with contributors responsible for
  having submission rights and disclosing third-party material;
- retained notices and a release-grade dependency SBOM/notice review before
  public distribution; and
- explicit separate terms for models, weights, provider content, datasets,
  coefficients, standards text, and any file carrying another license.

The project selected GPL rather than AGPL. Running an unmodified or modified
server without conveying a copy does not by itself add AGPL-style network source
offer requirements. Ordinary GPL obligations still apply when a covered work is
conveyed. The project does not claim that process or API separation automatically
resolves derivative-work questions.

The clean-room implementation protocol below remains mandatory for incompatible
or uncertain implementations. GPL adoption does not authorize copying code under
an incompatible license, provider data retention, model-weight redistribution,
or patented scientific methods.

Alternatives rejected by ADR-0010 are Apache-2.0 for the project as a whole,
AGPL-3.0-only, and continued unlicensed distribution. A future license change
requires a superseding ADR, rights review, and permission from every copyright
holder whose contribution would be relicensed; existing GPL grants cannot be
silently revoked.

## 2. License and rights boundaries

Examples requiring version-specific review:

- historical GlobalQuake code: permissive historical source, but post-1.0 behavior is not open source;
- OpenEEW: permissive code/data components with separate data terms to verify;
- SeisComP and SED-EEW components: copyleft-family obligations vary by component/version;
- EEWD, PRESTo, TEAM, OpenQuake, NonLinLoc, and research repositories: verify exact license and dependencies;
- model architectures, pretrained weights, tokenizers/preprocessors, and calibration files: may have different terms;
- waveform data, StationXML, catalogs, GNSS, site models, Vs30, population data, and basemaps: provider-specific terms;
- papers and standards: permission to read/implement is not permission to copy figures, text, or code;
- scientific methods: may be covered by patents or licensed implementations even when described publicly.

Do not assume:

- a public GitHub repository permits unrestricted reuse;
- the license badge covers submodules, vendored code, model weights, or data;
- a paper grants a patent license;
- process separation automatically resolves GPL/AGPL obligations;
- an HTTP API is a legal safe harbor;
- public station data may be redistributed indefinitely;
- archived data terms authorize real-time capture or public relay;
- a model code license applies to its weights or training corpus.

## 3. Machine-readable provenance inventory

Maintain provenance for dependencies, models, coefficient packages, datasets,
providers, and generated packages used in reproducible results or distribution.
Reuse lockfiles, source manifests and parent-run references. A transient
development plot or ordinary documentation request does not need a separate
full inventory entry or review report. A reusable package record contains the
applicable fields below; genuinely inapplicable fields need no invented review:

```yaml
id: stable-project-id
name: human-readable name
kind: code | model | weights | dataset | provider | coefficient | standard | generated
version: exact release, commit, DOI, or data snapshot
source: canonical URL or provider identifier
retrieved_at: UTC timestamp
license_expression: SPDX expression or UNKNOWN
license_files: retained paths/hashes
copyright_holders: []
patent_or_fto_notes: ""
model_weight_terms: ""
data_terms: ""
redistribution_allowed: yes | no | conditional | unknown
attribution_required: ""
citation: ""
integration_mode: copied | linked | ffi | subprocess | api | reimplemented | reference-only
clean_room_record: path-or-null
region_and_instruments: ""
generated_method: ""
reviewer: ""
review_date: ""
known_limitations: []
```

Unknown is a blocking state for distribution, not an invitation to guess.

## 4. Clean-room implementation protocol

Use when a scientific method is described publicly but an available implementation is incompatible, unavailable, or legally uncertain.

1. Create a requirements document derived from standards, papers, equations, and public behavior—not source code.
2. Record every source and quotation boundary.
3. Keep incompatible source out of the implementation workspace where practical.
4. Have an implementer work from the clean requirements and independent tests.
5. Use independently generated fixtures and publicly documented formulas.
6. Have a separate reviewer compare behavior, provenance, and potential copying.
7. Retain the design log, test generation, and review record.
8. Complete patent/FTO review before public or commercial deployment where the method is material.

A clean-room process reduces copyright risk; it does not resolve patent risk.

## 5. Compliance automation

Adopt from the first release:

- SPDX identifiers in manifests and source headers where appropriate;
- REUSE-compatible license/copyright files or an equivalent auditable scheme;
- dependency license scanning with a reviewed allow/deny/exception list;
- SBOM generation in SPDX or CycloneDX format;
- model cards and dataset/provider datasheets;
- signed release artifacts and provenance attestations;
- pinned dependencies and reproducible or independently verifiable builds;
- secret scanning and credential rotation;
- release manifest containing code, model, coefficient, schema, and configuration hashes;
- retained notices and attribution bundle.

Automated scanning is evidence, not a legal conclusion.

## 6. Governance roles

At minimum define:

- **Maintainers:** code integration and release operation.
- **Scientific reviewers:** metric, model, coefficient, and regional-package approval.
- **Data/provenance owner:** provider terms, inventories, retention, and labels.
- **Security owner:** threat model, keys, incident response, and supply chain.
- **Operations owner:** live capture, shadow service, availability, and rollback.
- **Human-factors/accessibility reviewer:** alert wording, modality, and UI tests.
- **Independent reviewers:** external scientific and security review before public-candidate claims.

One person may fill several roles during research, but approvals and conflicts must be explicit.

Assign roles when the activity needs them. Routine development does not require
a roster of independent reviewers. Independent approvals apply at the specified
registered or deployment gate; they cannot be claimed from ordinary engineering.

## 7. Change control

### 7.1 Scientific changes

A candidate promotion or scientific claim about picker, association, source,
magnitude, ground motion, site model, fusion, or policy requires:

- model/coefficient/configuration version;
- registered before/after replay;
- all primary and protected slices;
- uncertainty/calibration results;
- data leakage review;
- rollback artifact;
- prospective candidate lineage when promoted to shadow.

Implementation and development fixes use appropriate focused/reference tests and
recorded development results under planning/03. Do not reopen protected data or
preregister every code correction. Preserve frozen outcomes and evaluate an
integrated candidate at its actual promotion boundary.

### 7.2 Policy changes

Alert-policy changes require:

- a declared cost class and affected users/actions;
- utility, precision/recall, calibration, lead-time, and churn comparisons;
- two-person approval in continuous shadow and later stages;
- no in-place post-event tuning of a frozen candidate.

### 7.3 Schema and protocol changes

Require:

- compatibility statement;
- old-reader/new-writer and new-reader/old-writer tests where supported;
- migration and expiry behavior;
- signed test vectors for signed/authenticated external formats;
- replay of previous alerts and cancellations when their semantics are affected.

Internal tooling changes do not acquire alert-distribution requirements merely
because they serialize data. Preserve readers for released formats.

## 8. Release stages

### R0 — Offline research

Allowed:

- historical and synthetic replay;
- algorithm experiments;
- unstable internal schemas;
- no public real-time alerts.

Required labeling:

- experimental research;
- not for safety decisions;
- results depend on stated evidence class.

### R1 — Live capture and internal shadow

Two scopes have different entry evidence under ADR-0081:

- **Development acquisition:** legally permitted bounded internal capture and
  debugging under planning/03. Requires correct identity/clocks, parser and
  failure checks, finite limits, integrity, loss accounting, permitted storage,
  and a stop path. A concise provider/configuration record is sufficient process
  documentation. No independent commissioning, complete scientific decision
  ledger, monthly scorecard, or new activation ADR is required for this scope.
- **Registered live shadow:** frozen candidate operation with the complete
  applicable ledger/capture integrity, independent/operations approvals required
  by its registration, monthly scorecards, incidents, explicit upstream versus
  internal downtime, and no reinterpretation of frozen outputs.

Neither scope permits a general public call to action. Operator/reference-client
test alerts require the relevant scientific and delivery gates. Existing RT0
registrations retain their activation and retention rules. The development
profile requires implementation before use; current binaries remain disabled.

### R2 — Closed pilot

Allowed:

- invited, trained participants;
- test notifications clearly distinguished from official alerts;
- limited operational integrations that cannot create hazardous action.

Required:

- participant consent and privacy controls;
- support/incident channel;
- signed messages, cancellation/expiry, health visibility;
- prospective scorecards and independent review plan;
- official alerts remain primary where available.

### R3 — Public experimental candidate

Prerequisites:

- relevant C-class gates in `02-evaluation-goals.md`;
- governance-approved rare-event rate limits and confidence bounds;
- minimum prospective exposure;
- independent scientific, security, operations, and accessibility review;
- stable signed protocol, failover, incident response, and public limitations;
- legal review of claims, data rights, patents/FTO, and operator responsibility.

Public availability is not equivalent to life-safety qualification.

### R4 — Public experimental service

Possible only after R3 approval.

Required:

- conspicuous experimental/source labeling;
- no official-authority implication;
- official native alerts recommended as primary where available;
- current system health and data age;
- public performance/incident reports;
- configurable alert profiles with conservative defaults;
- rapid rollback and key-revocation capability.

### R5 — Automated protective action

A separate engineering and legal program, not a normal client feature.

Require:

- site-specific hazard and equipment analysis;
- redundant independent alert paths;
- deterministic local controller and fail-safe state;
- bounded actuation cost and recovery;
- formal commissioning with the controlled system;
- operator ownership and liability allocation;
- no dependency on the consumer UI;
- much stronger false-actuation and missed-actuation evidence than human notification.

## 9. Prospective evaluation governance

Use frozen candidate **lineages**, not one permanently frozen system.

- Freeze version, models, coefficients, policy, and evaluation before exposure begins.
- Run successors side by side; never rewrite the evaluated candidate.
- Attribute exposure and outcomes to the exact lineage.
- Record all emitted, suppressed, cancelled, expired, and failed decisions.
- Publish negative cases and downtime.
- Prevent maintainers from repeatedly peeking at the final holdout without creating a new evaluation lineage.
- Separate prospective evidence from retrospective explanation.

## 10. Threat model baseline

### 10.1 Upstream integrity

Risks:

- spoofed or compromised provider;
- malformed payloads;
- replayed old waveform data;
- wrong metadata or station coordinates;
- correlated provider failure.

Controls:

- transport provenance and session identity;
- parser sandboxing/fuzzing;
- time and sequence consistency;
- provider-specific trust/health scores;
- physical arrival-pattern consistency;
- corroboration across genuinely independent providers where available;
- no rule that assumes “multi-provider” when all streams share one upstream path.

Public SeedLink is not uniformly authenticated end to end; assess each provider and transport rather than stating one universal property.

### 10.2 Distribution integrity

Require:

- signed products/alerts;
- key IDs, rotation, revocation, and compromise playbook;
- expiry and anti-replay;
- idempotent revisions;
- client trust-store update path;
- offline/stale state that fails visibly.

### 10.3 Denial of service and overload

Require:

- bounded queues and memory;
- input rate limits without suppressing trusted active-event evidence;
- priority shedding;
- provider isolation;
- capture/science/gateway failure containment;
- explicit stale and degraded states.

### 10.4 Supply chain

Treat model weights, coefficients, data snapshots, and build scripts as code-equivalent artifacts. Require hashes, signatures/provenance, review, and rollback.

### 10.5 Configuration and insider risk

Require signed deployment bundles, audit trail, least privilege, and two-person approval for public policy, signing, and model/configuration promotion.

### 10.6 Client and local automation

Clients reject unsigned, expired, replayed, semantically unsupported, or clock-invalid messages. Local automation is authenticated, rate-limited, logged, and disabled by default.

## 11. Privacy and human factors

### 11.1 Location privacy

The server should not require continuous precise user location merely to deliver an area feed. Prefer:

- broad regional subscriptions;
- local site-policy calculation on the client;
- coarse or hashed telemetry where analytics are needed;
- opt-in diagnostics with retention limits;
- no sale or unrelated reuse of alert/location data.

### 11.2 Community sensors

Low-cost or phone-based contributors require:

- consent and deletion policy;
- location and device-identity minimization;
- abuse/spoof resistance;
- class-level reliability rather than public exposure of a household;
- explicit data and redistribution terms.

### 11.3 Alert design

Test:

- comprehension under time pressure;
- differentiation from official warnings and routine notifications;
- hearing, vision, motor, cognitive, and language accessibility;
- alarm fatigue and repeated revisions;
- cancellation and “shaking may already have begun” wording;
- countdown uncertainty;
- behavior when no advance warning is possible.

## 12. Unsupported claims until evidence and review permit them

Do not state:

- “life-safety grade”;
- “certified” or “qualified” without naming the authority and scope;
- “equivalent to ShakeAlert/JMA” based on selected events or component latency;
- “predicts earthquakes” when it detects a rupture already in progress;
- “zero false alerts” from finite exposure;
- “global accuracy” from one region;
- “X ms latency” while excluding provider packetization, transport, association, policy, or delivery;
- “independent sensors” for correlated DAS channels or colocated streams;
- “deterministic” without specifying platform, canonical trace, and tolerance policy;
- “open data” when the provider permits access but not redistribution;
- “more accurate” without a registered paired benchmark and uncertainty.

## 13. User-facing minimums for live stages

Display or expose:

- source: official, partner, project experimental, or local simulation;
- data age and connection state;
- event/product revision and lifecycle;
- uncertainty and track disagreement;
- predicted versus observed shaking;
- alert action, threshold, probability, and expiry;
- cancellation/downgrade state;
- degraded mode and missing scientific tracks;
- near-source/no-warning limitation;
- link or identifier for the public incident/performance record after the event.

A countdown is an estimate with uncertainty, not a stopwatch to guaranteed shaking.

## 14. Incident response

Define severity classes for:

- false event declaration;
- missed consequential event;
- materially wrong location/magnitude/ground-motion product;
- late or failed distribution;
- signing-key or supply-chain compromise;
- provider/capture data loss;
- privacy breach;
- unsafe automation behavior.

For each class define:

- detection and paging;
- immediate containment;
- alert cancellation or key revocation;
- evidence preservation;
- public/internal communication;
- rollback;
- post-incident report and action tracking;
- whether prospective exposure for the candidate remains valid.

## 15. Project framing

The target is not a prettier earthquake monitor. It is a reproducible scientific and operational platform whose claims can be independently tested against:

- causal detection and pick performance;
- event association;
- source and magnitude trajectories;
- predicted and observed ground motion;
- site warning opportunity and actual lead time;
- false, missed, duplicate, and cancelled alerts;
- distribution and client latency;
- availability, recovery, and security;
- deterministic replay;
- prospective generalization;
- legal, provenance, privacy, and governance constraints.
