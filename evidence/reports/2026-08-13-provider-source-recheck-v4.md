# Provider source recheck for the FDSN-compatible successor

- Date: 2026-08-13 UTC
- Stage: R0 documentation and metadata audit
- Evidence class: official-source review; not provider-response, waveform, or
  scientific evidence
- Clean implementation/evidence checkpoint:
  `fa913222f5ad1b3d100981e3b07cb75c00d390c6`
- Registration:
  [`../../audits/2026-08-13-two-region-inventory-comparison-registration-v4.json`](../../audits/2026-08-13-two-region-inventory-comparison-registration-v4.json)
- Registration SHA-256:
  `339107fd8256c7bc1d73f07a12cb049ebd633d3f778713fd830a6631e3d61b4b`
- Machine record:
  [`2026-08-13-provider-source-recheck-v4.json`](2026-08-13-provider-source-recheck-v4.json)
- Machine-record bytes: 9,789
- Machine-record SHA-256:
  `0be305a2f5231a3eff17149a695f7e0f36e43cb5877ff400cb3e6303de589e72`
- Verdict: `pass_for_registered_metadata_execution`

## Preflight and retrieval controls

The exact clean checkpoint first passed `cargo xtask ci` with 141/141 tests.
With the required review absent, the exact version-4 live command then exited 2
at `inspect successor source review`; it created no output and left the
worktree clean. Resolver construction, DNS, sockets, provider metadata, and
waveform access were therefore not reached.

The ten sources frozen by ADR-0014 were then retrieved directly and serially
over HTTPS using curl 8.21.0 with Schannel and operating-system trust, TLS 1.2
or later, HTTP/1.1, no proxy, no redirect, no automatic retry, no credential,
no cookie jar, a 15-second connection timeout, and a 45-second total timeout.
Every registered source returned HTTP 200 at its exact URL with zero redirect.
The ten original response bodies totaled 1,059,175 bytes; every individual body
was below 2 MiB.

The first sandboxed retrieval attempt failed before receiving any source byte
with Schannel `SEC_E_NO_CREDENTIALS`. The authorized direct-network rerun then
retrieved all ten documents successfully. This environment failure is not
reported as a source or provider result.

One controlled repeat of the changed GeoNet seismic-waveform documentation page
was used to characterize its variable nonce. The first body was 124,185 bytes;
the repeat was 124,161 bytes. Replacing only quoted, unquoted, and metadata CSP
nonce values made the two bodies byte-equivalent. The size difference came from
HTML escaping plus signs inside the 20-character nonce, not page content.

For hashing and manual review, eleven bodies and eleven header files existed
only under the ignored, exact directory
`target/source-review-v4-fa91322`. The 22 temporary files totaled 1,189,965
bytes. After review the resolved path was checked to be the named child of this
repository's `target` directory, removed, and verified absent. No source-page or
PDF body is retained in the repository.

## Results

| Registered source | Status | Bytes | Current SHA-256 | Registration comparison |
|---|---:|---:|---|---|
| GeoNet FDSN access | 200 | 147,070 | `29c076a86835e96e4f809863fb5d93b2ec028abc928d155d4e3b24db42a18bb4` | changed; non-material |
| GeoNet policy | 200 | 131,664 | `6391c22fa27620ea3fe6ffcd4ceb793afc03f210d733261be3063acfa169cf25` | changed; non-material |
| GeoNet seismic waveforms | 200 | 124,185 | `4979367fe31d7cc8fc557fded50d3852e6b26a2528b1400ea7d3d65eeacf3e69` | changed; non-material CSP nonce |
| GEOFON FDSN services | 200 | 19,755 | `8107a944b070928fa58ef755491e686bfea6df4daa38fc8a0d4b169dcdbbc08b` | byte-identical |
| GEOFON network CX | 200 | 56,505 | `3b07cbe3b4bf75a95d4b1d79df550453aee7d04d96036a7b4edf39228fe2b36b` | byte-identical |
| GEOFON imprint | 200 | 9,919 | `97c2332b191db9a58e306e90fd6e4352d218a082c9519abb95ac057d30709ee4` | byte-identical |
| GEOFON SeedLink | 200 | 7,883 | `d3b0c1814d6258e5bcf737f7c773f93643cfc953b626ea888725ad8bbd2ec5de` | byte-identical |
| FDSN web services | 200 | 8,860 | `61dfe30efc6fd81653be12c796ff321b2f86fc06ae75c877c2007914bd26b901` | changed; non-material cachebuster |
| FDSN Commonalities 1.2 | 200 | 268,186 | `4ffbcbebd66db7d75200edcee142e093d1bb48817c0951159567ed266446ca48` | byte-identical |
| FDSN station 1.1 | 200 | 285,148 | `159159281b710d58bca826930f9deeedd0d66c0abc40b5e27ea4fadb0a35a755` | byte-identical |

Four HTML hashes changed. The three GeoNet pages contain new per-response CSP
nonces, and the FDSN index embeds current-page cachebuster time `07:57:53`.
Six sources, including both normative FDSN PDFs, are byte-identical to their
registered versions.

## Manual review

- GeoNet still documents `service-nrt.geonet.org.nz` as its near-real-time FDSN
  endpoint. Its station service continues to document channel detail,
  `includerestricted=false`, `nodata=204`, and text output.
- GeoNet's StationXML 1.2/frontend notice still says no tool impact is expected.
  The frozen version-4 requests use text, not StationXML.
- GeoNet still says data and images are available without charge and asks for
  sponsor acknowledgement. Its website footer licence does not establish
  waveform retention or redistribution rights.
- GeoNet still describes FDSN as recommended and fully supported, AWS for large
  continuous waveform access, and provider contact to connect to SeedLink.
  This registration is metadata-only.
- GEOFON's four pages are byte-identical. Network `CX` and its station-metadata
  link remain documented. Its formal terms/rights field remains `Unknown`, so
  waveform retention and redistribution rights remain unresolved.
- GEOFON still documents a 250,000-object station-service limit. Each frozen
  request remains below the executor's stricter 15,000-row and 2 MiB bounds.
- FDSN still lists Commonalities 1.2 and station 1.1. Both exact normative PDFs
  are byte-identical to the ADR-0013 review: suffix-free UTC query time,
  one-through-six fractional digits, station channel-text fields, accepted
  header spellings, selectors, and no-data semantics are unchanged.

No material endpoint, access, terms, rights, selector, limit, format,
timestamp, or retention change was found for the eight exact metadata requests.

## Claim boundary and next action

This report establishes only that the registered official documentation is
current enough for the separately authorized metadata-only observation. It
does not establish provider permission, waveform rights, service guarantees,
provider compatibility, inventory availability, scientific suitability,
region selection, operational qualification, or warning capability. No
station-metadata or waveform endpoint was queried during this review.

The next bounded action is to commit this exact source review and pass
`cargo xtask ci` from that clean commit. Only while the registration and review
remain valid may the exact eight serial station-metadata GETs execute once into
the registered create-new result path. No retry, proxy, credential, raw-body
retention, waveform request, region selection, Iteration 0.5 activation, or
scientific processing is authorized.
