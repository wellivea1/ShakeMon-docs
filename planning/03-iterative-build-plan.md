# Iterative Implementation Plan

_Last technical review: 2026-08-30._

## 1. Purpose

This document defines stable dependency order, parallel work lanes, and stage
exit gates. It does not contain current commits, test counts, workflow runs,
per-PR chronology, or copy-paste execution prompts.

Use:

- `GOAL_PROMPT.md` for current execution behavior;
- `STATUS.md` for the active cursor and blockers;
- `implementation/software-completion-matrix.md` for row-level state;
- canonical reports and Git history for detailed evidence.

An iteration number is a planning aid, not proof that all earlier work is
complete.

## 2. Working rules

- Build the smallest product-reachable vertical slice that closes a real
  dependency, gate, defect, or completion row.
- A milestone is a reviewable commit unit, not a session stopping rule.
- Do not consume a downstream scientific result before its entry gate.
- Run independent capture, scientific, security, and UI lanes in parallel only
  when they cannot contaminate protected evidence or create conflicting
  authorities.
- Tests are routine engineering evidence. Use an ADR only for a durable decision
  with material alternatives. Use an experiment registration only for a
  scientific comparison or protected/private access.
- Preserve readers for released capture, ledger, message, model, coefficient,
  and configuration formats.
- When evidence invalidates a planning assumption, retire that assumption rather
  than adding another compatibility layer around it.
- Test, schema, PR, and document counts do not promote capability.

## 3. Stable stage map

| Iteration | Outcome | Exit gate |
| --- | --- | --- |
| 0 | Charter, license, provider/data audit, architecture, and regional decisions | Durable boundaries accepted; no unresolved assumption prevents bounded development |
| 0.5 | Minimal exact transport capture | Bounded capture reconstructs admitted wire records and fails closed |
| 1 | Canonical input ledger and deterministic replay | Repeated replay produces equivalent canonical evidence with explicit clocks |
| 1.5 | Versioned corpus and protected-evaluation machinery | Corpus manifests, labels, splits, exposure, rights, and holdout controls are reproducible |
| 2 | Standards-compliant acquisition and metadata admission | Required SeedLink, miniSEED, and StationXML paths are bounded, identity-safe, and replayable |
| 3 | Causal calibration, components, and station health | A supported stream/processing class passes C1/DSP Gate A |
| 4 | Causal detection and P/S picking | Continuous evaluation yields a selected, calibrated baseline |
| 5 | Incremental multi-event association | Event identity, assignment, split/merge, and simultaneous-event behavior pass |
| 6 | Probabilistic point-source location | Regional location and uncertainty are product-reachable; Vertical Slice 1 passes |
| 7 | Time-dependent magnitude | Magnitude trajectory, saturation, clipping, and growth states are scored |
| 8 | Source-based and direct observed shaking | Ground-motion/intensity products and Vertical Slice 2 pass |
| 9 | Large-event source tracks | Finite-source and geodetic tracks are implemented where evidence supports them |
| 10 | Product fusion and alert policy | Site-outcome policy and separate event/action state machines pass |
| 11 | Signed external distribution | Versioned messages, reconnect, ordering, expiry, and recovery pass |
| 12 | Background alert service and desktop client | Reference client is functional, accessible, and stale-safe |
| 13 | Reliability, observability, security, and packaging | Chaos, failover, SBOM/notices, and supported-platform packaging pass |
| 14 | Prospective shadow operation | Frozen candidate lineages accumulate registered prospective evidence |
| 15 | Regional and sensor expansion | A second region or sensor class repeats relevant gates without inherited confidence |

## 4. Current transition

The project has a mature historical application and substantial raw-acquisition
engineering, but it has not passed C1 and has not run an authorized RT0 raw
provider shadow. The active transition is therefore split into two primary
lanes.

### Lane L — raw live acquisition readiness

```text
L1 caller-limit dispositions
→ L2 independent parser-security review
→ L3 reference-host remediation and verification
→ L4 no-retention preflight and exact activation
→ L5 minimal RT0 raw acquisition shadow
```

### Lane S — scientific EEW readiness

```text
S1 genuinely new C1 strategy
→ S2 one C1-passing stream/processing class
→ S3 detector/P-picker selection
→ S4 association and point-source vertical slice
→ S5 ground motion, intensity, impact, and decisions
→ S6 live station/event/impact shadow
```

Historical UI testing continues as a maintenance lane. It does not replace the
scientific or live gates.

## 5. Lane L — raw live acquisition

### L1 — Caller-limit dispositions

For every selected production caller of an untrusted parser:

- bind the caller, parser entry point, active byte ceiling, and production role;
- ensure the campaign limit covers the claimed caller boundary;
- otherwise retain the larger caller as unclaimed, dormant, or non-production;
- prohibit verdict inheritance from a narrower harness.

The first L1 package covers the selected `inventory_text` and `http_response`
audit callers. Every future selected caller must satisfy the same gate without
inheriting a narrower harness verdict.

Exit gate:

- all selected caller relationships are explicit;
- matching campaigns or explicit no-claim dispositions exist;
- the canonical parser review scope is internally consistent.

### L2 — Independent parser-security review

Commission one exact review package with:

- named triage owner;
- named independent reviewer;
- independence attestation;
- accepted commit, tree, scope, corpora, limits, and output contract;
- target-by-target findings, including negative results;
- final pass/fail/insufficient verdict.

