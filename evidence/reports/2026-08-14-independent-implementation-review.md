# Independent implementation review

Date: 2026-08-14
Evidence class: 6 — component tests and analytical reasoning
Reviewed commit: `55899c21a3cf0dc193768f3ad6347ffbe30e1c04` plus an untracked
working-tree addition under `crates/eew-ingest/src/transport/`

This review was performed by inspecting the source tree, dependency graph, and
executed gate output directly. It did not rely on the prose in `STATUS.md` or
the completion matrix except to check those records against observation. It
makes no scientific, latency, provider, continuity, or operational claim.

## Outcome

The implemented foundation is sound and the project records are honest. The
review found no inflated capability claim, no fabricated evidence, and no gate
reported as passing that does not pass. The single material finding is
structural and was not previously recorded: **the `eew-ingest` crate is not
reachable from any product binary.**

## Finding 1 — `eew-ingest` is an orphaned library (critical)

`eew-ingest` is the largest crate in the workspace at 7,457 tracked lines and
contains every seismic capability the project has: bounded SeedLink 3/4 framing,
strict miniSEED 2/3 admission, StationXML 1.2 epoch indexing, and the untracked
2,242-line live TCP/TLS transport.

No product binary depends on it. The complete set of workspace consumers is:

```text
xtask/Cargo.toml:14:eew-ingest.workspace = true
xtask/src/stationxml_fuzz.rs:4:use eew_ingest::{StationXmlLimits, ...}
```

`apps/eewd` depends on `eew-capture` and `eew-core`. `apps/eewctl` depends on
`eew-core`. Neither references `eew-ingest`. The daemon at
`apps/eewd/src/main.rs:91` still starts `GroundworkPipeline` over the synthetic
fixture path, exactly as it did before any ingestion code existed.

The consequence is that Phase C produced a horizontal slice, not a vertical one.
Two well-built halves — an ingestion library and a capture pipeline — exist and
have never been connected. `SC-CR-01` cannot leave `partial` until they are,
and every phase after C inherits that block.

This is a wiring gap, not a defect in either half. Both sides already expose the
types the seam needs.

## Finding 2 — effort allocation still favors audit scaffolding

Measured tracked lines at the reviewed commit:

| Category | Lines |
|---|---|
| `xtask/src/provider_audit*` — one-shot provider probes | 29,088 |
| Production crates `eew-*` including inline tests | 12,077 |
| `internal/**/*.md` governance and evidence prose | 23,161 |
| `xtask` build, CI, gate, provenance tooling | 4,234 |
| Product binaries `eewd` + `eewctl` | 390 |

Audit tooling exceeds product code by roughly 2.4 to 1, and governance prose
nearly doubles it. The reorientation prompt required audit tooling to grow only
when a real product boundary needs it. Recent commits do follow that rule; the
ratio reflects accumulated earlier work rather than current practice.

The `provider_audit` tree has discharged its purpose — ADR-0026 selected the
region and provider. It should enter maintenance and stop accruing lines.

## Finding 3 — format correctness rests on pre-1.0 dependencies

Three registry crates carry the entire format-correctness story:

| Crate | Version | Role |
|---|---|---|
| `seedlink-rs-protocol` | 0.4.0 | v3/v4 frame structure |
| `miniseed-rs` | 0.2.1 | waveform record decode, v3 CRC |
| `stationxml-rs` | 0.2.4 | inventory decode |

All are early pre-1.0 releases. The existing mitigation is genuinely strong —
project-owned bounds checked before any decoder call, panic containment,
decoded-count cross-checks, and independent semantic validation. The residual
exposure is silent misinterpretation of a structurally valid record, which
containment cannot detect. The matrix already records the absent
official-libmseed differential corpus; this review confirms it as the highest
remaining correctness risk in the ingestion path.

## Finding 4 — the completion contract is a self-graded instrument

`cargo xtask completion-status` validates schema, row count, identifier
uniqueness, state vocabulary, and the qualification flag. It does not and cannot
verify that a row marked `implemented` corresponds to reachable behavior.
Finding 1 is the concrete demonstration: `SC-AD-01` and `SC-AD-02` are correctly
marked `partial` on their own terms, yet nothing in the contract detects that
their subject has no consumer.

The command remains valuable as a discipline device. It should not be read as an
independent audit of the tree.

## Observed gate results

Executed on the reviewed working tree, Windows x86-64, pinned Rust 1.97.0:

```text
cargo build --workspace                              clean, 22.02s
cargo nextest run --workspace --all-features         300/300 passed, 0 skipped
cargo xtask completion-status --json                 exit 1, as designed
```

The completion command reports 97 total rows, 96 required, 16 implemented, 15
partial, 65 not implemented, zero externally blocked, one superseded, zero
invalid or stale, `software_complete = false`, `operationally_qualified = false`.

`STATUS.md` records 278 nextest cases against the current 300. The difference is
the untracked transport work and is stale in the conservative direction. No
other divergence between records and observation was found.

The complete `cargo xtask ci` aggregate and hosted CI were not re-executed for
this review. Their last recorded results are not restated here as observations.

## Capability boundary confirmed

The absence claims in `README.md` and `STATUS.md` were checked against the
dependency graph and hold exactly. The workspace contains no UI, rendering,
plotting, or serving dependency of any kind — no `egui`, `tauri`, `iced`,
`slint`, `dioxus`, `leptos`, `wgpu`, `plotters`, `axum`, or WebSocket crate. No
detector, picker, associator, locator, magnitude estimator, ground-motion
product, alert policy, distribution protocol, or client exists.

Progress against the thirteen-phase roadmap: Phase A and Phase B complete, Phase
C partially implemented and unintegrated, Phases D through M absent.

## Working-tree state

`crates/eew-ingest/src/transport/` is untracked: four files, 2,242 lines,
implementing deadline-bounded connection, negotiation, reconnect and resume
state, and a security profile that structurally cannot fall back to plaintext
after a TLS failure. It builds and its focused tests pass within the 300-case
run. It is not committed and is therefore not covered by any recorded gate.

## Recommended next action

Implement the ingest-to-capture seam as the next bounded milestone: a configured
SeedLink session whose received frames are persisted through the existing
immutable capture path, reachable from `eewctl` and `eewd`. Both halves exist;
the milestone is wiring, provenance threading, and failure behavior, not new
subsystem design.

Commit the untracked transport work first so that the seam is built on a
gated tree.
