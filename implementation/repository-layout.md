# Repository layout and boundaries

The groundwork is a Rust modular monolith expressed as a small workspace. Crate
boundaries prevent inappropriate dependencies; they are not service boundaries.

```text
.
|-- README.md              self-contained public overview
|-- apps/
|   |-- eewctl/            local diagnostic CLI
|   `-- eewd/              experimental background daemon
|-- crates/
|   |-- eew-domain/        validated dependency-light invariants
|   |-- eew-capture/       envelope, immutable storage, manifest, verification
|   `-- eew-core/          config, clocks, bounded orchestration, health
|-- xtask/                 cross-platform quality and audit commands
|-- fuzz/                  separate locked cargo-fuzz package and synthetic corpus
|-- config/example.toml    conservative provider-disabled configuration
|-- tests/fixtures/        committed synthetic opaque bytes only
|-- internal/              planning and evidence records; export-excluded
|   |-- planning/
|   |-- decisions/
|   |-- audits/
|   |-- evidence/
|   |-- gates/             provisional registry, schemas, freeze procedure
|   |-- implementation/
|   |-- policies/
|   |-- provenance/        curated machine-readable provenance inputs
|   |-- workloads/         versioned synthetic sizing registrations
|   |-- user sources/      internal reference catalogs; not adopted dependencies
|   `-- templates/
`-- .github/workflows/     cross-platform CI
```

Root `AGENTS.md` enforces working-repository contracts and is also excluded from
the public source archive. The reviewed archive contains code, build metadata,
synthetic fixtures, CI, and `README.md`; it does not publish internal records.
See [`../policies/PUBLISHING.md`](../policies/PUBLISHING.md).

## Dependency direction

```text
eew-domain
    ^
eew-capture
    ^
eew-core
    ^
eewctl / eewd
```

`eew-domain` has no filesystem, network, Tokio, tracing setup, provider client,
global state, or scientific algorithm. `eew-capture` parses only its own envelope
metadata and never waveform samples. `eew-core` owns the one bounded Tokio
channel, builds the fixed two-thread R0 async runtime, and moves blocking
persistence/hash work to `spawn_blocking`. The serial consumer awaits at most one
capture blocking job at a time. Those executor threads are not a scientific CPU
worker pool.

The daemon and CLI are application boundaries. They may add operational context,
initialize tracing, choose exit status, and render versioned JSON. They do not
silently convert a library failure into success.

## Intentionally absent

No production provider ingestion, miniSEED decoding, decision ledger, database,
broker, microservice, generic plugin system, scientific processing, public API,
alert protocol, desktop/mobile/browser client, container, or deployment platform
is scaffolded. These require their own current-iteration authorization and
evidence.

`xtask provider-audit` is a narrow, opt-in audit instrument rather than an
ingestion component. It has fixed provider, stream, packet, payload, timeout, and
retention limits and never passes provider bytes into `eew-capture` or `eew-core`.
Its offline `streams_xml` module composes the strict legacy INFO outer-frame and
RingServer `v2020.075` inner-record readers, then accepts only that producer's
registered `STREAMS` XML profile. The module returns bounded typed producer
metadata for audit evidence; it is not a generic XML, station-inventory,
provider, capture, or scientific boundary. The exact no-feature `quick-xml`
dependency is confined to `xtask` and the separate fuzz package.

`xtask provenance` is a narrow evidence generator. It merges reviewed non-Cargo
records with the exact locked Cargo graph, validates required fields and hashes,
and writes a new immutable report under `internal/evidence/reports/`. It is not a
documentation checker, license decision, legal opinion, or release SBOM.

`xtask workload` is a narrow deterministic integer calculator over the current
queue and format limits. It consumes a strict registration under
`internal/workloads/`, refuses report replacement, and writes synthetic sizing
evidence under `internal/evidence/reports/`. It does not benchmark throughput,
model provider traffic, or qualify a deployment.

`xtask gates` validates the exact provisional 73-gate inventory, its canonical
source hash, and the identities of the registration/result/access schemas. It
writes an immutable expanded registry without parsing documentation or running
a benchmark. It is an intentional evidence command, not a general docs checker
or an ordinary CI step.

`xtask fuzz smoke` exercises the shared provider-audit parser against the exact
synthetic corpus and deterministic mutations without network access. The
excluded `fuzz` Cargo package supplies the sanitizer target so libFuzzer tooling
does not enter production dependencies or the modular-monolith runtime.
