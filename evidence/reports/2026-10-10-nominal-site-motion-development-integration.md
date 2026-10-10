# Nominal-site motion reference integration — 2026-10-10

Engineering conformance for `eew.product.nominal-site-motion/1`; no scientific
selection, natural source accuracy, captured latency or qualified impact claim.
Source candidate `7db39dd0cba4ef1394c9bf55756e857feb66f185`, tree
`5d7c7981fb226afd3c56fe280ff60f3aaec9a9fe`.

## Consumed behavior

The backend evaluates original source prediction/component-MMI and direct-motion
operators at saved nominal surface coordinates, rather than sampling their grids.
One bounded product per site keeps separate parent tracks, revisions, raw payload
hashes, configuration identities, units, support and original leases. It omits
exact coordinates and coordinate hashes. Horizontal radius, elevation, measured
site response, source/model applicability and total uncertainty are explicitly
not propagated; the released unavailable-impact statement remains supported.

The client binds current site revision, the complete current parent set and
original parent identities before displaying values. Missing clocks, stale
snapshots, ahead-of-clock references, product/parent expiry and stale samples
withhold values. Retries are idempotent; rewind reconstructs the point product;
editing revises it, and deletion erases it with private stream history. Capacity
and message refusals are bounded; optional references cannot exceed remaining
change/byte budgets or block ordinary scientific publication.

## Numerical and failure checks

Authored full Mw checks exercise the actual backend producer. Point values match
native centres, an independent meridian-distance/attenuation construction and
the existing named-model oracle-checked scalar operator. Native ML, incompatible
measure/source scope, unsupported geometry, inactive sites, expiry, missing or
malformed inputs, input capacity, message pressure and maximum-length parent IDs
have focused checks. Accessibility checks inspect unavailable leaf value nodes
because label/text-run nodes both carry the same displayed text.

Retained development inputs: two contexts, 52 original fields, 1,128 points
(native centres and station/offset targets); 352 supported and 776 unavailable.
Independent scalar comparison retains exact support/winner/age/clipping states.
Maximum absolute differences: SI amplitude 3.3881317890172014e-21, distance
8.526512829121202e-14 km, MMI 0. Original parent payloads are unchanged.
The clock boundary is historical scientific replay with modeled complete-frame
availability; this is neither a statistical holdout nor captured latency.
Compatible natural Mw and four-station natural source coverage remain absent.

[Independent generator](2026-10-10-nominal-site-motion-reference.py) reads the
existing private development subset; no acquisition is performed. Run it from
the source workspace. Supply its output and the original subset via
`EEW_NOMINAL_SITE_REFERENCE` and `EEW_NOMINAL_SITE_CASES` to the ignored backend
`retained_natural_nominal_site_references_match_independent_operator` test.
`EEW_NOMINAL_SITE_RESULT` optionally retains the compact result.

Input subset SHA-256:
`4a551d360ffb4de045e20f56b5fd9c9423c7d735b0d80508d580e5409cdb45f1`.
Generator SHA-256 (LF source bytes):
`0d6337677dfcb144df2bb457f023f0d5a00cbd86d9173927be870bd570573b36`.
Independent expected output SHA-256:
`a98cd6e9f44e6e8c4b98419713a52554062e02b3436c8574d00ae4305743c474`.
Natural result SHA-256:
`bb8f984f7dc1e4e3e7095dc2db02672e47b64e9fde211106a96926a3a8e64fa4`.

## Integrated validation and delivery

Full `cargo xtask ci` at `7db39dd` passed with terminal exit 0: 2,110 Rust tests / ten default opt-in skips, one doctest, 406 locked Python tests / one deselected, 23 legacy / 30 current libmseed cases and 43,785 parser smoke cases. Workspace/fuzz strict Clippy, original Rustdoc, dependency and repository checks pass on Windows x86_64 MSVC / Rust 1.97.0 with one worker.
Retained integrated JUnit: 2,110 cases, zero failures/errors.
The first aggregate at `1fd5a2c` passed 2,109 tests and failed the pinned demo
capability-list comparison. Historical-only advertisement fixes that regression
without changing the golden reference. Both aggregate logs and JUnit are retained.

Earlier development failures were a stale-epoch command fixture, lint findings,
and accessibility node ordering/duplicate counting; the final consumer checks
use leaf values. No scientific strategy or protected threshold changed.

[Compact receipt](../../../target/validation/nominal-site-validation-20261010.json)
SHA-256 `be148b2e22dcb46fed23aeed2c291288410c037b2f6dc7604368afeebe8485aa`
pins final/failed aggregate, natural input/result and completion assessment.
The final-candidate ignored natural test also passes; its result bytes are
unchanged. Completion remains false: 20 implemented, 44 partial, 32 unimplemented,
one superseded row and zero invalid/stale rows. No merge or public release.
