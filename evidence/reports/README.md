# Benchmark, Regression, Prospective, and Incident Reports

Use:

- [`../../templates/BENCHMARK_REPORT_TEMPLATE.md`](../../templates/BENCHMARK_REPORT_TEMPLATE.md)
- [`../../templates/INCIDENT_REPORT_TEMPLATE.md`](../../templates/INCIDENT_REPORT_TEMPLATE.md)

Machine-readable gate results should live beside or be linked from the human-readable report. Never replace a prior report in place.

Current Iteration 3 EXP-0018 engineering evidence:

- [`2026-09-01-exp0018-qualified-count-product-reachability.md`](2026-09-01-exp0018-qualified-count-product-reachability.md)
- [`2026-09-01-exp0018-qualified-count-product-reachability.json`](2026-09-01-exp0018-qualified-count-product-reachability.json),
  the class-5/6 public-only product-reachability slice: exact qualified-count
  frames reach the unselected recursive STA/LTA adapter with explicit
  provenance and rollback. S4i1 remains partial; no private access or
  scientific verdict is authorized.

Current groundwork evidence:

- [`2026-08-12-groundwork-capture-evidence.md`](2026-08-12-groundwork-capture-evidence.md)
- [`2026-08-12-groundwork-capture-evidence.json`](2026-08-12-groundwork-capture-evidence.json)

Current Iteration 0 provider-audit evidence:

- [`2026-08-12-earthscope-provider-audit-attempt.md`](2026-08-12-earthscope-provider-audit-attempt.md)
- [`2026-08-12-earthscope-provider-audit-attempt.json`](2026-08-12-earthscope-provider-audit-attempt.json)
- [`2026-08-12-earthscope-provider-inventory-observation.md`](2026-08-12-earthscope-provider-inventory-observation.md)
- [`2026-08-12-earthscope-provider-inventory-observation.json`](2026-08-12-earthscope-provider-inventory-observation.json)

Current Iteration 0 provenance evidence:

- [`2026-08-12-provenance-inventory.md`](2026-08-12-provenance-inventory.md)
- [`2026-08-12-provenance-inventory.json`](2026-08-12-provenance-inventory.json)
- [`2026-08-13-https-transport-provenance.json`](2026-08-13-https-transport-provenance.json),
  the superseding 195-record lock/dependency observation for ADR-0008
- [`2026-08-13-gplv3-provenance.json`](2026-08-13-gplv3-provenance.json),
  the immutable pre-compatibility GPL checkpoint observation
- [`2026-08-13-gplv3-provenance-v2.json`](2026-08-13-gplv3-provenance-v2.json),
  the superseding 196-record GPL-3.0-only project/dependency observation after
  ADR-0011 restored consumed-lineage compatibility
- [`2026-08-13-gplv3-adoption.md`](2026-08-13-gplv3-adoption.md),
  the human-readable licensing, history, compatibility, and gate report
- [`2026-08-13-public-export-self-containment.md`](2026-08-13-public-export-self-containment.md),
  the three-archive defect lineage and exact isolated public-source gate

Current Iteration 0 workload/deployment evidence:

- [`2026-08-12-r0-workload-and-deployment.md`](2026-08-12-r0-workload-and-deployment.md)
- [`2026-08-12-r0-workload-estimates.json`](2026-08-12-r0-workload-estimates.json)

Current Iteration 0 gate-registry evidence:

- [`2026-08-12-gate-registry.md`](2026-08-12-gate-registry.md)
- [`2026-08-12-gate-registry.json`](2026-08-12-gate-registry.json)

Current Iteration 0 parser-hardening evidence:

- [`2026-08-12-provider-audit-parser-fuzz.md`](2026-08-12-provider-audit-parser-fuzz.md)
- [`2026-08-12-provider-audit-parser-fuzz.json`](2026-08-12-provider-audit-parser-fuzz.json)
- [`2026-08-12-capture-reader-fuzz.md`](2026-08-12-capture-reader-fuzz.md)
- [`2026-08-12-capture-reader-fuzz.json`](2026-08-12-capture-reader-fuzz.json)

Current Iteration 0 frozen inventory-comparison executor evidence:

- [`2026-08-12-two-region-inventory-executor-fixture.md`](2026-08-12-two-region-inventory-executor-fixture.md)
- [`2026-08-12-two-region-inventory-executor-fixture.json`](2026-08-12-two-region-inventory-executor-fixture.json)
- [`2026-08-13-https-transport-implementation.md`](2026-08-13-https-transport-implementation.md),
  the local ADR-0008 transport/TLS/framing/fuzz evidence; no provider execution
- [`2026-08-13-provider-source-recheck-v2.md`](2026-08-13-provider-source-recheck-v2.md)
- [`2026-08-13-provider-source-recheck-v2.json`](2026-08-13-provider-source-recheck-v2.json),
  the time-limited eight-source review for the conditionally authorized
  metadata-only execution; no inventory or waveform request
- [`2026-08-13-two-region-inventory-comparison-live-v2.md`](2026-08-13-two-region-inventory-comparison-live-v2.md)
- [`2026-08-13-two-region-inventory-comparison-live-v2.json`](2026-08-13-two-region-inventory-comparison-live-v2.json),
  the append-only one-shot failure observation: GeoNet returned HTTP 400 and the
  frozen stop policy left GEOFON unattempted
- [`2026-08-13-split-inventory-successor-implementation.md`](2026-08-13-split-inventory-successor-implementation.md)
- [`2026-08-13-two-region-inventory-comparison-split-fixture-v3.json`](2026-08-13-two-region-inventory-comparison-split-fixture-v3.json),
  the deterministic eight-request synthetic successor fixture; no provider
  access or waveform data
- [`2026-08-13-provider-source-recheck-v3.md`](2026-08-13-provider-source-recheck-v3.md)
- [`2026-08-13-provider-source-recheck-v3.json`](2026-08-13-provider-source-recheck-v3.json),
  the fresh eight-source review for the conditionally authorized split
  metadata-only execution; no inventory or waveform request
- [`2026-08-13-two-region-inventory-comparison-live-v3.md`](2026-08-13-two-region-inventory-comparison-live-v3.md)
- [`2026-08-13-two-region-inventory-comparison-live-v3.json`](2026-08-13-two-region-inventory-comparison-live-v3.json),
  the append-only one-shot split failure observation: GeoNet returned HTTP 400,
  GEOFON returned HTTP 200 with a timestamp rejected by the registered parser,
  no request was retried, and the comparison remains insufficient
- [`2026-08-13-fdsn-station-text-compatibility-review.md`](2026-08-13-fdsn-station-text-compatibility-review.md)
- [`2026-08-13-fdsn-station-text-compatibility-review.json`](2026-08-13-fdsn-station-text-compatibility-review.json),
  the offline normative query/parser review and ADR-0013 input; no provider
  endpoint access
- [`2026-08-13-fdsn-station-text-compatibility-implementation.md`](2026-08-13-fdsn-station-text-compatibility-implementation.md)
- [`2026-08-13-fdsn-station-text-compatibility-implementation.json`](2026-08-13-fdsn-station-text-compatibility-implementation.json),
  the exact local parser, fixture, stable-fuzz, and 100,000-run sanitizer
  checkpoint implementing ADR-0013; no provider or waveform access
- [`2026-08-13-fdsn-successor-v4-implementation.md`](2026-08-13-fdsn-successor-v4-implementation.md)
- [`2026-08-13-fdsn-successor-v4-implementation.json`](2026-08-13-fdsn-successor-v4-implementation.json),
  the exact shared-engine, immutable-lineage, strict-reader, synthetic-fixture,
  and implementation-precondition checkpoint for ADR-0014; no provider,
  documentation-source, or waveform access
- [`2026-08-13-two-region-inventory-comparison-split-fixture-v4.json`](2026-08-13-two-region-inventory-comparison-split-fixture-v4.json),
  the canonical eight-request suffix-free synthetic successor observation;
  comparison verdict `insufficient_evidence`
- [`2026-08-13-provider-source-recheck-v4.md`](2026-08-13-provider-source-recheck-v4.md)
- [`2026-08-13-provider-source-recheck-v4.json`](2026-08-13-provider-source-recheck-v4.json),
  the fresh ten-source review for ADR-0014's conditionally authorized
  metadata-only execution; no station-metadata or waveform endpoint access
- [`2026-08-13-two-region-inventory-comparison-live-v4.md`](2026-08-13-two-region-inventory-comparison-live-v4.md)
- [`2026-08-13-two-region-inventory-comparison-live-v4.json`](2026-08-13-two-region-inventory-comparison-live-v4.json),
  the append-only single-use FDSN-compatible observation: GeoNet returned HTTP
  400; GEOFON completed `BH?`/`HH?` with 138 rows and returned 204 for
  `BN?`/`HN?`; zero retries, no raw body or waveform, insufficient comparison
