# Metric-freeze and protected-outcome procedure

Status: Iteration 0 contract. No gate is currently frozen or executed, and no
protected outcome has been opened.

This procedure implements ADR-0006 and Sections 1, 13.4, and 15 through 18 of
the canonical evaluation plan. It applies to engineering invariants, research
targets, public-candidate gates, and sentinel metrics. It does not authorize a
scientific component, provider connection, corpus access, or public claim.

## Roles

One person may hold multiple roles during early development only when the
registration says so and the conflict is visible. Public-candidate gates require
independent reviewers.

| Role | Responsibility |
|---|---|
| Registry owner | maintains gate identity, lineage, schema, and supersession history |
| Corpus custodian | controls split manifests and records every protected access |
| Evaluator | runs only the frozen workflow and writes schema-valid results |
| Independent reviewer | checks registration, access log, adverse slices, failures, and verdict |
| Security auditor | reviews access control, log continuity, secrets, and protected-data handling |

The current inventory records every owner as `unassigned`; this is a freeze
blocker, not a placeholder assignment.

## Lifecycle and permitted transitions

```text
provisional_unfrozen
    inventory only; no result accepted
        |
        v
registered_unfrozen
    complete draft registration; review can still change it
        |
        v
frozen
    committed registration hash exists before protected access
        |
        v
executed
    exact frozen workflow ran; result may still need review
        |
        v
reported
    machine result, all slices, failures, and human report are bound

Any prior state may become superseded, but no artifact is deleted or rewritten.
```

A mixed-class gate cannot leave `provisional_unfrozen`. `AS-7`, `MG-5`, and
`MG-6` need a canonical decision assigning one class or separate gate IDs.

## 1. Prepare a registration

Create a strict `eew.gate-registration/1` JSON object conforming to
[`schemas/gate-registration-v1.schema.json`](schemas/gate-registration-v1.schema.json).
It must bind all of the following before review:

- unique lineage ID, one canonical gate ID, and exactly one class;
- metric definition, threshold, units, aggregation, direction, and evaluation
  times;
- corpus ID/version/manifest and access state;
- every primary, secondary, protected, stress, regression, and negative slice,
  with exclusions fixed independently of outcomes;
- allowed evidence/replay classes and any minimum evidence hierarchy;
- exact workflow ID/version/invocation;
- reference hardware, operating system, numerical/inference provider, and
  relevant network profile;
- code commit, build provenance, configuration, preprocessing, model, and
  coefficient hashes, including explicit empty lists when none exist;
- baseline/challenger pairing and statistical plan: independence unit, interval
  method, conservative bound, multiple-comparison treatment, and minimum sample
  or exposure rule;
- exact pass, fail, insufficient-evidence, and sentinel-only logic;
- accountable owner and required reviewers;
- result-schema version and immutable human-report path;
- protected split names, append-only access-log path, and confirmation that no
  outcome was accessed before freeze;
- UTC freeze time.

Do not fill an unknown with an invented value. The registration remains
`registered_unfrozen` until every required field is evidenced. A provisional
threshold such as “set after baseline exposure” needs a separate, non-protected
baseline registration before it can freeze.

## 2. Review and freeze

Before protected access, reviewers must verify:

1. the registration conforms to its schema and one gate class;
2. corpus and artifact hashes resolve to immutable reviewed objects;
3. the source registry and canonical planning versions are recorded;
4. split grouping prevents event-family, aftershock, derivative, and near-
   duplicate leakage as applicable;
5. slices and exclusions are complete and outcome-independent;
6. the evidence class can satisfy the intended claim;
7. the command can run without manual metric reinterpretation;
8. statistical units and intervals match dependence and rarity;
9. the human report will expose adverse slices, failures, and regressions;
10. provider, license, privacy, security, and data-use permissions cover the
    registered operation.

Serialize the reviewed registration as UTF-8 JSON with stable field order,
two-space indentation, LF line endings, and one final LF. Commit it before
access. Its identity is the lowercase SHA-256 of those committed bytes. Record
that hash in every access event and result. A later canonical JSON method may
supersede this serialization rule only through a schema/ADR migration.

## 3. Record protected access

Every operation on a protected split uses
[`schemas/gate-access-event-v1.schema.json`](schemas/gate-access-event-v1.schema.json).
The append-only event records:

- sequence and previous-event hash;
- actor identity and role;
- UTC boundary time;
- registration and corpus-manifest hashes;
- split and operation;
- reason and approvers.

Use UTC for cross-system access boundaries and an injected monotonic clock for
durations within an evaluator process. Do not infer one-way latency from wall
clock alone. Access-log storage, authentication, signatures, and custodian
assignment are unresolved and must be selected before the first protected
corpus exists.

Outcome access before a frozen registration invalidates untouched-holdout
status. Record the event and either downgrade the evidence or create a new
protected split and lineage; never erase the access.

## 4. Execute and report

The evaluator runs only the frozen command on the frozen artifacts. The result
must conform to
[`schemas/gate-result-v1.schema.json`](schemas/gate-result-v1.schema.json) and
bind the registration, code/build, corpus, access log, UTC boundaries, monotonic
duration, aggregate metrics, every registered slice, failures, verdict, and
human report.

`not_run` is an execution status in the inventory; it is not a result verdict.
The only result verdict values are:

| Class | Allowed verdict rule |
|---|---|
| E | `pass`, `fail`, or fixture-blocked `insufficient_evidence` after the component exists |
| R | `pass`, `fail`, or `insufficient_evidence` with registered slices and uncertainty |
| C | `pass` only after the registered prospective exposure, independent review, and operations evidence; otherwise `fail` or `insufficient_evidence` |
| S | `sentinel_only`; always report and never claim pass |

For R/C results, the conservative registered bound must meet the threshold
unless the registration explicitly defines a pointwise engineering maximum.
For sparse rates, report exposure and upper bounds. For calibration, report
coverage and sharpness. A report omitting a bad registered slice is invalid.

## 5. Change control and repeated access

Before any protected outcome access, a reviewed registration may be superseded
with a new version while both remain committed. After access, changing any of
the following creates a new lineage and requires an ADR:

- gate class, metric, threshold, units, evaluation time, or aggregation;
- corpus, split, slice, exclusion, matching, or label rule;
- evidence class, latency model, baseline, workflow, or hardware;
- configuration, preprocessing, model, coefficient, or build artifact;
- statistical plan, interval, sample/exposure rule, or verdict logic.

The ADR records why the old assumption failed, scientific and latency effects,
licensing/data/patent/security consequences, compatibility cost, validation,
and rollback. Old registrations, access events, results, and negative evidence
remain immutable. Repeated holdout access is recorded and may exhaust that
split's status as a final untouched test.

## Current inventory status

The expanded `eew.gate-registry/1` report inventories 73 provisional rows:

- 17 single-class E;
- 40 single-class R;
- 1 single-class C;
- 12 single-class S;
- 3 unresolved mixed-class rows.

Frozen gates: 0. Executed gates: 0. Results: 0. All owners, corpora, slices,
workflows, hardware profiles, artifact hashes, statistical plans, exact verdict
logic, report paths, and protected-access plans remain explicit freeze blockers.
No earthquake detector exists and no warning capability is claimed.
