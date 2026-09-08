# Project status — 2026-09-08

## Current goal and milestone

Active maintainer-requested campaign: experimental software completion against
all required matrix criteria. The goal and milestone sequence remain in
[GOAL_PROMPT](GOAL_PROMPT.md#active-completion-campaign--2026-09-05).
Software completion remains distinct from operational qualification.

Campaign milestone 2: bounded capture, independent HTTPS metadata refresh and
pin-before-queue normalization are wired and tested. EPOS-France retrieval
succeeds, but its StationXML conventions still prevent natural normalization.
Scientific iteration 3 retains the milestone 1 count-conditioning result;
**Gate A remains insufficient evidence** for exact-source impulsive-arrival
coverage. Scientific identities remain in the
[development review](evidence/reports/2026-09-05-first-sample-anchor-development-review.md).

Source branch: codex/development-stationxml. Source commit
da4b813d441801592651613af5cf0810c6211439; the source worktree is clean.
No push or merge was performed for this deliverable.

## Capability and last recorded checks

| Item | Recorded state |
| --- | --- |
| Completion rows | 21 implemented / 25 partial / 50 not implemented / 1 superseded |
| Historical playback | User-testable backend, waveform, station products, console, GIS and private sites |
| Station detection/picking | Engineering paths; thresholds unselected |
| Gate A / C1 | Development numerical comparison passes; Gate A insufficient; registered C1 not run |
| Live development capture | Raw readback passes; HTTPS refresh and normalization owner integrated; natural metadata admission unavailable |
| Registered RT0 provider run | No recorded run; activation remains no-go |
| Association/location/magnitude | No authoritative end-to-end implementation |
| Ground motion/decisions/public alerts/protective action | Absent |
| Software complete / operationally qualified | false / false |

Latest complete local aggregate, 2026-09-08:

- source commit: da4b813d441801592651613af5cf0810c6211439;
- tree: 6699c22e02d4a3fc6e87ac64d251a2669c64b488;
- cargo xtask ci: pass; 1,797 Rust tests, 334 selected locked Python tests,
  1 registered-schema test deselected, 23 immutable-v1/30 current-v2 libmseed
  cases, and 43,785 deterministic parser cases;
- platform: Windows x86_64 MSVC, Rust 1.97.0; one test worker;
- log: target/validation/development-stationxml-ci-20260908.log;
  SHA-256 8e5499abf3e4206d30c89b3370b4e0a8409c5f2e68b0c9aa8da4a021f01d275d;
- focused checks cover metadata profile isolation, stop before either contact,
  failed HTTPS with durable raw preservation, queued pins across changed
  snapshots, stale rejection, immutable normalization receipts, and identical
  UTF-8 charset compatibility with conflicting encodings still rejected.

Hosted aggregate evidence remains incomplete. The last recorded PR #171
annotation reported account billing/spending refusal. Do not poll unchanged
account failure or claim that zero-step jobs tested the code.

## Scientific cursor and exact blockers

The natural main and supplemental runs compare 1,151,069 samples in total with
zero samplewise tolerance violations and zero best-fit lag. All six observed
profiles occur across retained windows. Quiet/noisy and catalog contexts,
reset classes and rare profiles have inspectable bounded plots. This is
historical scientific replay without latency claims, not detector accuracy.

Versioned first-sample conditioning preserves raw ownership, native time and
150-sample warmup. Packetization, translation, station isolation/interleaving,
prefix, reset, restart, unavailable recovery and rollback checks pass through
the count composition. The independent SciPy oracle uses constant-prehistory
SOS state on uncentered raw counts. The zero-state baseline remains retained.

Codex inspected 22 plots without assigning phase/morphology labels. Provider
metadata supplies an exact CI.PASC.00.HHZ emergent reference. A bounded 29-file
search found no exact target impulsive reference; labels on different channels
or locations cannot be transferred. Gate A needs an inspectable exact-source
impulsive case with defensible morphology provenance, or qualified analyst
classification of an existing exact-source case. Detector tuning remains gated.

Frozen outcomes remain unchanged: EXP-0013 numerical failure; EXP-0014
insufficient profile evidence; EXP-0015/0016 header/public qualification only;
EXP-0017 terminal insufficient evidence after the diagnostic cap; EXP-0018
registered but not run. Development outputs have distinct identities and cannot
be presented as frozen trials, protected evidence or independent human review.

## Development acquisition and standing lanes

- The daemon's schema-4 metadata mode uses the existing direct HTTPS client,
  durable refresh controller and bounded normalization owner. Each accepted job
  retains its exact pin and immutable diagnostic receipt. Metadata failure,
  staleness and queue pressure preserve raw input. A fresh run never restores
  old freshness. CLI provider capture remains raw-only; validation is read-only.
- Latest private prefix: C:/Users/Guardian/Documents/seismic-corpus-private/
  epos-france/development-stationxml-20260908T133512Z. Its sibling config,
  source/execution/outcome records and run start/result artifacts are retained.
  All 17 execution-source hashes match the committed candidate.
- EPOS-France FR.ABJF.00.HHZ, rtserve.resif.fr:18000, SeedLink 3 plaintext:
  one connection, three received/captured/decoded/readback-verified records,
  1,560 transport bytes, no observed exclusions or transport failures, and zero
  unresolved complete frames. Two wire-sequence discontinuities do not establish
  missing waveform samples. The existing provider verifier independently passes.
- One platform-verified HTTPS request to seisdata.epos-france.fr returns HTTP
  200 and 25,060 body bytes. Identical repeated UTF-8 charset parameters are
  accepted by a distinct development profile; legacy profile identities remain.
  XML admission is rejected: zero snapshots, one verified failure transition,
  three unavailable pins, zero normalized records. Metadata status is unavailable.
- Configuration SHA-256: 553874ff3d13a9b067e15e269d268d09382408f33127e7375443a1610f0be707;
  execution: a170ce1dc9ccd3b624a374837cb0105ed24d02d8bc3e0643941ff6e3ad256d18;
  metadata result: 44e960c882069ebb81be5c6aaf1f16825f9b97d5a63edcded8d23d9f439029db.
- Prior attempt 20260908T132451Z retains its media-type rejection. Its separate
  bounded diagnostic GET retains 25,060 exact XML bytes with SHA-256
  dbf227e7ea7642df3c3e6cd6601a17adf4be00f06d60064ce8a8291edd3b5999.
  The current parser rejects its ASCII declaration; inspection also identifies
  timezone-free timestamps and year-2500 end dates outside its accepted range.
- Each waveform run was bounded to 60 seconds, three durable records, 12 complete
  frames, 32,768 complete-frame bytes and one retry. Each daemon metadata run
  allowed one request, 1 MiB and ten seconds. Receipt UTC remains unqualified;
  offset/uncertainty/data age are unknown, and complete exposure is not claimed.
- [Provider policy](https://seismology.epos-france.fr/data-policy/) makes metadata
  public and records CC BY 4.0 use. Attribution: Epos-France (1962), RLBP,
  DOI 10.15778/RESIF.FR. Seven-day retention is operator managed. No protected
  access, redistribution, RT0 run or clock/ACL remediation occurred.
- Registered RT0 remains blocked by independent review, host/clock remediation
  and activation: [review inventory](evidence/reports/2026-08-30-parser-security-review-commissioning-inventory.md)
  and [host result](evidence/reports/2026-08-29-rt0-windows-reference-host-probe.md).
  Short development runs do not establish standing-lane health or trusted age.
- H1 remains available for user testing. Public release, external warning
  qualification and protective action remain outside current authority.

## Completion boundary and one next bounded action

The metadata application wiring is implemented, checked and reviewable; natural
provider normalization remains unfinished. Matrix assessment: 97 total / 96
required, zero invalid/stale rows, software complete false. Its incomplete exit
is expected. The overall campaign remains active.

Resolve the observed StationXML admission gap against the saved development
XML: ASCII-compatible encoding, the [FDSN UTC convention](https://docs.fdsn.org/projects/stationxml/en/v1.2/appendices.html#specifying-dates-and-times),
and exact far-future epoch bounds. Preserve raw bytes, explicit admission
provenance and released readers; do not silently turn a declared end into an
absent bound. Add focused reference/failure checks before a fresh integrated
provider check. Retain Gate A's morphology gap, RT0 controls and frozen results.