- [`2026-08-13-provider-candidate-document-screen-v1.md`](2026-08-13-provider-candidate-document-screen-v1.md)
- [`2026-08-13-provider-candidate-document-screen-v1.json`](2026-08-13-provider-candidate-document-screen-v1.json),
  the append-only documentation-screen failure: the first official page
  returned HTTP 200 plus a language-preference cookie, the registered global
  stop left 28 sources untouched, and no provider data endpoint was contacted
- [`2026-08-13-provider-candidate-document-screen-v2.md`](2026-08-13-provider-candidate-document-screen-v2.md)
- [`2026-08-13-provider-candidate-document-screen-v2.json`](2026-08-13-provider-candidate-document-screen-v2.json),
  the completed ADR-0016 successor: 28 exact official pages plus one immutable
  carried-forward source, metropolitan France as the sole later-registration
  candidate, zero provider data endpoints, and every qualification field false
- [`2026-08-13-france-seedlink-documentation-clarification-v1.md`](2026-08-13-france-seedlink-documentation-clarification-v1.md)
- [`2026-08-13-france-seedlink-documentation-clarification-v1.json`](2026-08-13-france-seedlink-documentation-clarification-v1.json),
  the consumed one-source clarification failure: exact HTTP 200 headers but a
  diagnosed Windows PowerShell empty-native-argument shift, no registered body
  review, zero provider endpoint requests, and insufficient evidence
- [`2026-08-13-france-seedlink-documentation-clarification-v2.md`](2026-08-13-france-seedlink-documentation-clarification-v2.md)
- [`2026-08-13-france-seedlink-documentation-clarification-v2.json`](2026-08-13-france-seedlink-documentation-clarification-v2.json),
  the consumed direct-Rust official-page result: exact endpoint and
  metadata-only examples, zero provider endpoint requests, no retained page,
  and readiness only for a separately registered identity preflight
- [`2026-08-13-france-seedlink-identity-v1-implementation.md`](2026-08-13-france-seedlink-identity-v1-implementation.md)
- [`2026-08-13-france-seedlink-identity-v1-implementation.json`](2026-08-13-france-seedlink-identity-v1-implementation.json),
  the deterministic HELLO-only implementation, strict success/failure reader,
  no-network fixture, property/failure tests, and finite fuzz-smoke evidence
- [`2026-08-13-france-seedlink-identity-v1.md`](2026-08-13-france-seedlink-identity-v1.md)
- [`2026-08-13-france-seedlink-identity-v1.json`](2026-08-13-france-seedlink-identity-v1.json),
  the consumed one-shot identity observation: SeedLink 3.1, one DNS/address/
  connection/write, two bounded lines, zero retry/INFO/data/waveform requests,
  verified cleanup, and every qualification field false
- [`2026-08-13-seedlink3-framing-source-review.md`](2026-08-13-seedlink3-framing-source-review.md)
- [`2026-08-13-seedlink3-framing-source-review.json`](2026-08-13-seedlink3-framing-source-review.json),
  the exact tagged-source review and ADR-0020 input: FDSN confirms no formal
  pre-version-4 specification exists; two EarthScope `libslink` tags support a
  strict offline legacy INFO outer-framing profile; no provider endpoint or
  waveform was accessed
- [`2026-08-13-seedlink3-info-framing-implementation.md`](2026-08-13-seedlink3-info-framing-implementation.md)
- [`2026-08-13-seedlink3-info-framing-implementation.json`](2026-08-13-seedlink3-info-framing-implementation.json),
  the strict offline outer-frame implementation, byte-preservation and failure
  tests, 23-seed deterministic corpus, 100,000-run local AddressSanitizer
  campaign, and exact clean 180-test checkpoint; no provider access or INFO
  command
- [`2026-08-13-ringserver-miniseed2-info-source-review.md`](2026-08-13-ringserver-miniseed2-info-source-review.md)
- [`2026-08-13-ringserver-miniseed2-info-source-review.json`](2026-08-13-ringserver-miniseed2-info-source-review.json),
  the FDSN SEED 2.4 and exact RingServer `v2020.075` source review underlying
  ADR-0021's strict producer-specific 56-byte-header/456-byte-fragment profile;
  no provider endpoint, INFO command, XML semantic parser, or waveform access
- [`2026-08-13-ringserver-miniseed2-info-implementation.md`](2026-08-13-ringserver-miniseed2-info-implementation.md)
- [`2026-08-13-ringserver-miniseed2-info-implementation.json`](2026-08-13-ringserver-miniseed2-info-implementation.json),
  the exact offline inner-record extraction implementation, full-header and
  response-order failure coverage, 30-seed deterministic corpus, 100,000-run
  local AddressSanitizer campaign, and clean 187-test checkpoint; extracted
  bytes remain semantically opaque and no provider or INFO command was accessed
- [`2026-08-13-ringserver-streams-xml-source-review.md`](2026-08-13-ringserver-streams-xml-source-review.md)
- [`2026-08-13-ringserver-streams-xml-source-review.json`](2026-08-13-ringserver-streams-xml-source-review.json),
  the exact RingServer `v2020.075` producer grammar and `quick-xml` 0.41.0
  dependency review underlying ADR-0022's strict offline structural profile;
  no provider endpoint, INFO command, inventory, or waveform was accessed
- [`2026-08-13-ringserver-streams-xml-implementation.md`](2026-08-13-ringserver-streams-xml-implementation.md)
- [`2026-08-13-ringserver-streams-xml-implementation.json`](2026-08-13-ringserver-streams-xml-implementation.json),
  the exact offline XML state machine, typed identity/time and failure
  coverage, 44-seed provider corpus, 100,000-run local AddressSanitizer
  campaign, and clean 204-test checkpoint; it authorizes no provider request
  and accepts no inventory
- [`2026-08-13-ringserver-streams-xml-provenance.json`](2026-08-13-ringserver-streams-xml-provenance.json),
  the fresh 197-record dependency/provenance observation after pinning
  no-feature `quick-xml` 0.41.0; it is inventory evidence, not a release SBOM or
  legal approval
- [`2026-08-13-france-seedlink-streams-info-source-review.md`](2026-08-13-france-seedlink-streams-info-source-review.md)
- [`2026-08-13-france-seedlink-streams-info-source-review.json`](2026-08-13-france-seedlink-streams-info-source-review.json),
  the exact official-document and tagged-source review underlying ADR-0023's
  one-connection, no-retry, no-retention `HELLO`/`INFO STREAMS` preflight
  contract; it contacted no provider endpoint and authorizes no live request
- [`2026-08-13-france-seedlink-streams-info-implementation.md`](2026-08-13-france-seedlink-streams-info-implementation.md)
- [`2026-08-13-france-seedlink-streams-info-implementation.json`](2026-08-13-france-seedlink-streams-info-implementation.json),
  the exact live-disabled audit transport, strict schemas/read-back,
  no-network deterministic fixture, fault/property tests, 100,000-run local
  AddressSanitizer parser campaign, coverage diagnostic, and clean 219-test
  checkpoint; no provider request, inventory acceptance, or capture occurred
- [`2026-08-13-france-seedlink-streams-info-v1.md`](2026-08-13-france-seedlink-streams-info-v1.md)
- [`2026-08-13-france-seedlink-streams-info-v1.json`](2026-08-13-france-seedlink-streams-info-v1.json),
  the consumed one-use no-retention result: the exact greeting matched and one
  `INFO STREAMS` command returned 512 complete frames without the registered
  final marker; the ceiling produced typed `missing_final_frame` evidence,
  zero retry, no parser/inventory summary, verified cleanup, and every
  qualification field false
- [`2026-08-13-france-seedlink-streams-info-ceiling-review.md`](2026-08-13-france-seedlink-streams-info-ceiling-review.md)
- [`2026-08-13-france-seedlink-streams-info-ceiling-review.json`](2026-08-13-france-seedlink-streams-info-ceiling-review.json),
  the offline ADR-0024 source and ceiling disposition: exact producer/client
  source explains the 512 continued frames as a project ceiling insufficient
  for an unpaginated full listing, rejects retry or an arbitrary 10 MiB limit
  escalation, deletes all temporary source trees, and selects only a future
  no-network review of the documented HTTPS FDSN station service
