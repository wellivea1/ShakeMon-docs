# SCEDC digital-chain passband equivalence: measurement and verdict

> **Superseded for exact-target use.** This diagnostic selected the first
> historical response sharing a source/rate label. The epoch-bound rerun in
> [`2026-08-20-epoch-bound-digital-chain-measurement.md`](2026-08-20-epoch-bound-digital-chain-measurement.md)
> is authoritative for the exact 2017 C0 targets. This report is retained
> unchanged below as historical evidence.

- Date: 2026-08-19
- Decision applied: ADR-0035
- Tool: `cargo run -p eew-core --example digital_chain_report -- <stationxml> 0.5 20`
- Corpus: `seismic-corpus-private/scedc-ci/stationxml/` (private; no payload here)
- Method identity: `eew.digital-chain-passband-equivalence/1`, 257-point sweep

## What was asked

C0 §9 requires real available three-component frames for

```text
CI.GSC..HN[ZNE]
CI.PASC.00.HH[ZNE]
```

Every one of those channels was refused by the response correction because its
digitizer applies an anti-alias FIR the correction does not model. ADR-0035
admits such a chain when it is *measured* and the measurement shows it is
equivalent to a pass-through inside the detector's passband. This report is that
measurement.

## Tolerances

Frozen in ADR-0035 before any target stream was measured, from `planning/02`:

| Quantity | Limit | From |
|---|---:|---|
| Maximum in-band magnitude deviation | 2.0% | MG-4 absolute bias 0.10, one tenth |
| RMS in-band magnitude deviation | 1.0% | half the maximum |
| In-band group-delay variation | 0.5 ms | half the residual allowance |
| Residual constant delay | 1.0 ms | PK-2 median 0.10 s, one hundredth |

Passband 0.5–20 Hz, the detector's configured corners.

## Result

Both target stream classes are **refused**.

| Stream | Digital stages | Max magnitude | RMS magnitude | Group-delay spread | Residual delay |
|---|---:|---:|---:|---:|---:|
| `CI.GSC..HN[ZNE]` 100 Hz | 4 | 0.736% ok | 0.468% ok | **6.651 ms over** | **+3.426 ms over** |
| `CI.PASC.00.HH[ZNE]` 100 Hz | 1 | 1.673% ok | **1.003% over** | **7.028 ms over** | −0.762 ms ok |

Neighbouring channels of the same stations measure the same way:
`CI.GSC..HH[ZNE]` gives 0.702% / 0.439% / 6.651 ms / +3.426 ms, and
`CI.PASC.00.HN[ZNE]` gives 1.557% / 0.910% / 7.028 ms / −0.762 ms. The chain is a
property of the datalogger, not of the sensor, and every 100 Hz channel behind a
given datalogger measures identically.

## What the numbers say

**The chains are close to amplitude-transparent and are not phase-transparent.**

Magnitude is the quantity that was expected to be the problem, and it is not.
GSC's four-stage cascade deviates by at most 0.74% across the whole band, well
inside the 2.0% the magnitude budget allows. PASC's single stage reaches 1.67%,
still inside the maximum, and fails only the RMS limit — at 1.003% against
1.000%, by three parts in a thousand. That RMS failure is exactly what the RMS
rule was written to catch: the deviation is a tilt across the band rather than a
ripple at one frequency, so it consumes the amplitude budget everywhere the
detector looks rather than at one point.

The decisive failure is timing, and it is not marginal. Both chains disperse the
passband by about **7 ms**, fourteen times the 0.5 ms allowance. Dispersion is
not a constant: 0.5 Hz and 20 Hz come out of the filter separated by seven
milliseconds more than they went in. No constant can remove that, which is why
ADR-0035 gives variation a tighter allowance than residual delay — a constant
can be carried in the lineage and subtracted, and a spread cannot.

GSC additionally leaves +3.4 ms of *constant* residual after its declared
correction, over the 1.0 ms allowance on its own.

Against PK-2's 0.10 s median pick-error target, 7 ms of dispersion is 7% of the
whole budget from one unmodelled term, and the ADR's allocation rule gives that
term a tenth of a tenth. The residual is material by the ADR's own test.

## Verdict

C0 does not pass on `CI.GSC..HN[ZNE]` or `CI.PASC.00.HH[ZNE]`. The profile did
what it was built to do — it measured the chain, applied tolerances fixed in
advance, and refused. The refusals are structured and name the quantity, so
nothing here is silent.

Per ADR-0035's closing consequence: the measured residual is material, so the
answer for these stream classes is full inverse correction, which is Gate A work.

## What is not affected

Everything C0 changed about component assembly is unaffected and stands:

- 2,791 real three-component windows assembled from GSC and 1,211 from PASC,
  where the record-keyed design produced none;
- no pipeline poisoning, no hard failures, every unavailable window carrying an
  explicit structured reason;
- exact epoch and response lineage on every window.

The assembly claim is proven on real data. What is not proven, and is not
claimed, is that a frame from these instruments is ready for a detector.

## Reproduction

```text
cargo run -p eew-core --example digital_chain_report -- \
    <corpus>/stationxml/CI_GSC.xml 0.5 20
cargo run -p eew-core --example digital_chain_report -- \
    <corpus>/stationxml/CI_PASC.xml 0.5 20
```

The group-delay arithmetic is checked against three closed forms in
`digital_chain_profile::tests`, including an asymmetric two-tap filter whose
group delay is frequency dependent, so the dispersion figures do not rest on the
linear-phase case alone.
