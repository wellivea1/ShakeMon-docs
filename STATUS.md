# Project Status

Last updated: 2026-08-17

Terminal status: **Checkpoint — continuation required**

## 1. Repository state

- Public code repository: private `wellivea1/seismic-code`.
- Public `main`: `f7cb5ad1897bb0df388493878633d268720bcf22`
  (`Add bounded SCEDC catalog parsing and station-window screening`).
- Draft public hardening PR: #17, branch
  `agent/review-real-data-hardening`, observed head
  `0cc1ee6cd1b6a0b87f5aaf37e6b035ee0e5b30f2`.
- Internal record repository: private `wellivea1/seismic-code-internal`.
- Internal `main` before this update:
  `6f392c6750abab9f1bdc8ca2ca89d7e4339db892`.
- Governing corpus and retrieval decision: ADR-0031.
- Current stage: **Iteration 3 — representative-real-record portion of DSP Gate A**.
- Release stage: **R0 experimental/offline research**.
- Project-authored code license: **GPL-3.0-only**.
- Software complete: **false**.
- Operationally qualified: **false**.
- Warning capability: **absent**.

Claude validated an earlier PR #17 head on Rust 1.97.0: compilation and
warning-denied Clippy passed, 517 tests passed, and four formatting differences
were fixed. The present head removes the failed StationXML projection and has
not yet been rerun. It remains draft pending:

```text
cargo fmt --all -- --check
cargo xtask ci
```

Hosted GitHub Actions still cannot start because of the account billing or
spending-limit condition. Hosted Linux, macOS, and additional-Windows evidence
therefore remains absent.

## 2. Material progress from the real-data campaign

The campaign moved the project beyond synthetic-only groundwork:

- complete private SCEDC smoke-corpus acquisition through manifest-derived,
  bounded HTTPS requests;
- 15 payloads and 138,178,793 bytes acquired under the resolved manifest;
- 230,417 miniSEED records reportedly admitted with zero record rejection;
- object identities, sizes, ETags, SHA-256 values, terms, and transport evidence;
- strict private-payload storage outside Git;
- bounded annual-catalog parsing and station-window screening;
- real-data exposure that revealed continuity and StationXML decoder defects;
- an event-rich Ridgecrest development-plan example.

The private payloads remain outside Git and are not authorized for public
redistribution.

The system still has no qualified station detector, phase picker, event
associator, source or magnitude estimator, ground-motion/intensity model, alert
policy, external warning service, or user-facing desktop application. No
current evidence supports an earthquake-warning claim.

## 3. Review dispositions

### 3.1 Half-sample continuity tolerance rejected

The half-sample rule admitted residuals up to 5 ms at 100 Hz and 500 ms at 1 Hz,
although the observed SCEDC artifact was approximately 1.4 microseconds. That
rule was a resampling-grid argument applied incorrectly to data-loss detection.

PR #17 restores exact comparison as a fail-closed interim behavior. Issue #18
specifies the successor: a miniSEED-format-precision-aware residual bound that
uses version, fixed-header quantum, Blockette 1001, applied corrections, and
duration-rounding uncertainty. It must preserve the raw signed residual and
must not use a fraction of the sample interval.

### 3.2 StationXML source projection rejected

SCEDC uses repeated direct `Channel/Type` elements allowed by FDSN StationXML.
The pinned `stationxml-rs 0.2.4` models only one. The first attempted compatibility
projection omitted those elements, but the real document then failed because
the dependency also wrongly requires `Azimuth`; FDSN makes `Azimuth`, `Dip`, and
the sample-rate group optional. In `CI_GSC.xml`, 135 of 580 channels reportedly
lack azimuth and are primarily state-of-health channels.

A projection that removes surplus fields cannot represent legitimately absent
fields. Synthesizing orientation or rate would corrupt metadata and could make a
health channel appear detector-eligible.

PR #17 therefore removes the projection completely. The metadata command again
passes exact provider bytes to the ordinary bounded decoder and records
`source_document_rewritten: false`. It fails explicitly until the decoder model
is repaired.

Issue #20 defines the preferred remedy:

- narrow pinned vendor/fork patch to `stationxml-rs 0.2.4`, retaining Apache-2.0
  provenance and notices;
- repeated direct Channel Type represented as a bounded vector;
- optional orientation and sample-rate fields represented as optional, never
  fabricated;
- complete document counts retained;
- underspecified health channels excluded from the detector-input epoch catalog
  with structured reasons;
- fully specified waveform channels admitted from exact source bytes;
- fallback to a bounded in-tree reader only if a coherent narrow vendor patch is
  not feasible.

### 3.3 Private payload boundary accepted

PR #17 canonicalizes the destination and rejects every path inside a Git
worktree, including a symlink resolving into one. Enforcement is at the
acquisition module boundary, not only the CLI.

### 3.4 Metadata provenance and joining hardened

PR #17:

- removes a fabricated fixed timestamp;
- labels the local file-modification time as not being a provider receipt;
- verifies the exact source-document hash;
- records the actual parser identity and that no source rewrite occurred;
- rejects unreadable, malformed, truncated, over-cap, or multi-source waveform
  objects rather than silently reducing the joined population;