- [`2026-08-13-france-fdsn-station-metadata-source-review.md`](2026-08-13-france-fdsn-station-metadata-source-review.md)
- [`2026-08-13-france-fdsn-station-metadata-source-review.json`](2026-08-13-france-fdsn-station-metadata-source-review.json),
  the offline ADR-0025 source and exact-query review: four serial, bounded
  `FR/BH?`, `FR/HH?`, `FR/HN?`, and `RA/HN?` FDSN station-text requests are
  frozen for a live-disabled implementation; no provider or official page was
  contacted and no live authority, inventory, capture, or qualification exists

Current Iteration 3 station-local resampling evidence:

- [`2026-08-20-phase-preserving-integer-resampling.md`](2026-08-20-phase-preserving-integer-resampling.md)
- [`2026-08-20-phase-preserving-integer-resampling.json`](2026-08-20-phase-preserving-integer-resampling.json),
  the ADR-0039/EXP-0003 registered synthetic, fault, independent SciPy, complete
  local-gate, and private reachability result; it promotes only the version-2
  station-local integer resampler and leaves the causal replay clock, DSP Gate
  A, C0, latency, natural-waveform, and operational claims open

Current Iteration 3 causal archive evidence:

- [`2026-08-20-causal-archive-availability.md`](2026-08-20-causal-archive-availability.md)
- [`2026-08-20-causal-archive-availability.json`](2026-08-20-causal-archive-availability.json),
  the pre-registered ADR-0040/EXP-0004 complete-record-end schedule, exact
  end-offset clock, unchanged 250 ms deadline, final-flush, permutation,
  station-isolation, private value-free execution, and complete local-gate
  result; it promotes only the bounded archive execution boundary and records
  EXP-0002, DSP Gate A, and C0 as insufficient evidence

Current product-reachable console evidence:

- [`2026-08-22-detection-pick-console.md`](2026-08-22-detection-pick-console.md)
- [`2026-08-22-detection-pick-console.json`](2026-08-22-detection-pick-console.json),
  the exact shared-schema, backend-to-client, Products/Stations, lifecycle,
  provenance, payload-refusal, accessibility, reconnect, complete-local-gate,
  and one-machine physical-display result for public PR 63; thresholds remain
  unselected, no event or warning is created, C1 is unchanged, and hosted or
  independent execution remains unobserved
- [`2026-08-22-detection-pick-waveform-markers.md`](2026-08-22-detection-pick-waveform-markers.md)
- [`2026-08-22-detection-pick-waveform-markers.json`](2026-08-22-detection-pick-waveform-markers.json),
  the exact schema-2 contributor/candidate join, observation-versus-publication
  clocks, replay/lifecycle/uncertainty marker geometry, deterministic raster,
  AccessKit/focus, uninterrupted complete-local-gate, and one-machine physical
  Windows result for public PR 64; no channel, event, source, warning, accuracy,
  warning-time, or live-latency claim is inferred, and hosted code execution
  remains unobserved because all jobs failed before steps under the billing
  state

Current GIS-1 source-provenance evidence:

- [`2026-08-22-natural-earth-source-provenance.md`](2026-08-22-natural-earth-source-provenance.md),
  the exact Natural Earth Vector `v5.1.2` release/commit, six-file identity,
  public-domain terms and voluntary citation, framed source hash, bounded
  no-download verifier, synthetic refusal/fuzz coverage, complete local gate,
  zero-step hosted billing failure, and metadata-only/no-payload publication
  boundary for public PR 69; no generated package, rendered context,
  cartographic-accuracy, scientific, latency, or operational claim is made
- [`2026-08-22-natural-earth-source-provenance.json`](2026-08-22-natural-earth-source-provenance.json),
  the matching generated 527-record machine inventory with 504 locked Cargo
  packages, 17 curated records including the exact Natural Earth dataset, and 6
  internal references; it is inventory evidence, not a release SBOM or legal
  approval

Current GIS-1 package/renderer evidence:

- [`2026-08-22-natural-earth-package.md`](2026-08-22-natural-earth-package.md)
  and [`2026-08-22-natural-earth-package.json`](2026-08-22-natural-earth-package.json),
  the exact deterministic generator, package, decoder, failure/fuzz, rights,
  complete-local-gate, zero-step hosted, and publication-boundary result for
  public PRs 70/71; no renderer or cartographic-accuracy claim exists at that
  historical cursor
- [`2026-08-22-natural-earth-package-provenance.json`](2026-08-22-natural-earth-package-provenance.json),
  the matching historical 528-record package inventory
- [`2026-08-22-offline-context-renderer.md`](2026-08-22-offline-context-renderer.md)
  and [`2026-08-22-offline-context-renderer.json`](2026-08-22-offline-context-renderer.json),
  the exact bounded/cancellable client loader, pure one-entry-cache renderer,
  context-on/off and label-layout regression, failure isolation, representative
  1280×800 performance measurement, complete local gate, zero-step hosted run,
  and one-machine 1440×900 physical result for public PRs 72/73; every retained
  place name has a deterministic textual equivalent, while real-window glyph
  review, hosted platforms, cartographic accuracy, and independent review remain
  unobserved
- [`2026-08-22-offline-context-renderer-provenance.json`](2026-08-22-offline-context-renderer-provenance.json),
  the fresh 528-record inventory with the Natural Earth renderer profile and
  current limitations, not a release SBOM or legal approval
- [`2026-08-23-gis1-interaction-and-ui-integration.md`](2026-08-23-gis1-interaction-and-ui-integration.md)
  and [`2026-08-23-gis1-interaction-and-ui-integration.json`](2026-08-23-gis1-interaction-and-ui-integration.json),
  the exact bounded pointer/keyboard camera interaction, follow/cache/science-
  invariance, live native-grid rendering/topology contract, deterministic
  scientific/context golden, complete local gate, zero-step hosted run, and
  one-machine controls/collapse/exact-package label-glyph result for public PRs
  74–78; monitored sites/privacy, detailed context, hosted platforms,
  cartographic accuracy, scientific claims, and independent review remain open

Current GIS-2 monitored-site backend evidence:

- [`2026-08-24-gis2-site-registry-and-protocol.md`](2026-08-24-gis2-site-registry-and-protocol.md)
  and [`2026-08-24-gis2-site-registry-and-protocol.json`](2026-08-24-gis2-site-registry-and-protocol.json),
  the exact protocol-v2/v1-reader, bounded backend registry, explicit local
  persistence, restart/reconnect, optimistic mutation, value-free unavailable-
  impact, aggregate-diagnostic, privacy-deletion stream-rotation, complete
  local-gate, and zero-step hosted result for public PR #79; console site
  interaction, available site-impact science, hosted platforms, privacy
  certification, and independent review remain open

Current GIS-2 monitored-site console evidence:

- [`2026-08-24-gis2-site-console.md`](2026-08-24-gis2-site-console.md)
  and [`2026-08-24-gis2-site-console.json`](2026-08-24-gis2-site-console.json),
  the exact typed site/unavailable-impact projection, client-local draft,
  one-shot map capture, explicit create/replace/delete/select and persistence
  controls, live non-colour site marks, selection-gated exact accessibility,
  stale/reconnect/privacy behavior, complete final local gate, two zero-step
  hosted runs, and two-pass one-machine Windows interaction result for public
  PRs #80/#81; the first pass found and the follow-up corrected fixed-decimal
  map-click provenance loss. Available site-impact science, general CRS/spatial
  indexing, hosted platforms, privacy certification, and independent review
  remain open.

Current GIS-3 pre-timing package evidence:

- [`2026-08-24-gis3-package-inventory.md`](2026-08-24-gis3-package-inventory.md)
  and
  [`2026-08-24-gis3-package-inventory.json`](2026-08-24-gis3-package-inventory.json),
  the exact post-registration double-build package inventory, source/style/
  rights retention, bounded parser profiles, deterministic semantic receipts,
  and registered stop verdict for public PR #82. At that intermediate cursor,
  GeoPackage preserves both fixtures exactly and may continue to fault/resource/
  timing gates; the exact
  PMTiles/MVT stack loses 167 coordinate tuples on the real fixture, fails the
  frozen semantic gate, and is not timed. No detailed-corpus need, adoption,
  cartographic, scientific, security-qualification, hosted-platform, or
  independent-review claim exists.

- [`2026-08-24-gis3-geopackage-fault-resource.md`](2026-08-24-gis3-geopackage-fault-resource.md)
  and
  [`2026-08-24-gis3-geopackage-fault-resource.json`](2026-08-24-gis3-geopackage-fault-resource.json),
  the exact registered GeoPackage-only 89-case fresh-subprocess malformed-input,
  containment, resource, cancellation, policy, lock, path, and replacement
  result for public PR #83. All cases pass on one Windows host under the hard
  Job Object and wall-time caps. Application-cache/scientific-scene invariance
  remains insufficient evidence. This intermediate pass permits only the
  subsequently recorded packaging/license and timing evaluation.

