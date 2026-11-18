# 2015 Ogasawara deep-earthquake map stress test

ShakeMon replayed 12 minutes from three stations for the 30 May 2015 Ogasawara earthquake. USGS lists a preferred origin at 11:23:02.110 UTC, 664 km depth and Mww 7.8. JMA's bulletin gives 681.71 km depth for its separately estimated origin. Epicentral distances for JMA observations below use JMA's coordinates. [USGS event](https://earthquake.usgs.gov/earthquakes/eventpage/us20002ki3) · [JMA intensity bulletin](https://www.data.jma.go.jp/eqev/data/bulletin/shindo_e.html)

## Archive ingestion

ShakeMon verified the descriptor and original file hashes, opened the archive, sought to T+720 s and returned a raw-count viewport for each of nine waveform channels. The reader admitted 645 MiniSEED records and refused zero. ObsPy independently decoded the same 128,360 samples in the half-open 11:22–11:34 UTC window. Compared with uninterrupted 20 Hz sampling, Chichijima had 1,240 missing channel samples. EarthScope supplied station metadata for PS.OGS but returned HTTP 204 for its three requested waveforms. [Native waveform capture](../../../target/validation/adaptive-event-footprint-20261118/ogasawara-verified-waveforms.png) · [Channel accounting](../../../target/validation/adaptive-event-footprint-20261118/ogasawara-stress.json)

| Station | Components | Samples in the window |
| --- | --- | ---: |
| JP.JCJ, Chichijima | BHE, BHN, BHZ | 41,960 |
| IU.MAJO, Matsushiro | BH1, BH2, BHZ | 43,200 |
| II.ERM, Erimo | BH1, BH2, BHZ | 43,200 |

The clock boundary is archive sample time. The native metadata reader refused the EarthScope StationXML root's IRIS namespace declaration on all four original metadata documents. Waveforms retained their count units. The reviewed catalogue origin provides geographic context in the native map. This replay establishes no live latency, detector performance or operational qualification. [Native catalogue map](../../../target/validation/adaptive-event-footprint-20261118/ogasawara-verified-map.png)

## Geographic coverage

All 2,281 JMA reporting station codes matched their location epochs. Of those stations, 2,278 were beyond 300 km and 1,061 were beyond 1,000 km from JMA's epicentre. The farthest was about 1,861 km away. Two stations reached JMA 5 upper, Hahajima at 202 km and Ninomiya at 838 km. The figure shows the original reported class at each station position. [Observed shaking and waveforms](../../../target/validation/adaptive-event-footprint-20261118/ogasawara-observations.png) · [JMA bulletin format](https://www.data.jma.go.jp/eqev/data/bulletin/data/shindo/format_e.txt)

The preferred USGS Atlas ShakeMap contains 328,251 nodes on a 609 × 539 grid. Its published rectangle contains three of the JMA reporting stations. USGS reports MMI and JMA reports its own instrumental intensity classes. For the native BA08 operator, explicitly classifying this subduction event outside western North America active shallow crust yielded a model refusal even at zero horizontal distance. [Model eligibility receipt](../../../target/validation/adaptive-event-footprint-20261118/ogasawara-model-eligibility.json) · [USGS Atlas product](https://earthquake.usgs.gov/earthquakes/eventpage/us20002ki3/shakemap)

The private corpus directory `seismic-corpus-private/ogasawara-development-20150530` holds the replay descriptor, original provider bytes, acquisition receipts and JMA station-point GeoJSON. JMA, USGS ComCat, the EarthScope FDSN archive and networks JP, IU and II supplied the data. [Map implementation and validation](../../design/2026-11-18-native-ui-and-map-review.md#earthquake-specific-model-coverage)

The clean aggregate at `da390c4` passed 2,551 Rust tests with 39 skipped and 410 Python tests with one deselected. [Execution receipt](../../../target/validation/adaptive-event-footprint-20261118/ogasawara-ci.json)

## Native JMA station inspection

Local implementation `88daa825` adds the final JMA station bulletin to the standard historical Map. Open `ogasawara-map-session.json` from the private Ogasawara corpus and choose **View final JMA bulletin**. The native client fits the reported stations and the reviewed USGS epicentre together. Each dot carries its own JMA class. The bulletin supplies neither a continuous intensity surface nor station arrival times. The replay publishes the whole bulletin at its end, T+720 s, as a retrospective reference.

The daemon matched all 2,281 station codes, coordinates and intensities to the retained input. Seeking back removed them, and seeking forward after a new connection restored the exact set. The Windows client rendered at 1440 × 900 and 1000 × 800. Clicking Hahajima selected code 3590003 at 26.633° N, 142.183° E. Entering 3603930 selected Ninomiya at 35.300° N, 139.250° E. Both showed JMA 5 upper. [Daemon check](../../../target/validation/jma-native-layer-20261118/jma-checks.json) · [Hahajima](../../../target/validation/jma-native-layer-20261118/interactive-hahajima.png) · [Ninomiya](../../../target/validation/jma-native-layer-20261118/interactive-selected.png)

The clean Windows aggregate on `88daa825` passed 2,555 Rust tests with 39 skipped and 410 Python tests with one deselected. [Execution receipt](../../../target/validation/jma-native-layer-20261118/accepted-ci.json)
