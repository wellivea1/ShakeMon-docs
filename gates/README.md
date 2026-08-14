# Gate registry

This directory contains the private provisional gate inventory and metric-freeze
procedure. It does not contain protected outcomes or passing scientific results.

- [`gate-registry-v1.toml`](gate-registry-v1.toml) inventories every current
  canonical DP/PK/AS/LO/MG/GM/WT row.
- [`metric-freeze-procedure.md`](metric-freeze-procedure.md) defines registration,
  protected-access, result, supersession, and audit requirements.

Generate a new immutable expanded inventory with:

```text
cargo xtask gates --input internal/gates/gate-registry-v1.toml --output internal/evidence/reports/<new-file>.json
```

The command is not a general documentation checker and is not a scientific
benchmark runner. All entries remain `provisional_unfrozen`; a future result
requires a separate committed frozen registration and authorized workflow.
