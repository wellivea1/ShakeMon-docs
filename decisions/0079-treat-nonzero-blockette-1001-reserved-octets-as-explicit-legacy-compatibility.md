# ADR-0079 — Treat nonzero Blockette 1001 reserved octets as explicit legacy compatibility

- Status: accepted
- Date: 2026-09-01
- Decision owners: project maintainer
- Related iteration/gates/risks: Iteration 3, scientific lane S4g, EXP-0015,
  EXP-0016, DSP Gate A, C1, ADR-0038, ADR-0077, ADR-0078, R3, R15, R19,
  SC-AD-01, SC-WN-01, SC-WN-02, SC-RS-01, SC-RS-09
- Supersedes: none. It narrows ADR-0078's public-qualification step after the
  terminal EXP-0015 census; EXP-0014 and EXP-0015 remain terminal.

## Context

EXP-0015 completed its registered value-free census over the unchanged ten-
object development scope. All 197,683 miniSEED headers were assigned exactly
once to six normalized signatures, with zero sample decode, StationXML,
catalog, failure, omission, or duplicate-assignment count. All signatures are
miniSEED 2, 512-byte, 100 Hz, big-endian Steim-2 records with Blockettes 1000
and 1001 and the same flags and framing. They differ only in Blockette 1001's
microsecond correction and reserved octet:

| Signature prefix | Records | Microsecond correction | Reserved octet |
|---|---:|---:|---:|
| `21da2bd1c5f0` | 3 | 96 | 70 |
| `6b9114cf486c` | 166,834 | 93 | 70 |
| `85bb6162de57` | 20 | 0 | 0 |
| `8e934d763f98` | 10,898 | 91 | 70 |
| `96224b7d74bf` | 6 | 89 | 70 |
| `ebb13074bd98` | 19,922 | 94 | 70 |

The FDSN SEED 2.4 manual defines Blockette 1001 as an eight-byte data extension.
Its fourth field is a signed microsecond offset; the manual recommends -50 to
+49 microseconds and expressly allows 0 to +99 at the user's option. The six
observed correction values are therefore representable under the stated
optional range. Its fifth field is identified only as a reserved byte. The
manual assigns no semantics to a nonzero value, and the FDSN miniSEED 3 mapping
provides no mapping for it. The evidence therefore cannot call octet 70 a
standard extension, quality value, version, or physical correction.

The production header inspector already preserves the exact octet and applies
no semantics to it. The production sample decoder, official EarthScope
libmseed, and ObsPy may tolerate it, ignore it, warn, or reject it. That behavior
has not yet been measured on project-authored records carrying all six exact
signatures. Silently changing 70 to zero would no longer test the observed
profile. Treating 70 as a defined field would invent a meaning absent from the
standard and the retained evidence.

The observed secondary domains are also wider than EXP-0014's frozen public
profiles: declared sample counts span 4 through 692, timing quality is exactly
80, 90, or 100, and Blockette 1001 frame count is exactly 1, 2, 3, 5, 6, or 7.
These values are header observations only, not amplitude or physical truth.

## Decision drivers

- Scientific effect: qualify the raw profile actually observed without using
  the reserved octet as a scientific variable or changing any DSP threshold.
- Critical-path latency: keep the campaign offline and public-only; add no
  runtime fallback, lookahead, sidecar, delay, or provider contact.
- Reliability/failure containment: require exact profile identity and external
  sample/time agreement for every signature; a missing signature cannot be
  dropped to obtain a pass.
- Determinism/replay: freeze exact authored bytes, samples, times, signature
  hashes, reference versions, relations, mutations, and artifacts before code.
- Licensing/data/patent/FTO: use only project-authored GPL-3.0-only fixture
  bytes and pinned external references under their own terms; add no production
  dependency or professional patent/FTO conclusion.
- Security/privacy: consume only the nonreconstructive EXP-0015 aggregate;
  reopen no private corpus, path, record, sample, or predecessor artifact.
- Operational cost and staffing: extend the existing miniSEED differential and
  locked Python seams rather than creating a decoder or validation framework.
- Migration/compatibility: preserve every released reader and terminal result;
  use distinct EXP-0016 fixture/evidence identities.

## Options considered

### Option A — Reject every nonzero reserved octet

