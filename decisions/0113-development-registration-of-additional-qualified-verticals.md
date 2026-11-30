# ADR-0113 — Development registration of additional qualified count verticals

- Status: accepted
- Date: 2026-11-30 (accepted by the project maintainer on 2026-11-30)
- Decision owners: project maintainer
- Related iteration/gates/risks: Map + alert milestone, GlobalQuake parity, ADR-0080, EXP-0016, EXP-0018, SC-SP-01, SC-SP-05, SC-WN-01
- Supersedes: none. ADR-0080 and the frozen EXP-0018 population, metrics and verdicts are unchanged.

## Context

The regional count lane registers exactly two verticals, `CI.PASC.00.HHZ` and `CI.GSC.--.HNZ`, the population that ADR-0080 froze for EXP-0018. The retained paired replay for SCEDC event 37828544 delivers six verticals to both the archived GlobalQuake 0.11.0 comparator and ShakeMon: PASC, GSC, GR2, DJJ, SPF and WSS. GlobalQuake's station-local detector sees all six. ShakeMon's count lane sees two, so station-local detection cannot be compared on the other four common channels. The count lane is a diagnostic detector lane: its candidates are isolated from native picks and source association by design, and the regional source path is fed by the separate native station pipeline.

A read-only probe at `f70bb38` admitted every one of the 1,602 retained original records with the production `admit_miniseed`. All records of all six verticals match EXP-0016-qualified header profiles (`6b9114cf…`, `8e934d76…`, `ebb13074…`), at native 100 Hz, with qualified timing quality and record sample counts. The format qualification is profile-level, so it already covers the four unregistered verticals. [Six-vertical gate probe](../../target/validation/claude-six-vertical-profile-gate-20261130/receipt.json)

## Decision drivers

- Scientific effect: compare station-local detection with GlobalQuake on the same channels. No detector, threshold or representation change, and no change to the native pick or source path.
- Critical-path latency: none; each registered vertical keeps its own bounded lane.
- Reliability/failure containment: each lane fails, withholds and resets independently.
- Determinism/replay: existing journals and default selections must stay byte-identical.
- Licensing/data: the retained development records and their metadata keep their recorded rights and split role. No new acquisition.
- Migration/compatibility: count-window readers must accept the larger registered set; released two-lane payloads stay valid.

## Options considered

### Option A — Keep the two-stream registration

Preserves the ADR-0080 population exactly. ShakeMon cannot compare station-local detection on four of the six common channels. Rejected as the only option because it leaves a measurable comparison gap with no scientific justification beyond scope.

### Option B — Register the additional verticals for explicit development selection

Add GR2, DJJ, SPF and WSS to the registered regional count sources, selectable only when a regional configuration names them. Thresholds stay unselected and the representation stays the ADR-0080 count passband. Their candidates are development diagnostics with no protected-evaluation role, and like the existing count candidates they do not feed native picks or source association.

### Option C — Re-run a Gate-A style qualification per new stream first

Stronger, but the EXP-0016 qualification is per header profile and all four streams already use qualified profiles. A per-stream repeat would add review cost without a demonstrated representation gap. Deferred until a stream shows a profile or metadata difference.

## Decision

Accepted: Option B, for development selection only.

- The four verticals become registered regional count sources. Default selections and the EXP-0018 population do not change.
- They use the same qualified profile gate, count passband, unselected recursive STA/LTA and health rules as PASC and GSC. A record outside the gate is refused exactly as today.
- PASC correction continuity remains PASC-only.
- Count-domain values remain station-local and support no amplitude, magnitude or cross-station claim (ADR-0080).
- No result from these streams may enter EXP-0018, a protected evaluation or a promotion decision without its own registered scope.

## Consequences

### Positive

- Station-local detection can be compared with GlobalQuake on all six common channels. At `ac257f5` the comparison found four of GlobalQuake's five valid event triggers with the research hold, and far more unselected candidates on both cuts. [Comparison](../../target/validation/claude-six-vertical-globalquake-ac257f5-20261130/receipt.json)
- Event location parity is not addressed: it depends on the native pick pipeline.

### Negative

- More lanes and candidates to journal and inspect; unadjudicated candidates increase review load.

### Unknown/residual risk

- Metadata epochs, responses or timing corrections of the added stations may expose differences the profile gate does not. Each lane must refuse rather than guess.

## Validation and rollback

- Registered benchmark/gate: none; development evidence only.
- Success criterion: default journals byte-identical; six-lane replay admits the retained originals with every refusal and reset accounted for.
- Failure/rollback trigger: any unexplained refusal class, default output change, or a profile outside the gate. Roll back by removing the added sources.
- Compatibility plan: count-window readers accept the larger registered set; earlier two-lane payloads remain valid.

## Provenance

- ADR-0080 and EXP-0016/EXP-0018 records.
- Retained paired replay inputs for SCEDC 37828544 (`records.bin` SHA-256 `a62e3c01dca980ae…`, matching the original matched audit).
- Archived GlobalQuake 0.11.0_pre-2 at `c96985c86d5f`.
