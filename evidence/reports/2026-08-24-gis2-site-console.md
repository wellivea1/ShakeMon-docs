# GIS-2 monitored-site console and map interaction — 2026-08-24

## Verdict and scope

Engineering gate **E: pass** for the bounded GIS-2 client path. Public
implementation commit `9f1e67f289034a8854df55f3e7df025b5cf29f67`, exact tree
`533f71be0e3870fcec99fd16b6d73acf63247d5b`, was merged by PR #80 as
`28ca148c3f36c2e2fd23e45e7d56b3a9550f44f5`. Physical review then exposed a
display-precision provenance defect. Corrective commit
`3991eddb55512e42e3574c475ebdd170b1880359`, final exact tree
`5fee99f1c021f759812e316ba637a43344697cd1`, was merged by PR #81 as final
public main `8c46fea1c95d6540f322a2a8c820ca77078c2921`.

The pass covers strict typed projection of monitored-site and value-free
unavailable-impact products, client-local drafts, one-shot map capture,
explicit create/replace/delete/select commands, persistence choice, stable-ID
map selection, deterministic live site marks, stale/reconnect refusal,
accessibility, and one-machine physical interaction. It closes the planned
GIS-2 client package over the previously completed backend/protocol/privacy
foundation.

This is evidence class 5 registered synthetic/fault-injection evidence, class 6
component/conformance evidence, and class 7 one-maintainer-machine visual and
interaction inspection. It is not scientific, available-site-impact,
site-impact-accuracy, warning-time, live-latency, supported-platform,
independent-review, privacy-certification, penetration-test, or operational
evidence. Scientific C1 remains `insufficient evidence`. No software-
completion matrix row changes state.

## Typed projection and command boundary

The console now decodes `eew.local-client.monitored-site-state/1` and
`eew.product.site-impact-unavailable/1` from canonical protocol/product-
envelope version 2. It validates payload schema, envelope/payload revision,
product identity, and each typed payload before exposing it. Duplicate backend
products claiming the same site identity are treated as ambiguous and withheld
rather than silently selecting one. Unmatched or multiple impact statements
produce no chosen value.

The bounded console request queue creates canonical version-2 create, replace,
delete, and select-site commands. A bounded 64-entry deque retains validated
command answers only long enough for multi-frame UI workflows and is cleared by
a replacement snapshot. Accepted-but-not-completed answers remain pending;
completed/rejected/failed/superseded answers reconcile explicitly. Queue,
connection, identity, missing-artifact, and terminal command failures keep or
clear local state according to the tested operation rather than pretending a
mutation succeeded.

The backend remains the authority for site ID, revision, persistence, current
configuration, and unavailable-impact state. The console does not author a
site ID, revise the product store, or derive science.

## Draft, save, edit, delete, and selection behavior

The collapsible right map column now has a third `Sites` tab. `New site` opens a
client-local draft with bounded label, latitude/longitude, optional elevation,
horizontal uncertainty in metres, active state, and an explicit session-only or
local-file persistence choice.

`Use next map click` arms exactly one capture. Only a click inside the admitted
map content fills the draft; it sends no command and samples no scientific
field. A separate `Save site` action sends the complete draft. Ordinary map
click inspection and pinning do not save a site. Existing site marks select the
backend-owned opaque identity and, while connected coherently, verify it with a
presentation-only select command.

Edit opens the exact backend revision and refuses apply if a newer revision or
current snapshot makes it stale. Delete is a two-step `Delete site` / `Confirm
delete` control carrying the expected revision. Mutations are disabled without
a coherent current backend snapshot; frozen selection can remain local without
issuing a command. A current replacement snapshot from which the edited site is
absent clears the coordinate-bearing replacement draft, map-pick arm, selection,
and pending delete confirmation.

Session-only remains the default. Choosing local-file persistence states that
`eewd --site-registry PATH` is required and that the backend refuses the save
atomically if persistence is unavailable.

## Live map marks and spatial topology

`eew-viz::marks` draws each current private site live through the native scene:
a cased diamond at the declared coordinate, a larger diamond plus centre dot
when selected, and an additional X when inactive. Selection/inactivity therefore
remain distinct without colour. Off-map marks are omitted. Hit testing uses the
same display transform and returns the backend opaque site ID; context labels
reserve space around the marks.

These are vector-like scene primitives evaluated each frame, not a bitmap asset
or a sampled shaking texture. They carry no scientific hue or value. The
scientific scalar grid remains its published rectangular topology with exact
shared edges. Cosmetic rectangular-to-hex resampling remains prohibited;
hexagons require an explicit versioned hex product.

## Site-impact honesty

The selected-site inspector shows the exact site fields only after explicit
selection. The only current impact view is the typed backend statement:
availability `unavailable`, its reason, and the explicit fact that location
uncertainty was not evaluated because no impact value was computed. It displays
no arrival, shaking, intensity, decision, or numeric site value.

Available site impact remains deferred until authoritative source/arrival/
ground-motion products and registered uncertainty propagation exist. The UI
never samples the rendered demonstration field to manufacture a value.

## Location privacy and accessibility