Require Blockette 1001's reserved octet to equal zero in production admission.
This is conservative with respect to the field name, but it would make 197,663
of the 197,683 registered records ineligible before testing whether their
sample and timing semantics are independently reproducible. It would terminate
the current development-corpus path without measuring the narrow compatibility
question. Retained as rollback, not selected yet.

### Option B — Rewrite octet 70 to zero in fixtures or input

Normalize the observed byte before qualification or decode. This alters the
exact raw profile, changes content identity, hides a format deviation, and
would make public evidence inapplicable to the registered records. Rejected.

### Option C — Assign a project meaning to value 70

Interpret 70 as a version, quality, frame, vendor, or timing field. No standard,
provider statement, or retained evidence establishes such a meaning. Rejected.

### Option D — Preserve it as an opaque exact compatibility discriminator

Author the exact byte, retain it in the signature and provenance, assign it no
semantic effect, and require all three decoders to reproduce authored samples
and timestamps. Describe a nonzero reserved octet as legacy compatibility,
not demonstrated FDSN conformance. Selected.

### Option E — Qualify only the dominant signature

Use correction 93/reserved 70 because it covers most records and drop rare
variants. ADR-0078 prohibits profile- or record-selected narrowing: a profile
that cannot qualify leaves the successor insufficient. Rejected.

## Decision

Select Option D and preregister EXP-0016 as a public-only engineering campaign.

### 1. Freeze six exact compatibility signatures

1. Retain all six 64-character signature IDs and their exact common and
   distinguishing fields from the terminal EXP-0015 report.
2. Treat Blockette 1001 correction values as the exact set
   `{0, 89, 91, 93, 94, 96}`, not a tunable range. Pair correction zero only
   with reserved zero and every nonzero correction only with reserved 70.
3. Treat reserved 70 as an uninterpreted octet. It affects raw identity and
   profile classification but never sample values, time correction, quality,
   frame count, scientific inclusion, or a warning decision.
4. Label every reserved-70 profile
   `legacy_compatibility_nonzero_reserved_octet`; do not label it standards-
   conformant. Preserve the exact octet in preflight and future lineage.
5. Freeze the observed secondary domain separately: sample counts 4 through
   692, timing-quality set `{80, 90, 100}`, frame-count set
   `{1, 2, 3, 5, 6, 7}`, activity/data-quality/v3 flags zero, and I/O clock
   flag `0x20`. Secondary fields do not merge or rename a signature.

### 2. Require project-authored exact bytes and three-way decode evidence

6. Generate project-authored 512-byte Steim-2-big records for every signature.
   The generator begins from deterministic authored integers and a base UTC
   time, then writes the exact Blockette 1001 correction and reserved octet.
7. The project header inspector must reproduce the complete frozen signature.
   The project production decoder must reproduce the exact authored integer
   array, source, rate, corrected start time, expected next-sample time, timing
   basis, flags, and record framing.
8. Official EarthScope libmseed 3.5.4 at commit
   `d6e6ad306de5b7bdde072e5a5e3d58ddcc11abd8` and locked ObsPy 1.5.0 must each
   accept every positive record and reproduce the exact authored integer
   samples, corrected start time, rate, and end-time relation.
9. External decoders are not required to expose the reserved octet. Their
   sample/time agreement cannot establish its meaning or conformance; the raw
   fixture hash and project inspector bind that byte independently.
10. A warning or diagnostic from any decoder is retained. A crash, rejection,
    truncated sample array, time mismatch, or warning that invalidates sample
    or timing reliability prevents qualification. No reference is an oracle
    merely because it accepts.

### 3. Cover the observed secondary and failure boundaries

11. Positive fixtures collectively cover all six corrections, both reserved-
    octet values, timing qualities 80/90/100, actual frame counts 1/2/3/5/6/7,
    the observed 4- and 692-sample endpoints, and a 200-sample multi-frame case.
12. Authored equivalent packetization must preserve per-record sample/time
    identity and concatenated scientific content. Concatenation, truncation,
    trailing data, impossible counts, wrong record length, byte order,
    encoding, Blockette topology, correction/reserved pairing, timing quality,
    frame count, flags, and resource limits receive fail-closed cases.
13. Mutating correction or reserved bytes must change raw/signature identity.
    A mutation that lands on another frozen correction still cannot silently
    retain the original fixture ID. Mutating only the reserved octet must not
    change decoded samples or time, which proves that production assigns it no
    hidden semantics; it remains unqualified unless the full pair is frozen.
