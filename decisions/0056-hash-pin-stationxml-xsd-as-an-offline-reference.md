# ADR-0056 — Hash-pin StationXML XSD as an offline reference

- Status: accepted
- Date: 2026-08-26
- Decision owners: current implementation lineage; legal and independent
  standards review remain release prerequisites
- Related iteration/gates/risks: Iteration 2; `SC-AD-02`, `SC-RA-03`,
  `SC-RA-08`, `SC-RS-06`, `SC-RS-09`, `SC-QG-03`, `SEC-001`
- Supersedes: none; narrows ADR-0027's missing XSD-conformance evidence while
  preserving ADR-0055's no-provider-contact and exact-snapshot rules

## Context

The public tree at `688ce0ab1695440a36d71cf7299d4d24c8850842`
already has a strict Rust StationXML boundary. It bounds exact bytes and XML
structure, excludes active content, rejects unsupported namespace and timestamp
forms, panic-contains a reviewed `stationxml-rs` decoder, cross-checks document
counts, builds a project-owned response model, and retains immutable provenance.
That semantic admission is deliberately stricter than the FDSN XSD in several
places. It is not, however, evidence that registered documents were checked
against the official XML Schema grammar.

The FDSN release page identifies `fdsn-station-1.2.xsd` as the approved base
schema. On 2026-08-26, three independently addressed official sources returned
exactly 86,162 identical bytes with SHA-256
`5d5ce5e6fd26510f87a15bce194894bfaacd3e38a8d04ee26123e8a07da56096`:

- `https://www.fdsn.org/xml/station/fdsn-station-1.2.xsd`;
- GitHub tag `FDSN/StationXML@v1.2`;
- exact Git commit `0f948e2a665e183ad2171e0c0efa8daa84e0b0dd`.

The tagged Git blob is `38778f825dd2b390176e047af9420265885c4d5d`.
The schema is self-contained: it has no `xs:import`, `xs:include`,
`xs:redefine`, XSD 1.1 assertion, or identity-constraint dependency. FDSN's
documentation states that 1.2 changed documentation/versioning rather than the
1.1 schema grammar, and that XSD validation requires `schemaVersion` to be
present but does not require it to match the schema version.

Neither the FDSN Git repository nor the tagged XSD contains a license grant.
GitHub reports no repository license. Public download and a public standards
process do not establish redistribution permission. Under the project
governance policy, `UNKNOWN` redistribution rights block copying the schema
into the repository or a source archive.

The locked offline Python environment already contains `lxml` 6.1.2 through
ObsPy and therefore introduces no new third-party package. The observed Windows
wheel uses libxml2 2.11.9. lxml exposes libxml2's in-memory XSD 1.0 validation;
libxml2 is MIT-licensed. Python remains restricted to offline reference and
evaluation work and cannot become a production fallback.

New pure-Rust XSD validators exist, but the candidates reviewed for this slice
are recent, incomplete, or materially expand the dependency/security surface.
One otherwise broad candidate discloses AI generation and two `unsafe` blocks;
another documents only a subset; others have not yet been independently
qualified here against StationXML and the project's hostile-input limits. This
is not a permanent rejection. Adopting one in production would require its own
dependency, security, conformance, resource, and rollback review.

The audit contacted no waveform or metadata provider, retained no provider
response, inspected no private values, and made no live, latency, or scientific
observation. Official schema bytes used for the hash comparison remained an
uncommitted local observation.

## Decision drivers

- Scientific effect: XSD validity is a structural reference verdict, not proof
  that response values, epochs, units, geometry, or provider metadata are
  scientifically correct.
- Critical-path latency: no XSD engine, Python interpreter, FFI, schema load, or
  schema lookup may enter capture or production normalization.
- Reliability/failure containment: an XSD-valid/semantic-rejected document must
  remain rejected; an XSD-invalid/semantic-admitted fixture is an engineering
  failure rather than permission to relax the schema oracle.
- Determinism/replay: every fixture and oracle is hash-bound, canonically
  ordered, and reproducible from one exact caller-supplied schema file.
- Licensing/data/patent/FTO: absent redistribution permission means the FDSN
  XSD bytes are not committed, vendored, packaged, or mirrored.
- Security/privacy: validation is offline, DTD/entity loading and network access
  are disabled, inputs are bounded, and diagnostic text cannot retain arbitrary
  document values in committed evidence.
