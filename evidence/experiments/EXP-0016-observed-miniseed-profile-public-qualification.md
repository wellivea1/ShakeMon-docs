# EXP-0016 — Observed miniSEED profile public qualification

- Status: registered public-only before implementation or evaluation
- Owner: project maintainer
- Date registered: 2026-09-01
- Related iteration/gates/risks: Iteration 3, scientific lane S4g, exact raw-
  profile engineering invariant, DSP Gate A/C1 prerequisite, ADR-0077,
  ADR-0078, ADR-0079, EXP-0014, EXP-0015, R3, R15, R19, SC-AD-01,
  SC-WN-01, SC-WN-02, SC-RS-01, SC-RS-09
- Evidence class: future registered project-authored synthetic and fault-
  injection evidence
- Frozen machine registration:
  `EXP-0016-observed-miniseed-profile-public-qualification-registration.json`,
  SHA-256
  `4df1a28be6ee29e978d214488bb2d06a961fb75dc552de5ce21343b48c8ab5e0`,
  11,514 bytes

## Hypothesis

Project-authored records can reproduce all six normalized header signatures
discovered by EXP-0015. The production inspector can identify their exact raw
profiles, and the project production decoder, official EarthScope libmseed
3.5.4, and locked ObsPy 1.5.0 can accept them with exact authored integer-
sample and timing agreement while Blockette 1001's nonzero reserved octet
remains an uninterpreted identity/compatibility field.

This is an engineering invariant, not a natural-signal or scientific target.
Failure of one required signature makes the complete campaign terminal
`insufficient_evidence`; the signature cannot be dropped, normalized, or
rewritten.

## Causal information budget

The campaign may use only:

- public project source and deterministic project-authored bytes;
- the six nonreconstructive normalized signatures and aggregate secondary
  domains retained in the terminal EXP-0015 report;
- the official public FDSN format definitions;
- pinned public libmseed source and the locked public Python environment; and
- generated observations, warnings, hashes, and fail-closed mutations over
  those authored fixtures.

It may not open any private path, corpus object, record, sample, StationXML,
plan, production artifact, result, diagnostic, plot, review aid, or predecessor
amplitude-bearing outcome. It may not contact a provider.

## Profiles and standards boundary

All six exact profiles are 512-byte, miniSEED 2, big-endian Steim-2, 100 Hz
records with Blockettes 1000 and 1001, fixed/data offsets 48/64, quality
indicator `D`, I/O clock flag `0x20`, and otherwise zero registered flags.
Their exact signature IDs and distinguishing fields are:

| Signature ID | B1001 correction | B1001 reserved | Observed records | Classification |
|---|---:|---:|---:|---|
| `21da2bd1c5f0b65d535c707574d4c147d82b62bb1c205c499eac29d051736b0d` | 96 | 70 | 3 | legacy compatibility |
| `6b9114cf486cc9a9c0fd4e52ab9f7be976b081a001e8ac47e8ded40fa0545766` | 93 | 70 | 166,834 | legacy compatibility |
| `85bb6162de57353422cddbb37556351eb98adab5b08546f763146c3f8c43b75f` | 0 | 0 | 20 | reserved-zero baseline |
| `8e934d763f98c005315ef14e3270262241721b65ab9d87e36672a7ed5d736b3b` | 91 | 70 | 10,898 | legacy compatibility |
| `96224b7d74bfb6f2908d65452ad674a3045f4b3701c29b0c7865d69d6b4bea35` | 89 | 70 | 6 | legacy compatibility |
| `ebb13074bd98ef7e00f832ed74870d087c000929f1207dd30a16d5bf2e27ed13` | 94 | 70 | 19,922 | legacy compatibility |

SEED 2.4 expressly permits the observed positive microsecond corrections under
its optional 0–99 range. It identifies the following octet only as reserved,
and the miniSEED 3 mapping assigns it no meaning. Value 70 is therefore frozen
as opaque raw identity and explicitly is not called FDSN-conformant or given a
project semantic interpretation.

## Metrics and required cases

