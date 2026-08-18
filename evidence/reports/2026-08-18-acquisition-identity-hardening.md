# Acquisition identity hardening (issue #19)

Date: 2026-08-18
Scope: trusted resume, entity-tag evidence, typed stop conditions.
Gates: `cargo xtask ci` exit 0, 807 tests passed, 0 skipped.

Issue #19 named three integrity weaknesses in the manifest-driven acquisition
path. All three are addressed. Two defects were found while doing so that the
issue did not anticipate, one of which would have made the new entity-tag check
inert on real data.

## 1. Resume proved nothing

The rule was: if a file exists at the planned path with the manifest's measured
size, re-hash it and mark it `already_present`. The hash was then recorded in
the receipt.

Nothing ever compared that hash to anything. Size equality plus a
freshly-computed hash establishes that a file is internally consistent with
itself. It establishes nothing about whether the file is the object the manifest
authorized, and the recorded hash read as evidence while being a measurement of
whatever happened to be on disk.

Reuse now requires a prior receipt binding, together: receipt schema, writing
tool, manifest SHA-256, object key, expected size, stored relative path, payload
SHA-256, source terms, evidence population, storage namespace, and a status
meaning complete promotion. The local file is re-hashed and must equal the
receipt's hash exactly. Anything else fails closed — including a present file
with no receipt, which is neither reused nor overwritten because it may be an
earlier revision something already depends on.

Ten bindings, ten tests: `breaking_any_single_binding_fails_closed` places the
**correct bytes** on disk and breaks exactly one binding at a time, so a rule
that checked bytes alone would pass every case. Verified load-bearing by
neutralising the source-terms check and watching that case fail.

### The behaviour this changes

`evidence/reports/2026-08-17-real-record-acquisition-and-first-gate-a-defect.md`
records that "a second acquisition run reported `already_present` with zero HTTP
requests". That run would now fail without `--prior-receipt`. The earlier report
is left as written — it is a record of what was done at the time — and this note
exists so a future reader does not try to reproduce it.

The existing 15-object corpus is unaffected in substance. Its receipt was
re-read and every one of its 15 recorded payload hashes still matches the file
on disk, so the corpus resumes cleanly once the receipt is passed.

## 2. Entity tags: two findings

The listing ETag was retained and never compared with anything. It is now
compared, and the result recorded as a typed outcome with explicit variants for
absence, so a missing tag can never be read as agreement.

### The check would have been inert

The manifest does not store the ETag in header form. The listing parser applies
`value.trim_matches('"')`, so a header of `"9faaeccc"` is stored as `9faaeccc`.
Parsing that as a header fails, which would have produced `ListingAbsent` for
**every object in every run** — a comparison that never fires and a check that
looks present in the code and in the receipt while establishing nothing.

Found by reading the listing parser rather than by a test, and a test would not
have caught it: both sides of the comparison were internally consistent.
`EntityTag::from_opaque` rebuilds a tag from the stored form, refusing anything
that still carries a delimiter or a mangled `W/` prefix rather than promoting it
to strong. `a_stored_listing_tag_compares_against_a_served_header` pins the
round trip.

### The corpus proves the MD5 warning is not hypothetical

RFC 9110 §8.8.3 says an entity tag is opaque. The usual counter-argument is that
S3 sets the ETag to the body's MD5, so it can be treated as a digest. Measured
across this project's own 15-object smoke corpus:

| Form | Count |
| --- | --- |
| Multipart (`…-N` suffix) — a digest of digests, **not** the body's MD5 | **7** |
| Single-part — equal to the body's MD5 | 8 |
| Absent | 0 |

A program treating the ETag as a content digest would be correct for 8 of these
objects and silently wrong for 7. Verified directly: `CI_PASC.xml` has listing
ETag `c6a08aed876699d7021033ef34abd43b` and a body MD5 of exactly that, while
seven waveform objects carry `…-2` suffixes that are not any hash of their
bodies.

`EntityTag` therefore offers comparison and no way to read a value as a hash.
Content integrity remains the SHA-256 the transport computes over the bytes it
actually received; the entity tag answers a different question, which is whether
the object served is the object that was listed.

### Policy

- Both present, both strong, identical → confirmed, promote.
- Both present, otherwise → **contradiction**, fail before promotion. The body is
  not the object the manifest measured, so the manifest's size and identity no
  longer describe it.
- Either absent → recorded explicitly, promotion allowed. Absence is silence,
  not contradiction, and the body's SHA-256 and measured size still bind it to
  the manifest. Nothing is inferred from silence.

A weak validator never confirms: it does not promise byte equality, and byte
equality is the only thing this project asks a tag about.

## 3. Typed stop conditions

HTTP status stop conditions (403/429/503) were already typed via
`ProviderStatusError` and `downcast_ref`, with a test proving an untyped error
merely mentioning "HTTP 403" does not halt a run. That half of the issue was
already satisfied.

Transport failures were not. A connection reset, a truncated body, or a timeout
was flattened into a message string, so the run recorded a per-object failure
and continued — asking a provider that had stopped answering.

`BoundedHttpsFailure::class()` now reports one of `Unreachable`, `Timeout`,
`Protocol`, or `Local`. The mapping lives in the transport that owns the category
vocabulary, and `every_emitted_category_is_classified` scans the module's own
source for the categories it actually constructs and fails if one is missing
from the table. That test found **30 categories** absent from the table as first
written, which is the entire reason it exists: a hand-kept list of forty strings
stops covering the code it describes almost immediately.

Acquisition tolerates two consecutive path failures and stops on the third. A
protocol or local failure resets the counter, because it is about one object and
says nothing about the next.

## What this does not establish

Nothing here is scientific evidence. It is evidence about provenance: that a
payload this project reuses is the payload a receipt authorized, that a body it
promotes is the body a listing named, and that a run stops asking when the far
end stops answering.

Corpus expansion was gated on this issue and is now ungated.

Software complete: **false**. Operationally qualified: **false**.
Warning capability: **absent**.