14. The public artifact records exact tool versions, raw hashes, signature IDs,
    sample/time hashes, per-decoder observations, warnings, mutations, and one
    deterministic summary hash. It contains no provider data.

### 4. Keep promotion and claims narrow

15. EXP-0016 passes only if every six-signature positive relation, secondary-
    domain requirement, mutation, cap, deterministic rerun, and complete local
    repository gate passes. One unqualified signature yields terminal
    `insufficient_evidence`; none may be excluded or rewritten.
16. A pass qualifies only the exact raw decoder compatibility profiles. It does
    not pass EXP-0014, DSP Gate A, or C1 and does not establish physical truth,
    broad miniSEED conformance, calibration, detector performance, latency,
    warning capability, or operational qualification.
17. Only after the complete public source and evidence merge may a distinct
    natural C1 successor freeze these profiles, unchanged scientific limits,
    fresh identities, and a separate execution binding before any private
    amplitude access.
18. No private corpus or predecessor amplitude-bearing artifact may be opened
    while EXP-0016 is implemented or evaluated.

## Consequences

### Positive

- The project can test the exact observed legacy bytes without inventing a
  semantic meaning or laundering them into a standards-conformance claim.
- All registered records remain represented; rare variants cannot disappear
  through convenience selection.
- Three decoders challenge sample and timing behavior while the raw hash and
  inspector independently bind the opaque byte.
- The campaign remains public, reproducible, deterministic, and independent of
  private amplitude outcomes.

### Negative

- Six profile variants plus the secondary-domain cases enlarge the differential
  corpus and locked cross-runtime gate.
- A pass may support a legacy compatibility path that still carries an explicit
  nonconformance/unknown-semantics notice.
- External decoders may not surface the reserved octet, so their agreement is
  compositional rather than a byte-for-byte header interpretation.

### Unknown/residual risk

- libmseed or ObsPy may reject, warn on, or normalize reserved 70.
- Generating all observed frame-count and sample-count boundaries in 512-byte
  Steim-2 records may expose encoder or recordization differences.
- Even complete profile qualification may be followed by another natural C1
  failure or insufficient result.
- The development receipt remains non-protected evidence and supports no
  regional or public-candidate generalization.

## Validation and rollback

- Registered benchmark/gate: EXP-0016 public observed-miniSEED profile
  qualification, engineering invariant E, class-5 registered synthetic/fault-
  injection evidence.
- Success criterion: all six exact signatures and every frozen secondary,
  decoder, mutation, determinism, resource, and repository gate pass under the
  machine registration merged before implementation.
- Failure/rollback trigger: any signature cannot be authored and accepted with
  exact sample/time agreement; a reserved octet gains hidden semantics; a
  private input is opened; a profile is dropped/rewritten; or a result is
  relabeled as science. Roll back to terminal EXP-0015 with C1 unsatisfied.
- Compatibility plan: add distinct public fixture/differential identities and
  preserve all released capture, message, experiment, model, configuration,
  and evidence readers. No production critical-path dependency is added.

## Provenance

- ADR-0077 and ADR-0078;
- EXP-0015 registration SHA-256
  `252b9ac23859ca6694da774d8aea14b94502375ac66eb63f28617de928262bed`;
- terminal EXP-0015 report
  `evidence/reports/2026-09-01-exp0015-observed-miniseed-header-profile-inventory.{md,json}`,
  JSON SHA-256
  `911a5485e0f7d91fa4d9a71b30e9f64ee4283e448e0a463041b07cd09dca5d14`;
- FDSN, *Standard for the Exchange of Earthquake Data (SEED) Reference
  Manual*, version 2.4, Chapter 8, Blockette 1001,
  `https://www.fdsn.org/seed_manual/SEEDManual_V2.4.pdf`;
- FDSN miniSEED 3 appendix mapping from miniSEED 2.4,
  `https://docs.fdsn.org/projects/miniseed3/en/latest/appendix.html`;
- EarthScope libmseed 3.5.4 at
  `d6e6ad306de5b7bdde072e5a5e3d58ddcc11abd8`, Apache-2.0, and ObsPy 1.5.0;
- public project code and project-authored fixtures remain GPL-3.0-only. External
  tools retain their own terms. No professional patent/FTO conclusion is
  claimed.
