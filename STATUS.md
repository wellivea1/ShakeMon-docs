# Project Status

Last updated: 2026-08-18

Terminal status: **Checkpoint — continuation required**

## 1. Repository state

- Public code repository: private `wellivea1/seismic-code`.
- Public `main`: `ba582f0bb722c008db820d6edc657f490205ddab`
  (`Use typed provider stop conditions instead of matching error text`).
- Internal record repository: private `wellivea1/seismic-code-internal`.
- Local gates on Rust 1.97.0: `cargo xtask ci` exit 0, **602 tests passed,
  0 skipped**. Hosted GitHub Actions remains blocked by the account
  billing/spending condition — hosted results are **unobserved**, not failed.
- Release stage: R0 experimental/offline research. License: GPL-3.0-only.
- Software complete: **false**. Operationally qualified: **false**.
  Warning capability: **absent**.

## 2. Direction (2026-08-18): Rust-native visualization

Maintainer direction supersedes the provisional Tauri/Svelte stack:
visualizations are **Rust-native** (egui + eframe over wgpu), and the design
must read as serious technical software — the browser prototype lacked visual
separation and flow. Recorded as **ADR-0032**; the full UI/UX authority is
**`planning/14-native-console-ui-design-specification.md`** (layout, color
tokens, wavefront and intensity rendering rules, interaction, accessibility,
performance budgets, golden-frame verification).

`apps/eew-viewer` (browser, PR #25) is deprecated and frozen; it is deleted
when the native console passes the §21 early-viewer checks. The reframed goal
is a complete seismic **analysis and reporting** system — report/export design
is now specified (planning/14 §12) rather than implicit.

## 3. Capability matrix (broad re-evaluation)

| Capability | State | Evidence / gap |
| --- | --- | --- |
| Bounded acquisition (SCEDC) | Working, gated | 15-object corpus; issue #19 partially done — receipts + ETag binding outstanding; **corpus expansion stays gated on it** |
| miniSEED admission | Working on real data | 230,417 records, zero rejections |
| StationXML admission | Working on real data | CI_GSC 430 epochs, CI_PASC 305, exact bytes (PR #23) |
| Timing continuity | Precision-aware, landed | PR #24; 1.4 µs jitter classified, 57.6 ms gaps untouched |
| Normalization / DSP path | Built, **unreviewed on real data** | Gate A per-stream verdicts pending (Lane E) |
| Detection / picking | Absent | Lane F not started |
| Association / location / magnitude | Absent | Lane F not started |
| GM / intensity production | Contracts + offline reference only | `eew-products` + `research/eew-reference`; no production estimators |
| Visualization | Restarting native | ADR-0032; planning/14; browser prototype frozen |
| Reporting | Absent (newly first-class) | planning/14 §12 |
| Service / IPC / packaging | Absent | Lane H not started |

Reading: the **data plane is solid and evidenced on real records**; the
**science plane is contracts-only** past DSP; the **presentation plane is
restarting on the native stack with a real specification**; reporting is
greenfield. The alpha acceptance contract stood at 19 of 34, but the three
visualization items previously credited to the browser prototype will be
re-earned on the native console.

## 4. Standing constraints

- Raw SCEDC payloads never enter Git, releases, or fixtures; all payloads stay
  in the private directory outside the repository.
- `internal/` is never re-added to the public repository.
- The synthetic attenuation relation is never presented as a calibrated
  regional model; MMI and JMA are never interchangeable; missing is never
  rendered as low.
- Canonical vector `9faaeccc…` (lineage from historical `629a50e8…` recorded
  in `research/eew-reference/VALIDATION.md`).

## 5. Execution order

1. **Native console foundation** — `cargo deny` review of egui/eframe/wgpu,
   then `crates/eew-viz` (ramps, formatting, projection + law tests), then
   golden-frame harness, then `apps/eew-console` shell per planning/14.
2. **Issue #19 remainder** — trusted acquisition receipts and listing-to-GET
   ETag binding (needs the bounded HTTPS parser to retain the ETag header).
   Blocks material corpus expansion.
3. **Lane E** — real three-component intervals through the production
   `DetectorInputPipeline`; independent DSP comparison; per-stream Gate A
   verdicts. Then the Ridgecrest block via the accepted manifest path.
4. **Lane F** — detector / P-picker / association / point source, per the
   campaign prompt, feeding real products to the console.
5. **Lane H** — background service + IPC + diagnostics + packaging (now
   targeting the native console; unblocks the remaining §43 items).

## 6. Known gaps and risks

- The native console does not exist yet; until its golden tests run, no
  rendered visualization is verified in this environment (the preview surface
  cannot execute browser module scripts, and the browser prototype was
  verified only under jsdom).
- The `inventory` command still uses the strict exact-boundary comparison
  (noted in PR #24) — not yet migrated to the precision-aware classifier.
- Detector-recall work needs the event-rich Ridgecrest corpus, which waits on
  issue #19.
- Hosted CI remains externally blocked; all gate evidence is local.

## 7. Material references

ADR-0030/0031/0032 · planning/00 (map) · planning/12 (product semantics) ·
planning/13 (offline reference) · **planning/14 (native console UI/UX)** ·
`research/eew-reference/VALIDATION.md` · public PRs #17, #21–#26 · issues #19
(open), #18/#20 (closed).

Git history and consolidated reports preserve completed work; this file is
the execution cursor, not a changelog.
