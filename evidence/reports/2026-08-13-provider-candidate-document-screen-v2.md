# Provider candidate documentation screen v2 result

## Outcome

The ADR-0016 successor completed all 28 previously untouched official
documentation requests. Every request returned HTTP 200 over verified TLS at
its exact registered URL. No request was redirected, retried, authenticated, or
sent a cookie; no provider data endpoint was contacted. The one Epos-France
portal page consumed by version 1 was not requested again and is represented
only by its immutable hash and review.

The executor verdict is **pass**. The screen verdict is
**one candidate eligible for future registration**: metropolitan France through
Epos-France is the sole priority for a later exact metadata/transport audit.
This is not a selected region, provider qualification, stream-inventory claim,
capture authorization, scientific result, or warning capability.

Machine evidence:
[`2026-08-13-provider-candidate-document-screen-v2.json`](2026-08-13-provider-candidate-document-screen-v2.json)

- Machine bytes: `48,230`
- Machine SHA-256:
  `ef37818e0489f26cc967f1e42a6fb3b0734b14bf272832adddffd9cf337e5eb9`

## Registered preflight

- Decision commit: `91f8bf1b41f476b2bccb8f9e806996f4afd9e679`
- Registration commit: `1718e70316c300cbb9375e6ffd7c7c6c3c277376`
- Registration bytes: `15,842`
- Registration SHA-256:
  `9a8cf0052fb835070dc5bdf4fea074d7b7c56d51d1dd6d5c837b452c47f51452`
- Preflight time: `2026-08-13T08:51:54.0785801Z`
- Worktree: clean
- Registration: unexpired
- Machine, human, and temporary output paths: absent
- Exact clean `cargo xtask ci`: pass, including 141/141 nextest tests and
  every local repository gate

Independent preflight reproduced version 1's exact 28 unattempted source IDs
and URLs in order, found no duplicate source or URL, kept the consumed portal
outside the retrieval set, found no FDSN query/extent/availability or other
provider service request, and confirmed that every qualification flag was
false.

## Execution evidence

| Field | Observation |
| --- | --- |
| V2 retrieval sources | `28` |
| Carried-forward consumed sources | `1` |
| HTTP 200 at exact URL | `28/28` |
| Raw v2 body bytes | `1,975,671` |
| Sum of per-request monotonic durations | `27,432,864,200 ns` |
| Redirects / retries | `0 / 0` |
| Credentials / proxy / cookies sent | none |
| Authentication, proxy, or access-denial responses | `0` |
| Provider data endpoint requests | `0` |
| Waveform, station-data, catalog/phase-data, or GNSS-data requests | `0` |

The retrieval used curl 8.21.0 with HTTPS only, HTTP/1.1, TLS 1.2-1.3,
platform trust and hostname verification, `Accept-Encoding: identity`, no
proxy, no cookie jar, no credential, no redirect, no retry, a 10-second
connection timeout, a 30-second source deadline, a 2 MiB source cap, and a 32
MiB aggregate cap. Sources were reviewed in registration order before the next
request.

Three SCEDC pages returned gzip despite the identity request. The exact raw
transport bytes were hashed. Each was decompressed only in memory under the
same 2 MiB cap for manual review; the largest decoded page was 29,092 bytes.
No decoded or encoded body was retained.

## Response-cookie evidence

Seven v2 responses emitted a cookie name:

- `pll_language` on four public Epos-France pages;
- `JSESSIONID` on two public SED pages; and
- `__cf_bm` on the public EarthScope terms page.

All seven pages returned complete public documentation with HTTP 200, no
redirect, challenge, denial, login, required consent action, or unavailable
content. No cookie was sent, stored in a jar, persisted, or reused. Each was
therefore classified `ignored_non_access_control` under ADR-0016. Only the
three names are retained; values and attributes were deleted with the headers.

