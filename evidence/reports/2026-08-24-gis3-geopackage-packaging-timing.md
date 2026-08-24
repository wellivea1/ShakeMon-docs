# GIS-3 GeoPackage packaging and timing rejection

## Identity

- Date: 2026-08-24
- Gate IDs: GIS-3 / EXP-0006 GeoPackage Windows packaging, license,
  fresh-process cold-first-viewport, steady-query, memory, containment, and
  semantic gates
- Registration lineage: internal `8164dae13aa639f66f0c3ebf88810d74c27269f8`,
  merged by PR #44 as `239c469c9766b9428c775701f0c29641f9724316`
- Evaluator implementation: public
  `11b8703c3ffa199499ac3603f558bdb628e898bc`, merged by PR #84 as main
  `2d295a3201d48f206b414294f80450f8f867d061`, tree
  `0f7957bdb554315182868bbe7f67574d491ca9d5`
- Runtime correction: public
  `df0f1242a9d73bc33b6b9f13234a7b8a2358e46c`, merged by PR #85 as main
  `7a53b0ff58642d3023b030789576a65c1f8919bf`, tree
  `49fa9e82e0b2357a4942185c2004b093e9e5921b`
- Result publication: public
  `2c5d42bc16069c2aae26e4ca941d71b568f86c51`, merged by PR #86 as main
  `71c32dd6adfc04fe5580738e3f1632c17e81a6a9`, tree
  `88acc88720bcc2b5ee5d3d4ecc4997467a0c7d4f`
- Evidence-lint correction: public
  `59ccc936f29b2bf8130e53412abef37e70ea7928`, merged by PR #87 as final
  main `b463ac4f007a5d03730e14a7207d44ff76d6edb6`, tree
  `239e516b8a3c26b6d8500d0888c133092b6f37ec`
- Candidate lineage: `geopackage` 0.9.1, `rusqlite` 0.40.2,
  `libsqlite3-sys` 0.38.2, bundled SQLite 3.53.2
- Evidence class: registered component/performance evidence on one maintainer
  Windows host (class 6), with packaging/dependency inspection (class 7)
- Public machine report:
  `tools/gis-format-spike/evidence/geopackage-packaging-timing-report.json`,
  39,502,093 bytes, SHA-256
  `d5bff4692693d31b321b8c6097f3f06fe11acb2c069e5752be37444ff03d451c`

This is the terminal EXP-0006 evaluation for the exact GeoPackage stack and
immutable local-context role. It is a negative candidate result, not format
adoption and not evidence against every possible GeoPackage implementation.

## Execution-lineage correction

The first post-merge evaluator attempt used a new `v1` work directory and
failed before packaging or candidate timing because the parent processkit
runtime had no Tokio timer driver. It wrote no report, exposed no candidate
metric, and supplied no result that could influence a threshold or fixture.
PR #85 added the missing timer driver plus a regression test. The complete run
then used new `v2` work and report paths; no `v1` artifact was reused or
rewritten.

The evaluator consumed the 8,665-byte generated inventory with SHA-256
`3cf481df91804b991aa57712b009bd8072018ed12a387eec759959aaf609ec6a`.
It is byte-for-byte the prefix of the tracked 8,666-byte inventory; the tracked
file has one final LF byte and SHA-256
`e8dc282dcc9c3acae261d1213e03489022a24f3f52756c859ad75533d14773cb`.
The package/artifact hashes and semantic receipts are unchanged.

## Host and frozen execution contract

- Host: Windows 11 Pro 10.0.26200 build 26200; AMD Ryzen 5 6600U, 12 logical
  processors, 21,243,588,608 bytes physical RAM; NVMe `512GB SSD`;
  `x86_64-pc-windows-msvc`; Rust 1.97.0
  (`2d8144b7880597b6e6d3dfd63a9a9efae3f533d3`).
- Active power scheme: High performance. Background load was an uncontrolled
  interactive maintainer desktop.
- The process-cold clock is parent `Instant` immediately before suspended
  process creation through durable child-ready receipt observation. OS page
  cache was not flushed; this is not physical disk-cold evidence.
- Every child was created suspended, assigned to a one-child Windows Job
  Object with a 268,435,456-byte hard committed-memory cap, and then resumed.
  Working set was sampled every 1 ms.
