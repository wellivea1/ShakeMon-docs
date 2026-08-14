# Provider candidate documentation screen v1 result

## Outcome

The registered screen stopped after its first official documentation request.
The Epos-France seismology portal returned HTTP 200 over verified TLS, but also
emitted a `Set-Cookie` header named `pll_language`. The immutable v1 policy
classified any cookie signal as a global stop, so the other 28 exact sources
were not contacted. No request was retried or redirected.

The executor verdict is **fail** and the candidate-screen verdict is
**insufficient evidence**. No candidate is selected for a future registration,
and this result says nothing adverse about the technical suitability of
Switzerland or southern California. It also does not mean the cybersecurity
environment remains blocked: the authorized HTTPS request completed normally.

Machine evidence:
[`2026-08-13-provider-candidate-document-screen-v1.json`](2026-08-13-provider-candidate-document-screen-v1.json)

## Registered preflight

- Registration commit:
  `844c663f73d44ad0224a4fbbbfe04a20044fb872`
- Registration SHA-256:
  `9f24f4bae6a63602973018e8bcb8b5802c4b33a51732536e942e15ab5fad0328`
- Worktree: clean
- Registration: unexpired
- Machine and human output paths: absent
- Temporary path: absent
- Exact clean `cargo xtask ci`: pass, including 141/141 nextest tests and
  every local repository gate

The execution used HTTPS GET, HTTP/1.1, TLS 1.2-1.3, platform trust and hostname
verification, `Accept-Encoding: identity`, no proxy, no credentials, no cookie
jar, no redirect, no retry, a 10-second connection timeout, a 30-second source
deadline, and a 2 MiB body limit.

## Exact observation

| Field | Observation |
| --- | --- |
| Source | [Epos-France seismological data portal](https://seismology.epos-france.fr/) |
| Start | `2026-08-13T08:29:41.1237649Z` |
| Completion | `2026-08-13T08:29:42.5359674Z` |
| Monotonic duration | `1,410,370,400 ns` |
| curl exit | `0` |
| HTTP | `200` |
| Content type | `text/html; charset=UTF-8` |
| Body bytes | `62,323` |
| Body SHA-256 | `7a97442e01bdb2592af2fd8539c0346228b728ec917883f38df133b6862e0e34` |
| Final URL | exact registered URL |
| Redirects | `0` |
| TLS verification | pass |
| Cookie signal | one `Set-Cookie` name: `pll_language`; value not retained |

Bounded manual review confirms that the page identifies a near-real-time data
server and states that Epos-France portal data are under CC BY 4.0: reuse and
redistribution are permitted with appropriate producer credit and no additional
redistribution restriction. That supports only the narrow public-access,
attribution, and redistribution dispositions in the machine record. The page
does not itself identify the exact inventory or real-time endpoint, channel
coverage, capture-retention terms, catalog/phase products, ground-motion truth,
GNSS path, or regional-hazard products.

The language-preference cookie was neither sent back nor used. Its value was
not retained. The global stop follows the registration exactly; this report
does not reinterpret the response as authentication or access control.

## Candidate dispositions

| Candidate | Result | Registration candidate | Reason |
| --- | --- | --- | --- |
| Metropolitan France / Epos-France | insufficient evidence | no | One portal page reviewed; nine registered sources remained untouched. |
| Switzerland / SED and ORFEUS | insufficient evidence | no | All eight sources remained untouched after the global stop. |
| Southern California / SCEDC and EarthScope | insufficient evidence | no | All eleven sources remained untouched after the global stop. |

The Epos-France page partially documents a near-real-time transport concept and
documents public access, producer attribution, and redistribution. All other
registered fields remain unknown. No weaker discovery snippet or prior
knowledge was used to fill the missing fields.

## Security and retention

- Provider data endpoints contacted: `0`
- Documentation requests attempted: `1`
- HTTP 200 responses: `1`
- Unattempted registered sources: `28`
- Redirects: `0`
- Retries: `0`
- Credentials or cookies sent: no
- Waveform, StationXML, miniSEED, catalog, phase, GNSS, or provider-derived
  payload requested or retained: no
- Raw documentation body retained: no
- Temporary directory removed:
  `target/document-screen-v1-844c663`
- Temporary cleanup: 3 files and 65,482 bytes permanently deleted; path
  verified absent

Only the body length and SHA-256, bounded review text, HTTP/TLS metadata, and
the cookie name are retained. No cookie value, header file, certificate, or
response body remains.

## Claim limits and gates

This is component-only documentation evidence. It does not establish a live
station inventory, waveform access, latency, continuity, local capture rights,
provider suitability, region selection, scientific validity, warning
capability, public-candidate status, or operational qualification. No
earthquake detector exists.

The exact clean registration checkpoint passed `cargo xtask ci` before the
retrieval. Strict post-result validation passed with zero errors. Exact clean
result commit `7dba0f59da386cd5492071620dcd4fa314e7e86f` then passed
`cargo xtask ci`: formatting, all-target check, warning-denied Clippy, 141/141
nextest tests with zero skipped, doctest, warning-denied Rustdoc, root and fuzz
dependency-policy checks, the 14,181-case stable fuzz gate, spelling, workflow
lint, and TOML validation all passed.

## Next bounded action

Accept a narrow successor decision for documentation retrieval: an unsolicited
language-preference cookie on a public page may be recorded and ignored when it
is not sent, reused, required, or associated with authentication or access
control. Preserve this source hash and review, omit its consumed URL, and
register only the remaining 28 unattempted official documentation URLs. Do not
retry the consumed page or contact any provider data endpoint.
