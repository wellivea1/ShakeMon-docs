# RT0 EPOS-France rights and feed refresh

## Identity and claim boundary

- Date: 2026-08-28
- Scope: authorized RT0 preparation for the metropolitan-France direct
  EPOS-France SeedLink path
- Evidence class: 6, official-source observation and analytical review
- Public base: `e787defb7b7af702895d2090e2d7be33eb1c8978`, tree
  `613136986a79590d55ce81ea91088c193b4bcfab`
- Internal base: `a1225fc0a28048ae6cad2219ef892ac1abe76684`, tree
  `82d2017610aa5feb21fb7433e1d5c3f3b0449d15`
- Machine record:
  `evidence/reports/2026-08-28-rt0-epos-france-rights-refresh.json`

On 2026-08-28 the user explicitly stated, “RT0 is authorized.” This supplies
the previously absent user authority to contact the selected provider and to
start RT0 conditionally. It does not certify provider terms, assign the named
data/security/engineering/operations reviewers, supply independent review, or
waive any G01-G11 hard gate. The first waveform payload request remains
prohibited until one committed activation registration links an all-pass gate
decision.

This report refreshes only official public rights, transport, restriction, and
attribution sources. It is not legal advice, provider qualification, an
activation ADR, a retention/deletion policy, or a live-capture result. No
SeedLink connection was opened, no INFO or data command was sent, no waveform
payload was requested, and no provider body was retained.

## Exact official-source observations

The source bodies were fetched over HTTPS, hashed in memory, and discarded.
Only URLs, response metadata, hashes, and the bounded interpretations below are
retained. No ETag was supplied by these responses.

| Source | Retrieval UTC | Bytes | SHA-256 | Bounded observation |
| --- | --- | ---: | --- | --- |
| `https://seismology.epos-france.fr/data-policy/` | `2026-08-28T14:13:16.821Z` | 56,053 | `872c5053acee8bb725cf1fef7257dbac8ba687045e1ae74cfbed5d1d0b58fa9e` | Open data are available through SeedLink; EPOS-France states CC BY 4.0 use/reuse/redistribution with attribution; restricted temporary networks are separate; service use is fair-use bounded. |
| `https://seismology.epos-france.fr/restricted-data/` | `2026-08-28T14:13:17.406Z` | 51,378 | `5b47908f2eb008aa55d1b42cb1b290b311b57ecd03c32e03e4113e89258784ed` | Temporary-network restrictions are explicit and StationXML exposes `restrictedStatus`; RT0 must reject anything not explicitly open. |
| `https://seismology.epos-france.fr/real-time-seedlink/` | `2026-08-28T14:13:18.047Z` | 61,129 | `48d344224ae9379e1fb4c516b8fc06acff54b059c339e7ca079264c16873fdbb` | Direct service is `rtserve.resif.fr:18000`; `FR` is listed as a permanent network; complete metadata should be available through the station web service; light inventory may use SeedLink information commands. |
| `https://seismology.epos-france.fr/citation-guidelines/` | `2026-08-28T14:13:18.691Z` | 55,270 | `99b605758c272521c73ba193cc487b9d9564aa4d3a0041bdd3d8724c34a6d2ed` | Network DOI citation is required when available. |
| `https://seismology.epos-france.fr/doi-for-networks/` | `2026-08-28T14:15:37.318Z` | 120,658 | `a067398ca1225bb06892f209c52c80f2cb37e420b6c3c407ce26e4eed340c695` | The official network table assigns `10.15778/RESIF.FR` to permanent network `FR`. |
| `https://creativecommons.org/licenses/by/4.0/legalcode.en` | `2026-08-28T14:13:18.867Z` | 48,970 | `6d55b998ed5c54f43426d059a8c549ed58a3321e5463e6a6af1c6b56ab78c333` | Exact English CC BY 4.0 legal-code source; response Last-Modified was `Tue, 09 Jun 2026 14:26:12 GMT`. |
| `https://api.datacite.org/dois/10.15778/RESIF.FR` | `2026-08-28T14:16:43.323Z` | 56,409 | `c768b92ed2db6d58c3a0905443693fb905562d4db3da970ec4a41ff584e9a2b5` | Exact response identifies DOI `10.15778/resif.fr`, creator `Epos-France`, publisher `Epos-France Seismological Data Center`, open access, and CC BY 4.0. |