- Operational cost and staffing: reuse the already locked research dependency
  rather than add an unqualified production validator or system toolchain.
- Migration/compatibility: the existing Rust reader and released StationXML,
  snapshot, transition, normalization, and product schemas do not change.

## Options considered

### Option A — Vendor the official FDSN 1.2 XSD

This would make reproduction convenient and allow every gate to compile the
schema without a caller-supplied file. It is rejected because no license or
redistribution grant was found in the exact release repository or XSD. A future
written grant or clearly applicable license can reopen this option through a
provenance and publication-boundary update.

### Option B — Add a Rust XSD validator to production admission

This could put grammar validation beside semantic admission. Current candidate
libraries have not passed the required StationXML, hostile-input, memory,
latency, security, dependency, and cross-platform review. Adding them now would
turn an evidence gap into a new production attack and failure surface. This
option remains available only after a separate bounded evaluation and ADR.

### Option C — Hand-implement the StationXML XSD grammar in Rust

The existing preflight already implements project policy and selected semantic
invariants. Presenting a second hand-written subset as XSD conformance would be
circular evidence, risks divergence from W3C datatype/content-model semantics,
and duplicates a large standard. This option is rejected.

### Option D — Use a hash-pinned offline XSD oracle and cross-language fixtures

The reviewer supplies the official schema file. The harness verifies exact byte
count and SHA-256 before parsing, uses the locked lxml/libxml2 validator with all
external resolution disabled, evaluates only project-authored bounded fixtures,
and emits canonical value-free verdict evidence. Rust tests independently bind
the same fixture bytes and compare the production semantic-admission result.

### Option E — Leave XSD conformance untested

The current semantic boundary would remain useful, but SC-AD-02 would retain an
avoidable standards evidence gap and schema/semantic divergence would remain
unmeasured. This option is rejected while the offline, no-redistribution path is
available.

## Decision

Select Option D with these exact rules.

### Schema identity and rights

1. Public provenance pins StationXML 1.2 at FDSN tag `v1.2`, Git commit
   `0f948e2a665e183ad2171e0c0efa8daa84e0b0dd`, Git blob
   `38778f825dd2b390176e047af9420265885c4d5d`, 86,162 raw bytes, and SHA-256
   `5d5ce5e6fd26510f87a15bce194894bfaacd3e38a8d04ee26123e8a07da56096`.
2. The repository retains only those facts, official URLs, and project-authored
   results. It must not contain the XSD bytes, a transformed copy, extracted
   documentation, or a generated code copy until redistribution rights are
   established and the public-source exception is reviewed.
3. The offline CLI takes `--schema PATH`; it has no URL option and performs no
   DNS, HTTP, proxy, catalog, import, or include resolution. A missing, changed,
   oversized, or noncanonical schema fails before fixture access.

### Reference validator and bounds

4. The reference implementation is `lxml` 6.1.2 using its bundled libxml2 XSD
   1.0 engine. The direct project dependency edge is pinned in the offline
   optional group even though ObsPy already brings the package transitively.
   Neither dependency enters a Rust package or production executable.
5. Both schema and instance parsers disable DTD loading, entity resolution,
   recovery, huge-tree mode, and network access. The exact schema contains no
   external schema dependency. Parser or compiler failure is explicit and
   never converted to an invalid-instance verdict.
6. Fixture count, per-file bytes, total bytes, names, manifest bytes, oracle
   bytes, and diagnostic count are hard bounded before processing. Only exact
   manifest-listed safe relative `.xml` paths are opened. Symlinks, extra files,
   path traversal, duplicates, and hash/length disagreement fail closed.
7. Committed evidence retains only case identity, exact fixture hash/length,
   XSD verdict, production semantic verdict/category, aggregate quadrant counts,
   validator/schema identities, network/provider flags, and claim limits. Raw
   XML is already present as a project-authored public fixture; arbitrary
   libxml diagnostic messages are not copied into the oracle.

### Cross-language interpretation

8. Every case is project-authored and registered before comparison. At minimum,
   it covers: a jointly accepted 1.2 document; a jointly accepted 1.1 document;
   XSD-valid documents deliberately rejected by stricter project policy; XSD-
   invalid structural, order, cardinality, attribute, and datatype mutations;
   and exact hash/size/extra-file/schema-mutation controls.