### Primary relations

For every signature:

1. the project inspector reproduces the complete exact signature;
2. the project decoder reproduces exact authored source, samples, rate,
   corrected start, expected-next time, timing basis, flags, and framing;
3. official libmseed 3.5.4 reproduces exact samples, rate, corrected start, and
   end-time relation; and
4. locked ObsPy 1.5.0 reproduces the same sample and timing relation.

External decoders need not expose the reserved octet. Their sample/time
agreement does not assign it meaning; project-authored raw hashes and the
project inspector bind it.

### Secondary domain

Positive fixtures collectively cover:

- declared sample counts 4 and 692 plus a 200-sample multi-frame case;
- timing-quality values 80, 90, and 100;
- actual Blockette 1001 frame counts 1, 2, 3, 5, 6, and 7;
- all six exact correction/reserved pairs; and
- deterministic concatenation and equivalent packetization.

### Fail-closed mutations

The frozen suite covers correction and reserved reclassification, a mutation
landing on another signature, timing quality, actual frame count, all raw
flags, encoding, byte order, record length, offsets, Blockette topology,
truncation, trailing data, impossible counts, payload/sample identity,
concatenation, packetization, manifests, observation hashes, deterministic
summary, caps, atomic output, and no clobber.

Changing only the reserved octet must change raw/signature identity while
leaving project-decoded samples and time unchanged. That establishes absence
of hidden project semantics; it does not qualify an unregistered pair.

## Resource and latency budget

- Maximum positive records: 64.
- Maximum mutation cases: 256.
- Maximum record size: 512 bytes.
- Maximum complete artifact: 16,777,216 bytes.
- Network: disabled during generation and evaluation.
- Outputs: fresh, atomic, no-clobber, deterministic.
- Latency: no captured or modeled EEW latency claim.

## Calibration and uncertainty test

Not applicable. These are exact byte, sample, time, and identity relations over
project-authored records. Confidence intervals, natural calibration, and
scientific thresholds are outside the campaign.

## Continue criteria

Public-only implementation or test defects may be repaired while the six
signatures, tool versions, relations, observed secondary domain, mutation
classes, caps, result use, and claims remain unchanged. No private access is
authorized by the continue rule.

## Kill criteria

Stop on private access, provider contact, signature drop/rewrite/merge,
semantic use or standards-conformance relabeling of reserved 70, inability of
any required decoder to accept a positive signature with exact sample/time
agreement, omission of a required domain/mutation, nondeterministic or partial
output, or relabeling as DSP Gate A, C1, detector, latency, warning, or
operational evidence.

## Promote criteria

Pass only if all six signatures, the complete secondary domain, every three-
decoder relation, every mutation, deterministic rerun, cap, focused Rust/
Python gate, and exact-tree `cargo xtask ci` pass. A pass authorizes only a
distinct natural C1 registration after the public source and terminal evidence
merge. It does not authorize private access by itself.

## Provenance and rights

- ADR-0079 SHA-256:
  `7bab7102ff8021f745e48c607562fa2fadf6b063c838d69484279244be82b0d9`.
- EXP-0015 report JSON SHA-256:
  `911a5485e0f7d91fa4d9a71b30e9f64ee4283e448e0a463041b07cd09dca5d14`.
- FDSN SEED 2.4 reference manual, Chapter 8, Blockette 1001.
- FDSN miniSEED 3 appendix mapping from miniSEED 2.4.
- EarthScope libmseed 3.5.4 at
  `d6e6ad306de5b7bdde072e5a5e3d58ddcc11abd8`, Apache-2.0.
- ObsPy 1.5.0 under the locked research environment.
- Public project source and project-authored fixtures remain GPL-3.0-only.
  External tools retain their own terms. No provider-data redistribution or
  professional patent/FTO conclusion is added.

## Results

Not run. The registration merged before public implementation or evaluation
and authorizes no private access.

## Decision

Implement the six-signature public fixture and three-decoder gate exactly as
registered. Retain all warnings and negative results. Only a complete pass may
precede a distinct C1 registration.
