# Project Status

Last updated: 2026-08-18

Terminal status: **Checkpoint — continuation required**

## 1. Repository state

- Public code repository: private `wellivea1/seismic-code`.
- Public `main`: `cde5cce` (`Add the deterministic sample grid ADR-0034 windows
  are defined on`). C0 in progress; draft PR #40 carries the assembler
  switchover, deliberately unmerged while red.
- Internal record repository: private `wellivea1/seismic-code-internal`.
- Local gates on Rust 1.97.0: `cargo xtask ci` exit 0, **829 tests passed,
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

`apps/eew-viewer` (browser, PR #25) is **deleted**. Its only unique asset, a
`scenario.json`, was byte-identical to the frozen reference vector already under
`tests/fixtures/eew-reference-vector/v1/`. The §21 walk that gated the deletion
is recorded at `evidence/reports/2026-08-18-early-viewer-acceptance-walk.md`.
The reframed goal
is a complete seismic **analysis and reporting** system — report/export design
is now specified (planning/14 §12) rather than implicit.

## 3. Capability matrix (broad re-evaluation)

| Capability | State | Evidence / gap |
| --- | --- | --- |
| Bounded acquisition (SCEDC) | Working, identity-bound | 15-object corpus; issue #19 **closed** (PR #35): resume requires a prior receipt binding ten fields plus an exact rehash, entity tags are compared opaquely with absence represented explicitly, and transport failures are typed so repeated path failures stop a run. **Corpus expansion is no longer gated.** See `evidence/reports/2026-08-18-acquisition-identity-hardening.md` |
| miniSEED admission | Working on real data | 230,417 records, zero rejections |
| StationXML admission | Working on real data | CI_GSC 430 epochs, CI_PASC 305, exact bytes (PR #23) |
| Timing continuity | Precision-aware, landed | PR #24; 1.4 µs jitter classified, 57.6 ms gaps untouched |
| Normalization / DSP path | Built, **reachable from real archive records, and emitting nothing usable** | PR #36 opened the archive path: 200/200 records normalize against real StationXML and 1,200 three-component records drive the whole pipeline on two instrument classes with zero errors — but **every frame is unavailable**, no complete three-component window is ever formed, and the result is insensitive to the reorder window across its whole legal range. **Root cause established (PR #37): `WindowKey` requires both record boundaries to be exactly equal, so components group only when packetization is synchronized — which real Steim2 records never are.** Fix proposed in ADR-0034, not yet implemented. Blocks §24 verdicts |
| Detection / picking | Absent | Lane F not started |
| Association / location / magnitude | Absent | Lane F not started |
| GM / intensity production | Contracts + offline reference only | `eew-products` + `research/eew-reference`; no production estimators |
| Visualization | Native console runs, is inspectable, is accessible, and is gated | PRs #27-#34: license gate, `eew-viz` laws, scene and rasterizer, map renderer, egui painter, operable transport, nine golden frames, inspector / layer control / generated legend / keyboard map, and asserted AccessKit coverage. Projection corrected to one scale (ADR-0033). Verified three times on a real 1920x1080 display; planning/14 §14.1 tabulates what that found. §21 walk: five of eight satisfied, one structural, two assigned to Lane G |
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

Lane D-native is **closed** (§21 walk recorded, browser client deleted; the two
open §21 items are assigned below to the lanes owning the missing producers).
Lane A is **closed**: issue #19 was the last of its three defects.

1. **C0 — finish ADR-0034 (campaign Package A).** The sample grid is merged
   (PR #39) and the assembler switchover is preserved unmerged in draft PR #40,
   where 21 tests fail by design. Two kinds of remaining work, both consequences
   of the design rather than incidental breakage: **(a)** most assembler
   fixtures use four-sample records that cover 4 of a window's 100 samples, and
   partial coverage is not coverage, so the fixtures must become window-sized;
   **(b)** `causal_filter`, `response_correction`, `causal_resampling`,
   `orientation_transform` and `component_coherence` each still process a whole
   record per window, so a record spanning seven windows would be processed
   seven times — they must iterate `slices()` and read the named sample range.
   `assemble_window` must also compute eligibility from coverage completeness
   rather than from record count. Then the §8 invariant tests, then the §9
   real-data proof on `CI.GSC..HN[ZNE]` and `CI.PASC.00.HH[ZNE]`.
   **Superseded framing —** what follows was the pre-C0 statement of the same
   work:

   **Lane E — implement ADR-0034.** The chain is reachable from real archive
   records, and the root cause of its empty output is established: `WindowKey`
   is `(start, end, group)`, so components group only when their packetization
   is byte-for-byte synchronized, which real records never are. Measured over
   1,200 records, exact boundary pairs are shared by three records **never**.
   The fix is windows defined by a time interval and coverage of it. The
   largest part is that records must then be **sliced**, because a record
   covering three windows contributes samples to each — that changes what every
   downstream stage receives. ADR-0034 records the five open questions,
   including that the reorder window keeps its present meaning and must not be
   adjusted in response to this finding. Only then the §24 differential
   comparison and per-stream verdicts, then the Ridgecrest block (§23).
2. **Lane F** — detector / P-picker / association / point source, per the
   campaign prompt, feeding real products to the console.
3. **Lane G** — ground-motion, intensity, and fault products. Now carries two
   named §21 items that display work cannot close: an **intensity grid product**
   with declared basis, model id and qualification (the console's MMI rendering
   path is built and tested but unreachable, and the display must not convert
   PGA to MMI itself — that is the UI inventing science), and a **decision
   record** with an issue/update/cancel/expire lifecycle so cancellation and
   expiry can be observed rather than demonstrated by a fixture.
4. **Lane H** — background service + IPC + diagnostics + packaging (now
   targeting the native console; unblocks the remaining §43 items).

## 6. Known gaps and risks

- The console has now been run on a real display and inspected. Doing so found
  four defects that had passed the whole test suite: it crashed at startup with
  no wgpu backend enabled, then rendered no text at all because `default_fonts`
  was disabled and no replacement was bundled, then filled its cells with
  hatching, then drew arrival fronts as disconnected stubs. All four are fixed,
  and `planning/14` section 14 now opens with running the application and
  looking at it.
- Golden frames gate the rendering, but the console's **chrome** is still a
  frame: the inspector, layer toolbar, and legend do not exist yet, so
  provenance and the honesty encodings can be seen but not interrogated.
- The dependency policy now admits BSL-1.0 and Zlib, and CC0-1.0 scoped to
  `hexf-parse`; `RUSTSEC-2026-0192` (`ttf-parser` unmaintained, informational)
  is ignored with a revisit trigger on every egui upgrade. Both were
  maintainer-authorized under ADR-0032 and are recorded in `deny.toml`.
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