EarthScope's terms permit automated visitors within resource use typical of a
human visitor, require citation, disclose IP logging, and reserve the right to
curtail excessive use. This one-shot page retrieval stayed within that stated
boundary. The terms do not establish waveform retention or redistribution
rights.

## Candidate dispositions

| Candidate | Result | Registration candidate | Material strengths | Remaining limitations |
| --- | --- | --- | --- | --- |
| Metropolitan France / Epos-France | eligible for future registration | yes | Public metadata; open SeedLink path and five-connection limit; RLBP broadband and RAP accelerometric coverage; CC BY 4.0 open-data reuse/redistribution; phase-bearing bulletin/reference catalog; historical RAP truth; RENAG and hazard context | Exact current SeedLink server and open-network selector still must be frozen from the linked official documentation; restricted temporary networks and authenticated RENAG NTRIP are excluded |
| Switzerland / SED and ORFEUS | insufficient evidence | no | Open CH inventory; broadband and strong-motion network; public ORFEUS SeedLink; running catalog; rapid ground-motion products; national hazard model | Current CH presence on the ORFEUS server and seismic raw-retention/redistribution terms are unresolved; reviewed swipos GNSS requires a license/order and restricts transfer |
| Southern California / SCEDC and EarthScope | insufficient evidence | no | Public SCEDC metadata/catalog/phase/strong-motion archives; public EarthScope SeedLink; CESMD truth; AIST GNSS history; current USGS hazard context | Current CI-to-EarthScope mapping is supported only by a dated 2018 60-station notice; stream retention/redistribution rights are unresolved; EarthScope gives no continuity guarantee |

France's `registration_candidate=true` means only that its documentation is
strong enough to justify a new, immutable audit registration. No endpoint from
the pages was contacted. Before any provider request, a successor must retrieve
and freeze the currently linked official real-time SeedLink documentation,
identify the exact server and open-data selector, exclude restricted temporary
networks, define a one-connection no-credential INFO/metadata request, and pass
its own implementation, fixture, source-review, and clean-commit gates.

## Rights and claim limits

The France pages explicitly put open seismic data under CC BY 4.0 and permit
reuse and redistribution with producer credit and no additional restriction.
They separately identify restricted temporary-network data. RENAG permanent
GNSS data are also documented as CC BY 4.0, while the direct real-time NTRIP
caster requires requested credentials and its capture rights were not
established. Any future registration must limit itself to documented open
networks and carry exact network/DOI attribution.

This documentation evidence cannot establish live channel presence,
packetization, data age, end-to-end latency, continuity, completeness, provider
service guarantees, scientific suitability, operational staffing, or safety.
Provider-stated latency and station counts are not measured audit results. No
earthquake detector exists and no warning capability is claimed.

## Retention and cleanup

- Temporary directory: `target/document-screen-v2-1718e70`
- Files deleted: `113`
- Bytes deleted: `2,040,617`
- Deleted at: `2026-08-13T09:13:03.4094388Z`
- Path verified absent: yes
- Recoverable: no
- Documentation or decoded bodies retained: no
- Raw headers, cookie values/attributes, certificates, or credentials retained:
  no
- Provider-derived data retained: no

Strict post-result validation passed with zero errors: 29 exact source slots,
28 v2 retrievals, one carried-forward source, exact order and URLs, raw-byte and
monotonic totals, seven classified cookie responses, three bounded gzip
reviews, closed evidence references, one registration candidate, zero true
qualification fields, and an absent temporary path.

Exact clean result commit
`9e39e42414220bf4da6a262b91e398a93b885677` passes `cargo xtask ci`, including
141/141 nextest tests, zero skipped, and every local repository gate.

## Next bounded action

Accept a France-only audit ADR and registration that first freezes the currently
linked official real-time SeedLink documentation, exact public open-network
endpoint and selector, no-credential one-connection bounds, and explicit
exclusion of restricted temporary networks. Do not contact a provider endpoint
until those prerequisites pass, and do not activate Iteration 0.5 or begin
scientific processing.