The DataCite titles were “Epos-France Broad-band network (RLBP)” and
“Epos-France Strong motion network (RAP)”. The future activation attribution
must cite the FR network DOI and name EPOS-France and the EPOS-France
Seismological Data Center. The exact final attribution text remains subject to
data/provenance review and therefore is not frozen by this report.

The CC BY statement reasonably supports local use and retention of explicitly
open data as part of use/reuse, but that is an inference from the published
license rather than an EPOS-France statement of this project's storage design.
G01 still requires an accountable reviewer to bind exact local duration,
access, deletion, backup, derived-statistics, redistribution, recheck, and
attribution decisions in the activation registration.

## Provisional exact feed for no-retention preflight

ADR-0026 retains direct EPOS-France SeedLink 3.1 plaintext as the selected
development path. The prior bounded no-retention observation recorded the
following exact candidate set:

```text
endpoint:   rtserve.resif.fr:18000
protocol:   SeedLink 3.1
security:   plaintext; no credential permitted
network:    FR permanent/open only
stations:   ABJF, AGO, ARGR
selectors:  00HH?.D for each station
combined:   FR_ABJF:00HH?.D,FR_AGO:00HH?.D,FR_ARGR:00HH?.D
sources:    at most nine
```

This set is provisional until a separately registered, no-retention SeedLink
INFO/inventory preflight and current StationXML observation prove that every
exact stream is advertised, has public metadata, and remains open. The
preflight may send only the registered information command and must retain no
raw provider response. It may not silently widen a selector, substitute a
station, switch to a temporary network, use a credential, issue a data command,
or retry under a changed scope.

## Local use and retention decisions still required

The future activation registration must choose and review, rather than infer:

- an exact short RT0 duration and record/original/finalized/temporary/file
  ceilings;
- one local non-repository storage root and distinct ledger root on the
  registered reference filesystem;
- an explicit local retention expiry and whole-object deletion/tombstone
  procedure;
- no unregistered backup, cloud sync, indexing, upload, or repository storage;
- named authorized readers and one least-privilege runtime identity;
- whether local-at-rest encryption is required and how it is evidenced;
- permitted derived aggregate diagnostics and the redistribution verdict;
- exact attribution text and DOI placement;
- a fair-use ceiling of one provider connection, no selector widening, and no
  automatic scope expansion; and
- a rights/endpoint/metadata recheck no more than 24 hours before the first
  payload request.

No automatic deletion or secure-erasure claim follows. A future destructive
operation must be separately registered and append a tombstone without
rewriting prior evidence.

## Contact accounting

This refresh made five direct HTTPS GETs to EPOS-France public documentation,
one GET to the Creative Commons legal-code source, and three GETs to the public
DataCite DOI API while binding the exact response hash and selected attribution
fields. Those nine source-document requests returned HTTP 200. Page bodies were
not written to disk or Git.

```text
SeedLink DNS/TCP connection:       none
SeedLink INFO/inventory command:   none
SeedLink data command:             none
waveform payload requested:        false
waveform payload received:         false
provider raw bytes retained:       false
credential used or transmitted:    false
```

## Gate impact and next action

- User provider-contact/start authority: `present`, conditional on every hard
  gate.
- G01 provider-source freshness: `pass` for this bounded official-source
  refresh; overall G01 remains `no_go` until the exact reviewed local policy and
  accountable rights artifact are frozen.
- G02 development selection: retained; exact activation feed remains `no_go`
  until current no-retention preflight evidence is linked.
- G03: `no_go`; preflight not run.
- G04-G10: unchanged `no_go`.
- G11 authority input: improved, but overall `no_go` because named reviewers,
  an accepted activation ADR, and independent security/operations review are
  absent.

The next public implementation unit is the strict, versioned
`eew.raw-capture.activation/1` reader and validator. It must bind all required
rights, feed, software, host, clock, format, limit, retention, operations,
review, and claim fields without enabling provider execution. After that unit
passes and merges, the project can freeze the remaining local policy and begin
the separately registered no-retention preflight path. No waveform payload
request is authorized by this report alone.
