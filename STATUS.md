# Project Status

Last updated: 2026-08-17

Terminal status: **Checkpoint — continuation required**

## 1. Repository state

- Public code repository: private `wellivea1/seismic-code`.
- Public `main`: `f7cb5ad1897bb0df388493878633d268720bcf22`
  (`Add bounded SCEDC catalog parsing and station-window screening`).
- Draft hardening PR: public PR #17, branch
  `agent/review-real-data-hardening`, observed head
  `da01d6480196841456194e1642b3696504f7285b`.
- Internal record repository: private `wellivea1/seismic-code-internal`.
- Internal `main` before this update:
  `51f4d240e7fe83745834f66c16039a89fbce71ad`.
- Governing corpus and retrieval decision: ADR-0031.
- Current stage: **Iteration 3 — representative-real-record portion of DSP Gate A**.
- Release stage: **R0 experimental/offline research**.
- Project-authored code license: **GPL-3.0-only**.
- Software complete: **false**.
- Operationally qualified: **false**.
- Warning capability: **absent**.

Public `main` was reported locally validated on Rust 1.97.0 with
`cargo xtask ci`; PR #16 reports 511 tests with warning-denied Clippy and
formatting. That result was not independently rerun in the present review.
Hosted GitHub Actions remains unable to start because of the account billing or
spending-limit condition, so hosted Linux, macOS, and additional-Windows
confirmation remains absent.

Draft PR #17 has not been compiled or executed. It must remain draft until a
Rust-capable reviewer runs the complete local gates and the private real-data
checks specified in the PR.

## 2. Progress established by Claude's campaign

The campaign made material progress beyond synthetic groundwork:

- manifest-driven streaming HTTPS acquisition of the complete private SCEDC
  smoke corpus;
- 15 object payloads and 138,178,793 bytes acquired under the resolved manifest;
- 230,417 miniSEED records reportedly admitted through the production parser
  with zero record rejections;
- deterministic object identities, sizes, ETags, SHA-256 values, terms, and
  transport evidence;
- bounded annual-catalog parsing and station-window screening;
- real-data exposure that revealed timing and StationXML compatibility defects.

The private payloads remain outside Git and are not authorized for public
redistribution.

The system still has no station-level earthquake detector, P/S picker, event
associator, source or magnitude estimator, ground-motion/intensity model, alert
policy, alert distribution protocol, background alert service, or desktop UI.
No current evidence supports an earthquake-warning claim.

## 3. Review findings requiring correction

### 3.1 Half-sample continuity tolerance is not acceptable

Public `main` currently treats deltas up to half one sample interval as
contiguous. That equals 5 ms at 100 Hz and 500 ms at 1 Hz, although the measured
SCEDC artifact motivating the change was approximately 1.4 microseconds.

That tolerance can hide real gaps and overlaps. Draft PR #17 restores the
conservative exact comparison. Exact comparison is operationally noisy on the
current corpus but fails closed.

The proper successor is a **format-precision-aware** tolerance derived from:

- miniSEED version;
- fixed-header timestamp quantum;
- Blockette 1001 presence and correction precision;
- sample-duration rounding bounds;
- observed record-boundary distributions.

It must not be a fraction-of-sample tolerance. Reclassifying a delta as
representational jitter must preserve the measured residual in evidence.

### 3.2 SCEDC StationXML is valid source data with a decoder-model mismatch

SCEDC uses repeated direct `Channel/Type` values allowed by StationXML. The
pinned `stationxml-rs 0.2.4` model represents only one optional value and rejects
the document before scientific metadata admission.

Draft PR #17 adds a narrow SCEDC compatibility boundary that:

- retains exact original bytes and SHA-256;
- creates a deterministic decoder-only projection;
- omits only direct `Channel/Type` values after validating each against the FDSN
  vocabulary;
- retains nested sensor and datalogger Type values;
- rejects empty, nested, entity-based, invalid, or non-UTF-8 values;
- enforces document, element-count, and depth bounds;
- records transform identity, omission count, and decoder-input hash;
- delegates epoch, response, unit, sample-rate, and orientation admission to the
  normal bounded path.

The projection is not the provider document and must never be represented as
such.

### 3.3 Private destination enforcement was incomplete

The merged acquisition code rejected only paths beneath `<cwd>/.git`; it did not
reject ordinary directories elsewhere inside a Git worktree.

Draft PR #17 canonicalizes the destination and enforces the private-storage
policy at the acquisition module boundary, including symlink resolution. A
non-CLI caller can no longer bypass it.

### 3.4 Metadata provenance and joining were too permissive

The merged metadata command used a fixed timestamp and could stop or skip on
malformed waveform records without converting that into a hard failure.

Draft PR #17:

- uses the acquired file's modification time, explicitly labeled
  `local_file_modified_time_not_provider_receipt`;
- records original and projected metadata hashes;
- rejects malformed, truncated, over-cap, multi-source, or unadmitted waveform
  objects rather than silently reducing the joined population.

### 3.5 Catalog parser and interpretation needed hardening

Draft PR #17 now:

