# Early viewer acceptance walk (campaign §21)

Date: 2026-08-18
Console: public `main` at the commit adding AccessKit coverage.
Method: the console run on a real 1920×1080 display, each item attempted as a
reader would attempt it, plus the headless tests named per item.

Campaign §21 lists eight things a user must be able to do before real event
products exist. **Five are satisfied. One is satisfied in structure but not
exercised. Two are not satisfied, and neither can be satisfied by display work.**

The two unsatisfied items are recorded as unsatisfied rather than closed by
approximation. Both need a producer that does not exist, and building a product
contract to tick an acceptance box would put the contract's shape at the service
of this checklist instead of the science.

## Verdicts

| # | Item | Verdict |
| --- | --- | --- |
| 1 | replay the deterministic scenario | **satisfied** |
| 2 | inspect source revisions | **structural only** |
| 3 | distinguish rupture from P/S arrivals | **satisfied** |
| 4 | inspect intensity-layer provenance | **not satisfied** |
| 5 | identify stale and extrapolated areas | **satisfied** |
| 6 | observe packet/station faults | **partly satisfied** |
| 7 | observe cancellation/expiry | **not satisfied** |
| 8 | pause, seek, and step deterministically | **satisfied** |

## 1. Replay the deterministic scenario — satisfied

The bundled finite-fault scenario is built from `eew-products` types, runs
entirely offline, and is deterministic: no clock, no randomness, no network. The
same products render the same frames, held by
`map::tests::a_whole_map_renders_deterministically` and by the nine golden
frames rendered from the frozen reference vector (`9faaeccc…`).

## 2. Inspect source revisions — structural only

The inspector's provenance section prints the source revision id of every
product that has one, alongside product id, model id, and evidence class. So the
*mechanism* is there and is asserted by
`a11y::tests::the_inspector_states_in_text_what_the_map_shows_in_pixels`.

What cannot be done is inspect a *sequence* of revisions, because the scenario
has exactly one (`bundled:3`). A revision chain requires a source estimator
emitting successive revisions, which is Lane F. Recording this as "satisfied"
would claim the reader can follow a source as it updates, and they cannot —
there is nothing to follow.

## 3. Distinguish rupture from P/S arrivals — satisfied

Three separations, deliberately redundant:

- **Geometric class.** Rupture is *area on the fault trace* — small cased
  squares. Wavefronts are *cased curves*. planning/12 §2 requires the two never
  be visually conflatable, and the classes differ before colour is considered.
- **Dash.** P is solid, S is dashed 7–4. Held by
  `golden_frames::the_two_fronts_remain_distinct_without_colour`, which measures
  the longest unbroken run of stroke in a **desaturated** frame: 32 px for the
  solid front against under 24 px for the dashed one.
- **Hue.** P cyan, S violet, rupture red, mutually ≥25 ΔE and each clear of the
  field ramp (`tokens::tests::budgeted_hues_clear_the_field_ramp`).

The desaturated golden frame was reviewed by eye as part of the montage: the
outer front reads solid and the inner dashed with no colour at all.

## 4. Inspect intensity-layer provenance — not satisfied

**There is no intensity layer.** The dominant surface is PGA, a physical
measure. The console's intensity *rendering* path exists and is tested —
`legend::Surface::Intensity`, `ramp::MMI_CLASSES`, `ramp::mmi_legend`, the
stepped-ordinal treatment of §5.5 — but nothing can select it, because no
product supplies intensity.

The display must not close this gap itself. `eew-products` has
`intensity::mmi_from_pga`, so the console *could* convert its PGA grid and paint
MMI. That would be the UI inventing science, which planning/14 §2.2 forbids
outright: a ground-motion-intensity conversion equation is a scientific step
with its own basis, uncertainty, and validity domain, and its output needs its
own product identity and qualification to be inspectable at all. Converting in
the renderer would produce an intensity surface whose provenance is "the display
did it", which is precisely what this acceptance item exists to prevent.

