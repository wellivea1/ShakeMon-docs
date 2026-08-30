# Configuration contract

The application reader accepts at most 64 KiB of TOML, denies unknown fields,
and reports wrong types, unsupported schema versions, and cross-field failures
with a TOML location or stable dotted field name. `config/example.toml` remains
the schema-1 compatibility example;
`config/reserved_multi_inflight.example.toml` is the current schema-3 injected-
owner example. Both are project-authored and credential-free.

## Fields

| Field | Constraint |
|---|---|
| `schema_version` | `1` and `2` remain readable compatibility formats; `3` is the current reserved-multi-inflight format |
| `runtime.channel_capacity` | integer from 1 through 4096 |
| `capture.max_payload_bytes` | integer from 1 through the 16 MiB format limit |
| queue/payload product | `runtime.channel_capacity * capture.max_payload_bytes` must not exceed 256 MiB |
| `capture.data_directory.kind` | `platform_data` or `absolute` |
| `capture.data_directory.relative` | non-empty relative path without parent/root components |
| `capture.data_directory.path` | absolute path when `kind = "absolute"` |
| `capture.run_safety` | absent from schema 1; finite duration/capacity/record/byte/file/staging/free-space envelope for schema 2/3 where required |
| `capture.ledger_parent` | schema 3 only; distinct from and non-overlapping with the raw root and repository |
| `capture.integration.mode` | schema 3 requires `reserved_multi_inflight` |
| integration bounds | finite in-flight, queue, admission/drain, exposure-event, and exposure-object limits with fixed ledger child identities |
| integration execution/evidence | `injected_local_fixture` or activation-bound `registered_live`; evidence class must match the mode |
| `provider.enabled` | schema 1/2 require `false`; schema 3 may validate a structured profile but never becomes execution-ready from configuration alone |
| `live_stationxml.enabled` | exactly `false` in the current released configuration boundary |

The platform strategy resolves through `LOCALAPPDATA` on Windows,
`~/Library/Application Support` on macOS, and `XDG_DATA_HOME` or `~/.local/share`
on other Unix systems. Resolved capture paths inside the nearest Git worktree are
rejected. Schema 3 also requires identity-distinct raw and ledger roots and
derives fixed `capture-run-ledger-v2`, `acquisition-exposure-v1`, and
`application-diagnostics-v1` children. The legacy `eewctl` raw-root override
uses the same repository check and is refused for schema 3 because it cannot
preserve the paired topology.

The product check prevents individually valid extremes from describing a queue
with 64 GiB of payload slots. The committed example is 64 slots times 1 MiB, or
64 MiB. This is an admission bound, not an eager allocation or a total-process
RSS estimate; channel metadata, response handles, allocator behavior, stacks,
runtime state, logs, filesystem cache, and operating-system memory are outside
that arithmetic.

Schema 3 can strictly validate a structured SeedLink profile only when its
reserved-multi-inflight execution, finite run policy, activation binding, and
evidence class agree. `ValidatedConfig::provider_execution_ready()` remains
unconditionally false: parsing a provider profile does not construct transport,
authorize contact, prove rights, or activate a run. There is no credential
field. Any future secret must come from an environment variable or dedicated
secret source, never committed TOML.

The current production applications additionally refuse the registered-live
provider path before transport construction. The injected example keeps both
`provider.enabled` and `live_stationxml.enabled` false.

## Validation

```text
cargo run -p eewctl -- config validate
cargo run -p eewctl -- config validate --json
```

Configuration validity means only that local groundwork invariants are satisfied.
It does not establish provider rights/access, host qualification, complete
exposure, scientific validity, security review, warning capability, or
operational qualification.

## Fuzz and sanitizer evidence

The seven reviewed configuration seeds call
`ValidatedConfig::from_toml_bytes` through both deterministic smoke and the
cargo-fuzz target. They contain 3,432 bytes, produce 1,793 deterministic cases,
and have corpus SHA-256
`1a840544cd332b165a3d0f611393f5d9d0cc54f9c886704a7d3ca7bd77af52bf`.

Exact public source commit
`6740cae81049a015025b18838086a671d0aa383d`, merged through PR #139 at
`f6825643450dbcd7eb41d0e4a2e672f9ecbd2b04`, exact tree
`17995376cff77d16da5e584762793246f6b9ea44`, registers the target at
`max_len=65537`, the 64-KiB ceiling plus one refusal byte. Its owned x64 Windows
AddressSanitizer campaign completed 100,000 units with zero crash, timeout,
sanitizer finding, or failure artifact file. Canonical bounded evidence is
`../evidence/reports/2026-08-30-configuration-windows-sanitizer.{md,json}`.
This passes only that exact local subcheck; SC-RS-10 remains `partial`, G04
remains `no_go`, and SEC-001 remains open.