- The frozen denominator is 31 fresh processes per representation/fixture/mode,
  plus 20 complete 256-query sequences for each forward, reverse, and
  left-97-rotated order. Query cache capacity is one; every registered sequence
  has 256 unique keys.
- The stopped PMTiles/MVT stack was not opened or timed. There was no runtime
  network, public tile service, provider payload, geocoder, OS-location access,
  private coordinate, scientific product mutation, or second renderer.

## Packaging and dependency result

| Metric | Frozen requirement | Observation | Verdict |
| --- | ---: | ---: | --- |
| Real GeoPackage | <= 67,108,864 bytes | 491,520 bytes | pass |
| Synthetic GeoPackage | <= 67,108,864 bytes | 8,527,872 bytes | pass |
| Candidate release graph | exact feature-resolved graph and licenses | 128 packages: 1 root, 12 direct, 115 transitive | pass |
| Baseline release graph | exact comparator graph | 82 packages: 1 root, 10 direct, 71 transitive | recorded |
| Candidate graph delta | exact versions and roles retained | 46 packages | pass |
| Cargo policy | advisories, bans, licenses, sources pass | `cargo-deny` 0.20.2 exit 0 | pass |
| Candidate PE imports | exact, resolvable Windows packaging; no SQLite DLL | 12 imports; all Windows API-set/System32/VCRuntime; no dynamic SQLite | pass |
| Bundled native source | exact source/compiler receipt | SQLite C amalgamation 9,507,037 bytes; MSVC 19.51.36256 | pass |
| Project unsafe sites | none in standalone crate | `unsafe_code = forbid` | pass |

The baseline release executable is 1,289,728 bytes and the candidate is
3,393,024 bytes, a 2,103,296-byte delta. The candidate installed-byte receipt
including both registered packages is 12,412,416 bytes. The standalone lock
SHA-256 is
`375cd941336d96e4904210eb4addbf474de9d477c3e9115dbcbd0a02ba208d89`.

The candidate release graph excludes the stopped PMTiles/MVT stack and the
process harness/Tokio stack. The bundled SQLite source SHA-256 is
`0a409f1633283fa31a9126b11fbfd64a1991c5d30defad07e5745d4667f5e23d`;
the observed `cl.exe` SHA-256 is
`e6d57100c82ae0310c18b16abfe52bc0df8fbb272ca6c5fb287d485807cfce91`.
Clean baseline and candidate builds took 26,339,027 and 53,252,951
microseconds respectively; the candidate no-change incremental build took
302,656 microseconds. These build observations are provenance/sentinel metrics,
not child-process admission gates.

## Performance and resource gates

| Gate | Frozen limit | Observation | Verdict |
| --- | ---: | ---: | --- |
| Candidate process-cold first viewport | maximum <= 250,000 us | 240,970 us | pass |
| Candidate steady viewport P95 | nearest-rank P95 <= 4,000 us | **31,627 us** | **fail beyond allowance** |
| Candidate steady viewport maximum | maximum <= 8,000 us | **167,996 us** | **fail beyond allowance** |
| Candidate working-set increase | maximum <= 134,217,728 bytes | 12,021,760 bytes | pass |
| Child containment | every process passes | 519/519 pass | pass |
| Query semantics/cache | every sequence exact | 61,440 observations; exact receipts; 0 hits/256 misses/255 replacements per sequence | pass |

The public report directly retains every observation. The combined candidate
steady P95 above was independently recomputed with the registered nearest-rank
definition from all 30,720 GeoPackage query observations; the evaluator used
the same set for its gate. The 10% continuation bounds were 4,400 microseconds
P95 and 8,800 microseconds maximum. The observations are 7.91 and 21.00 times
the primary limits, so a separately registered optimization is not allowed by
the frozen continue rule.

Candidate cold-first-viewport maxima are 56,275 microseconds for the real
fixture and 240,970 microseconds for the synthetic fixture. Maximum candidate
working set is 29,155,328 bytes and maximum committed memory is 28,090,368
bytes. No child timed out or breached containment.

## Registered timing slices

