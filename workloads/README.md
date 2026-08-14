# Workload registrations

This directory holds private, versioned workload-calculator inputs. Values here
must be labeled as measured, captured, modeled, or synthetic; a synthetic value
must never be presented as an expected provider rate or deployment benchmark.

`r0-synthetic-workloads-v1.toml` exercises only the implemented R0 queue and
format-1 storage arithmetic. Run it with:

```text
cargo xtask workload --input internal/workloads/r0-synthetic-workloads-v1.toml --output internal/evidence/reports/<new-report>.json
```

The generator refuses to replace an existing report. Future provider-derived
profiles require their own registration, rights evidence, observed source data,
and provenance; they must not overwrite this synthetic input.
