# Physical /5 natural review contexts — 2026-10-06

## Result and limits

Pass for independent component/reference checks on three original fifteen-minute
development contexts: PASC provider onset-e, GSC quiet/noisy, and PASC quiet/noisy.
All original numerical/transfer criteria, sample times, startup masks, guards and
30,000-sample floor remain. Full physical/vector Gate A is **insufficient evidence**:
the explicit /5 whole-product invariants and natural gap path remain to be checked.
SC-WN-01 remains partial; no detector/picker selection, accuracy or warning claim.

Source remains `9fe7b60f4d19ce9d1cf076d40eb85455374bb932`, tree
`ee79eb4116e803690fc37893e96d0b46d212f860`, clean and unchanged. This is local
development inspection/reuse under [ADR-0081](../../decisions/0081-proportionate-development-and-bounded-task-completion.md),
using the [versioned /5 arithmetic](2026-10-06-compensated-response-design-and-natural-reference.md)
and [ADR-0091](../../decisions/0091-versioned-compensated-response-design.md).
No production code, target, registry, tolerance, metadata model or default changed.
The source candidate's complete aggregate still passes: 1,950 Rust / one doctest /
386 selected Python cases, with the original schema-dependent deselection and
all configured quality checks. No full aggregate repeat is needed for these
private evidence/documentation changes.

Private root:
`C:/Users/Guardian/Documents/seismic-corpus-private/scedc-ci/compensated-emergent-pasc-development-20261006`.
The original EXP-0008 request/receipt and immutable `exp0008-objects-v1` objects
are reused under `scedc-aws-direct-grant/2026-08-16`, development role. Both
configured stations' referenced inputs are hash-pinned, although each export
selects only its already declared isolated run. There is no provider contact,
new acquisition, protected access, redistribution, human label or activation.

## Original contexts and outcomes

| Context (UTC) | Output bytes | Records / frames | Remaining samples after original guards |
| --- | ---: | ---: | ---: |
| PASC 2017-03-14 05:01–05:16, provider onset-e | 102,666,171 | 965 / 904 | 34,450 |
| GSC 2017-01-10 00:00–00:15, original quiet/noisy selections | 97,857,781 | 393 / 902 | 34,200 |
| PASC 2017-01-11 00:00–00:15, original quiet/noisy selections | 101,725,327 | 897 / 901 | 34,300 |

Each exits 0 within its unchanged 300-second deadline and 128 MiB cap. Durations
are 79.096 / 98.722 / 85.030 seconds; these are local execution times, not EEW
latency or qualified performance measurements. Counts include original whole-record
padding and repeated component values, not unique continuous warning exposure.
Independent readiness recomputation matches all Rust fields: comparison segments
1 / 5 / 3, valid upper bounds 43,418 / 43,168 / 43,268, and 8,968 edge exclusions
in each context. Every original 30,000 floor passes without substitution.

The quiet/noisy windows retain the earlier development count-reference selection
identity `lowest-highest-five-percent-trimmed-reference-count-rms/1`. They are
relative selections within each station, not new physical-noise rankings:

| Station/date | Original quiet minute | Original noisy minute |
| --- | --- | --- |
| GSC 2017-01-10 | 00:05–00:06 | 00:12–00:13 |
| PASC 2017-01-11 | 00:11–00:12 | 00:08–00:09 |

No physical trace is re-ranked and no morphology/phase label is inferred.
Each plotted window has 3,000 observed and valid canonical vectors with all
three axes. GSC units are metres per second squared; PASC units are metres per
second. Figures retain source UTC, true units and actual method masks.

## Independent numerical boundary

Reuse the retained /5 checker: ObsPy independently decodes original 512-byte
records and validates scalar sensitivity, rates and exact source times; SciPy
independently rebuilds target and inverse roots, augmented QR/SVD coefficients,
causal SOS/FIR application and resampling; NumPy independently solves directions
read through ObsPy. No lag fitting, source-time adjustment or gap bridging occurs.
Downstream reference checks consume actual upstream Rust arrays, as stated in
the arithmetic report; this is consumed-component verification, not independent
end-to-end physical waveform truth or independent human review.

| Context | Raw/scalar samples | Corrected / resampled / canonical scalar comparisons | Maximum corrected absolute difference |
| --- | ---: | ---: | ---: |
| PASC onset-e | 270,900 | 270,885 / 135,300 / 135,150 | 1.0811274428869713e-16 |
| GSC quiet/noisy | 269,659 | 269,590 / 134,700 / 134,250 | 1.0280040707577598e-12 |
| PASC quiet/noisy | 269,958 | 269,889 / 134,800 / 134,550 | 9.001186196410955e-17 |

Zero violations of 1e-12 absolute plus 1e-9 relative array criteria. The maximum
resampling/canonical differences are 5.552e-17 / 1.041e-17. All nine component-design
checks across these contexts satisfy the existing 1e-8 coefficient criterion;
maximum differences are 4.395e-10 for PASC and 4.962e-10 for GSC. These repeat
retained metadata families and are not nine independent model populations.
Every existing response-engine, rational-transfer and amplitude/phase criterion
passes. Five / four / five `record_span_off_input_grid` unavailable states remain
visible. Original reported-phase barriers and raw integrity remain explicit.

Evidence class is historical scientific replay without latency claims. Source
clock accuracy is unknown. Source-header sample times and synthetic archive
processing/record-end availability are the clock boundary; there is no observed
arrival, qualified UTC or warning-opportunity measurement.

## Preserve the count exclusion and separate availability from arithmetic

