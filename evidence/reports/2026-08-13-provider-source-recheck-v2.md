# Provider source recheck for the version-2 inventory comparison

- Date: 2026-08-13 UTC
- Stage: R0 documentation and metadata audit
- Evidence class: official-source review; not waveform or scientific evidence
- Registration:
  [`../../audits/2026-08-13-two-region-inventory-comparison-registration-v2.json`](../../audits/2026-08-13-two-region-inventory-comparison-registration-v2.json)
- Registration SHA-256:
  `b9cf9d084b08c18f818ca57e3f8e029a93fd1e105233b4be7f53f1a97137b450`
- Machine record:
  [`2026-08-13-provider-source-recheck-v2.json`](2026-08-13-provider-source-recheck-v2.json)
- Machine-record SHA-256:
  `277427db902e5585e67e310b551ed996bcf75e37b6fbdf09569bb1c1e980c9ad`
- Verdict: `pass_for_registered_metadata_execution`

## Retrieval controls

The eight sources frozen by the registration were retrieved serially over
HTTPS using the operating-system trust store, HTTP/1.1, and identity content
encoding. Each source had one successful transfer, no automatic retry, at most
three redirects, a 2 MiB response limit, bounded timeouts, no proxy environment,
no credentials, no cookies, and no referrer. Every response returned HTTP 200
without a redirect.

An initial local command was malformed when PowerShell removed the intended
empty proxy argument. Curl consequently treated the user-agent token as a URL
and Schannel reported that it had no credentials. The attempt failed before an
authenticated connection or source response. The disposable directory was
checked and removed. The corrected command then performed the eight controlled
retrievals described above.

The successful response bodies existed only under ignored
`target/source-recheck-v2` for hashing and manual review. The eight files totaled
505,817 bytes. After validation, the directory was checked and deleted. No raw
source-page body is retained in the repository.

## Results

| Registered source | Status | Bytes | Current SHA-256 | Registration comparison |
|---|---:|---:|---|---|
| GeoNet FDSN access | 200 | 147,070 | `a9c2a24363d86f1a97b06c6e067d81fd239b404162ec90d788daa1610b86b0c6` | changed; non-material |
| GeoNet policy | 200 | 131,664 | `f1bf8874d55d97013cba87d5623f840630676ad2797ecb80fe7f4250e4743b58` | changed; non-material |
| GeoNet seismic waveforms | 200 | 124,161 | `ed92b53ff7191d9e78ccdd694741fec8355e581892f4baea91b97fe5f2359d1f` | changed; non-material |
| GEOFON FDSN services | 200 | 19,755 | `8107a944b070928fa58ef755491e686bfea6df4daa38fc8a0d4b169dcdbbc08b` | byte-identical |
| GEOFON network CX | 200 | 56,505 | `3b07cbe3b4bf75a95d4b1d79df550453aee7d04d96036a7b4edf39228fe2b36b` | byte-identical |
| GEOFON imprint | 200 | 9,919 | `97c2332b191db9a58e306e90fd6e4352d218a082c9519abb95ac057d30709ee4` | byte-identical |
| GEOFON SeedLink | 200 | 7,883 | `d3b0c1814d6258e5bcf737f7c773f93643cfc953b626ea888725ad8bbd2ec5de` | byte-identical |
| FDSN web services | 200 | 8,860 | `89114b70bb4eeac35ff65c456b5ba7953cc2ac9d69d21c176a843c467d6ba1df` | changed; non-material |

The three GeoNet pages contain a per-response 20-character content-security
policy nonce. The FDSN page embeds a current-page cache-buster time. Manual
review found these four byte changes non-material to the registered request.

## Manual review

- GeoNet still documents `service-nrt.geonet.org.nz` as its near-real-time FDSN
  endpoint. The station service still supports text output, network `NZ`,
  channel detail, and `includerestricted`; the page states there is no
  restricted data.
- GeoNet's StationXML 1.2/frontend notice states that no tool impact is
  expected. The registered requests use text, not StationXML.
- GeoNet still makes data and images available without charge and asks for
  sponsor acknowledgement. Its website footer licence does not establish
  waveform retention or redistribution rights.
- GeoNet still describes FDSN as the recommended and fully supported access
  route, AWS for large continuous waveform access, and provider contact as
  required for SeedLink. This registration is metadata-only.
- GEOFON's four pages are byte-identical to their registered versions. Network
  `CX` and its station-metadata link remain documented, its formal rights field
  remains unknown, and the imprint still distinguishes website licensing from
  waveform-provider terms.
- FDSN still lists Web Service Commonalities 1.2 and station service 1.1.

No material endpoint, access, terms, rights, selector, limit, or retention
change was found for the two exact station-metadata requests.

## Claim boundary

This report establishes only that the registered official documentation was
current enough to permit the separately authorized metadata-only observation.
It does not establish provider permission, waveform rights, a service guarantee,
scientific suitability, region selection, operational qualification, or warning
capability. No waveform request occurred.

The next bounded action is to commit this review, pass the aggregate repository
gate from that clean commit, and—only while the registration and review remain
valid—execute the exact two serial metadata GETs once into the registered
create-new result path.
