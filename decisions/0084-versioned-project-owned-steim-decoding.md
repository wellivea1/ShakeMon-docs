# ADR-0084 — Versioned project-owned Steim decoding

- Status: accepted for experimental implementation
- Date: 2026-09-08
- Decision owners: maintainer-directed completion campaign, Codex implementation
- Related boundary: miniSEED samples, SC-AD-01, subsequent Gate A input evidence
- Supersedes: legacy Steim sample decoding for new admission; old readers remain

## Context and options

The independent natural comparison recorded with [ADR-0083](0083-exact-metadata-epochs-and-versioned-provider-admission.md)
found that miniseed-rs 0.2.1 adds D0 to X0. Its encoder always writes zero D0,
which hid the defect in the previous generated conformance cases. Inspection
also identifies reversed little-endian byte/halfword lanes and signed arithmetic
that can panic on overflow. A post-decode constant adjustment cannot repair all
of those cases or validate the reverse integration constant.

Options considered:

- Post-decode adjustment: small, but the dependency may panic first; does not
  repair lane order or provide complete sample-integrity checks.
- Vendor and patch the whole dependency: preserves its header cross-check but
  copies a much larger maintenance surface, including unchanged codecs.
- A bounded project-owned Steim-1/2 decoder after existing strict header/CRC
  admission: narrow changed surface, explicit semantics and no new dependency.

## Decision

Select the project-owned Rust decoder for current Steim-1/2 admission. The
existing bounded project header parser is authoritative on this path; it keeps
source identity, time corrections, rates, quality, record-size/sample-capacity
limits and v3 CRC validation. The faulty dependency sample decoder is not invoked
before it. Other encodings retain the guarded dependency and header cross-check.

The decoder emits X0 for the first difference, ignores D0's link to the previous
record, retains wire order for byte and halfword lanes, sign-extends each packed
Steim-2 width and integrates with explicit 32-bit wrapping. It checks reserved
control flags, defined packing codes, available differences and exact final Xn.
A first frame without D0 is rejected. Unused differences after the declared
sample count do not become samples. Xn/control disagreement is a typed rejection,
including cases where libmseed emits a warning or ignores the control flag.

Current admitted records identify
`miniseed-rs/0.2.1+eew-preflight/2+eew-steim/1`. `MiniSeedAdmissionProfile::LegacyV1`
and explicit miniSEED/SeedLink admission functions retain preflight/1 behavior
for evidence reproduction. New application decoding defaults to CurrentV2.
Raw bytes and hashes are identical across interpretations. Existing header-only
inspection and normalized profile hashes are unchanged because those inspections
do not decode samples. No released file is rewritten.

## Consequences and validation

The project now owns a small untrusted sample decoder and its conformance burden.
Natural development checks expose changes in both France and Southern California.
Previous conditioned-output comparisons remain historical records and cannot
qualify the current parser. Bind decoder identity into the downstream count basis
and its reset logic, then regenerate the consumed count path before further
scientific promotion; morphology, protected evaluation and external review remain
separate outstanding gates.

The [correction result](../evidence/reports/2026-09-08-steim-decoder-correction.md)
owns exact tests, source identities, observed warnings, negative cases and natural
reference checks. Roll back a defective current decoder by stopping dependent
scientific processing or publishing a corrected reader; do not restore known
biased samples as an unmarked production default.

## Sources

- SEED 2.4 Appendix B, linked from [FDSN publications](https://www.fdsn.org/publications/).
- Pinned [libmseed 3.5.4 unpacking implementation](https://github.com/EarthScope/libmseed/blob/d6e6ad306de5b7bdde072e5a5e3d58ddcc11abd8/unpackdata.c),
  used as an independent software reference, not a production dependency.
- Locked miniseed-rs 0.2.1 source; no registry files or upstream history modified.
