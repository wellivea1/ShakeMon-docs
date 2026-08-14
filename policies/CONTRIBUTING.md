# Contributing

Contributions must advance a bounded milestone in the current iteration or one
of the standing capture, evidence, security, or documentation lanes. A merged
milestone is a reviewable unit in the continuous completion sequence, not a
reason to stop independent work. Read [`../../AGENTS.md`](../../AGENTS.md)
first.

## Contribution license

Project-authored repository material is licensed under `GPL-3.0-only` as
recorded by ADR-0010. By submitting a contribution, the contributor agrees to
license it under `GPL-3.0-only`, represents that they have the right to do so,
and must identify copied, generated, employer-owned, or otherwise third-party
material and its exact terms. No contributor license agreement or copyright
assignment is currently required. Maintainers may require additional provenance
or reject a contribution whose rights cannot be verified.

The project license does not cover provider data, external catalogs, standards
text, models, weights, datasets, coefficients, or separately licensed material
merely because a contribution refers to or downloads it.

## Change expectations

1. State the current iteration, bounded result, evidence class, and affected gate
   or risk.
2. Follow accepted ADRs. Record contradictory evidence in a new ADR instead of
   silently redesigning the system.
3. Keep production scientific work in Rust and research-only Python outside the
   live critical path.
4. Add the smallest appropriate unit, property, integration, conformance, and
   failure-mode tests.
5. Preserve compatibility readers for every released capture or schema version.
6. Update provenance, security, provider-rights, and patent/FTO records when a
   boundary changes.
7. Run `cargo xtask ci` and report any gate that was not actually run.
8. Update [`../STATUS.md`](../STATUS.md) with exact evidence and one next
   bounded action.

Do not commit credentials, `.env` files, local capture objects, restricted or
provider-derived waveform data, logs containing payloads, or machine-specific
paths. Use `SPDX-License-Identifier: GPL-3.0-only` in new source files when a
file-level header materially improves auditability; do not add invented
copyright-holder names.

## Claims

A passing test or polished demo is component evidence. It must not be described as
better earthquake accuracy, warning time, reliability, calibration, or public
qualification. Use `pass`, `fail`, or `insufficient evidence` under
[`../planning/02-evaluation-goals.md`](../planning/02-evaluation-goals.md).

## Review checklist

- Crate and module boundaries remain non-speculative.
- Every queue has capacity, overflow, and shutdown behavior.
- UTC and monotonic values cannot be mixed.
- Configuration rejects unknown fields and repository-local capture storage.
- Errors reach the application boundary and cause correct exit status.
- No raw payload is logged.
- Immutable data are never rewritten in place.
- Internal records and the reviewed public export boundary remain coherent.
- No scientific or warning capability is implied.