Review preparation stops once the package is commissionable. Additional parser
work must respond to an explicit caller gap or reviewer finding.

Exit gate:

- required human roles are assigned;
- the review is complete;
- every material finding has a disposition and deterministic regression where
  applicable.

### L3 — Reference-host qualification

Use the existing host probe, remediation contract, verifier, and control
artifacts.

Required sequence:

```text
approved protected policy/remediation
→ actual-host application
→ fresh verifier observation
→ host/clock/capacity pass or retained no-go
```

A disposable-root test, component verifier pass, or contract-only result does
not qualify the host.

Exit gate:

- exact host, filesystem, runtime identity, clock profile, capacity, ACL,
  retention, logging, and restart constraints pass under the intended boundary.

### L4 — Preflight and activation

Freeze and review:

- provider rights and terms artifact;
- exact endpoint, protocol, selectors, and stream set;
- metadata and parser dependencies;
- binaries and configuration;
- host, filesystem, clock, and limits;
- retention, deletion, backup, and authorized-reader policy;
- incident, start, stop, revocation, and reauthorization authority;
- result, log, ledger, and diagnostic destinations.

Run a bounded no-retention metadata/protocol preflight before waveform contact.

Exit gate:

- one immutable all-gates-pass activation instance exists;
- independent security and operations approval covers that exact instance.

### L5 — Minimal RT0 raw acquisition shadow

The first run is deliberately small:

- few stations;
- short duration;
- strict record, byte, file, retry, and time limits;
- no scientific processing;
- no notifications;
- complete read-back, shutdown, result, and retention disposition.

RT0 may establish only raw acquisition, loss, reconnect, timing, shutdown, and
recovery behavior. It cannot establish detector accuracy, event detection,
warning time, or operational qualification.

A longer run requires review of the minimal result and a separate authorization.

## 6. Lane S — scientific readiness

### S1 — New C1 strategy

The prior EXP-0005, EXP-0008, EXP-0009, EXP-0010, and EXP-0011 lineages are
terminal. A successor must be materially new and preregistered.

The registration must include:

- failure analysis of prior lineages;
- new reference or supported representation;
- public end-to-end contract fixtures;
- frozen corpus, metrics, tolerances, exclusions, and stop rules;
- exact private/protected access sequence;
- non-reuse rules for prior artifacts.

### S2 — C1 pass

Promote only the exact passing stream/processing classes. A response-grid or
synthetic pass alone is not sufficient; the whole natural-signal representation
consumed by the detector must pass the registered gate.

### S3 — Detector and picker selection

Evaluate transparent candidates on continuous development exposure. Report:

- false detections and picks per station-hour;
- recall and precision;
- timing-error distributions;
- uncertainty coverage and sharpness;
- observation wait and compute latency;
- station/noise/health slices;
- bounded CPU and memory behavior.

Freeze one baseline before protected evaluation.

### S4 — Event/source vertical slice

```text
station detections and picks
→ bounded multi-hypothesis association
→ event lifecycle and revisions
→ origin and point-source location
→ explicit depth and magnitude state
→ P/S arrival fields
→ backend products
→ historical console replay
```

Do not begin with finite-fault inversion or a learned end-to-end model.

### S5 — Impact and decision products

```text
causal station PGA/PGV
→ source-based prediction
→ direct observed-motion nowcast
→ transparent observation update
→ intensity
→ monitored-site impact
→ separate event and local-decision lifecycles
```

Fusion must retain disagreement and provenance.

### S6 — Live scientific shadow

After L5 and the relevant scientific gates:

```text
live station-product shadow
→ live event/source shadow
→ live impact/decision shadow
→ opt-in local experimental alert testing
```

Public distribution and protective automation remain separate later gates.

## 7. Historical UI maintenance lane

The historical application may continue user testing in parallel.

Accept:

- reproducible correctness defects;
- accessibility failures;
- misleading provenance or stale/unavailable states;
- views required by new authoritative products.

Defer:

- speculative alert dashboards;
- new map/package formats without a concrete requirement;
- UI-side scientific calculation;
- duplicate live-only state models.

## 8. Security and release lane

Security and packaging work should respond to current exposure and release
requirements, not become an indefinite sequence of generic hardening packages.

Before software-complete release:

- restore or replace hosted cross-platform execution credibly;
- run sanitizers, coverage, and independent review;
- complete installers, service lifecycle, upgrade, rollback, and clean uninstall;
- produce SBOM, notices, Corresponding Source, provenance, and reproducible-build
  receipts;
- close every required completion row or retain a nonzero completion verdict.

## 9. Review-unit rules

- One primary failure domain per PR.
- Ordinary PRs should normally remain below roughly 2,500 changed non-generated
  source lines.
- A public implementation package normally receives one consolidated internal
  evidence update, not one record per commit or test target.
- Do not add a new ADR for routine implementation detail.
- Do not add a new planning document when an existing owner suffices.
- Current plans do not carry per-PR SHAs, test counts, or workflow histories.
- Terminal strategies remain terminal unless a materially new decision is
  accepted.

## 10. Stage-exit discipline

A stage exits only when:

- the product behavior is reachable;
- the applicable source and tests pass;
- the evidence class supports the claim;
- the completion matrix agrees;
- current status and user-facing claims agree;
- negative and unavailable states are preserved.

A component merge, local test count, no-go disposition, or review inventory is
not a later-stage pass.