9. The four possible verdict quadrants remain explicit:
   `xsd_valid_semantic_admitted`, `xsd_valid_semantic_rejected`,
   `xsd_invalid_semantic_rejected`, and `xsd_invalid_semantic_admitted`.
   The second quadrant is permitted only with a named project policy reason.
   The fourth is a gate failure requiring a Rust fix or a new ADR supported by
   standards evidence; it cannot be hidden by aggregate counts.
10. XSD validity never bypasses the production semantic boundary. Semantic
    admission never claims XSD validity. The Python oracle is not imported,
    invoked, or available as a fallback from Rust.
11. Canonical committed oracle bytes are regenerated only when the exact schema,
    fixture manifest, validator contract, or an intentional verdict changes.
    Existing readers remain available; a new oracle schema uses explicit
    version dispatch rather than rewriting an older record.

### Claim limits

12. Passing this slice establishes only registered synthetic/fault-injection
    engineering evidence that the exact fixtures have independently bound XSD
    and production semantic verdicts. It does not establish provider metadata
    correctness, inventory completeness, response calibration, live retrieval,
    warning latency, detector performance, operational availability, or a
    public-candidate gate.

## Consequences

### Positive

- official schema identity is exact without redistributing ambiguous material;
- a mature independent XSD engine checks project-authored grammar mutations;
- production Rust remains bounded, network-free, and independent of Python/FFI;
- stricter project policy is visible instead of being conflated with XSD;
- fixture and oracle bytes can be reviewed and reproduced without provider data.

### Negative

- a reviewer must obtain the official schema separately before regenerating the
  oracle;
- ordinary Rust CI verifies the committed cross-language contract but cannot
  re-run libxml2 without the uncommitted schema file;
- the locked Python gate remains a separate local/hosted research gate;
- this slice does not add XSD validation to live metadata admission.

### Unknown/residual risk

- FDSN may later clarify a license or publish a new compatible schema release;
- libxml2 can differ from another conforming XSD implementation on edge cases;
- the registered fixture set cannot exhaust the 86,162-byte schema grammar;
- new Rust XSD validators may mature enough for a later bounded production
  evaluation;
- provider and real-world StationXML variation remain unobserved by this slice.

## Validation and rollback

- Registered gate: SC-AD-02 StationXML 1.2 offline XSD-reference engineering
  slice, evidence classes 5 and 6.
- Success criterion: all schema identity, no-network, bounds, no-clobber,
  canonical-oracle, fixture hash, XSD mutation, semantic cross-check, quadrant,
  and claim-limit tests pass; no case is XSD-invalid and semantically admitted;
  the complete Rust and locked Python gates pass from one exact public tree.
- Failure/rollback trigger: committed schema bytes appear; the harness fetches
  or resolves externally; a schema/hash mismatch reaches fixture processing;
  diagnostic text leaks arbitrary values; Python becomes production-reachable;
  an unregistered case changes a verdict; the forbidden quadrant appears; or a
  registered gate fails. Remove the offline harness/oracle and retain the
  existing Rust semantic admission and raw evidence unchanged.
- Compatibility plan: no production format changes. The project-authored
  fixture manifest and oracle have explicit schemas and immutable readers.

## Provenance

- FDSN StationXML release page:
  `https://www.fdsn.org/xml/station/`;
- exact schema URL:
  `https://www.fdsn.org/xml/station/fdsn-station-1.2.xsd`;
- FDSN StationXML Git repository and tag `v1.2`:
  `https://github.com/FDSN/StationXML`;
- exact release commit `0f948e2a665e183ad2171e0c0efa8daa84e0b0dd`,
  observed tag blob `38778f825dd2b390176e047af9420265885c4d5d`;
- FDSN StationXML 1.2 documentation, including versioning and 1.1/1.2
  compatibility: `https://docs.fdsn.org/projects/stationxml/en/v1.2/`;
- lxml 6.1.2, locked by `research/eew-reference/uv.lock`, BSD-3-Clause;
- libxml2 2.11.9 observed in the locked Windows lxml wheel, MIT;
- ADR-0027, bounded standards admission and independent decoder posture;
- ADR-0055, active snapshot, pinning, staleness, and provider-contact boundary;
- `crates/eew-ingest/src/stationxml.rs` at public tree
  `5299df88c9b52b1dd5fa56fc8e4d49e2c100b3f6`;
- planning documents 01, 02, 03, 05, 10, and 15 as routed by the planning map;
- project licensing/governance and publishing policies, which classify unknown
  redistribution rights as blocking.
