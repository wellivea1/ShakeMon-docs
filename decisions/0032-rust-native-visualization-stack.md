# ADR-0032 — Visualization is Rust-native; the browser client is retired

- Status: accepted
- Date: 2026-08-18
- Decision owner: maintainer (`wellivea1`)
- Related decisions: ADR-0031 (corpus), `planning/12` (product semantics),
  `planning/14` (UI design specification, created with this ADR)
- Supersedes: the provisional Tauri 2 + TypeScript + Svelte UI stack named in
  `planning/01` and `planning/13`, and the browser prototype landed in public
  PR #25 (`apps/eew-viewer`)

## Context

The provisional UI stack was Tauri 2 with a TypeScript/Svelte frontend. Public
PR #25 implemented a browser-based replay prototype against the frozen vector.
Three things changed the assessment:

1. **Maintainer direction (2026-08-18):** visualizations must be Rust-native,
   not browser-based, and the browser prototype does not read as good
   technical software — weak visual separation between elements and poor UI
   flow.
2. **Verifiability.** The available preview surface does not execute module
   scripts, so the browser client's rendered appearance could not be verified
   at all in this environment. A native renderer can be driven offscreen and
   compared against golden frames deterministically — the visual output
   becomes testable evidence rather than an unverifiable claim.
3. **Toolchain coherence.** The workspace is a single pinned Rust toolchain
   with strict gates. The browser client imported a second toolchain (Node,
   npm, Vite, Svelte) whose supply chain and formatting rules sit outside
   `cargo xtask ci`. A native UI keeps every merge candidate under one gate.

## Decision

1. The production visualization stack is **egui + eframe over wgpu**,
   immediate-mode, pure-Rust, in two new workspace members:
   - `crates/eew-viz` — rendering primitives only: color ramps, projections,
     field-to-texture conversion, marker and front painting, numeric
     formatting. Pure functions over `eew-products` types; no windowing; unit-
     and golden-testable headlessly.
   - `apps/eew-console` — the eframe application: panels, interaction, replay
     state. Consumes products in-process now; adopts the Lane H IPC contract
     when the background service exists, without changing product semantics.
2. `planning/14-native-console-ui-design-specification.md` is the owning
   document for layout, color, typography, interaction, accessibility, and
   performance budgets. `planning/12` continues to own what products *mean*;
   `planning/14` owns how they *look and behave*.
3. `apps/eew-viewer` (browser) is **deprecated immediately**. It is removed
   once `eew-console` passes the §21 early-viewer checks of the campaign
   prompt; until then it is frozen — no further investment. Its jsdom contract
   tests retire with it; the equivalent checks move to `eew-viz` unit tests
   and golden frames.
4. The self-contained HTML viewer inside `research/eew-reference` is a
   research fixture for the offline package, not a product surface. It is
   unaffected.

## Alternatives considered

- **iced** — retained-mode, Elm-style. Cleaner state model for forms, but
  custom map rendering (field textures, cased strokes, hatching) is the core
  of this application, and egui's painter plus wgpu paint callbacks are the
  stronger fit. Rejected.
- **Slint** — declarative DSL, strong tooling, but introduces a second
  language for UI definition and a royalty-free-license decision. Rejected.
- **Keep Tauri/Svelte** — rejected by maintainer direction; also keeps the
  webview dependency and the unverifiable-rendering problem.
- **bevy** — a game engine is more runtime than this instrument needs.
  Rejected.

## Consequences

- **License review is step zero.** The egui/eframe/wgpu dependency tree must
  pass `cargo deny check` before any code lands. If the tree cannot pass the
  current policy, this ADR is re-opened rather than the policy quietly
  loosened. Bundled fonts (Inter, JetBrains Mono) are OFL-1.1 and ship with
  their license texts.
- **Golden-frame verification becomes possible and required.** `eew-viz`
  renders the frozen scenario offscreen at fixed replay times and compares
  against committed reference images with a declared tolerance. The §21
  early-viewer acceptance stops depending on an environment that cannot
  execute scripts.
- **Accessibility is hand-carried.** egui integrates AccessKit for chrome
  widgets; the map canvas itself is pixels, so the inspector panel is the
  textual equivalent of everything the map shows, and that equivalence is a
  spec requirement (planning/14 §10), not a hope.
- **Node/npm are no longer required** for any gated path. They remain
  installed for the frozen prototype until its removal.
- Binary size grows by the wgpu stack; this is accepted for an instrument
  application.

### Maintainer-approved maintenance review — 2026-11-13

The maintainer explicitly approved exceptions for RUSTSEC-2026-0370,
RUSTSEC-2026-0371 and RUSTSEC-2026-0372 after reviewing the nine-line proposal.
These are informational maintenance notices for `zvariant`, `zbus_names` and
`zvariant_derive`, whose code moved into zbus 6. Current
[AccessKit Linux integration](https://github.com/AccessKit/accesskit/blob/main/adapters/unix/Cargo.toml)
still requires zbus 5; upgrading egui alone does not remove that dependency.
Retain native accessibility and the existing renderer, features and platforms.
The exception changes only those three IDs in `deny.toml`. Vulnerability,
unsoundness, yanked-package, source and license controls otherwise remain.
Reassess on every AccessKit upgrade, remove the exceptions after its zbus 6
migration, and immediately reopen any exception whose advisory is reclassified.
This decision supplies no independent accessibility or security qualification.

## Rollout

1. `cargo deny` review of egui/eframe/wgpu at the chosen pinned versions.
2. Scaffold `eew-viz` with ramps, formatting, and projection plus their unit
   tests (ramp monotonicity, contrast ratios, formatting rules).
3. Golden-frame harness against the frozen vector.
4. `eew-console` shell per planning/14 layout; §21 checks; then delete
   `apps/eew-viewer`.