- [`2026-08-24-gis3-geopackage-packaging-timing.md`](2026-08-24-gis3-geopackage-packaging-timing.md)
  and
  [`2026-08-24-gis3-geopackage-packaging-timing.json`](2026-08-24-gis3-geopackage-packaging-timing.json),
  the terminal registered one-host packaging/performance result for public PRs
  #84-#87. Packaging/license, package bytes, process-cold first viewport,
  memory, containment, and exact semantics pass. Steady-query P95 is 31,627
  microseconds against 4,000 and maximum is 167,996 against 8,000, both beyond
  the continuation allowance. The exact GeoPackage stack is killed, as is the
  already-stopped PMTiles stack; application integration is not executed, the
  detailed-corpus need remains insufficient evidence, and adoption is
  prohibited.

Current H1 map-legibility/control-density evidence:

- [`2026-08-24-h1-map-legibility-control-density.md`](2026-08-24-h1-map-legibility-control-density.md)
  and
  [`2026-08-24-h1-map-legibility-control-density.json`](2026-08-24-h1-map-legibility-control-density.json),
  the exact live regular-grid generation/render path, native coalesced boundary,
  fixed-domain ramp, context/science paint-order, 34 px app-bar, default-
  collapsed labelled side-column, deterministic golden, rejected and accepted
  one-host performance, complete local-gate, zero-step hosted, and 1440×900
  physical/accessibility result for public PR #88. The console still has no
  typed intensity-grid renderer or authoritative ground-motion producer;
  cosmetic hex resampling is prohibited, detailed local context remains absent,
  and scientific, supported-platform, independent-review, and operational
  claims remain open.

Current EXP-0007 availability evidence:

- [`2026-08-24-exp0007-availability.md`](2026-08-24-exp0007-availability.md)
  and
  [`2026-08-24-exp0007-availability.json`](2026-08-24-exp0007-availability.json),
  the exact post-registration 11-request TLS listing run, deterministic
  reconciliation, private artifact identities, and stop verdict. Twenty-one of
  27 planned objects resolve; all six GSC `HN[ZNE]` objects on event days
  2017-234/262 are absent, so the manifest remains non-transfer-ready, the 96
  unplanned observations are not substituted, no object payload is acquired,
  and Stage 1/Stage 2/C1 remain unrun or unchanged.

Current EXP-0008 availability/acquisition evidence:

- [`2026-08-24-exp0008-availability-acquisition.md`](2026-08-24-exp0008-availability-acquisition.md)
  and
  [`2026-08-24-exp0008-availability-acquisition.json`](2026-08-24-exp0008-availability-acquisition.json),
  the exact post-registration 13-request TLS listing, 33-object acquisition,
  offline receipt-bound rehash, waveform/metadata/catalog structural admission,
  and additive object/configuration binding. All exact objects resolve and all
  597,130 waveform records admit, but those are structural facts only. At that
  acquisition milestone, the registered event-rich runner and exact command
  binding were absent and Stage 1/Stage 2/C1 remained unrun or unchanged;
  subsequent execution evidence is listed below.

Current EXP-0008 Stage-1/Stage-2 execution evidence:

- [`2026-08-24-exp0008-event-rich-stage-1-authorization.md`](2026-08-24-exp0008-event-rich-stage-1-authorization.md)
  and
  [`2026-08-24-exp0008-event-rich-stage-1-authorization.json`](2026-08-24-exp0008-event-rich-stage-1-authorization.json),
  the successful four-run value-free Stage-1 evaluator result that authorizes
  Stage 2 without establishing C1; and
- [`2026-08-24-exp0008-stage-2-invalid-static-phase-attempt.md`](2026-08-24-exp0008-stage-2-invalid-static-phase-attempt.md)
  and
  [`2026-08-24-exp0008-stage-2-invalid-static-phase-attempt.json`](2026-08-24-exp0008-stage-2-invalid-static-phase-attempt.json),
  the first bound Stage-2 exporter refusal. It emitted zero artifacts and
  exposed no Stage-2 values; the corrected version-2 interval timing basis must
  be rebound before a fresh retry; and
- [`2026-08-24-exp0008-stage-2-invalid-interval-phase-attempt.md`](2026-08-24-exp0008-stage-2-invalid-interval-phase-attempt.md)
  and
  [`2026-08-24-exp0008-stage-2-invalid-interval-phase-attempt.json`](2026-08-24-exp0008-stage-2-invalid-interval-phase-attempt.json),
  the replacement-bound second exporter refusal. It also emitted zero artifacts
  and exposed no Stage-2 values; the corrected version-3 frame timing basis must
  be rebound before an entirely new third attempt; and
- [`2026-08-24-exp0008-stage-2-invalid-hash-contract-attempt.md`](2026-08-24-exp0008-stage-2-invalid-hash-contract-attempt.md)
  and
  [`2026-08-24-exp0008-stage-2-invalid-hash-contract-attempt.json`](2026-08-24-exp0008-stage-2-invalid-hash-contract-attempt.json),
  the replacement-bound third attempt. Its exporter emitted one sealed private
  artifact, but its evaluator failed before an aggregate result on the Rust/
  Python hash shape; no value or plot was opened, and version 4 must be newly
  bound before a fourth attempt; and
- [`2026-08-24-exp0008-stage-2-invalid-timestamp-contract-attempt.md`](2026-08-24-exp0008-stage-2-invalid-timestamp-contract-attempt.md)
  and
  [`2026-08-24-exp0008-stage-2-invalid-timestamp-contract-attempt.json`](2026-08-24-exp0008-stage-2-invalid-timestamp-contract-attempt.json),
  the replacement-bound fourth attempt. Its exporter emitted another sealed
  private artifact, but its evaluator failed before an aggregate result on the
  integer/text timestamp shape; no value or plot was opened, and version 5 must
  be newly bound before a fifth attempt; and
- [`2026-08-24-exp0008-stage-2-invalid-interval-scope-attempt.md`](2026-08-24-exp0008-stage-2-invalid-interval-scope-attempt.md)
  and
  [`2026-08-24-exp0008-stage-2-invalid-interval-scope-attempt.json`](2026-08-24-exp0008-stage-2-invalid-interval-scope-attempt.json),
  the replacement-bound fifth attempt. Its exporter emitted a third sealed
  private artifact, but its evaluator rejected one boundary-overlap frame
  before an aggregate result; no value or plot was opened, and version 6 must
  be newly bound before a sixth attempt; and
- [`2026-08-24-exp0008-stage-2-invalid-observation-time-attempt.md`](2026-08-24-exp0008-stage-2-invalid-observation-time-attempt.md)
  and
  [`2026-08-24-exp0008-stage-2-invalid-observation-time-attempt.json`](2026-08-24-exp0008-stage-2-invalid-observation-time-attempt.json),
  the replacement-bound sixth attempt. Its exporter emitted a fourth sealed
  private artifact, but its evaluator rejected the remaining text consumer of
  an integer interval timestamp before an aggregate result; no value or plot
  was opened, and version 7 must be newly bound before a seventh attempt; and
- [`2026-08-24-exp0008-stage-2-evaluation.md`](2026-08-24-exp0008-stage-2-evaluation.md)
  and
  [`2026-08-24-exp0008-stage-2-evaluation.json`](2026-08-24-exp0008-stage-2-evaluation.json),
  the completed seventh Stage-2 execution. All six response-grid comparisons
  pass, but both stations have zero exact natural-record timestamp joins and no
  required physical-review artifact can be produced. The preregistered verdict
  is `insufficient_evidence`; EXP-0008 is complete without a detector, latency,
  warning, or operational claim.

Current EXP-0009 execution evidence:

- [`2026-08-24-exp0009-invalid-semantic-target-set-attempt.md`](2026-08-24-exp0009-invalid-semantic-target-set-attempt.md)
  and
  [`2026-08-24-exp0009-invalid-semantic-target-set-attempt.json`](2026-08-24-exp0009-invalid-semantic-target-set-attempt.json),
  the initial exact-bound semantic exporter/evaluator attempt. Its exporter
  emitted one sealed private artifact, but stale cross-station candidate
  selection caused the evaluator to fail before metrics, aggregate output, or
  diagnostics. No private value or plot was inspected. Public PR #100 corrects
  station isolation and frozen valid-suffix target selection; its exact
  replacement binding merged before a completely new no-clobber attempt;
  and