The tab labels the view `LOCAL EXACT LOCATION — do not include this view in
reports` and states that drafts are unsaved until an explicit action. Default
map accessibility output reports only the number of private site marks and
explicitly says exact coordinates are omitted. After explicit selection, the
textual equivalent names the exact backend site/revision, coordinates,
uncertainty, source, persistence, active state, and unavailable/no-numeric-value
impact state.

All site controls have AccessKit names. Tests prove unselected tab/map text does
not contain the fixture coordinates, selected text is complete, and marker
selection/inactivity have non-colour geometry. This is a bounded local-
presentation privacy design, not a claim that any screenshot containing an
explicitly selected private site is safe to publish.

## Registered failure and recovery coverage

The focused and aggregate suites cover:

- exact version-2 shapes for all four client site requests;
- bounded command-result history and snapshot clearing;
- schema, revision, impact-product identity, and duplicate-site ambiguity
  refusal;
- revision-exact site/impact joins with no silent producer choice;
- map capture changing only an unsaved local draft;
- create completion closing a draft and rejection preserving it;
- selection rejection or missing artifact clearing the selection;
- stale replacement refusal and current-snapshot deletion clearing private
  local edit state;
- stable-ID site hit testing, deterministic active/selected/inactive geometry,
  and off-map omission;
- aggregate-before-selection and exact-after-selection accessibility text;
- fixed-decimal focus/blur preserving the original higher-precision map
  coordinate and `map_click` provenance, while an intentional representable
  edit changes the source to `manual`.

The backend registry, persistence, restart/reconnect, optimistic mutation,
deletion/stream rotation, and diagnostic-redaction failures remain covered by
the preceding GIS-2 foundation evidence. No UI or backend failure creates a
station, event, source, warning, or scientific value.

## Physical Windows interaction

Two real patched/unpatched console passes ran against a local `eewd` and a
fresh temporary local-file site registry at replay T+40 on the bundled
deterministic scenario. Exact synthetic coordinates are deliberately omitted
from this report.

The first pass confirmed the Sites tab, local draft, armed map click, explicit
local-file choice, keyboard-reachable save, backend sequence advance, opaque
site ID/revision, selected live diamond, exact-after-selection accessibility,
and explicit unavailable/no-numeric-value impact. It also found that focusing
and leaving the six-decimal longitude editor could commit display rounding and
relabel a map pick as manual.

The corrective pass repeated map pick, longitude focus, `Tab`, local-file save,
and registry inspection. The UI and persisted registry retained `map_click`;
the registry retained more coordinate precision than the six-decimal display.
An automated regression binds both the presentation-only round trip and the
intentional-edit transition. Both temporary registries were checked, the
console/daemon instances were stopped, and the exact temporary files were
removed.

The physical pass did not execute final delete confirmation; the two-step UI is
visible/accessible, while deletion persistence and stream erasure remain
covered by the registered backend integration suite. This is one-machine class
7 evidence, not supported-platform or representative-user acceptance.

## Complete local and hosted gates

One uninterrupted final `cargo xtask ci` on exact tree
`5fee99f1c021f759812e316ba637a43344697cd1` passed on
`x86_64-pc-windows-msvc` with Rust 1.97.0:

- 1,392/1,392 nextest cases, zero failed;
- one compile-fail doctest;
- formatting, all-feature workspace/fuzz checks, and strict Clippy;
- warning-free Rustdoc;
- both dependency advisory/license/source policy graphs;
- the 22-case EarthScope libmseed differential verifier;
- exact bundled-context verification;
- fuzz-smoke schema 8 with nine targets, 125 reviewed files, and 28,107 cases;
- typos, actionlint, and Taplo.

The earlier exact PR #80 tree also passed the complete gate with 1,391 tests.
GitHub Actions runs `32695609163` (PR #80) and `32697423844` (PR #81) each
terminated all 12 configured jobs before any step executed. Their empty job
step lists match the recorded billing/spending refusal. They contribute no
hosted Linux, macOS, additional-Windows, sanitizer, coverage, or independent
evidence. Merges followed ADR-0045 and the user's instruction not to wait for a
billing change after the complete local gates passed.

## Rights, dependencies, publication, and claim limits

No new crate/version/license, provider, dataset, waveform, station metadata,
map package, network source, credential, signing boundary, CRS database, tile
cache, geocoder, OS-location permission, or scientific model entered. Both
dependency-policy graphs pass.

The public changes contain Rust code and synthetic tests only. The physical
review used a local synthetic label and coordinates in an exact temporary file
that was removed; the coordinates are not transcribed into this report. No real
user location was recorded or published.

## Completion disposition and next action

The planned GIS-2 backend and client packages are complete for current
value-free site impact. General CRS transformation, spatial indexing, optional
OS/geocoder input, export/consent flows beyond the explicit local UI, available
site-impact science, hosted platforms, independent privacy/security review, and
operational qualification remain absent.

The next bounded GIS action is the registered GIS-3 detailed-package format
comparison and parser-security spike: compare PMTiles v3 with GeoPackage
against actual immutable-local-context requirements, licensing/attribution,
resource bounds, cold open/lookup/memory/package size/pan-zoom latency, parser
failure surface, and Windows packaging. Adopt neither format unless that
evidence justifies it. H1 physical user testing may continue as a standing lane.