- keeps exact zero/one/multiple epoch-match accounting.

### 3.5 Catalog screening hardened

PR #17:

- validates civil dates and leap years;
- fails rather than silently truncating after the row cap;
- requires the documented 13 fields;
- retains geographic type and trace count;
- rejects non-finite scientific values;
- uses checked arrival arithmetic;
- states that no nearby or large catalog candidate does not prove no detectable
  waveform exists.

## 4. Event-rich development candidate

PR #17 adds:

```text
config/scedc-gate-a-ridgecrest-plan.example.json
```

It selects:

- `CI.GSC..HNE/HNN/HNZ`;
- `CI.PASC.00.HHE/HHN/HHZ`;
- ordinal days `2019-185` and `2019-187`;
- the Ridgecrest M6.4 and M7.1 development exposure.

This is development evidence, not a protected model-selection block. It must
pass bounded listing, object-existence, measured-byte, operation-budget,
metadata-epoch, and rights checks before use.

## 5. Immediate execution order

### 5.1 Finish PR #17

On the Rust-capable machine:

```text
cargo fmt --all -- --check
cargo xtask ci
```

Review the final diff and confirm no raw payload, private local path, or deleted
projection reference remains. Merge only after the current head passes. Real
SCEDC metadata admission is not an acceptance condition for PR #17 because the
known model repair is tracked separately in issue #20; the command must fail
honestly in the meantime.

### 5.2 Repair the StationXML model — issue #20

Implement and validate the model-level repeated/optional-field repair. Then run
exact provider documents through the production admission path and require:

- exact original SHA-256 identity;
- bounded retained Channel Type values;
- structured exclusion of health/underspecified channels;
- no fabricated geometry or rate;
- one eligible epoch for every selected waveform record;
- independent verification of response stages, units, sensitivity, rate,
  azimuth, dip, and epoch bounds.

### 5.3 Implement precision-aware continuity — issue #18

Measure residual distributions by stream, miniSEED version, Blockette 1001, and
timing metadata. Implement only a format-derived representational bound; retain
the raw residual and rerun all reset/invariance tests plus the private corpus.

### 5.4 Harden acquisition resume and object identity — issue #19

Require a trusted prior receipt before reusing an existing payload, bind the
local hash to manifest/key/size/path/source terms, compare listing and GET ETags
as opaque values, and replace diagnostic-text stop policies with typed status
and transport categories.

Complete this before expanding the private corpus materially.

### 5.5 Acquire and inspect the Ridgecrest block

Use the bounded listing and manifest path. Do not hand-construct URLs or bypass
ADR-0031. Inventory every object, join exact metadata, preserve unmatched
exposure, and use a bounded second-pass event/phase plan where required.

### 5.6 Complete real product-path and independent DSP review

Run eligible three-component intervals through the actual
`DetectorInputPipeline`. Compare against locked independent references for:

- decoded values and timestamps;
- response and unit semantics;
- filtering and resampling;
- output grid and group delay;
- canonical orientation;
- continuity, reset, health, and unavailable states;
- observation wait and compute time.

Issue per-stream `pass`, `fail`, `insufficient evidence`, or `excluded with
reason`. One blanket Gate A verdict is not adequate.

### 5.7 Build the first user-testable experimental vertical slice

After the consumed representation passes the applicable development checks,
implement a transparent classical detector/P-picker and a local replay-driven
application that a non-developer can launch, inspect, and report on. It must be
offline-first, clearly experimental, and incapable of public warning or
automated protective action by default.

The next goal prompt should define this alpha as a complete vertical slice:
replay fixture, detector observations, phase picks, event hypotheses, revisioned
experimental alert lifecycle, station/data health, latency/provenance display,
local diagnostics export, and a documented one-command launch path.

## 6. Remaining acquisition and scientific risks

- trusted resume and listing/GET ETag binding are absent;
- continuity precision is unresolved;
- real metadata epoch joins are blocked on issue #20;
- response correction supports only a narrow registered family;
- real `DetectorInputPipeline` review is incomplete;
- the January 2017 smoke corpus is not a useful detector-recall corpus;
- analyst picks and catalogs are incomplete and uncertain;
- observation accumulation may consume useful warning time;
- protected model selection and prospective qualification remain future gates.

## 7. Material references

Read the planning map, then the task-specific set:

- `decisions/0030-scientific-corpus-regions.md`;
- `decisions/0031-ci-corpus-source-and-retrieval-budget.md`;
- `planning/08-detection-and-phase-picking-evidence-plan.md`;
- `planning/09-validation-datasets-and-corpus-plan.md`;
- `planning/10-independent-streaming-dsp-review-plan.md`;
- `planning/11-regional-statistical-power-and-latency-budget.md`;
- `evidence/reports/2026-08-17-real-record-acquisition-and-first-gate-a-defect.md`;
- public PR #17;
- public issues #18, #19, and #20.

Git history and consolidated reports preserve completed work. `STATUS.md` is the
current execution cursor, not a changelog.