- [`2026-08-24-exp0009-invalid-exporter-stderr-wrapper-attempt.md`](2026-08-24-exp0009-invalid-exporter-stderr-wrapper-attempt.md)
  and
  [`2026-08-24-exp0009-invalid-exporter-stderr-wrapper-attempt.json`](2026-08-24-exp0009-invalid-exporter-stderr-wrapper-attempt.json),
  the first post-binding wrapper. Windows PowerShell promoted Cargo's normal
  progress stderr to a terminating error before an exporter-binary start was
  observed. The new parent remained empty, the evaluator was not invoked, and
  the exact bound command later ran in a different verified-empty parent with
  corrected native-output handling; and
- [`2026-08-25-exp0009-invalid-reference-topology-attempt.md`](2026-08-25-exp0009-invalid-reference-topology-attempt.md)
  and
  [`2026-08-25-exp0009-invalid-reference-topology-attempt.json`](2026-08-25-exp0009-invalid-reference-topology-attempt.json),
  the next exact-bound attempt. Its exporter emitted a new sealed artifact, but
  the evaluator rejected value-dependent disagreement between header-only and
  decoded overlap topology before metrics or output. No private value or plot
  was inspected; public PR #101 preserves immutable trace topology and is
  additively rebound before another fresh attempt; and
- [`2026-08-25-exp0009-stage-2-evaluation.md`](2026-08-25-exp0009-stage-2-evaluation.md)
  and
  [`2026-08-25-exp0009-stage-2-evaluation.json`](2026-08-25-exp0009-stage-2-evaluation.json),
  the completed exact-bound Stage-2 execution. All six response grids pass, but
  all 346,800 semantic targets have -93,000 ns residual against the frozen
  2,001 ns allowance. Natural comparison and every required physical-review
  class are unavailable. EXP-0009 and C1 close at preregistered
  `insufficient_evidence`; no same-lineage retry or detector, latency, warning,
  or operational claim is authorized.

Current EXP-0010 pre-access evidence:

- [`2026-08-25-public-miniseed-record-coalescing-counterexample.md`](2026-08-25-public-miniseed-record-coalescing-counterexample.md)
  and
  [`2026-08-25-public-miniseed-record-coalescing-counterexample.json`](2026-08-25-public-miniseed-record-coalescing-counterexample.json),
  the project-authored two-record public counterexample. A precision-admissible
  +93,000 ns fixed-header/Blockette-1001 boundary becomes one 12-sample default
  ObsPy trace anchored at record A in both header-only and full modes. This
  class-5 result justifies ADR-0048/EXP-0010 raw-record SHA/source-index
  registration; it is not a C1, detector, latency, warning, or operational
  result.

Current ADR-0050 audit and EXP-0011 pre-access evidence:

- [`2026-08-25-adr0050-public-stage-contract-audit.md`](2026-08-25-adr0050-public-stage-contract-audit.md)
  and
  [`2026-08-25-adr0050-public-stage-contract-audit.json`](2026-08-25-adr0050-public-stage-contract-audit.json),
  the public-only project-authored response/preprocessing/state/validity/
  resampling/orientation audit merged through public PR #103. All passband
  controls pass; the permanent finalized-reference 0.25/0.4/22/25 Hz taper
  makes every low-transition family fail, while every no-extra-prefilter
  control passes. The audit prerequisite passes and justifies ADR-0051/
  EXP-0011's bounded combined-target reference, but it does not identify either
  side as physical truth, attribute any private EXP-0010 value, pass C1, or
  authorize private access, detector selection, latency, warning, or
  operational claims.

Current StationXML XSD-conformance evidence:

- [`2026-08-26-stationxml-xsd-conformance.md`](2026-08-26-stationxml-xsd-conformance.md)
  and
  [`2026-08-26-stationxml-xsd-conformance.json`](2026-08-26-stationxml-xsd-conformance.json),
  the ADR-0056 caller-supplied, hash-pinned, network-free StationXML 1.2 XSD
  reference over 13 project-authored fixtures. The final cross-language
  quadrants contain zero XSD-invalid semantic admissions after correcting two
  exposed production root-grammar divergences. The exact public tree passes the
  complete local gate; no schema bytes or provider payload are redistributed,
  and no provider, calibration, latency, scientific, warning, or operational
  claim follows.

Current backend-publication-boundary evidence:

- [`2026-08-26-backend-publication-boundary.md`](2026-08-26-backend-publication-boundary.md)
  and
  [`2026-08-26-backend-publication-boundary.json`](2026-08-26-backend-publication-boundary.json),
  the ADR-0057 protocol-3 local state-message writer-admission contract and
  fault evidence. Strict protocol-1/2 readers remain executable; protocol 3
  requires typed host-unqualified backend publication on snapshots and deltas;
  replay generation, client validation, cross-process delivery, external
  publication, and device presentation remain separate. The exact public tree
  passes the complete local gate, while the hosted run executed zero steps
  because of the account billing/spending-limit refusal. SC-RA-07 passes this
  bounded engineering invariant at evidence classes 5 and 6 but remains
  `partial`; no latency, warning-time, scientific, or operational claim follows.

Current Python quality-gate registration evidence:

- [`2026-08-26-python-quality-gate-preintegration-provenance.md`](2026-08-26-python-quality-gate-preintegration-provenance.md)
  and
  [`2026-08-26-python-quality-gate-preintegration-provenance.json`](2026-08-26-python-quality-gate-preintegration-provenance.json),
  the ADR-0058 pre-integration inventory. It registers exact CPython, uv,
  setup-python, and setup-uv identities, license hashes, and the uv Linux archive
  checksum before the public workflow uses them. The schema-1 inventory validates
  532 records; it intentionally does not yet claim uv-lock package coverage or
  SC-QG-03 completion.

Current Python quality-gate execution evidence:

- [`2026-08-26-python-quality-gate.md`](2026-08-26-python-quality-gate.md) and
  [`2026-08-26-python-quality-gate.json`](2026-08-26-python-quality-gate.json),
  the ADR-0058 implementation merged through public PR #114. The exact local
  aggregate passes 1,470 Rust tests, 28,107 deterministic fuzz-smoke
  executions, Ruff, strict mypy, and 251 self-contained Python tests with zero
  skips and one explicit external-XSD deselection. A separate caller-supplied
  exact-XSD run passes all 252 Python tests with zero skips. Hosted run
  `32959834289` created 13 jobs but executed zero steps under the account
  billing/spending-limit refusal, so no hosted result is claimed; and
- [`2026-08-26-python-quality-gate-provenance.json`](2026-08-26-python-quality-gate-provenance.json),
  the immutable schema-2 inventory for the merged tree. It validates 567
  records: 504 locked Cargo packages, 35 locked Python packages, 22 curated
  records, and six internal references. Each Python record binds an exact PyPI
  sdist URL, size, and SHA-256 while license and redistribution status remain
  explicitly unknown pending separate review. SC-QG-03 is `implemented` at
  evidence class 6; no scientific, latency, warning, or operational claim
  follows.

Current single-unresolved acquisition/capture-tee evidence:

- [`2026-08-26-single-unresolved-capture-tee.md`](2026-08-26-single-unresolved-capture-tee.md)
  and
  [`2026-08-26-single-unresolved-capture-tee.json`](2026-08-26-single-unresolved-capture-tee.json),
  the ADR-0061 local-mock acquisition composition merged through public PR
  #118. It proves that sequence, resume, `Captured`, and metadata ownership stay
  behind one verified-plus-persisted durable ordered resolution; priority loss
  retains raw-only evidence, persistence loss creates no raw, either loss stops
  intake, and cancellation/recovery never guesses success. Production
  configuration and application wiring remain serial and unchanged; SC-CR-09
  remains `partial` and G08-G10 remain no-go; and
- [`2026-08-26-single-unresolved-capture-tee-provenance.json`](2026-08-26-single-unresolved-capture-tee-provenance.json),
  the fresh schema-2 568-record inventory for the exact merged public tree.

Current reservation-aware multi-inflight capture evidence:

- [`2026-08-27-reservation-aware-multiflight-capture.md`](2026-08-27-reservation-aware-multiflight-capture.md)
  and
  [`2026-08-27-reservation-aware-multiflight-capture.json`](2026-08-27-reservation-aware-multiflight-capture.json),
  the ADR-0062/0063 local-fixture component merged through public PR #119. It
  binds each admitted record to one shared exact format-1 object plan, bounded
  exact inventory, target-owned temporary, blocking-worker activity lease,
  conservative record/byte/file/space reservations, and an ordered loss
  frontier. Cancellation and pre-return storage-integrity withholding cannot
  be mislabeled or committed. Production configuration and applications remain
  serial and unchanged; SC-CR-09 remains `partial` and G08-G10 remain no-go;
  and
