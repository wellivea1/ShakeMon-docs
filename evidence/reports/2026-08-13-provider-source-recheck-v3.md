# Provider source recheck for the split inventory comparison

- Date: 2026-08-13 UTC
- Stage: R0 documentation and metadata audit
- Evidence class: official-source review; not waveform or scientific evidence
- Registration:
  [`../../audits/2026-08-13-two-region-inventory-comparison-registration-v3.json`](../../audits/2026-08-13-two-region-inventory-comparison-registration-v3.json)
- Registration SHA-256:
  `7306433fb84c80def4b4a7cb35b4546e6f6fe776ff9332378b1fcbc872ef94c5`
- Machine record:
  [`2026-08-13-provider-source-recheck-v3.json`](2026-08-13-provider-source-recheck-v3.json)
- Machine-record SHA-256:
  `fc6c0e004173463b50b865f72833dc7cbc2fc59c59c7058626eae54dc42b580e`
- Verdict: `pass_for_registered_metadata_execution`

## Retrieval controls

The eight sources frozen by the registration were retrieved serially once each
over HTTPS using Schannel and the operating-system trust policy, HTTP/1.1, and
identity content encoding. Each source had no automatic retry, at most three
HTTPS-only redirects, a 2 MiB response limit, bounded connection, transfer, and
low-speed timeouts, no proxy use, no credentials, no cookies, and no referrer.
Every response returned HTTP 200 without a redirect.

The successful response bodies existed only under ignored
`target/source-recheck-v3` for hashing and manual review. The eight files
totaled 505,817 bytes. After validation, the directory was inspected and
deleted. No raw source-page body is retained in the repository.

## Results

| Registered source | Status | Bytes | Current SHA-256 | Registration comparison |
|---|---:|---:|---|---|
| GeoNet FDSN access | 200 | 147,070 | `fe8fdd070ddcb14ade6ff41e865ae1a13b3c61fccbfe640dc14303c14a75e613` | changed; non-material |
| GeoNet policy | 200 | 131,664 | `4ad7b22a0a2825674d0aa12449b954027fa50fd385150024b38ef34cd229c78b` | changed; non-material |
| GeoNet seismic waveforms | 200 | 124,161 | `f4fc59613df17184ce63393610277f40b124325898bb705e12f12f40192a9747` | changed; non-material |
| GEOFON FDSN services | 200 | 19,755 | `8107a944b070928fa58ef755491e686bfea6df4daa38fc8a0d4b169dcdbbc08b` | byte-identical |
| GEOFON network CX | 200 | 56,505 | `3b07cbe3b4bf75a95d4b1d79df550453aee7d04d96036a7b4edf39228fe2b36b` | byte-identical |
| GEOFON imprint | 200 | 9,919 | `97c2332b191db9a58e306e90fd6e4352d218a082c9519abb95ac057d30709ee4` | byte-identical |
| GEOFON SeedLink | 200 | 7,883 | `d3b0c1814d6258e5bcf737f7c773f93643cfc953b626ea888725ad8bbd2ec5de` | byte-identical |
| FDSN web services | 200 | 8,860 | `38cda959629895a6235b9620b226b5885fb518abf5b3828a0a2074bf3b3bb4f7` | changed; non-material |

The three GeoNet pages contain a new per-response 20-character
content-security-policy nonce. The FDSN page embeds the current-page
cachebuster time `05:12:13`. The byte lengths are unchanged. Manual review
found these four byte changes non-material to the registered requests.

## Manual review

- GeoNet still documents `service-nrt.geonet.org.nz` as its near-real-time FDSN
  endpoint. Its station service continues to support text output, network `NZ`,
  channel detail, `includerestricted=false`, and `nodata=204`.
- GeoNet's StationXML 1.2/frontend notice still says no tool impact is expected.
  The registered requests use text, not StationXML.
- GeoNet still makes data and images available without charge and asks for
  sponsor acknowledgement. Its website footer licence does not establish
  waveform retention or redistribution rights.
- GeoNet still describes FDSN as recommended and fully supported, AWS for large
  continuous waveform access, and provider contact as required for SeedLink.
  This registration is metadata-only.
- GEOFON's four pages are byte-identical to their registered versions. Network
  `CX` and its station-metadata link remain documented. The network page still
  labels terms/rights `Unknown`; waveform retention and redistribution rights
  therefore remain unresolved.
- GEOFON still documents a 250,000-object station-service limit. Each frozen
  request remains below the executor's stricter 15,000-row and 2 MiB bounds.
- FDSN still lists Web Service Commonalities 1.2 and station service 1.1.

No material endpoint, access, terms, rights, selector, limit, or retention
change was found for the eight exact station-metadata requests.

## Claim boundary

This report establishes only that the registered official documentation was
current enough to permit the separately authorized metadata-only observation.
It does not establish provider permission, waveform rights, a service
guarantee, scientific suitability, region selection, operational
qualification, or warning capability. No station-metadata or waveform request
occurred during this review.

The next bounded action is to commit this review, pass the aggregate repository
gate from that clean commit, and—only while the registration and review remain
valid—execute the exact eight serial metadata GETs once into the registered
create-new result path.
