# ADR-0097 — Finite-window development station MMI inspection

Date: 2026-10-10. Accepted development implementation; delivery checks belong to STATUS.

## Decision and scope

M2 consumes the independent station PGA/PGV owner from ADR-0096. A schema-6
session selects `station_motion_development.mmi_development: true`; omission
preserves the previous config bytes, hashes, products and defaults. Rust calls
the existing Worden bilinear conversion owner. Picking, association and source
availability are not prerequisites. The two derived bases remain separate.

Use the maximum of the absolute canonical north/east component peaks, with
explicit SI-to-centimeter scaling. Do not substitute the simultaneous horizontal
vector norm or vertical peak. This is an explicitly declared development
component choice, not a claim that the consumed band, short windows, instrument
or source scope reproduces the study's ground-motion observations. The
[Worden et al. (2012) reference](https://pubs.usgs.gov/publication/70044008)
establishes California ground-motion/MMI relations; it does not qualify this
causal application. The existing functions have no magnitude/distance residual
terms. Their relation-range clamp is explicit and distinct from input clipping.

Publish `eew.product.station-mmi/1` under the existing station-ground-motion
envelope kind and a distinct station-intensity producer. Bind the original
complete typed motion revision, its publisher payload digest and actual ordered
conversion coefficient bits. The typed copy retains native/converted method,
valid windows, units, metadata/response/sample identities, quality, clipping,
signal delays, source-clock status and original availability. Opaque diagnostic
traces stay in the parent product rather than being copied into the child.
This format has a real backend/client consumer; existing observation /1 and /2
readers remain unchanged.

The payload names MMI and causal finite-window development status. Zero horizontal
amplitude, missing valid history and known clipping yield unavailable conversion
with an explicit reason. The original zero or measured amplitude remains visible.
Published conversion scatter is shown as relation scatter only. Total uncertainty
and applicability remain unknown; no probability, confidence band or calibrated
regional/site statement is invented. No PGA/PGV averaging, source fusion, spatial
interpolation, finalized JMA, damage, warning or latency claim is provided.

Renew the child at its parent's revision/availability and lease boundary. Reuse
the existing bounded publication and expiry owner; complete-run product limits
count both products and refuse before session adoption. Client inspection names
the input, method, windows, age, conversion scatter and unknown total uncertainty.
Expired/cancelled products stay in history and are not presented as current.

## Alternatives and remaining work

A combined scalar would require an explicit correlation/fusion policy. A vector
norm would be a different component measure. A grid would imply spatial support
that these observations do not provide. A UI-only calculation would move
scientific authorship into the client. Reusing the old /1 observation would
fabricate positive values and known log uncertainty for unsupported inputs.
Each alternative is deferred rather than silently substituted.

Numerical/reference, refusal, actual publication, reconnect/replay/expiry,
accessible inspection and permitted natural-record checks establish the stated
development consumer only. Broader amplitude/strong-motion qualification,
regional applicability, source magnitude/prediction, spatial direct nowcast,
fusion, JMA/long-period processing, calibrated uncertainty and applicable
scientific/deployment gates remain required under the full completion matrix.