- [`2026-08-27-reservation-aware-multiflight-capture-provenance.json`](2026-08-27-reservation-aware-multiflight-capture-provenance.json),
  the fresh schema-2 568-record inventory for the exact merged public tree.

Current claim-aware capture-run-ledger version-2 evidence:

- [`2026-08-27-claim-aware-capture-ledger-v2.md`](2026-08-27-claim-aware-capture-ledger-v2.md)
  and
  [`2026-08-27-claim-aware-capture-ledger-v2.json`](2026-08-27-claim-aware-capture-ledger-v2.json),
  the first ADR-0064 implementation unit merged through public PR #120. It
  binds execution mode, evidence class, and optional activation registration
  through strict version-2 start/admission/resolution/final chains, recovery,
  verification, and raw-capture cross-checks while preserving version-1 bytes,
  types, and claims. Complete exposure, science, warning, and operational
  qualification remain false. Production configuration, acquisition/tee
  composition, applications, and the released serial provider path remain
  unchanged; SC-CR-09 and SC-RS-10 remain `partial`, and G08-G10 remain no-go;
  and
- [`2026-08-27-claim-aware-capture-ledger-v2-provenance.json`](2026-08-27-claim-aware-capture-ledger-v2-provenance.json),
  the fresh schema-2 568-record inventory for the exact merged public tree.

Current acquisition-exposure-ledger and local capture-tee evidence:

- [`2026-08-28-acquisition-exposure-ledger.md`](2026-08-28-acquisition-exposure-ledger.md)
  and
  [`2026-08-28-acquisition-exposure-ledger.json`](2026-08-28-acquisition-exposure-ledger.json),
  the second ADR-0064 implementation unit, verified locally as exact candidate
  `f2753aa64cd3d0f745fc630b2dbd38905a927505`, tree
  `efec2d1cbb658d664167d13e42da9810130b7e09`. It adds a bounded immutable
  acquisition-exposure chain and locally composes claim-aware tee/run-ledger v2
  with raw capture, exact per-ordinal authorization, recovery, continuity
  invalidation, and three-way final cross-check. Production configuration and
  applications remain unchanged; no provider was contacted; every exposure,
  science, warning, latency, throughput, and operational claim remains false.
  Public PR #121 merged without tree change at
  `925e9b926db2e8d0cb850925cb3d5506dc3ed5ca`; run `33144376094` executed zero
  steps under the account-payment/spending-limit refusal and supplies no hosted
  test evidence; and
- [`2026-08-28-acquisition-exposure-ledger-provenance.json`](2026-08-28-acquisition-exposure-ledger-provenance.json),
  the fresh schema-2 568-record inventory for the exact candidate tree.

External source-review evidence for the same unit:

- [`2026-08-28-pr121-acquisition-exposure-external-review.md`](2026-08-28-pr121-acquisition-exposure-external-review.md),
  the merged source and contract review accepting PR #121 within its component-
  only scope. It did not rerun the local gate and is not independent execution
  evidence.

Current ADR-0064 Package-A configuration and topology evidence:

- [`2026-08-28-adr0064-package-a-topology.md`](2026-08-28-adr0064-package-a-topology.md)
  and
  [`2026-08-28-adr0064-package-a-topology.json`](2026-08-28-adr0064-package-a-topology.json),
  the strict 64-KiB schema-3 `reserved_multi_inflight` contract and empty-root
  preparation boundary merged through public PR #122. Schemas 1 and 2 remain
  provider-disabled readers; applications refuse transport construction; no
  provider was contacted; no completion row or scientific/operational claim
  changes; and
- [`2026-08-28-adr0064-package-a-topology-provenance.json`](2026-08-28-adr0064-package-a-topology-provenance.json),
  the fresh schema-2 568-record inventory for exact public tree
  `d6eaaf515e0beea2940a1dde4ea2dc4fcacb56b4`.

Current ADR-0064 Package-B injected acquisition-owner evidence:

- [`2026-08-28-adr0064-package-b-acquisition-owner.md`](2026-08-28-adr0064-package-b-acquisition-owner.md)
  and
  [`2026-08-28-adr0064-package-b-acquisition-owner.json`](2026-08-28-adr0064-package-b-acquisition-owner.json),
  the single injected transport/session/sequence/resume owner merged through
  public PR #123 at exact tree
  `aba7a60fe12f3e280fef83a3b495d8797e0d7789`. Every complete frame is
  terminally accounted, only the ordered durable commit prefix advances resume
  or downstream publication, retained pending/wire/session state is bounded,
  and reconnect uses only the durable cursor after pending drain. The exact
  local class-5/6 gate passes; hosted run `33161576552` executed zero steps;
  no provider was contacted; all live, exposure, science, warning, latency,
  throughput, and operational claims remain false. Package C's acknowledged
  downstream continuity barrier is recorded below.

Current ADR-0064 Package-C downstream-continuity evidence:

- [`2026-08-28-adr0064-package-c-continuity.md`](2026-08-28-adr0064-package-c-continuity.md)
  and
  [`2026-08-28-adr0064-package-c-continuity.json`](2026-08-28-adr0064-package-c-continuity.json),
  the bounded continuity hub and existing `eewd` StationXML consumer merged
  through public PR #124 at exact tree
  `732026e1ef357c3ec232cbf59b467695581fe92f`. Exact versioned commit and
  invalidation acknowledgements now precede later-generation visibility;
  timeout, mismatch, or consumer failure poisons the hub and stops acquisition.
  Queued or active stale StationXML work becomes explicitly unavailable while
  immutable raw and metadata remain. Seven future consumer kinds are inert
  contract slots. The exact local class-5/6 gate passes; hosted run
  `33165826659` executed zero steps; no provider was contacted; all live,
  exposure, science, warning, latency, throughput, and operational claims remain
  false.

Current ADR-0064 Package-D and Package-E evidence:

- [`2026-08-28-adr0064-package-d-application-finalization.md`](2026-08-28-adr0064-package-d-application-finalization.md)
  and its [machine report](2026-08-28-adr0064-package-d-application-finalization.json),
  the injected application finalization and inspect-only restart owner merged
  through public PR #125. It requires ordered shutdown, exact terminal cross-
  checks, downstream drain, and no-guess inspection while retaining provider,
  recovery-mutation, exposure, science, warning, and operational claims as
  false; and
- [`2026-08-28-adr0064-package-e-activation-disposition.md`](2026-08-28-adr0064-package-e-activation-disposition.md)
  and its [machine report](2026-08-28-adr0064-package-e-activation-disposition.json),
  the class-6 prerequisite audit merged through public PR #126. It records all
  G01-G11 gates as `no_go` and supplies no activation or provider evidence.

Current RT0 authority, reader, and local-policy evidence:

- [`2026-08-28-rt0-epos-france-rights-refresh.md`](2026-08-28-rt0-epos-france-rights-refresh.md)
  and its [machine report](2026-08-28-rt0-epos-france-rights-refresh.json), the
  current official-source rights refresh and explicit user contact/conditional-
  start authority, with no SeedLink contact or retained source bodies;
- [`2026-08-28-rt0-activation-reader.md`](2026-08-28-rt0-activation-reader.md)
  and its [machine report](2026-08-28-rt0-activation-reader.json), the strict
  canonical/hash-bound activation reader merged through public PR #127 while
  provider execution remains disabled; and
- [`2026-08-28-rt0-local-policy-freeze.md`](2026-08-28-rt0-local-policy-freeze.md)
  and its [machine report](2026-08-28-rt0-local-policy-freeze.json), ADR-0065's
  exact conservative rights/retention, observability, incident, revocation, and
  manual-deletion inputs. It assigns no person and passes no hard activation
  gate.

Current RT0 format and control-artifact evidence:

- [`2026-08-28-capture-format-v2.md`](2026-08-28-capture-format-v2.md) and its
  [machine report](2026-08-28-capture-format-v2.json), the bounded compressed
  closed-chunk writer/readers merged through public PR #128. It preserves exact
  opaque payloads and format-1 compatibility but has no incremental live owner;
  and
- [`2026-08-28-rt0-control-artifacts.md`](2026-08-28-rt0-control-artifacts.md)
  and its [machine report](2026-08-28-rt0-control-artifacts.json), ADR-0067's
  activation-bound canonical result/metrics/revocation/deletion/tombstone
  contracts and output/retention-only immutable writer merged through public PR
  #129. At that lineage it has no deletion executor, raw/ledger mutation,
  provider path, or hard-gate pass; ADR-0068 below is its exact component
  successor.
- [`2026-08-28-rt0-deletion-executor.md`](2026-08-28-rt0-deletion-executor.md)
  and its [machine report](2026-08-28-rt0-deletion-executor.json), ADR-0068's
  deletion-only exact-object capability and ordered intent/tombstone owner merged
  through public PR #130. It passes only the local component subcheck and has no
  application, automatic expiry, reference-host qualification, provider path,
  or hard-gate pass; and