- validates real civil dates and leap years;
- fails rather than silently truncating after the row cap;
- requires the documented 13 fields;
- retains geographic type and trace count;
- rejects non-finite numeric values;
- uses checked arrival-time arithmetic;
- states that absence of a large or nearby catalog candidate does not establish
  that no detectable signal exists.

The January 2017 smoke corpus remains useful for acquisition, continuity, quiet
exposure, and DSP review. It is not an adequate event-rich detector corpus.

## 4. Event-rich Gate A development candidate

Draft PR #17 adds:

```text
config/scedc-gate-a-ridgecrest-plan.example.json
```

Candidate development exposure:

- `CI.GSC..HNE/HNN/HNZ`;
- `CI.PASC.00.HHE/HHN/HHZ`;
- ordinal days `2019-185` and `2019-187`;
- Ridgecrest M6.4 and M7.1 sequence.

This is development evidence, not a protected model-selection block. It must
first pass the bounded listing path, object-existence checks, measured byte and
operation budgets, and exact metadata-epoch review.

## 5. Immediate execution order

### 5.1 Validate and finish public PR #17

On a Rust-capable machine:

```text
cargo fmt --all
cargo xtask ci
```

Then rerun private real-data checks:

1. admit `CI_GSC.xml` and `CI_PASC.xml` through the SCEDC compatibility path;
2. verify original source SHA-256 values are unchanged;
3. verify only valid direct Channel Type elements are omitted;
4. join every selected waveform record to exactly one metadata epoch;
5. verify response stages, units, sample rates, orientation, and epoch bounds;
6. rerun the catalog parser on the private annual catalog;
7. confirm no raw payload or private local path is tracked.

Fix every compiler, Clippy, test, or real-data defect before removing draft
status or merging.

### 5.2 Implement precision-aware miniSEED continuity

After measuring record-boundary residuals by miniSEED version and timing
metadata:

- expose timestamp quantum or uncertainty in admitted record metadata;
- derive a bounded representational-jitter allowance;
- keep the raw signed residual;
- classify values outside the allowance as gaps or overlaps;
- test low-rate streams so millisecond-to-second faults cannot be hidden;
- rerun the private smoke corpus and synthetic reset tests.

### 5.3 Acquire and inspect the event-rich development block

Use the bounded listing and manifest path for the Ridgecrest candidate. Do not
hand-construct object URLs or bypass ADR-0031 limits.

After listing and acquisition:

- inventory every waveform object;
- admit StationXML and perform exact epoch joins;
- preserve catalog-unmatched exposure;
- acquire reviewed phase/event products only through a bounded second-pass plan;
- keep all payload and derived artifacts private.

### 5.4 Complete real product-path and independent DSP review

Run real three-component intervals through the actual
`DetectorInputPipeline`, then compare against independent locked references for:

- decoded values and sample times;
- response and unit semantics;
- filtering and resampling;
- output grid and delay;
- orientation;
- continuity, reset, health, and unavailable states;
- observation wait and compute time.

Gate A must receive per-stream `pass`, `fail`, `insufficient evidence`, or
`excluded with reason`; one blanket verdict is not adequate.

### 5.5 Begin the classical detector/P-picker only after development Gate A

Define versioned detection and phase-pick records, implement the transparent
causal baseline, and evaluate it on continuous development exposure. Do not tune
against the protected block and do not interpret catalog-unmatched intervals as
verified noise.

## 6. Acquisition integrity follow-ups

These are material and remain unresolved:

- an existing same-size payload can currently be reused after computing a new
  hash without binding it to a prior trusted acquisition receipt;
- the listing ETag is recorded but the GET response ETag is not compared to it;
- provider stop conditions are identified by string matching rather than typed
  status/error values.

A successor should require a trusted key/size/SHA-256 receipt for reuse, compare
ETags as opaque identifiers rather than presumed MD5 values, and use typed stop
conditions.

## 7. Current blocks and risks

### Active engineering/scientific risks

- draft PR #17 is uncompiled and unexecuted;
- real metadata epoch joins remain unobserved;
- timing-continuity precision is unresolved;
- response correction supports only a narrow registered family;
- the real `DetectorInputPipeline` and independent DSP review remain incomplete;
- the quiet smoke corpus is not sufficient for detector recall evaluation;
- analyst picks and catalogs are incomplete and uncertain;
- observation wait may consume useful warning time.

### External infrastructure block

- hosted GitHub Actions remains blocked by the account billing or spending-limit
  condition.

This does not prevent local Rust validation, private corpus work, DSP review, or
baseline implementation.

## 8. Material references

Read the planning map, then the task-specific set:

- `decisions/0030-scientific-corpus-regions.md`;
- `decisions/0031-ci-corpus-source-and-retrieval-budget.md`;
- `planning/08-detection-and-phase-picking-evidence-plan.md`;
- `planning/09-validation-datasets-and-corpus-plan.md`;
- `planning/10-independent-streaming-dsp-review-plan.md`;
- `planning/11-regional-statistical-power-and-latency-budget.md`;
- `evidence/reports/2026-08-17-real-record-acquisition-and-first-gate-a-defect.md`;
- public PR #17.

Git history and consolidated reports preserve completed work. `STATUS.md` is the
current execution cursor, not a changelog.