**Assigned to Lane G** (task #16, ground-motion / intensity / fault products):
an intensity grid product with declared basis (`MmiBasis`), model id, and
qualification. The console then selects it as a dominant surface and this item
closes without any new rendering work.

## 5. Identify stale and extrapolated areas — satisfied

Two hatch families, deliberately different in direction and pitch (10 px rising
for beyond-support, 9 px falling for stale) so a cell carrying both beats rather
than merging into one denser grid. Stale cells additionally lose 55% of their
chroma. Cells the product declines to report are **not painted at all**, and the
legend names the unpainted state explicitly as `No value — unpainted, not zero`.

The inspector states the same facts as text per cell: `extrapolated` and
`no support` chips, the support count, the data age, and for a withheld cell the
reason (`no value at this cell`, `outside the model's supported region`) rather
than a number. `inspect::tests::a_missing_cell_yields_no_number_at_all` holds
the type-level version: `CellValue::Withheld` has no value field.

Visible in the bundled scenario without hunting: a coverage gap on bearing 118°
and a hatched margin beyond 110 km.

## 6. Observe packet/station faults — partly satisfied

**Station faults: satisfied.** The health ring of §6.3 is implemented and the
bundled scenario now exercises every state:

| Station | State | Encoding |
| --- | --- | --- |
| SYN01–05 | reporting | 2 px `text-primary` ring, fill on the field scale |
| SYN06 | stale (9.6 s) | hollow ring in `text-tertiary`, **no fill** |
| SYN07 | clipped | complete ring with a **notch** cut from the top |
| SYN08 | silent (42 s) | hollow ring, no fill |

SYN07 and SYN08 were added for this walk. The renderer already drew both states
and no fixture reached either, so the item could not be checked by looking — a
drawn state that no fixture reaches is a state nobody has seen. Verified at 5×
magnification on the display: the notch is unmistakable beside a complete ring.

A stale station withholds its fill rather than offering a colour, because a
value that old must not be read off the scale.

**Packet faults: not satisfied, and honestly reported as such.** The status rail
lists Acquisition, Admission, Continuity, DSP, Detection, Association and
Products, and every one reads `not implemented` in `text-tertiary` with no
status light. The console is not pretending to a pipeline it does not have. Real
packet-level faults arrive with Lane H's service and diagnostics.

## 7. Observe cancellation/expiry — not satisfied

No decision exists to cancel or expire. planning/14 §8.4 specifies the banner
treatments (issue / update / cancel / expire, `fail-dim` background, 3 px left
border, never modal, collapsing to the event log on expiry) and none is built,
because there is no decision record type and no producer of one.

This is deliberately left open. A banner driven by a fixture would demonstrate
the *banner*, not the lifecycle, and the lifecycle is the thing the item is
about: that a reader can see a warning withdrawn and understand that it was
withdrawn. **Assigned to Lane G/H.**

## 8. Pause, seek, and step deterministically — satisfied

Transport: reset, ±1 s, ±0.1 s, play/pause, end, plus a full-width scrubber.
Keyboard equivalents for all of it (`keymap::BINDINGS`), and the F1 overlay
renders the same table the dispatcher matches on, so a key shown is a key that
works (`keymap::tests::every_action_has_a_binding`).

Determinism: the clock is interpolated, products never are. Replay stops at the
end and does not wrap, because a silent restart would read as new activity.
Scrubbing pauses playback and releasing does not resume it.

## Accessibility (§10), checked in the same pass

`a11y.rs` runs the real panel code in a headless `egui::Context` with AccessKit
enabled and reads the resulting tree. It found three defects that looked
perfectly correct on screen:

1. **The navigation rail produced no accessible nodes at all** — it is drawn with
   the painter, which emits nothing. Four destinations were invisible to
   assistive technology. Test message before the fix: `Map is not in the
   accessibility tree: []`.
2. **All nine layer rows announced as anonymous checkboxes.** The name was drawn
   *beside* an unlabelled box. Each now carries its name and its evidential
   basis.
3. **Every state chip was unreachable.** Chips are painted galleys, not widgets,
   so `DEVELOPMENT UNQUALIFIED`, `NO WARNING CAPABILITY`, `not produced`,
   `review only`, `extrapolated` and `clipped` — the console's entire set of
   qualifications, the states a reader must not miss — emitted no nodes. Chips
   now declare a node whose name includes the tone word, because the tone is
   carried by colour and colour alone is not an encoding.

All three fixes were verified to be load-bearing by neutralising them and
confirming the tests fail.

UI scale ×1.0 / ×1.25 / ×1.5 exposes the same count of named controls, which is
the reserved-space rule made checkable.

One limitation stands: section headers are displayed in caps and reach the tree
in caps, and some screen readers spell out runs of capitals. The information is
present; the alternative is a second copy of every heading maintained only for
the tree. Recorded rather than fixed.

## What this walk does not establish

The console renders a fixture. Nothing here is evidence about ground motion,
about detection latency, or about warning performance. The bundled surface comes
from a project-authored synthetic attenuation relation with no regional
validity, and it is labelled `development_unqualified` in the app bar, the
identity chip, the status rail, the inspector, and every product card.

Software complete: **false**. Operationally qualified: **false**.
Warning capability: **absent**.
