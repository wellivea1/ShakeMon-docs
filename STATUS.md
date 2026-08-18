# Project Status

Last updated: 2026-08-18

Terminal status: **Checkpoint — continuation required**

## 1. Repository state

- Public code repository: private `wellivea1/seismic-code`.
- Public `main`: `ba582f0bb722c008db820d6edc657f490205ddab`
  (`Use typed provider stop conditions instead of matching error text`).
- Internal record repository: private `wellivea1/seismic-code-internal`.
- Governing corpus and retrieval decision: ADR-0031.
- Current stage: **visual-alpha campaign, Lanes A–D landed; issues #18 and #20
  closed; #19 partially addressed**. Alpha acceptance contract: 19 of 34 items.
- Release stage: **R0 experimental/offline research**.
- Project-authored code license: **GPL-3.0-only**.
- Software complete: **false**.
- Operationally qualified: **false**.
- Warning capability: **absent**.

Public `main` is locally validated on Rust 1.97.0: `cargo xtask ci` exits 0 with
**602 tests passed, 0 skipped**. Hosted GitHub Actions remains unable to start
because of the account billing or spending-limit condition, so hosted Linux,
macOS, and additional-Windows confirmation remains **unobserved**, not failed.

## 2. Merged this phase

### PR #17 — real-data admission hardening

Validated at head `0cc1ee6` and merged. Restores exact fail-closed timing
continuity, returns StationXML admission to exact provider bytes, enforces
private-payload rejection anywhere inside a Git worktree, makes malformed
miniSEED joins fail explicitly, and retains the hardened catalog parser and the
Ridgecrest development plan.

The first run of the gate was piped to `tail`, which masks the pipeline exit
status. It was rerun under `set -o pipefail` before the merge, so the recorded
exit code genuinely belongs to `cargo xtask ci`.

### PR #21 — offline reference package

`research/eew-reference/`, 25 files. The branch that claimed this package was
byte-identical to `main` and contained no `research/` directory, and no handoff
artifact existed on this machine, so the package was **reconstructed** from the
accepted contracts in `planning/12` and `planning/13` rather than ported.

The preparation environment could not reach PyPI and therefore could not lock.
**PyPI is reachable on this machine**, so the package is locked (`uv.lock`),
type-checked under `mypy --strict`, and tested (135 tests).

Independent numerical validation — written against independent formulations, so
it could not pass by agreeing with the implementation — found two real defects:

1. **Butterworth poles were paired positionally.** Above order two, adjacent
   prototype poles are not conjugates, so each section carried complex
   coefficients whose imaginary parts were silently discarded by the real cast.
   A measured order-4 lowpass reached **-38 dB at its own cutoff instead of
   -3 dB**. Order 2 passed only because its two poles happen to be conjugates.
2. **Velocity integration linearly detrended the acceleration.** A linear trend
   in acceleration integrates to a quadratic drift in velocity that a linear
   velocity detrend cannot remove; measured PGV was **1.65x the analytic
   value**.

Both are fixed and covered by tests. The Worden (2012) coefficients were
confirmed against published ShakeMap anchors rather than assumed: PGV at MMI 6.0
gives 9.642 cm/s against a published ~9.6, and PGA gives 11.55 %g against a
published ~11-12 %g.

### PR #22 — Rust product contracts

`crates/eew-products`. Three contract rules the Python reference checks at run
time are unrepresentable here: an unavailable magnitude has no value field, a
finite-fault revision carries its geometry inside the variant that names it, and
no ground-motion grid or intensity value exists without naming its product kind
or scale. The claim flags are guarded by a `const` assertion, so relaxing one
fails the build rather than a test.

Display safety sits in the contract rather than at each call site:
`may_drive_display_at` combines lifecycle with expiry, `seconds_until` returns
absence rather than a negative countdown, and `CellQuality` keeps missing and
unsupported cells distinguishable from low intensity.