- [`2026-08-28-rt0-format2-live-owner.md`](2026-08-28-rt0-format2-live-owner.md)
  and its [machine report](2026-08-28-rt0-format2-live-owner.json), ADR-0069's
  durable incremental format-2 owner merged through public PR #131. It proves
  exact provisional-to-final mapping and commit ordering only at evidence
  classes 5/6. It has no application/provider composition, reference-host
  qualification, owned sanitizer result, independent review, or hard-gate pass.
  ADR-0070 below is its exact reference-host preparation successor; and
- [`2026-08-29-rt0-reference-host-foundation.md`](2026-08-29-rt0-reference-host-foundation.md)
  and its [machine report](2026-08-29-rt0-reference-host-foundation.json),
  ADR-0070's path-free host/clock profile and observation schemas,
  deterministic no-go assessment, ready-only token, and mandatory pre-contact
  binding merged through public PR #132. The component passes only evidence-
  class-5/6 schema/assessment/binding subchecks. No actual platform probe,
  selected-host profile, long-duration/recovery campaign, provider contact, or
  hard-gate pass exists. A protected negative-first Windows host observation is
  next; and
- [`2026-08-29-rt0-windows-reference-host-probe.md`](2026-08-29-rt0-windows-reference-host-probe.md)
  and its [machine result](2026-08-29-rt0-windows-reference-host-probe.json),
  ADR-0071's exact protected negative-first Windows observation. The strict
  result is `complete_no_go` with typed probe/filesystem/ACL/clock-monitor
  reasons, no ready boundary, no provider contact, and no actual-host
  qualification. Protected paths, SIDs, ACL text, and clock output remain
  outside every repository. Host-remediation verification is next before
  recovery or long-duration qualification drills; and
- [`2026-08-29-rt0-windows-host-verification-contract.md`](2026-08-29-rt0-windows-host-verification-contract.md)
  and its [machine report](2026-08-29-rt0-windows-host-verification-contract.json),
  ADR-0072's exact verify-only contract and corrected Windows directory-flush
  point check. The component binds the immutable no-go, unchanged clock
  thresholds, protected plans/policies/change record, and two observations but
  can produce only ready-for-reprobe or no-go. No platform verifier, host
  mutation, fresh probe, host qualification, or provider contact exists; and
- [`2026-08-30-rt0-windows-host-verifier.md`](2026-08-30-rt0-windows-host-verifier.md)
  and its [machine report](2026-08-30-rt0-windows-host-verifier.json),
  ADR-0073's exact read-only Windows verifier and protected policy/input
  formats. The component binds exact source/executable/script, performs bounded
  Cloud Files/root/indexing/ACL/directory-point collection, consumes only two
  pre-existing clock samples, retains sensitive facts outside repositories, and
  can produce only ready-for-reprobe or no-go. No real protected policy,
  remediation, verification result, fresh probe, host qualification, or
  provider contact exists; and
- [`2026-08-30-rt0-owned-windows-sanitizer.md`](2026-08-30-rt0-owned-windows-sanitizer.md)
  and its [machine report](2026-08-30-rt0-owned-windows-sanitizer.json), the
  exact owned local Windows AddressSanitizer campaigns for the raw-activation,
  compressed format-2, and RT0 control/reference-host parser targets merged
  through public PR #136. The final clean-tree helper ran 100,000 units per
  target with zero crash, timeout, or sanitizer finding and removed its copied
  corpora. This closes only the owned-sanitizer absence for those three exact
  targets; the separate Windows-verifier target, other registered parser
  boundaries, remote/longer campaigns, named triage, and independent security
  review remain open; and
- [`2026-08-30-rt0-ordinary-logging.md`](2026-08-30-rt0-ordinary-logging.md)
  and its [machine report](2026-08-30-rt0-ordinary-logging.json), ADR-0074's
  typed activation/control-bound ordinary-log emitter and narrow preopened-file
  application adapter merged through public PR #137. The component enforces the
  exact nine-field allowlist, activation/event/byte ceilings, terminal reserve,
  canonical bounded reading, and no-retry sink failure. It creates no actual
  log file or provider/application run and supplies no host-locality, ACL,
  retention/deletion, current-reader sanitizer, hosted, or independent
  evidence; and
- [`2026-08-30-rt0-ordinary-log-windows-sanitizer.md`](2026-08-30-rt0-ordinary-log-windows-sanitizer.md)
  and its [machine report](2026-08-30-rt0-ordinary-log-windows-sanitizer.json),
  the exact-current-source owned Windows AddressSanitizer campaign for the
  shared `rt0_control` target after ADR-0074. All 17 reviewed seeds, including
  the production ordinary-log reader path, completed 100,000 bounded units with
  zero crash, timeout, sanitizer finding, or artifact; cleanup restored a clean
  tree. This closes only that exact local campaign gap. G04 and SEC-001 remain
  open for other targets, remote/longer evidence, triage, and independent
  review; and
- [`2026-08-30-rt0-windows-host-verifier-sanitizer.md`](2026-08-30-rt0-windows-host-verifier-sanitizer.md)
  and its [machine report](2026-08-30-rt0-windows-host-verifier-sanitizer.json),
  the exact-current shared production/fuzz boundary and owned Windows
  AddressSanitizer evidence merged through public PR #138. The CLI,
  deterministic smoke, and cargo-fuzz target now reach the same strict 1-MiB
  Windows-verifier private-input decoder; its exact maximum-plus-one campaign
  and an RT0-control regression each completed 100,000 units with zero crash,
  timeout, sanitizer finding, or artifact. This closes only those bounded local
  campaign gaps. G04 and SEC-001 remain open for configuration and other
  targets, remote/longer evidence, triage, transport disposition, and
  independent review; and
- [`2026-08-30-configuration-windows-sanitizer.md`](2026-08-30-configuration-windows-sanitizer.md)
  and its [machine report](2026-08-30-configuration-windows-sanitizer.json),
  the exact-current owned Windows AddressSanitizer campaign for the existing
  strict 64-KiB application-configuration parser merged through public PR #139.
  Its unchanged seven-seed corpus completed 100,000 units at the exact maximum-
  plus-one bound with zero crash, timeout, sanitizer finding, or failure
  artifact file. This closes only that bounded local campaign gap. G04 and
  SEC-001 remain open for acquisition-exposure and other targets, remote/longer
  evidence, triage, transport disposition, and independent review; and
- [`2026-08-30-capture-ledger-windows-sanitizers.md`](2026-08-30-capture-ledger-windows-sanitizers.md)
  and its [machine report](2026-08-30-capture-ledger-windows-sanitizers.json),
  the exact-current owned Windows AddressSanitizer campaigns for the existing
  acquisition-exposure and versioned capture-run-ledger production decoders
  merged through public PR #140. The unchanged eight- and 12-file corpora each
  completed 100,000 units at the 66,048-byte harness bound, whose compact
  directives reach the 64-KiB production object ceiling plus one refusal byte,
  with zero crash, timeout, sanitizer finding, or failure artifact file. This
  closes only those bounded local campaign gaps. G04 and SEC-001 remain open
  for StationXML harness/production-bound coverage, context targets, remote or
  longer evidence, triage, transport disposition, and independent review; and
- [`2026-08-30-stationxml-windows-sanitizer.md`](2026-08-30-stationxml-windows-sanitizer.md)
  and its [machine report](2026-08-30-stationxml-windows-sanitizer.json), the
  exact-current owned Windows AddressSanitizer campaign for the existing
  StationXML admission boundary merged through public PR #141. The seven-file
  corpus completed 100,000 units at the active 16-MiB production-default
  document ceiling plus one refusal byte with zero crash, timeout, sanitizer
  finding, or failure artifact file. This closes only that bounded local
  default-production campaign gap. The separately configurable 64-MiB compiled
  hard maximum was not exercised; G04 and SEC-001 remain open for the context
  targets, remote or longer evidence, triage, transport disposition, and
  independent review; and
- [`2026-08-30-context-parser-windows-sanitizers.md`](2026-08-30-context-parser-windows-sanitizers.md)
  and its [machine report](2026-08-30-context-parser-windows-sanitizers.json),
  the exact-current owned Windows AddressSanitizer campaigns for the context
  manifest, pinned source inventory, and bundled quantized-package production
  boundaries merged through public PR #142. Each target completed 100,000
  units at its registered maximum-plus-one bound with zero crash, timeout,
  sanitizer finding, or failure artifact file. This closes only those three
  bounded local current-policy gaps. The StationXML 64-MiB, source-inventory
  128-KiB, and quantized-package 16-MiB dispositions plus exact-current audit of
  older targets, remote or longer evidence, triage, transport disposition, and
  independent review remain open under G04 and SEC-001; and
