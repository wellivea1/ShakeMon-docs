# Project Status

Last updated: 2026-08-15

Terminal status: **Checkpoint — continuation required**

## 1. Repository state

- Public code repository: private `wellivea1/seismic-code`.
- Observed public-code `HEAD`: `fdc110a` (`Add composed failure-atomicity tests,
  closing Gate A criterion 2`).
- Internal record repository: private `wellivea1/seismic-code-internal`.
- Observed internal-record `HEAD`: `a462207` (`Record Gate A criterion 2 as
  satisfied`).
- Current stage: **Iteration 3 — causal DSP and station health**, moving from
  manually composed whole-chain assurance to one product-owned detector-input
  boundary.
- Release stage: **R0 experimental/offline research**.
- License: **GPL-3.0-only** for project-authored code.
- Operationally qualified: **false**.
- Warning capability: **absent**.

The most recent public-code package reports a passing local `cargo xtask ci`
run with 441 tests. Hosted GitHub Actions did not execute any job steps for the
observed HEAD because the account reported a billing or spending-limit problem.
That infrastructure failure is not a code failure, but it means the current
commit lacks independent hosted Linux, Windows, macOS, coverage, dependency,
and fuzz confirmation.

## 2. Current capability boundary

Product-reachable implementation includes:

- bounded SeedLink 3/4 transport and exact immutable capture;
- miniSEED 2/3 bounded admission with differential corpus evidence;
- exact StationXML epoch and response-stage retention;
- deterministic original-time, accelerated, and step replay;
- canonical input ledger referencing capture hashes without payload copies;
- typed digital and admitted physical waveform normalization;
- bounded component assembly and continuity state;
- causal digital-health observations;
- optional causal passband filtering;
- one narrow typed causal response-correction subset;
- stable causal exact-integer downsampling with explicit delay and grid;
- metadata-derived canonical `Z(up), N, E` orientation;
- bounded rolling canonical-component correlation observations;
- bounded station/provider health aggregation over exact identities and declared
  dependencies, with current/stale/never-observed states and no inferred common-
  mode cause or numeric weight.

Class-5 synthetic whole-chain tests now cover:

- record-boundary invariance;
- unrelated-station interleaving;
- causal prefix invariance;
- explicit gap and overlap reset behavior;
- station-local reset behavior;
- metadata-epoch transitions and new-sensitivity use;
- transport-session transitions without a false timing discontinuity;
- post-reset equivalence to a fresh downstream state.

One product-owned `DetectorInputPipeline` now exists and owns the stage order,
merged through PR #8, with a validated timing decomposition and product-path
invariant coverage merged through PR #9. Composed failure-atomicity tests for
the two soft-rejection dispositions followed.

**DSP Gate A criterion 2 is therefore satisfied**: packetization, station-order,
prefix, reset, and failure-atomicity all pass for the consumed path, across both
the hand-composed chain and the product pipeline.

Two compositions still exist. The earlier whole-chain tests were not retargeted
onto the product path, so both are exercised but nothing asserts they agree with
each other; they can still drift apart silently. The fixtures also cover a narrow
synthetic response/rate/orientation family, and Gate A remains open on criterion
3, the real-record set.

The system still has no station-level earthquake detector, P/S phase picker,
event associator, source or magnitude estimator, ground-motion/intensity model,
alert policy, external alert message, background alert service, or desktop UI.

No component evidence supports an earthquake-warning claim.

## 3. Completion state

The completion matrix contains 97 rows and remains incomplete. The latest
recorded state is:

- 20 implemented;
- 20 partial;
- 56 not implemented;
- 1 superseded;
- `software_complete = false`;
- `operationally_qualified = false`.

The matrix is a requirement map, not an automatic audit of product reachability.
Source, product binaries, tests, and matrix state must agree before a capability
is claimed.

## 4. Immediate milestone

### Completed: product-owned detector-input pipeline

Delivered through PRs #8 and #9. The composition owns this stage order:

```text
normalized record
→ component assembly
→ waveform health
→ causal response correction and passband
→ causal resampling
→ canonical Z/N/E orientation
→ component-coherence observation
→ typed detector-input frame
```

The frame must preserve or expose:

- canonical samples when available;
- exact UTC output grid, sample rate, delay, and validity interval;
- physical unit and canonical basis;
- source, provider, endpoint, transport-session, capture, metadata-epoch, and
  response lineage;
- component and station eligibility/health reasons;
- all upstream reset and unavailable states;
- monotonic processing observation;
- final value-free summaries and hashes.

The implementation must fail closed on hard lineage or bounds errors. A hard
mid-chain error must not permit the same pipeline instance to continue with
partially advanced downstream state.