Cross-language tests compare against the frozen vector from the Python package.
Largest observed deviation across patch onsets, arrival surfaces, and intensity
conversions is **5.04e-10**, exactly the reference encoder's nine-decimal
rounding limit — the two implementations agree to full double precision before
rounding. Two fault injections confirm the tests bite: a 0.0001 change to a
Worden coefficient fails the intensity comparison, and flipping the grid row
order fails three tests, which is the silently mirrored map the ordering check
exists to catch.

### PR #23 — StationXML model repair (closes issue #20)

`stationxml-rs 0.2.4` is vendored under `vendor/stationxml-rs` with the
Apache-2.0 licence retained verbatim and provenance, source digest, and patch
identity recorded in `PATCHES.md`. The patch is confined to schema correctness:
FDSN declares `Channel/Type` repeatable and `Azimuth`, `Dip`, and the
sample-rate group optional. **135 of 580 channels in the real `CI_GSC.xml` omit
`Azimuth`**, so this was never an edge case.

Real data then exposed three further defects, all of them **ours**, none of
which the synthetic fixtures ever reached:

1. Metadata epochs were validated against a 1970 floor. The CI network declares
   `startDate="1926-01-01"` and station GSC declares `1961-11-07`. Instrument
   history predates the Unix epoch. Metadata epochs now use a 1900 floor
   through a separate constructor; sample times and the `Created` document
   timestamp keep the modern bound, because a pre-1970 sample time is a
   decoding fault rather than history.
2. A declared sample rate of zero was rejected outright. It is valid FDSN for a
   state-of-health channel, so it now excludes the channel rather than
   rejecting the provider document.
3. Pole and zero identifiers were pooled into one uniqueness set. FDSN numbers
   the two sequences independently, so a stage with zeros 0..2 and poles 0..4
   is valid and common.

Structured eligibility reasons keep an excluded channel in the document counts
and inspectable rather than silently shrinking the catalog.

Validated against the exact private documents:

```text
CI_GSC.xml   430 epochs, 51 sources, 15126315 bytes
CI_PASC.xml  305 epochs, 78 sources
```

Both report `source_document_rewritten: false`, and both recorded SHA-256 values
match an independent `sha256sum` of the file on disk, so the provider bytes are
demonstrably unmodified. All 430 GSC epochs carry an instrument response.

Three existing tests asserted the behaviour real data disproved and were updated
to assert the corrected semantics rather than removed. One of them no longer
produced a duplicate at all once poles and zeros were numbered apart, so its
fixture now repeats a pole number to test what it claims to test.

### PR #24 — precision-aware continuity (closes issue #18)

The allowance is now the sum of each record's miniSEED timestamp quantum plus
end-time rounding: 100 us for a v2 fixed header, 1 us with Blockette 1001, 1 ns
for v3. It is never a fraction of the sample interval, because a fraction scales
with rate and would permit 5 ms at 100 Hz and 500 ms at 1 Hz.

Corpus rerun, 12 objects, 230,417 records, all miniSEED 2 at 100 Hz: **25,312
overlaps averaging 1,399.1 ns** — the 1.4 microsecond artifact that motivated
the work — now fall inside the allowance, while 25,317 gaps averaging 57.6 ms
sit roughly 280 times above the coarsest allowance and are untouched.

`ContiguousWithinPrecision` retains the raw signed residual, the allowance, and
both records' precision basis.

Known follow-up: the `inventory` command performs its own boundary comparison
and still reports the strict interim view.

### PR #25 — deterministic replay and map client (Lane D)

`apps/eew-viewer`, Svelte 5 and TypeScript. The client holds no scientific model
of its own. Negative countdowns are not representable, cancelled and past-expiry
revisions cannot drive the display, and the four ground-motion product kinds
stay named rather than blended.

**The preview surface in this environment does not execute module scripts.** The
served HTML is correct and `readyState` reaches complete, but neither the Vite
client nor the entry module is ever fetched, while `curl` returns 200 for every
module. Behaviour is therefore verified under jsdom, including that the
component mounts and renders. Visual appearance remains unconfirmed.

