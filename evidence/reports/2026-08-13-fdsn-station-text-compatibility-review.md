# Offline FDSN station-text compatibility review

- Date: 2026-08-13
- Iteration: 0
- Evidence class: official-standard document review and local code inspection
- Decision: [ADR-0013](../../decisions/0013-fdsn-station-text-time-and-header-compatibility.md)
- Machine record:
  [`2026-08-13-fdsn-station-text-compatibility-review.json`](2026-08-13-fdsn-station-text-compatibility-review.json),
  3,651 bytes, SHA-256
  `6e706700cb63a6414f11c58aeede6ca01e5191aa421e1bd6ff9c22e4d260b363`
- Verdict: review complete; the current parser/query time grammar is
  incompatible with the normative FDSN forms and must be corrected before any
  successor provider observation

## Scope and access boundary

This was an offline compatibility review, not a provider observation. No
GeoNet or GEOFON URL, FDSN station endpoint, waveform service, credential, or
protected corpus was accessed. The only network retrievals were two normative
PDFs from `www.fdsn.org`. Their nine temporary source/render files totaled
2,714,579 bytes and were deleted from the verified `tmp/pdfs` directory after
page-level inspection.

The consumed version-3 result remains unchanged. Because its raw response and
rejected timestamp were deliberately discarded, this review does not infer the
GEOFON value or claim that a standards-compatible parser would have made that
candidate pass.

## Normative sources

| Source | Bytes | SHA-256 | Relevant pages |
|---|---:|---|---|
| [FDSN Web Service Specification Commonalities 1.2](https://www.fdsn.org/webservices/FDSN-WS-Specification-Commonalities-1.2.pdf) | 268,186 | `4ffbcbebd66db7d75200edcee142e093d1bb48817c0951159567ed266446ca48` | 5-6 |
| [FDSN fdsnws-station 1.1](https://www.fdsn.org/webservices/fdsnws-station-1.1.pdf) | 285,148 | `159159281b710d58bca826930f9deeedd0d66c0abc40b5e27ea4fadb0a35a755` | 2-6 |

The commonalities document defines `?` as a one-character channel wildcard and
defines all time values as UTC in three forms: date-only, whole seconds, or one
through six fractional digits. Those forms do not contain a zone suffix. It
also defines inclusive time selection and requires metadata epochs
intersecting the requested interval.

The station document must be combined with commonalities 1.1 or a later 1.x
version. It permits GET query parameters once each, channel-level text output,
`includerestricted`, and `nodata` 204/404. Its text examples use suffix-free
whole-second timestamps. The formal channel header says `ScaleFrequency`; the
worked channel example says `ScaleFreq`. It classifies every line beginning
with `#` as a comment.

## Compatibility findings

| Boundary | Current behavior | Normative behavior | Verdict |
|---|---|---|---|
| Query time lexeme | RFC 3339 whole seconds with terminal `Z` | suffix-free FDSN UTC form | incompatible for a successor |
| Response time lexeme | RFC 3339 plus explicit UTC offset | suffix-free date, seconds, or 1-6 fractional digits | incompatible |
| Reference interval | rejects epochs touching either endpoint | inclusive selection of intersecting epochs | incompatible at exact boundaries |
| Channel selector | `%3F`, decoded as `?` | `?` is a one-character wildcard | compatible |
| Other frozen query fields | one GET value each; network, level channel, text, restricted false, nodata 204 | supported | compatible |
| Channel header | exact `ScaleFreq` only | both `ScaleFrequency` formal text and `ScaleFreq` example appear | incomplete |
| Comment lines | exact header first; later `#` line fails | `#` lines are comments | incomplete |

The existing HTTP error normalizer also remains deliberately stricter than the
standard: it retains only a bounded safe subset of the first prescribed error
line and hashes/discards the body. That security policy is compatible with the
review and does not change.

## Accepted correction boundary

ADR-0013 accepts an exact FDSN UTC parser rather than a general ISO parser. It
will:

- accept every documented suffix-free form and interpret it as UTC;
- retain the existing uppercase-`Z` form only for historical synthetic
  compatibility;
- reject numeric offsets, whitespace aliases, excess precision, and malformed
  dates/times;
- preserve original strings while using parsed instants for inclusive overlap
  and semantic duplicate detection;
- accept only the two documented header spellings;
- ignore bounded non-header comments without retaining their text, while still
  requiring exactly one recognized header; and
- keep every current byte, line, row, numeric, identity, channel-family, and
  no-raw-retention bound.

Any successor request must use suffix-free whole-second query times and a new
registration/protocol/result lineage. Versions 1-3 and both consumed live
commands remain immutable and non-retryable.

## Checks and limitations

The machine record parsed successfully through PowerShell `ConvertFrom-Json`;
its version, review identifier, access flags, decision, and implementation
requirement were inspected. `typos` and `git diff --check` pass for the review
and ADR. No Rust implementation or test gate is claimed by this review
checkpoint; those remain the next bounded action.

This review does not establish that either provider conforms, that either prior
failure had a specific cause, that a channel is suitable or real-time, that
metadata/waveform rights exist, or that a region can be selected. It creates no
earthquake detector or warning capability and evaluates no scientific or
public-candidate gate.
