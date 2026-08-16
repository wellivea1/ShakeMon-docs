# EarthScope and SCEDC terms-of-use review

Date: 2026-08-16
Evidence class: 6 — documentation review and analytical reasoning
Scope: ADR-0030 precondition 1, "EarthScope terms-of-use review covering
archived retrieval volume, credential handling, and publication of derived
results".

**This is a documentation review, not legal advice, and not a permission.** It
records what the published terms say, what they oblige this project to do, and
which decisions remain the maintainer's. No provider was contacted and no data
was retrieved.

## 1. Sources reviewed

| Source | Used for |
|---|---|
| [SCEDC citation policy](https://scedc.caltech.edu/about/citation.html) | Required citation and DOIs |
| [EarthScope DMC usage guidelines](https://ds.iris.edu/ds/nodes/dmc/services/usage/) | Connection and rate limits, real-time policy |
| [`fdsnws-dataselect` service docs](https://service.earthscope.org/fdsnws/dataselect/1/) | Per-request volume guidance |
| [EarthScope how-to-cite](https://www.earthscope.org/how-to-cite/) | Facility licensing and acknowledgement |

Retrieved 2026-08-16. Pages were read through a summarizing fetch rather than
retained verbatim; exact wording must be re-read before any public claim rests
on it.

## 2. Licensing — permissive, with one open question

EarthScope-operated facility data is distributed under **CC BY 4.0** where the
network owner has not declared otherwise. That permits use, adaptation,
redistribution, and commercial application, with attribution as the only
condition.

This is materially more permissive than the NIED terms recorded in
`planning/09` §3.6a, and it means a Southern California corpus does **not**
inherit the redistribution prohibition that constrains the Japanese one.

**Open question the maintainer must close:** CC BY 4.0 is the facility default
*when the network owner has not declared a license*. `CI` is operated by
Caltech/USGS, and whether `CI` declares its own terms rather than inheriting the
default was not established by this review. Confirm the `CI` entry in the FDSN
network registry before treating Southern California waveforms as CC BY 4.0.
Until then, treat the licence as "probably CC BY 4.0, unconfirmed for `CI`".

## 3. Attribution — concrete and mandatory

Three distinct citations apply, and they are not interchangeable:

| Item | Required citation |
|---|---|
| SCEDC dataset | `SCEDC (2013): Southern California Earthquake Center. Caltech. Dataset. doi:10.7909/C3WD3xH1` |
| `CI` network | `California Institute of Technology (Caltech) (1926): Southern California Seismic Network. International Federation of Digital Seismograph Networks. Other/Seismic Network. doi:10.7914/SN/CI` |
| Facility support | Acknowledge NSF award `2435260` |

Any waveform outside network code `CI` requires that network's own DOI, looked
up in the FDSN network list. A corpus that silently mixes networks and cites
only `CI` would be non-compliant.

**Implication for the corpus builder:** attribution is per-network, so the
acquisition manifest required by `planning/09` §8.3 must record the network code
of every record and be able to emit the full citation set for whatever it
actually contains. This is not a README line; it is a property of the manifest.

## 4. Rate and volume limits — enforced, not advisory

| Limit | Value |
|---|---|
| Concurrent connections, any combination of web services | **≤ 5** |
| Connection rate | **≤ 10 per second** |
| Sustained SeedLink concurrent connections | **≤ 5** |
| `dataselect` per request | Recommended **one station, 24-hour period** |

These are enforced at the network layer: exceeding them results in denied
connections via TCP RESET. Violation is therefore a functional failure, not just
a courtesy breach, and a corpus builder that ignores them will fail in a way
that looks like a transport bug.

## 5. Real-time policy — the architecture already complies

> "Polling for real-time continuous time series data is not allowed."

Continuous near-real-time access must use the streaming service, not repeated
`dataselect` queries.

This project's live path already uses SeedLink, which is the sanctioned
mechanism. The relevant risk is the inverse: a future corpus builder that
implements "keep current" by polling `dataselect` on a timer would violate the
terms while looking, in code, like ordinary archive retrieval. That boundary
should be stated where the builder is written, not only here.

## 6. Credential handling — not applicable, and that is now confirmed twice

No credentialed access is required for the public `CI` path. The Phase B record
states that only public unauthenticated endpoints were used and that no
credential was used; ADR-0030 was corrected on 2026-08-16 to stop implying
otherwise. The SeedLink transport has no `AUTH` command, token field, or any
other credential mechanism.

ADR-0030's precondition names credential handling as something the review must
cover. The finding is that **there is nothing to handle**. If bulk archive
retrieval later turns out to require an account, that is new work — a credential
boundary that reads from an environment variable or ignored file, never logs the
value, redacts it from every error and evidence record, and fails closed when
absent — and it does not exist today.

## 7. Publication of derived results

Under CC BY 4.0, derived products may be published with attribution. Two
constraints follow that the project must not lose:

- **Attribution propagates.** A model trained or tuned on SCEDC data carries an
  input-data provenance obligation. `planning/09` §8.2 already requires this;
  the practical consequence is that a weights artifact needs its citation set
  recorded alongside it, not just in the training script.
- **Mixed-source products inherit the strictest term.** A corpus or model
  combining Southern California with Japanese data cannot be redistributed,
  because NIED prohibits redistribution outright. CC BY 4.0 on one input does
  not relax that on another. This is the concrete reason `planning/09` §2.2 and
  ADR-0030 forbid merging the evidence populations, and it applies to artifacts
  as much as to reported metrics.

## 8. Compliance obligations this project takes on

Implementable now, independent of any maintainer decision:

1. bound concurrent connections to ≤5 and connection rate to ≤10/s in whatever
   performs archive retrieval, as configured limits rather than conventions;
2. keep `dataselect` requests to one station per 24-hour window;
3. never poll `dataselect` for near-real-time; use SeedLink;
4. record the network code per record in the acquisition manifest;
5. emit the full citation set for the networks a corpus actually contains;
6. carry the citation set alongside any derived model artifact;
7. keep Southern California and Japanese material separable end to end, so a
   redistributable subset can be identified.

Items 1–3 are transport behavior the existing bounded-queue and deadline
patterns already accommodate. Items 4–7 are corpus-builder and provenance
requirements that do not exist yet.

## 9. What remains the maintainer's decision

- **Confirm the `CI` licence** in the FDSN network registry (§2). Everything in
  §7 depends on it.
- **Accept the attribution obligations** in §3 as a standing project commitment,
  including on any future public export.
- **Decide the retrieval volume** the project will actually request, and whether
  that stays within what the guidance describes as reasonable. The guidance
  gives per-request limits but no aggregate quota; a corpus of 8–16 stations
  over a multi-month protected block is a large amount of `dataselect` traffic,
  and it is worth deciding deliberately rather than discovering the scale during
  a download.
- **Decide whether to contact EarthScope** before bulk retrieval. Nothing
  reviewed requires it. For a volume of this kind it is cheap courtesy and would
  convert an inference into a permission.

## 10. Verdict on the precondition

ADR-0030 precondition 1 is **substantially satisfied for the live `CI` SeedLink
path**: terms are permissive, limits are known and implementable, no credentials
are required, and the architecture already uses the sanctioned mechanism.

It is **not satisfied for bulk archive retrieval** until the `CI` licence is
confirmed and the retrieval volume is decided. Neither is a research task; both
are maintainer decisions.

The remaining ADR-0030 preconditions — NIED registration, SCEDC and SeisBench
version pinning, registered per-stratum yield, and ShakeAlert reference
availability — are untouched by this review.

## 11. Caveats

Terms were read on 2026-08-16 through summarizing fetches, not retained
verbatim. SAGE and GAGE consolidated into the NSF National Geophysical Facility
in October 2025, and some cited pages still carry legacy IRIS or SAGE branding,
so current authoritative wording may have moved. Re-read the exact pages before
any public claim, export, or redistribution decision rests on this document.
