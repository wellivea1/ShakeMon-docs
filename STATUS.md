# Project Status

Last updated: 2026-08-14

Terminal status: **Checkpoint — continuation required**

## 1. Repository state

- Public code repository: private `wellivea1/seismic-code`.
- Observed public-code `HEAD`: `bdcb784466590ba315a1c3eebb38030040bd076c`
  (`Add bounded station health aggregation`).
- Current stage: **Iteration 3 — causal DSP and station health**, entering the
  detector-development transition.
- Release stage: **R0 experimental/offline research**.
- License: **GPL-3.0-only** for project-authored code.
- Operationally qualified: **false**.
- Warning capability: **absent**.

This documentation review did not rerun Cargo, hosted CI, fuzzing, sanitizer, or
scientific benchmarks. Prior committed evidence remains prior evidence, not a
newly observed result.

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

The system still has no station-level earthquake detector, P/S phase picker,
event associator, source or magnitude estimator, ground-motion/intensity model,
alert policy, external alert message, background alert service, or desktop UI.

No component evidence supports an earthquake-warning claim.

## 3. Completion state

The completion matrix contains 97 rows and remains incomplete. The latest
recorded summary is:

- 20 implemented;
- 20 partial;
- 56 not implemented;
- 1 superseded;
- `software_complete = false`;
- `operationally_qualified = false`.

The matrix is a requirement map, not an automatic audit of product reachability.
Source, product binaries, tests, and matrix state must agree before a capability
is claimed.

## 4. Current scientific transition

Three work lanes are unblocked and should proceed in parallel.

### A. Eligibility and DSP assurance

- expose a product-reachable categorical station-eligibility interface with
  explicit reasons and lineage;
- build the whole-chain reference harness;
- close DSP Gate A on analytical inputs and a small representative real-record
  set;
- continue the risk-based review toward Gate B.

Do not invent calibrated numeric weights from synthetic evidence.

### B. Primary corpus

- pin the Southern California development catalog, phase, waveform, and
  StationXML sources;
- assemble the 4–8 station development pilot and continuous blocks;
- verify joins, metadata coverage, rights, split identities, and exposure;
- defer protected block sizing until actual yield and false-pick objectives are
  measurable.

Japan and France transfer lanes may progress concurrently. They do not block the
primary selection; missing evidence blocks only their intended claims.

### C. Baseline engineering

- implement detector/pick record contracts and one transparent causal baseline;
- test bounded state, chunking, reset, timing, and overload on synthetic and
  development-only fixtures;
- do not tune on real data before DSP Gate A;
- do not inspect protected outcomes before DSP Gate B and registration freeze.

## 5. Convergence path

After Gate A and the minimum development corpus:

1. run the continuous development baseline;
2. fix state, timing, matching, and corpus defects;
3. close DSP Gate B;
4. freeze one primary protected comparison under document 11;
5. run the protected classical baseline;
6. evaluate one production-equivalent learned challenger;
7. select a path or record `insufficient evidence`;
8. continue directly into association.

No product UI work begins before detection through shaking/intensity products
exist and are scored. Offline diagnostic plots remain permitted.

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

- response correction supports only a narrow registered family;
- metadata refresh and long-running epoch selection remain incomplete;
- station/provider aggregation has no representative continuous-data
  calibration or downstream scientific consumer;
- source-code volume has outpaced focused review in high-state paths;
- public README and internal state can become stale because code and private
  records have separate histories.

### External and qualification risks

- provider and data rights require review per exact asset;
- Japanese data and trained-weight redistribution require explicit analysis;
- no public operator, liability structure, signing-key ownership, or deployment
  account exists;
- prospective exposure and independent scientific/security review cannot be
  simulated.

None prevents the next software work.

## 7. Material references

Read only when needed:

- `internal/decisions/0026-initial-region-and-provider.md`
- `internal/decisions/0027-production-seismic-standards-boundary.md`
- `internal/decisions/0028-canonical-capture-replay-and-ledger-v1.md`
- `internal/decisions/0030-scientific-corpus-regions.md`
- `internal/planning/08-detection-and-phase-picking-evidence-plan.md`
- `internal/planning/09-validation-datasets-and-corpus-plan.md`
- `internal/planning/10-independent-streaming-dsp-review-plan.md`
- `internal/planning/11-regional-statistical-power-and-latency-budget.md`

Git history and existing reports preserve completed milestones; they are not
repeated here.