- [`2026-08-30-capture-reader-windows-sanitizers.md`](2026-08-30-capture-reader-windows-sanitizers.md)
  and its [machine report](2026-08-30-capture-reader-windows-sanitizers.json),
  the exact-current owned Windows AddressSanitizer campaigns for both format-1
  capture readers merged through public PR #143. The envelope campaign now
  binds the 22-byte prefix, 64-KiB header, and 16-MiB payload policy plus one
  refusal byte; the manifest campaign retains its exact 64-KiB object refusal.
  Each target completed 100,000 units with zero crash, timeout, sanitizer
  finding, or artifact. The accompanying 16-target lineage audit leaves larger-
  limit dispositions, remote or longer evidence, triage, transport disposition,
  and independent review open under G04 and SEC-001; and
- [`2026-08-31-exp0012-invalid-unit-contract-attempt.md`](2026-08-31-exp0012-invalid-unit-contract-attempt.md)
  and its [machine report](2026-08-31-exp0012-invalid-unit-contract-attempt.json),
  the exact-bound EXP-0012 pre-metric failure. Its value-free plan verified the
  frozen receipt and completed with both streams, but the sole exporter emitted
  no artifact because the registration required velocity for the canonically
  acceleration-typed GSC HNZ stream. The result parent remained empty and the
  evaluator did not run. EXP-0012 closes at terminal `insufficient_evidence`;
  DSP Gate A/C1 remain closed, and no detector, latency, warning, or operational
  claim follows; and
- [`2026-08-31-exp0013-invalid-partial-window-attempt.md`](2026-08-31-exp0013-invalid-partial-window-attempt.md)
  and its [machine report](2026-08-31-exp0013-invalid-partial-window-attempt.json),
  the first exact-bound EXP-0013 pre-metric failure. Its fresh typed-unit plan
  completed, but the exporter emitted no artifact because its public ownership
  helper incorrectly demanded a full grid for a valid contiguous partial edge.
  The result parent remained empty and the evaluator did not run. A source-only
  audit also found an unemitted state-carry risk at the same edge; public PR
  #152 fixes both behaviors to the frozen reset contract and passes the complete
  local gate. The failed plan and parent are nonreusable. DSP Gate A/C1 remain
  closed pending the separately bound entirely fresh corrected attempt and
  required human review; and
- [`2026-08-31-exp0013-invalid-exporter-stderr-wrapper-attempt.md`](2026-08-31-exp0013-invalid-exporter-stderr-wrapper-attempt.md)
  and its [machine report](2026-08-31-exp0013-invalid-exporter-stderr-wrapper-attempt.json),
  the corrected attempt's retained pre-exporter wrapper miss. Its one fresh
  value-free plan completed and validated, but PowerShell promoted Cargo's
  normal release compilation stderr to a terminating error before an exporter
  binary start. The distinct result parent remained empty; no exporter,
  evaluator, artifact, value, or metric exists. The exact argv and binding are
  unchanged. Repository precedent retains the valid fresh plan, retires the
  empty parent, and uses the still-unspent exporter invocation in a different
  verified-empty parent with nonterminating native stderr capture; and
- [`2026-08-31-exp0013-invalid-packet-boundary-attempt.md`](2026-08-31-exp0013-invalid-packet-boundary-attempt.md)
  and its [machine report](2026-08-31-exp0013-invalid-packet-boundary-attempt.json),
  the second registered EXP-0013 pre-metric failure. Its retained fresh plan was
  passed to the sole still-authorized exporter invocation, which started and
  stopped before serialization because deadline-zero offline assembly released
  a semantic window at each miniSEED packet boundary. The result parent remained
  empty and the evaluator did not run. Public PR #153 changes only the bounded
  historical exporter to coverage-watermark release plus final flush and passes
  the complete local gate. Every prior plan and parent is nonreusable. DSP Gate
  A/C1 remain closed pending the third additive binding, an entirely fresh
  attempt, and required human review; and
- [`2026-08-31-exp0013-invalid-segment-gap-attempt.md`](2026-08-31-exp0013-invalid-segment-gap-attempt.md)
  and its [machine report](2026-08-31-exp0013-invalid-segment-gap-attempt.json),
  the third registered EXP-0013 pre-metric failure. Its wholly new value-free
  plan completed, but the sole exporter stopped before serialization because
  four true registered segment gaps fall inside one-second component windows;
  coverage-watermark assembly retained both sides before the segment-local
  reset, leaving no continuous scalar frame. The parent remained empty and the
  evaluator did not run. Public PR #154 flushes and resets assembly at the
  existing exact continuity and interval boundaries and passes the complete
  local gate. Every prior plan and parent is nonreusable. DSP Gate A/C1 remain
  closed pending the fourth additive binding, an entirely fresh attempt, and
  required human review; and
- [`2026-08-31-exp0013-invalid-evaluator-quality-reason-schema-attempt.md`](2026-08-31-exp0013-invalid-evaluator-quality-reason-schema-attempt.md)
  and its [machine report](2026-08-31-exp0013-invalid-evaluator-quality-reason-schema-attempt.json),
  the fourth registered EXP-0013 pre-metric failure. Its wholly new plan and
  sole exporter completed, producing one sealed atomic production artifact.
  The sole evaluator then stopped before aggregate metrics or diagnostics
  because its public reader required a bare string where the frozen Rust schema
  emits a tagged component-quality-reason object. Public PR #155 repairs only
  that strict reader and passes the complete local gate. The plan, production,
  parent, and all three invocation counts are nonreusable. DSP Gate A/C1 remain
  closed pending the fifth additive binding, a wholly fresh attempt, and
  required human review; and
- [`2026-08-31-exp0013-typed-native-passband-evaluation.md`](2026-08-31-exp0013-typed-native-passband-evaluation.md)
  and its [machine report](2026-08-31-exp0013-typed-native-passband-evaluation.json),
  the terminal registered EXP-0013 result. The wholly fresh fifth-bound plan,
  exporter, and evaluator each completed exactly once with network disabled.
  Both canonically typed streams exceeded the sample floor, chose best lag
  zero, and passed coefficient tolerance, but both failed all six frozen
  numerical requirements. DSP Gate A and C1 therefore fail. Physical review is
  insufficient and cannot reverse the sufficient numerical failure. Same-
  lineage retry, threshold revision, single-stream narrowing, detector tuning
  or selection, protected comparison, latency, warning, and operational claims
  remain unauthorized. The next action is a public-code and project-authored-
  fixture contract audit before any genuinely new preregistered successor; and
- [`2026-08-31-exp0013-public-contract-audit.md`](2026-08-31-exp0013-public-contract-audit.md)
  and its [machine report](2026-08-31-exp0013-public-contract-audit.json), the
  public-only audit that reproduced no value-independent decoder, typed-scalar,
  causal-filter, exporter, or evaluator defect. Public PR #156 adds an exact
  200-sample multi-frame big-endian miniSEED 2 Steim-2 profile and composes the
  typed SciPy fixture through the Python metric boundary. All factorized
  contracts pass, but no single committed fixture yet runs authored miniSEED
  and StationXML through the Rust production artifact into the independent
  evaluator. EXP-0013 and DSP Gate A/C1 remain failed; a new ADR must accept a
  factorized independent-reference strategy before a public fixture bundle,
  genuinely new preregistration, or any private reaccess; and
- [`2026-08-31-adr0077-composed-public-fixture.md`](2026-08-31-adr0077-composed-public-fixture.md)
  and its [machine report](2026-08-31-adr0077-composed-public-fixture.json),
  the class-5/6 project-authored composition evidence required by ADR-0077.
  Public PR #157 runs authored miniSEED and StationXML through the existing
  typed Rust planner/exporter, binds exact admitted integer samples and times,
  and requires locked ObsPy/SciPy to independently parse metadata and recompute
  both typed scalar/filter streams. A preregistration audit then found that the
  INT16 fixture's 1,024-byte framing did not match its cited 512-byte official
  libmseed case. Public PR #158 corrects the authored framing, records it in the
  strict profile contract, adds a fail-closed framing mutation, and regates the
  deterministic bundle. Both identity controls pass, registered perturbations
  fail, 31 focused tests cover cross-boundary mutations, and the complete local
  gate passes. DSP Gate A/C1 and terminal EXP-0013 remain unchanged; EXP-0014
  is registered in the same internal milestone before its distinct public
  implementation or any private successor access.
