# Sources for the South Bay design review

**Display credit** · Map data from the U.S. Census Bureau and USGS · Waveforms from the Caltech/USGS Southern California Seismic Network, SCEDC and EarthScope · Reviewed event from CI/USGS.

The prototypes load [geography and trace envelopes](assets/data.js) and [terrain shading](assets/relief.png) from local files. The waveform derivatives are for the private design review under the retained sessions’ development-use scope. The [original acquisition and replay record](../../evidence/reports/2026-11-28-manhattan-beach-live-and-archive.md) identifies the grants, archive request, metadata and retained evidence.

## Waveforms

| Session on November 28, 2026 (PST) | Original records | Display |
| --- | --- | --- |
| 09:28:30–09:32:30, earthquake archive | SCEDC miniSEED, EarthScope StationXML. CI.PDR, CI.LAF and CI.RPV on HHE, HHN and HHZ | 216,000 in-window samples. Each of 960 bins spans 0.25 s. |
| 16:10:17–16:14:50, recorded stream | EarthScope SeedLink, two retained grants and EarthScope StationXML. CI.RPV, CI.USC and CI.FMP on HNE, HNN and HNZ | 156,726 samples from 305 unique records. Each of 960 bins spans 0.284375 s. |

Each row uses original 100 Hz digital counts and miniSEED **sample time**. For each channel, the minimum and maximum include every sample in each half-open time bin. An empty bin is `null`. The station names, coordinates and instrument channel codes come from the pinned StationXML. The counts retain their original offsets, and the archive’s original packet-receipt times are unknown. [SCSN, DOI 10.7914/SN/CI](https://doi.org/10.7914/SN/CI) · [SCEDC citation, DOI 10.7909/C3WD3xH1](https://scedc.caltech.edu/about/citation.html) · [EarthScope attribution](https://www.earthscope.org/how-to-cite/)

The afternoon grants have a **93.0701464 s host-receipt interruption**, from 16:12:02.047714 to 16:13:35.117860 PST on an unqualified host clock. Individual channels have 89.27–96.090001 s of missing **sample** coverage between segments. Each channel’s `gaps` records those boundaries in seconds from the start of the display. A second reduction using independently merged ObsPy traces reproduced all 17,280 displayed bins and their extrema.

The morning map marker uses reviewed catalog event `ci41581136` at 33.85717° N, 118.45983° W. The catalog origin is 09:30:29.730 PST and the magnitude is 5.0. The afternoon map represents a separate recording. [USGS event page](https://earthquake.usgs.gov/earthquakes/eventpage/ci41581136)

The optional intensity layer draws the published MMI III, IV and V line geometries from the SCSN regional ShakeMap v6 product for that earthquake. The automatic product was created at 11:28:10 PST, after the morning replay ended. Linework is projected with the coast, stations and roads during pan and zoom. The study neither rasterizes nor extends the contours. ShakeMon produced no intensity field for these recordings. [USGS-hosted SCSN contour GeoJSON](https://earthquake.usgs.gov/product/shakemap/41581136ci/ci/1795894133721/download/cont_mmi.json)

The local descriptors are `sequence-archive/shake-mon/session.json` (SHA-256 `989c4abfd5c09751569edaf9485c352e620eee75a481092d25b4b86cdfeffa15`) and `live-waveforms/reopen-live-capture.json` (`1748e0cf4b5abd182bf211e8efac4cb2460e2f5da0ab3ccc0381d0913c9bc524`) under the private Manhattan Beach archive. Every waveform object and StationXML snapshot matched its descriptor hash before reduction.

## Geography

The offline map covers 119.30° W to 117.30° W and 33.10° N to 34.55° N. The federal source files were retrieved November 29, 2026 UTC. Coordinates are stored in longitude, latitude order.

| Layer | Source and processing |
| --- | --- |
| Land, shore and water | The 2025 TIGER/Line national coastline closes against the rectangular extent. Los Angeles, Orange and Ventura County area-water polygons resolve inner harbors, marinas, channels, lakes and islands. Visible rings are simplified to approximately 20 m. [Coastline](https://www2.census.gov/geo/tiger/TIGER2025/COASTLINE/) · [County area water](https://www2.census.gov/geo/tiger/TIGER2025/AREAWATER/) |
| Roads | California primary roads (S1100) and secondary roads (S1200) provide freeway and arterial context. County roads (S1400) provide selected local streets. Selection favors longer named roads and samples east–west and north–south alignments more densely around the South Bay. Individual paths are simplified to approximately 30–50 m. [California primary and secondary roads](https://www2.census.gov/geo/tiger/TIGER2025/PRISECROADS/tl_2025_06_prisecroads.zip) · [County roads](https://www2.census.gov/geo/tiger/TIGER2025/ROADS/) |
| Open space and airports | California area landmarks supply parks and recreation areas (K218 series) and larger airport footprints (K2457). Small features are omitted at the regional display scale. [California area landmarks](https://www2.census.gov/geo/tiger/TIGER2025/AREALM/tl_2025_06_arealm.zip) |
| Labels | USGS Geographic Names Information System populated places, bays, islands and landforms. The Santa Monica Bay and San Pedro Bay text anchors are moved into open water for legibility. Both official point coordinates remain in the label records. California text ZIP SHA-256 `f69d6b738fbda4fc43a7eb98f49838aed6a29ffbac80e948cc79e5943560b9c3`. [GNIS download guide](https://www.usgs.gov/us-board-on-geographic-names/download-gnis-data) · [California names](https://prd-tnm.s3.amazonaws.com/StagedProducts/GeographicNames/DomesticNames/DomesticNames_CA_Text.zip) |
| Relief | USGS 3D Elevation Program, *Hillshade Multidirectional*, exported as 1400 × 1015 pixels over the same extent with geographic EPSG:4326 input and output. The local PNG maps shadow below gray level 242 to black ink with alpha `min(144, 3 × (242 − gray))`, clipped to zero in lighter terrain. Source PNG SHA-256 `34ba8b399c3cccddc65865f078d23cd939ced808a1c07f60ffebbf98bd26ab70`. [3DEP image service](https://elevation.nationalmap.gov/arcgis/rest/services/3DEPElevation/ImageServer) · [USGS 3DEP source and use](https://www.usgs.gov/3d-elevation-program/about-3dep-products-services) |

These generalized federal layers supply regional geographic context. The shaded relief describes terrain. The street sample is intentionally incomplete. TIGER/Line is compiled for statistical mapping. [2025 TIGER/Line technical documentation](https://www.census.gov/geographies/mapping-files/2025/geo/tiger-line-file.html)
