# ADR-0004 - Initial users, operator role, and release boundary

- Status: accepted
- Date: 2026-08-12
- Decision owners: project maintainers
- Related iteration/gates/risks: Iteration 0; R13, R14, R17, R18; release stages R0-R5
- Supersedes: none

## Context

The planning contracts require an initial user, operator, deployment mode, and
claim boundary before provider selection or scientific implementation. These
choices affect privacy, reliability, alert policy, UI language, incident duties,
and the evidence required to advance a release.

The repository currently implements only synthetic opaque-byte capture,
verification, local health diagnostics, and an audit-only provider probe. It has
no waveform ingestion, earthquake detector, scientific product, alert policy,
distribution service, or user interface. Provider rights, first region,
licensing strategy, threat/privacy model, operator entity, funding, prospective
evidence, and independent review remain unresolved.

The continuous software-completion objective asks the project to implement the
full application over time. It does not override the canonical release stages or
authorize public alerts. We resolve that tension by separating software feature
completion from permission to activate a release stage.

## Decision drivers

- Scientific effect: early users must understand evidence classes and preserve
  negative results rather than treat a working demo as validation.
- Critical-path latency: the initial deployment must permit realistic
  instrumentation without committing to a distributed topology.
- Reliability/failure containment: an unattended or publicly relied-on service
  needs an accountable operator, support, incident response, and availability
  evidence that do not yet exist.
- Determinism/replay: initial users must be able to inspect captures, replays,
  configurations, and decision provenance.
- Licensing/data/patent/FTO: public distribution and live retention remain
  blocked until their separate evidence and decisions exist.
- Security/privacy: public users, saved locations, community sensors, signing
  keys, and telemetry would introduce trust and privacy obligations not needed
  for R0.
- Operational cost and staffing: no funded operator entity or on-call rotation
  exists.
- Migration/compatibility: the decision must allow a later closed pilot without
  representing R0 software as a pilot today.

## Options considered

### Option A - Project researchers and operators first

Use local, offline research instances at R0. Permit a later internal live-shadow
R1 only after its specific data, capture, ledger, security, and operational gates
pass. Defer invited participants and public users.

This is the narrowest audience capable of interpreting component, replay, and
negative evidence correctly. It permits software development without creating a
public reliance relationship.

### Option B - Trained invited testers first

A closed pilot would accelerate human-factors feedback, but R2 requires consent,
privacy controls, signed messages, cancellation/expiry, support, prospective
scorecards, and an independent-review plan. None exists.

### Option C - Public earthquake enthusiasts first

Public availability would create stale-alert, authority, privacy, support, and
misinterpretation risks before scientific and operational gates. Prominent
"experimental" text alone is not sufficient containment.

### Option D - Facilities or automation integrators first

Protective action is release stage R5 and requires site-specific commissioning,
redundancy, fail-safe control, liability allocation, and far stronger evidence.
It cannot be an initial consumer class.

### Option E - Regional network partners first

Partners could improve provider access and review, but no agreement, partner,
credential, or responsibility allocation exists. Partnership remains a useful
future path, not an available initial deployment.

### Option F - Leave the audience and operator unresolved

This would keep UI, privacy, policy, and reliability requirements ambiguous and
would allow software-completion language to drift into an unsupported public
claim.

## Decision

1. The initial users are **project researchers and research operators** who can
   inspect evidence classes, failures, provenance, and unsupported claims.
2. At R0, the operator is the **owner of each local research instance**. That
   role is responsible only for its local files, configuration, tests, and audit
   records. It is not a public alert operator or life-safety authority.
3. The active deployment mode remains **R0 offline research**. Synthetic and
   legally obtained historical evidence may be processed locally. Provider
   connections remain disabled by default.
4. R1 live capture and internal shadow processing may be activated only through
   a later accepted decision after the selected provider/region rights,
   threat/privacy model, immutable capture, canonical ledger, loss accounting,
   incident records, and relevant engineering gates exist. R1 outputs remain
   internal experimental test products with no public call to action.
5. R2 invited pilots, R3 public candidates, R4 public experimental service, and
   R5 protective action are not authorized. Each requires its canonical entry
   evidence and a separate activation decision. R5 is a separate engineering and
   legal program, never a normal consumer-UI feature.
6. Every operator- or user-facing surface must show the active release stage and
   whether evidence is synthetic, replayed, live-shadow, official, or
   experimental. Stale or expired products must not appear current.
7. Until R2 is separately authorized, the project does not collect central user
   locations, community-sensor identities, behavioral analytics, or user alert
   telemetry. Local test paths and synthetic saved-location fixtures are allowed
   only when they do not imply a public service.
8. No output may claim parity with an official warning system, suitability for
   safety decisions, operational availability, or a warning capability that has
   not passed its registered gates. Official native alerts remain primary where
   available.
9. A software-complete implementation may contain disabled R1-R5 capabilities
   and the tooling needed to evaluate them. Software completion alone does not
   activate those stages or establish operational qualification.
10. This ADR does not choose the first region, provider, license, public operator
    entity, funding model, acceptable alert rates, retention period, or signing
    key owner.

## Consequences

### Positive

- Product language, privacy scope, and default connectivity now have a concrete
  audience and deployment context.
- Development can continue through complete vertical slices without implying
  permission for public alerts.
- The eventual background service and UI have an explicit stage-labeling and
  evidence-labeling contract.
- Public operator responsibility remains visible instead of being assigned to
  an open-source repository by implication.

### Negative

- Public notification and external pilot feedback are unavailable during R0.
- Some user-interface and delivery behavior can be tested only with synthetic or
  replayed fixtures until later stages.
- A separate accountable operator decision is still required before any external
  pilot feed.

### Unknown/residual risk

- The sustainable operator/funding model remains unknown.
- R0 users can still misuse experimental output outside the project; labeling
  reduces but cannot eliminate that risk.
- Future privacy and human-factors requirements may alter client architecture.
- Legal review may impose stricter limits on live processing or public claims.

## Validation and rollback

- Registered benchmark/gate: Iteration 0 charter review and later release-stage
  entry checklists.
- Success criterion: repository status, commands, configuration, and future
  user-facing surfaces consistently identify R0 and make no warning or
  qualification claim; provider connectivity remains disabled by default.
- Failure/rollback trigger: any surface implies official authority, public
  availability, safety suitability, or a higher release stage without its
  accepted activation decision. Disable that surface and return to the last
  authorized stage.
- Compatibility plan: release-stage and evidence-source labels must be versioned
  fields in future external schemas. Unknown stages must fail closed rather than
  be interpreted as current alerts.

## Provenance

- [`../planning/01-direction-and-architecture.md`](../planning/01-direction-and-architecture.md)
- [`../planning/03-iterative-build-plan.md`](../planning/03-iterative-build-plan.md)
- [`../planning/05-licensing-and-governance.md`](../planning/05-licensing-and-governance.md)
- [`../planning/06-risks-and-open-questions.md`](../planning/06-risks-and-open-questions.md)
- [`../policies/SECURITY.md`](../policies/SECURITY.md)
- [`../policies/PUBLISHING.md`](../policies/PUBLISHING.md)
- [`0001-groundwork-repository-architecture.md`](0001-groundwork-repository-architecture.md)
- [`0003-internal-records-and-public-export-boundary.md`](0003-internal-records-and-public-export-boundary.md)