### PR #26 — typed provider stop conditions (partial issue #19)

Acquisition decided whether a provider had objected by testing the formatted
error message for `HTTP 403`, `429`, or `503`. The status is now typed and
recovered by downcast, so an unrelated failure mentioning one of those numbers
no longer halts an authorized run.

Issue #19 remains **open**: trusted acquisition receipts and listing-to-GET ETag
comparison are not implemented. The ETag needs the bounded HTTPS response parser
to retain the header, which it does not. Material corpus expansion stays gated.

## 3. Canonical vector lineage

The historical planning record lists canonical scenario hash
`629a50e8a0dd2bdb28eb787c3c3e5b3572e8adeda3fd6c5a4d569027968224de`. That value
is **not** retained, for two stated reasons: this is a reconstruction rather
than a port, and the scenario legitimately changed — the frozen elapsed time
moved from 12.0 s to 7.5 s because at 12.0 s every patch of the 40 km fault had
already ruptured, leaving the UI nothing partial to display.

Current canonical hash:

```text
9faaecccc71eae7a4ed06fb97a20c3e2563fd53a3cabc155f40880b15adb8b66
```

Regeneration is byte-identical, confirmed two independent ways: the tool's own
canonical hash and `sha256sum` over the written file bytes. The vector is
installed as a public fixture at `tests/fixtures/eew-reference-vector/v1/` with
a manifest recording both hashes.

## 4. Deliberate deviations from the planning documents

- **Python floor is 3.12, not 3.11.** NumPy 2.5 type stubs use `type` statements
  that `mypy` accepts only from 3.12. Declaring 3.11 would assert support that
  could not be type-checked here.
- **PGA is in cm/s^2, not `g`** as `planning/13` §5.1 states. This matches the
  published Worden coefficient units and removes a unit-conversion trap.

## 5. Known gaps and unverified items

- **The reference viewer has not been executed in a browser.** The available
  preview surface renders local files as static snapshots without running
  scripts. Only structural validation was performed: every scenario field the
  script reads exists, every DOM id it touches is present, each layer option has
  a matching grid, and the document carries no external references. Runtime
  behavior is unverified and is recorded as such in `VALIDATION.md` §4.
- **Node.js is now installed** (v24.19.0, npm 11.17.0), which unblocked Lane D.
- **The replay client's visual appearance is unverified.** See PR #25 above.
- Acquisition identity remains unhardened pending issue #19.
- The real `DetectorInputPipeline` and independent DSP review remain incomplete.
- The quiet January 2017 smoke corpus is not an adequate detector-recall corpus.
- No detector, picker, associator, location, magnitude, ground-motion model,
  alert policy, alert distribution, background service, or desktop UI exists.
  No current evidence supports an earthquake-warning claim.

## 6. Immediate execution order

1. **Issue #19 remainder** — trusted acquisition receipts and ETag binding,
   before any material corpus expansion.
2. **Lane E first slice** — real metadata now admits, so join the acquired
   waveform objects to epochs and run real three-component intervals through
   the production `DetectorInputPipeline`. Exact next command:
   `cargo run -p eewctl --bin eew-scedc-manifest -- metadata --stationxml <private>/CI_GSC.xml --waveform <private>/<object> --output <private>/join.json`.
3. **Lane H** — background service and IPC, which unblocks the three remaining
   visualization items and all five packaging items.
4. **Lane E** — real eligible frames through the production
   `DetectorInputPipeline` with per-stream verdicts.

## 7. Material references

- `decisions/0030-scientific-corpus-regions.md`;
- `decisions/0031-ci-corpus-source-and-retrieval-budget.md`;
- `planning/12-live-wavefront-intensity-visualization-contract.md`;
- `planning/13-reference-models-and-test-vectors.md`;
- `research/eew-reference/VALIDATION.md` (public);
- public PRs #17, #21, #22; issues #18, #19, #20.

Git history and consolidated reports preserve completed work. `STATUS.md` is the
current execution cursor, not a changelog.