| Candidate slice | Observations | P95 us | Maximum us |
| --- | ---: | ---: | ---: |
| Real fixture | 15,360 | 681 | 1,659 |
| Synthetic fixture | 15,360 | 47,385 | 167,996 |
| Within-tile | 15,360 | 14,394 | 34,329 |
| Cross-tile | 15,360 | 47,385 | 167,996 |
| Unclamped | 21,600 | 11,911 | 64,227 |
| Clamped | 9,120 | 48,778 | 167,996 |
| Zoom 6 | 7,680 | 51,107 | 167,996 |
| Zoom 7 | 7,680 | 17,551 | 30,845 |
| Zoom 8 | 7,680 | 6,269 | 11,321 |
| Zoom 9 | 7,680 | 2,265 | 4,460 |
| Forward order | 10,240 | 32,059 | 89,440 |
| Reverse order | 10,240 | 31,690 | 167,996 |
| Left-97 rotation | 10,240 | 31,337 | 100,095 |

The failure is concentrated in the registered detailed synthetic, low-zoom,
cross-tile, and clamped workload and appears in every order. The real low-detail
fixture passing alone cannot override the candidate-wide frozen gate.

## Validation and evidence integration

- The evaluator/result lineage passes 24/24 standalone all-feature release
  tests, formatting, and warning-denied all-target/all-feature Clippy.
- All 519 child receipts pass, and all 61,440 query observations parse and
  cross-check. The generated and tracked report hashes are byte-identical.
- The first aggregate run on result tree `88acc887...` passed formatting,
  workspace/fuzz checks and Clippy, 1,392/1,392 nextest, doctests, Rustdoc,
  both dependency policies, the 22-case libmseed verifier, bundled-context
  verification, and 28,107 fuzz-smoke cases, then correctly failed repository
  spelling because the immutable machine graph contains a valid dependency
  token that the prose dictionary rejects.
- PR #87 excluded only this generated report from prose spelling; it did not
  change the report or hash. Final tree
  `239e516b8a3c26b6d8500d0888c133092b6f37ec` then passed one complete,
  uninterrupted `cargo xtask ci` with the same 1,392 tests and 28,107
  fuzz-smoke cases plus every configured repository gate.

Hosted runs `32715228804`, `32715437007`, `32716492350`, and `32718106833`
for public PRs #84-#87 each created 12 failed job shells with zero executed
steps under the recorded billing/spending refusal. They contribute no hosted,
cross-platform, sanitizer, coverage, dependency, or independent evidence. PR
merge is not independent review.

## Gate verdict and decision

- Windows packaging/license: **pass** for the exact candidate graph and host.
- Package-byte, process-cold, memory, containment, and semantic gates:
  **pass**.
- Steady-query performance: **fail beyond the registered continue allowance**.
- GeoPackage 0.9.1 / rusqlite 0.40.2 / bundled SQLite 3.53.2 candidate:
  **killed for the registered immutable local-context role**.
- PMTiles 0.24.0 / MVT-reader 2.4.0 candidate: remains **killed** by its earlier
  real-fixture semantic failure and was never timed.
- Application 240-frame integration: **not executed** because the standalone
  gate did not pass.
- Detailed-corpus need: **insufficient evidence**.
- Format adoption: **prohibited**.
- EXP-0006: **complete with negative result; no selected format**.

Retain the admitted quantized-JSON Natural Earth package as the current bounded
low-detail context. Do not optimize, integrate, or revive either killed stack
inside this lineage. A future detailed-context attempt requires a separately
admitted rights-cleared need, a newly registered candidate/representation, and
an ADR before adoption.

## Next bounded action

Resume the current H1 console physical-review lane with a bounded map-legibility
and control-density revision informed by the desktop reference designs: slim the
top bar, make layer controls collapsible, and improve scalar-field/map
legibility without changing scientific product topology or inventing an
authoritative intensity product. Preserve exact accessibility, stale/uncertain
state, context-off science invariance, golden references, and physical-display
checks. Hexagonal cells are permitted only when a future authoritative product
declares a hexagonal support topology; cosmetic rectangular-to-hex resampling
must not imply unsupported spatial precision.

## Claim limits

This is one-machine, warm-OS-page-cache component/performance and packaging
evidence. It does not establish physical disk-cold behavior, cartographic need,
detailed-context suitability, scientific accuracy, intensity fidelity, warning
time, application-frame performance, operational readiness, supported-platform
qualification, independent review, patent clearance, or permission to adopt or
redistribute a detailed context corpus.