The implementation fails closed on hard lineage or bounds errors and poisons the
instance, so a hard mid-chain error cannot continue with partially advanced
downstream state.

Outstanding from this milestone: the existing whole-chain tests were **not**
retargeted onto the production path. Both compositions are exercised
independently, which is defensible, but no assertion binds them together.

### Next milestone

Gate A criterion 2 is closed. The remaining software items for criterion 1 and 4
are component loss and return, process restart equivalence, and scale/polarity
invariants. Criterion 3, the real-record set, is **externally blocked**: it needs
Southern California access under ADR-0030, whose preconditions — EarthScope
terms-of-use review, credentials, SCEDC/SeisBench version pinning, and registered
per-stratum yield — are maintainer actions not available in the working
environment. No credentials are configured.

Of the remaining software items, component loss and return is the highest value:
a station dropping one of three channels mid-stream is routine and directly
governs whether three-component evidence stays available to a detector.

## 5. Parallel work after the composition boundary

### A. Finish engineering readiness for DSP Gate A

- compare complete frame semantics, not only concatenated values;
- assert reset reasons for every component;
- add asynchronous per-component packetization and bounded interleaving;
- add online emission-time and observation-wait checks;
- add component loss/return, process restart, scale, and polarity invariants;
- retain the conservative transport-session reset until real reconnect evidence
  supports a registered alternative.

### B. Build the minimum real-data corpus

Regional roles remain:

- Southern California: primary detector/picker scientific selection;
- France: live provider/acquisition engineering and low-seismicity transfer;
- Japan: large-event and transfer evaluation.

For the primary pilot, select 4–8 stable Southern California stations and
acquire continuous miniSEED, exact StationXML epochs, reviewed events, and
reviewed/manual phase references. Preserve unmatched exposure rather than
labeling every catalog-unmatched interval as noise.

### C. Independent whole-chain review

Run original bytes through the product pipeline and compare with independent
references for decoding, response semantics, filtering, resampling, timing,
orientation, and health. Freeze plots and enumerate deviations; do not reduce
this to a blanket pass/fail statement.

After development-readiness Gate A and the minimum development corpus, implement
one transparent classical causal detector/picker baseline. Protected comparison
and a learned challenger remain gated by documents 08-11.

## 6. Current risks

### Critical scientific risks

- the stateful DSP chain lacks a complete independent whole-chain review on
  representative natural records;
- detector/picker validation requires continuous labeled and unmatched exposure,
  not event-window fixtures;
- observation wait may consume the useful warning budget;
- analyst picks and catalogs have uncertainty and incomplete coverage;
- transfer and large-event behavior remain unmeasured.

### Engineering risks

- the current whole-chain tests manually reproduce production wiring and can
  drift from the future runtime path;
- synthetic coverage is narrow in waveform family, rate, response, orientation,
  and component timing;
- response correction supports only a narrow registered family;
- metadata refresh and long-running epoch selection remain incomplete;
- station/provider aggregation has no representative continuous-data
  calibration or downstream scientific consumer;
- every transport reconnect currently causes a downstream warmup transient;
- test support contains substantial duplicated fixture and chain setup;
- public README and internal state can become stale because code and private
  records have separate histories;
- hosted CI is currently blocked by an account billing/spending-limit condition.

### External and qualification risks

- provider and data rights require review per exact asset;
- Japanese data and trained-weight redistribution require explicit analysis;
- no public operator, liability structure, signing-key ownership, or deployment
  account exists;
- prospective exposure and independent scientific/security review cannot be
  simulated.

None prevents the next software work.

## 7. Repository operations

Before relying on hosted checks:

1. resolve the GitHub Actions billing or spending-limit condition;
2. rerun the complete workflow for the current public-code HEAD;
3. enable branch protection after required checks can execute;
4. normalize Markdown and JSON line endings in the internal repository;
5. keep engineering evidence consolidated by logical work package rather than
   creating one internal record commit for every code commit.

## 8. Material references

Start with `internal/planning/00-planning-map.md`; read only the task-specific
set. For the immediate milestone, the material references are:

- `internal/decisions/0027-production-seismic-standards-boundary.md`
- `internal/decisions/0028-canonical-capture-replay-and-ledger-v1.md`
- `internal/decisions/0030-scientific-corpus-regions.md`
- `internal/planning/08-detection-and-phase-picking-evidence-plan.md`
- `internal/planning/09-validation-datasets-and-corpus-plan.md`
- `internal/planning/10-independent-streaming-dsp-review-plan.md`
- `internal/planning/11-regional-statistical-power-and-latency-budget.md`

Git history and existing reports preserve completed milestones; they are not
repeated here.