The [earlier count-scope audit](2026-10-05-impulsive-source-development-admission.md)
owns uncertain provider P/onset-e reference 37828544, CI.PASC.00.HHZ,
2017-03-14 05:07:08.565 UTC. The phase file remains hash
`0e432704b15ee492e45f2026e973cf177a429dedc387d38c5d23c3c979b22c7c`.
Its old /3 count comparison mask still excludes the first source sample at or
after that reference: 05:07:08.568393 UTC, offset +3.393 ms. The actual /3
projection records a reset at 05:07:07.808393 UTC with
`qualified_profile_changed` and `explicit_reset_or_interval_boundary` reasons.
The original files/masks/results are not changed or promoted.

Physical /5 is available at the same reference-adjacent source-grid point. All
three channels are continuous and have 36,800 samples before the containing
window, above their original 3,000-sample startup requirement. A separate /4
physical control on the identical full context also has this exact availability.
Across all 904 frames, the structured comparison verifies 296,960 f64 fields
by bits plus exact raw records/metadata, component windows, slices, source/output
times, units, validity, unavailable reasons and channel continuity. No clock
exclusions are used. The /4 control exits 0 in 77.861 seconds, 102,664,723 bytes.
Derived values and coefficient hashes change explicitly in /5.

Thus the difference from the old /3 count mask belongs to the representation's
qualified-profile/reset semantics; it is not an eligibility improvement caused
by compensated FIR arithmetic. Both physical generations use the existing
admitted-precision continuity contract. The nearest-grid offset is not pick
error, detection latency or ground truth. The canonical basis reports 320 ms
resampling signal delay and zero lookahead; correction delay/provenance remain
separately retained. Figures show actual output timestamp semantics without
aligning the waveform to the uncertain provider line.

## Reproduction, inspection and preserved failures

Plans pin source/input/configuration/binary/script/contract hashes before runs
and verify them afterward. Fresh checker plans/results preserve every earlier
result. `check-and-render-context-v2.py` joins original count integer/candidate
frames by ordinal and topology hash, then uses the actual window-relative
comparison/continuity indices. The first private wrapper used array-relative
indices and raised IndexError on a partial frame; its failed plan/log remain.
The engineering correction subtracts component-first index for masks and forms
reset UTC directly from native-window start plus its window-relative index.
No historical mask, source time, criteria or scientific strategy changes.

The first setup attempt selected the partial midnight copy instead of the full
retained object root and stopped before any export. Its script/log/configuration
remain; the corrected wrapper verifies the original objects and reuses the same
configuration. A failed PowerShell quoting attempt made no filesystem mutation.
These are engineering failures, not scientific passes or new acquisition.

Three generated PNGs were visually inspected for layout, units, source-time
axis and exclusion visibility: provider context and two quiet/noisy six-panel
reviews. All labels and axes are visible without clipping or overlap. This is
automated implementer QA; no scientific labels, human/blinded or independent
review are claimed. Final source/input/terminal binding is `final-evidence.json`,
SHA-256 `3bdbf2172ac96a495f47fcd1792615d9e508cdb6f4a0262b803ceef348206487`.
It verifies unchanged source/tree, all input hashes, four terminal exports and
five passing reference/context/render results with 25 retained artifacts.

Documentation diff/link/consistency checks pass. Fresh
`cargo xtask completion-status --json` exits 1 as expected: 97 total / 96 required,
21 implemented / 29 partial / 46 not implemented / one superseded, zero invalid/stale,
software complete false and operationally qualified false. Output:
`target/validation/physical-natural-review-completion-status-20261006.json`,
SHA-256 `9ea8c6c1c0b1f4640b97bff7d4474494bf083dc7fe56f58da644a5f96a7ff20f`.
The counts/result bytes match the earlier assessment; the command is fresh and
SC-WN-01's capability state stays partial while its remaining evidence changes.

| Artifact | SHA-256 |
| --- | --- |
| execution-plan.json | 4dc3f951a3f56a83b58caa589feeda930bff03b295335e99e502b666a391eeab |
| pasc-v5.json | 139d47df98f6353411266e4252f9f21d8376c077e5d18e487ec611a01f57a5f2 |
| reference-plan.json | 0d4fcfedbfa4ea02bae3ff21baa4395b51ea84e235ba34806445a3594b455602 |
| reference-result.json | ade5107deed6bccc4147cdecec088d90905e05d5a8fdda1eb6feb5f20546751d |
| control-execution-plan.json | 895ed6676bb44d64e2385cd56f8fc4e9848ef6cd7e35cdb4b13db4b81f23515e |
| context-result-v2.json | aae0f16e5c87c59a626258d869088f3295d3668f62f94282b5f2eb95a785fb90 |
| quiet-noisy-execution-plan.json | 0e8b47bbcb923dd57adb894f36a4a6d2ef41e8ca7a8057fcd0b3475a1721497f |
| gsc-quiet-noisy-reference-result.json | 43954e3ef9ab433783ed70fc8cd072d0c8887d00b35fc39092f8ce841f4e8417 |
| pasc-quiet-noisy-reference-result.json | e273475e4bd2d8b39364040992afbd793c860c052eef3c25863e5406e119a3ac |
| quiet-noisy-render-result.json | 40c027e4db72883b75d5cd1bfdd4d7a6f880ff2d47dbb84f1088f71dfe4aee0a |

## Next dependency

Extend the existing whole-product prefix/packetization/interleaving/restart/gap
checks to explicit /5 and repeat the retained natural 2.37-second gap comparison.
Then audit full consumed-scope Gate A, including the inherited DJJ onset-i
context and these quiet/noisy, broadband/strong-motion and onset-e contexts.
Do not inherit /4 invariants as a /5 pass without direct evidence. C1 is not
run, Gate B is not assessed, human detector/picker labels remain external, and
protected selection remains behind frozen criteria. The 96-criterion campaign
remains active and software completion remains false.
