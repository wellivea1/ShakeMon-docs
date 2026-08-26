# Python quality-gate pre-integration provenance

## Identity

- Date: 2026-08-26
- Decision: ADR-0058
- Scope: tool/action registration before public workflow integration
- Evidence class: 6, provenance inspection and deterministic inventory tooling
- Curated-record SHA-256:
  `53680b0ff0bc162007c8fed7da67681626a714d26fee5907bf2dd9930692d209`
- Machine inventory SHA-256:
  `3e83e59712eeef2927591cc075dbf514878722f64e7f754beb846b6f94d4581d`

## Registered inputs

The schema-1 provenance generator validates 532 records: 504 locked Cargo
packages, 22 curated records, and 6 internal reference records. The curated
count increases by four before any public workflow uses the new inputs:

| Record | Exact version | License |
|---|---|---|
| `tool:cpython-reference` | CPython 3.14.7, commit `823f0323ee6ec1402088b73bce1a38473cac36dc` | Python-2.0 |
| `tool:uv` | uv 0.11.17, commit `a33a629d66753e9722a0040212c004ba66ad04b4` | MIT OR Apache-2.0 |
| `github-action:actions-setup-python` | v7.0.0, commit `5fda3b95a4ea91299a34e894583c3862153e4b97` | MIT |
| `github-action:astral-sh-setup-uv` | v10.0.1, commit `20cfd1bf945f4377ade1205e4dbc17946fc9a30d` | MIT |

The uv Linux x86-64 archive is separately fixed at SHA-256
`0017ccecaeb4d431d7f93b583ebff0c5c38e00eb734fcf13d05f72ca419125fe`.
Every license file was read from the exact tag/commit and hash-bound in the
curated record.

## Security and data boundary

The registered workflow design keeps repository permissions at
`contents: read`, disables setup-uv cache persistence, and supplies no secret.
The job may acquire only the exact public Python lock from PyPI, then runs all
quality/test commands offline. It receives no provider data, private corpus,
internal record, or StationXML XSD and uploads no artifact.

## Limitations and verdict

This is pre-integration provenance, not execution evidence. Inventory schema 1
does not yet parse `research/eew-reference/uv.lock`; ADR-0058 requires public
inventory schema 2 to add one exact record for each of its 35 registry packages
before SC-QG-03 can close. Bundled action JavaScript dependencies, hosted runner
images, CPython binary-build inputs, and package-level Python license expressions
remain explicit limitations.

The registration passes. It changes no completion row, scientific gate,
provider authorization, latency claim, warning capability, or operational
qualification. The next bounded action is the public ADR-0058 implementation and
its complete local gate.
