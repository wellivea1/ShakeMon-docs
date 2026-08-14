# Earthquake Early Warning and Seismology Technical Reference Catalog

Compiled August 2026. The catalog emphasizes primary technical documentation, method papers, maintained software, operational systems, and unusually valuable historical implementations.

**Tags**

- **OPS** — operational or official system documentation
- **SW** — software or source code
- **METHOD** — algorithm or method paper
- **STD** — standard, protocol, or schema
- **DATA** — dataset, archive, or data service
- **RESEARCH** — research prototype; not operationally qualified
- **HISTORICAL** — older or archived, but architecturally useful
- **JP** — Japanese-language source
- **RESTRICTED** — access or redistribution constraints require review
- **★** — especially relevant to the proposed EEW system

Licenses, data terms, model licenses, and operational status should be checked at the exact version or commit before reuse.

---

## 1. Data standards, schemas, and interoperability

FDSN’s modern waveform stack comprises SeedLink, miniSEED 3, StationXML, and Source Identifiers. QuakeML-RT is useful for rapidly revised event solutions, while CAP is relevant at the public-alert boundary rather than as the internal scientific model.

- ★ **[FDSN Documentation Index](https://docs.fdsn.org/en/latest/)** — authoritative index for current seismological exchange standards. **STD**
- ★ **[SeedLink 4 Protocol](https://docs.fdsn.org/projects/seedlink/en/v4.0-d0/protocol.html)** — modern multiplexed real-time waveform transport, including TLS and FDSN source identifiers. **STD**
- **[SeedLink Documentation](https://docs.fdsn.org/projects/seedlink/en/latest/)** — overview and protocol documents. **STD**
- **[SeedLink Version History](https://docs.fdsn.org/projects/seedlink/en/latest/versions.html)** — differences between SeedLink generations. **STD**
- ★ **[miniSEED 3 Specification](https://docs.fdsn.org/projects/miniseed3/)** — modern waveform-record format with explicit source identity and extra headers. **STD**
- **[miniSEED 3 Background](https://docs.fdsn.org/projects/miniseed3/en/latest/background.html)** — rationale and differences from miniSEED 2. **STD**
- ★ **[FDSN StationXML](https://docs.fdsn.org/projects/stationxml/)** — station, channel, orientation, response, and epoch metadata. **STD**
- **[StationXML Overview and Recommendations](https://docs.fdsn.org/projects/stationxml/en/latest/overview.html)** — unit, response, and source-ID guidance. **STD**
- ★ **[FDSN Source Identifiers](https://docs.fdsn.org/projects/source-identifiers/en/latest/)** — canonical globally unique waveform and sensor identity. **STD**
- **[Source-Identifier Definition](https://docs.fdsn.org/projects/source-identifiers/en/latest/definition.html)** — exact SID construction and legacy NSLC mapping. **STD**
- **[FDSN Channel Codes](https://docs.fdsn.org/projects/source-identifiers/en/latest/channel-codes.html)** — band, source, subsource, orientation, and unit semantics. **STD**
- ★ **[FDSN DAS Metadata Draft](https://docs.fdsn.org/projects/das-metadata/en/draft/)** — metadata hierarchy for interrogators, acquisitions, cables, channel groups, and DAS channels. **STD**
- **[FDSN Web Services](https://www.fdsn.org/webservices/)** — station, dataselect, and event service conventions. **STD**
- ★ **[QuakeML Documents](https://quake.ethz.ch/quakeml/Documents)** — event-description schemas and real-time variant. **STD**
- **[QuakeML Overview](https://quake.ethz.ch/quakeml/)** — project home and technical background. **STD**
- ★ **[QuakeML-RT 1.2 Schemas](https://quake.ethz.ch/quakeml/Documents)** — revised event solutions for real-time processing. **STD**
- **[Common Alerting Protocol 1.2](https://docs.oasis-open.org/emergency/cap/v1.2/cs01/CAP-v1.2-cs01.html)** — public-warning interchange. **STD**
- **[IPAWS CAP Profile](https://docs.oasis-open.org/emergency/cap/v1.2/ipaws-profile/v1.0/cs01/cap-v1.2-ipaws-profile-cs01.html)** — U.S. public-alert constraints. **STD**
- **[STOMP 1.2 Specification](https://stomp.github.io/stomp-specification-1.2.html)** — messaging protocol used by EEWD and some SeisComP EEW deployments. **STD**
- **[Adaptable Seismic Data Format](https://seismic-data.org/)** — HDF5-based waveform, metadata, provenance, and auxiliary-data format. **STD**
- **[pyasdf](https://github.com/SeismicData/pyasdf)** — Python ASDF reader, writer, and processing interface. **SW**
- **[SDS Archive Convention in ObsPy](https://docs.obspy.org/packages/autogen/obspy.clients.filesystem.sds.Client.html)** — common filesystem layout for continuous waveform archives. **STD**
- **[OGC SensorThings API](https://www.ogc.org/standard/sensorthings/)** — general sensor-observation interoperability; potentially useful for non-waveform sensors. **STD**

---

## 2. Real-time acquisition, waveform transport, and operational frameworks

The strongest references here are mature systems that explicitly handle packet ordering, sequence recovery, station metadata, process isolation, health monitoring, and continuous operation—not merely waveform analysis.

- ★ **[libslink](https://github.com/EarthScope/libslink)** — maintained C SeedLink client library. **SW**
- ★ **[libmseed](https://earthscope.github.io/libmseed/)** — maintained C miniSEED 2/3 parser and writer. **SW**
- **[libmseed Source](https://github.com/EarthScope/libmseed)** — implementation, tests, and utilities. **SW**
- **[ringserver](https://github.com/EarthScope/ringserver)** — high-performance waveform ring buffer and SeedLink server. **SW**
- **[slinktool](https://github.com/EarthScope/slinktool)** — SeedLink inspection, selection, and troubleshooting utility. **SW**
- **[mseedindex](https://github.com/EarthScope/mseedindex)** — miniSEED indexing and archive-query support. **SW**
- ★ **[Earthworm Source](https://gitlab.com/seismic-software/earthworm)** — mature modular real-time seismic acquisition and processing framework. **SW**
- **[Earthworm Central Documentation](https://www.earthwormcentral.org/documentation4/)** — module and operations documentation. **OPS**
- ★ **[SeisComP Source](https://github.com/SeisComP/seiscomp)** — acquisition, messaging, automatic processing, archiving, and analyst framework. **SW**
- **[SeisComP Documentation](https://docs.gempa.de/seiscomp/current/)** — system architecture and module reference. **OPS**
- ★ **[SED-EEW SeisComP Contributions](https://github.com/SED-EEW/SED-EEW-SeisComP-contributions)** — EEW-specific envelope, finite-fault, logging, and dissemination modules. **SW**
- **[SED-EEW Documentation](https://docs.gempa.de/sed-eew/current/)** — operational module documentation. **OPS**
- **[AQMS](https://www.isti.com/products/aqms/)** — ANSS Quake Monitoring System architecture and operational deployment reference. **OPS**
- ★ **[PRESTo Overview](https://www.prestoews.org/about.php)** — integrated real-time SeedLink EEW architecture. **HISTORICAL**
- **[PRESTo Documentation](https://www.prestoews.org/documentation.php)** — acquisition, location, magnitude, configuration, and display documentation. **HISTORICAL**
- ★ **[ObsPy](https://docs.obspy.org/)** — principal Python seismological waveform and metadata toolkit. **SW**
- **[ObsPy SeedLink Client](https://docs.obspy.org/packages/autogen/obspy.clients.seedlink.easyseedlink.EasySeedLinkClient.connect.html)** — convenient research-grade SeedLink interface. **SW**
- **[ObsPy Real-Time Module](https://docs.obspy.org/packages/obspy.realtime.html)** — incremental real-time waveform processing. **SW**
- **[ObsPy FDSN Client](https://docs.obspy.org/packages/obspy.clients.fdsn.html)** — station, event, and waveform web-service access. **SW**
- **[USGS Swarm](https://github.com/usgs/swarm)** — real-time waveform, spectrogram, map, and helicorder monitoring. **SW**
- **[USGS Swarm Documentation](https://www.usgs.gov/software/swarm)** — official software page. **OPS**
- **[GISMO](https://geoscience-community-codes.github.io/GISMO/)** — MATLAB seismic data access and analysis framework. **SW**
- **[SEISAN](https://www.geo.uib.no/seismo/SOFTWARE/SEISAN/)** — comprehensive earthquake analysis and cataloging system. **SW**
- **[SAC](https://ds.iris.edu/ds/nodes/dmc/forms/sac/)** — established seismic waveform-analysis environment. **SW**
- **[Pyrocko](https://pyrocko.org/docs/current/)** — Python seismology framework spanning waveforms, travel times, sources, and Green’s functions. **SW**
- **[Seismic Handler](https://www.seismic-handler.org/)** — interactive seismic processing environment. **SW**
- **[SeisGram2K](http://alomax.free.fr/seisgram/SeisGram2K.html)** — waveform visualization and analysis. **SW**
- **[PQLX](https://www.iris.edu/hq/programs/epo/pqlx)** — waveform quality and PSD/PDF analysis. **SW**

---

## 3. Complete EEW systems and operational architectures

ShakeAlert, JMA, PRESTo, SED-EEW, EEWD, and GlobalQuake expose substantially different design tradeoffs. ShakeAlert and JMA are the strongest operational references; GlobalQuake and PRESTo are useful primarily for implementation and UI concepts.

- ★ **[ShakeAlert Technical Papers](https://www.shakealert.org/research/technical-papers/)** — central bibliography for ShakeAlert algorithms and evaluations. **OPS**
- ★ **[ShakeAlert Technical Implementation Plan](https://www.usgs.gov/media/files/revised-technical-implementation-plan-shakealert-system)** — network, algorithms, architecture, distribution, and rollout. **OPS**
- **[ShakeAlert Technical-Partner Resources](https://www.shakealert.org/technical-partner-resources/)** — message, delivery, testing, and partner documentation. **OPS**
- **[ShakeAlert Version 3 Performance](https://www.usgs.gov/publications/shakealertr-version-3-expected-performance-large-earthquakes)** — current large-event algorithm design. **METHOD**
- ★ **[ShakeAlert Performance, 2019–2023](https://www.usgs.gov/publications/status-and-performance-shakealertr-earthquake-early-warning-system-2019-2023)** — operational errors, network-edge problems, and alert outcomes. **METHOD**
- ★ **[JMA EEW Mechanism](https://www.jma.go.jp/jma/kishou/know/jishin/eew/shikumi/shikumi.html)** — source-based methods, PLUM, warning flow, and operational policy. **OPS JP**
- **[JMA Detailed Issuance Rules](https://www.jma.go.jp/jma/kishou/know/jishin/eew/shikumi/shousai.html)** — forecast and warning criteria. **OPS JP**
- **[JMA English EEW Overview](https://www.jma.go.jp/jma/en/Activities/eew3.html)** — concise official English explanation. **OPS**
- ★ **[JMA IPF Introduction](https://www.jma.go.jp/jma/press/1612/13a/EEW_kaizen_201612.html)** — integrated particle-filter source estimation. **OPS JP**
- ★ **[JMA PLUM Introduction](https://www.jma.go.jp/jma/press/1803/08c/EEW_kaizen_201803.html)** — source-free local shaking prediction. **OPS JP**
- ★ **[JMA 2023 Source-Method Consolidation](https://www.jma.go.jp/jma/press/2308/29a/EEW_kaizen_202308.html)** — mitigation of duplicate and inconsistent source hypotheses. **OPS JP**
- ★ **[SED-EEW Framework](https://docs.gempa.de/sed-eew/current/)** — European modular EEW environment. **OPS**
- **[Virtual Seismologist Module](https://docs.gempa.de/sed-eew/current/apps/scvsmag.html)** — Bayesian source and magnitude track. **OPS**
- **[FinDer SeisComP Module](https://docs.gempa.de/sed-eew/current/apps/scfinder.html)** — finite-rupture estimator integration. **OPS**
- **[Envelope Module](https://docs.gempa.de/sed-eew/current/apps/sceewenv.html)** — real-time ground-motion envelopes. **OPS**
- **[EEW Logging Module](https://docs.gempa.de/sed-eew/current/apps/sceewlog.html)** — message and performance logging. **OPS**
- ★ **[EEWD Source](https://github.com/SED-EEW/EEWD)** — open EEW map, replay, scenario, and ground-motion client. **SW**
- **[EEWD Technical Description](https://www.seismo.ethz.ch/en/home/bssed-imagewithtext/Earthquake-Early-Warning-Display-EEWD-Earthquake-early-warning-display-EEWD/)** — operational role and supported methods. **OPS**
- ★ **[GlobalQuake Archived Source](https://github.com/xspanger3770/GlobalQuake)** — complete public-waveform-to-alert experimental system. **SW HISTORICAL**
- **[GlobalQuake Documentation](https://globalquake.net/guide/start/introduction)** — current proprietary project behavior and limitations. **OPS**
- ★ **[OpenEEW](https://github.com/openeew/openeew)** — open low-cost sensor, cloud, detection, and alert ecosystem. **SW**
- **[OpenEEW Data on AWS](https://registry.opendata.aws/grillo-openeew/)** — community accelerometer data. **DATA**
- **[SeismoCloud](https://www.seismocloud.com/)** — distributed low-cost accelerometer network. **OPS**
- **[Swiss SED EEW Overview](https://www.seismo.ethz.ch/en/home/bssed-imagewithtext/Earthquake-Early-Warning-00003/)** — Swiss and European EEW research and deployment. **OPS**
- **[PRESTo](https://www.prestoews.org/)** — integrated network EEW implementation. **SW HISTORICAL**
- **[MyShake](https://myshake.berkeley.edu/)** — smartphone detection, alert delivery, and crowdsourced observations. **OPS**
- ★ **[MyShake Network Detection and Simulation](https://arxiv.org/abs/1909.08136)** — modified spatiotemporal DBSCAN for smartphone triggers. **METHOD**
- **[Android Earthquake Alerts](https://crisisresponse.google/android-alerts/)** — smartphone accelerometer network and alert platform. **OPS**
- **[Taiwan P-Alert / ShakingAlarm Paper](https://doi.org/10.1785/0120170105)** — low-cost on-site and regional alerting. **METHOD**
- **[Taiwan EEW Overview](https://www.fujipress.jp/jdr/dr/dsstr000400040530/)** — historical system architecture and progress. **METHOD**
- **[Mexico CENAPRED Alert-System Explanation](https://www.gob.mx/cenapred/articulos/conocemas-como-funciona-la-alerta-sismica)** — SASMEX operating concept. **OPS ES**
- **[Mexican National Seismological Service Alert Note](https://www.ssn.unam.mx/avisos/alerta-sismica/)** — distinction between seismic reporting and warning. **OPS ES**
- **[JQuake](https://jquake.net/en/)** — Japanese earthquake and EEW visualization client. **SW**
- **[EEWDisplay Technical Resources](https://www.shakealert.org/technical-partner-resources/eewdisplay/)** — ShakeAlert demonstration display. **OPS**

---

## 4. Station-level detection, signal discrimination, and phase picking

A production EEW system should benchmark transparent classical detectors and modern learned pickers on continuous causal data. Event-window benchmark accuracy alone is inadequate.

- ★ **[ObsPy Trigger Tutorial](https://docs.obspy.org/tutorial/code_snippets/trigger_tutorial.html)** — STA/LTA and related classical triggers. **SW**
- **[Baer–Kradolfer Picker](https://doi.org/10.1785/BSSA0770041437)** — classic automatic P-arrival picker. **METHOD**
- **[FilterPicker](https://pypi.org/project/filterpicker/)** — multi-band characteristic-function picker. **SW**
- **[USGS P_PHASE_PICKER](https://www.usgs.gov/publications/automatic-p-phase-arrival-time-picker)** — classic USGS automatic P picker. **METHOD**
- **[PhasePApy](https://github.com/austinholland/PhasePApy)** — robust Python phase-picking package. **SW**
- ★ **[SeisBench](https://github.com/seisbench/seisbench)** — common datasets, models, training, and benchmarking APIs. **SW**
- **[SeisBench Documentation](https://seisbench.readthedocs.io/)** — model deployment, retraining, datasets, and DAS workflows. **SW**
- ★ **[PhaseNet Source](https://github.com/AI4EPS/PhaseNet)** — sample-wise P, S, and noise probabilities. **SW**
- ★ **[PhaseNet Paper](https://arxiv.org/abs/1803.03211)** — foundational deep phase picker. **METHOD**
- ★ **[EQTransformer](https://github.com/smousavi05/EQTransformer)** — joint event detection and P/S picking. **SW**
- **[Generalized Phase Detection](https://github.com/interseismic/generalized-phase-detection)** — CNN earthquake/noise and phase classification. **SW**
- **[GPD Paper](https://doi.org/10.1785/0120180080)** — generalized phase-detection method. **METHOD**
- **[EQNet](https://github.com/AI4EPS/EQNet)** — multi-task earthquake detection and phase picking. **SW**
- **[CRED](https://github.com/smousavi05/CRED)** — recurrent event detector for continuous seismic data. **SW**
- **[DeepDenoiser](https://github.com/wayneweiqiang/DeepDenoiser)** — learned seismic denoising. **SW**
- **[WaveDecompNet](https://github.com/yinjiuxun/WaveDecompNet)** — waveform decomposition and denoising. **SW**
- ★ **[Reliable Real-Time Signal/Noise Discrimination](https://arxiv.org/abs/1901.03467)** — explicit EEW nuisance-signal classification study. **METHOD**
- **[E3WS](https://doi.org/10.1029/2023JB026575)** — end-to-end earthquake early-warning waveform model. **METHOD RESEARCH**
- **[CREIME](https://arxiv.org/abs/2204.02924)** — continuous real-time earthquake detection and magnitude estimation. **METHOD RESEARCH**
- **[CREIME Journal Paper](https://doi.org/10.1029/2022JB024595)** — peer-reviewed method description. **METHOD**
- **[SeisLM](https://arxiv.org/abs/2410.15765)** — pretrained seismic waveform language model. **METHOD RESEARCH**
- **[SeisLM Source](https://github.com/liutianlin0121/seisLM)** — training and evaluation code. **SW**
- **[SENSE](https://arxiv.org/abs/2412.18099)** — neural earthquake signal processing and event representation. **METHOD RESEARCH**
- **[PhaseNet-DAS](https://arxiv.org/abs/2302.08747)** — phase picking adapted to distributed acoustic sensing. **METHOD**
- **[DKPN Example in SeisBench](https://github.com/seisbench/seisbench/tree/main/examples)** — domain-knowledge phase-picking network workflows. **SW**
- **[Picker Benchmark Paper](https://doi.org/10.1029/2021JB023499)** — quantitative comparison of deep-learning seismic pickers. **METHOD**
- **[QuakeMigrate](https://github.com/QuakeMigrate/QuakeMigrate)** — waveform migration-based detection and location, useful when individual picks are weak. **SW**
- **[BackTrackBB](https://github.com/BackTrackBB/backtrackbb)** — back-projection and waveform-coherence event detection. **SW**
- **[Raspberry Shake rsudp](https://raspishake.github.io/rsudp/)** — simple edge detection and notification reference; not safety-qualified. **SW**

---

## 5. Phase association and concurrent-event tracking

Association should preserve multiple plausible hypotheses and explicitly support event birth, split, merge, supersession, and cancellation. PyOcto, GaMMA, GLASS3, Qseek, and QuakeMigrate represent substantially different approaches.

- ★ **[PyOcto Source](https://github.com/yetinam/pyocto)** — high-throughput four-dimensional space-time associator. **SW**
- ★ **[PyOcto Paper](https://seismica.library.mcgill.ca/article/view/1130)** — algorithm and performance comparison with GaMMA and REAL. **METHOD**
- ★ **[GaMMA Source](https://github.com/AI4EPS/GaMMA)** — Bayesian Gaussian-mixture phase association using time and amplitude. **SW**
- ★ **[GaMMA Paper](https://doi.org/10.1029/2021JB023249)** — probabilistic association method. **METHOD**
- ★ **[REAL](https://github.com/Dal-mzhang/REAL)** — rapid association and location using travel-time constraints. **SW**
- ★ **[PhaseLink](https://github.com/interseismic/PhaseLink)** — recurrent neural-network phase association. **SW**
- **[PhaseLink Paper](https://arxiv.org/abs/1809.02880)** — sequence-based association architecture. **METHOD**
- ★ **[NEIC GLASS3](https://www.usgs.gov/software/neic-glass3)** — continuous multi-scale Bayesian event nucleation and association. **SW**
- **[GLASS3 Technical Documentation](https://usgs.github.io/neic-glass3/html/index.html)** — graph architecture, travel-time grids, and hypothesis processing. **OPS**
- ★ **[Qseek](https://pyrocko.github.io/qseek/)** — migration, neural picks, octree search, and station corrections. **SW**
- **[Qseek Source](https://github.com/pyrocko/qseek)** — implementation and examples. **SW**
- ★ **[QuakeFlow](https://github.com/AI4EPS/QuakeFlow)** — scalable picker, association, and catalog workflow. **SW**
- **[QuakeFlow Documentation](https://ai4eps.github.io/QuakeFlow/)** — processing architecture and deployment examples. **SW**
- **[GENIE](https://arxiv.org/abs/2209.07086)** — graph-neural-network phase association and event detection. **METHOD RESEARCH**
- **[Neuma](https://arxiv.org/abs/2301.02597)** — neural multi-event association. **METHOD RESEARCH**
- **[QuakeMigrate](https://github.com/QuakeMigrate/QuakeMigrate)** — continuous migration and coalescence detection. **SW**
- **[SeisComP scautoloc](https://docs.gempa.de/seiscomp/current/apps/scautoloc.html)** — operational automatic association and location. **OPS**
- **[gempa scanloc](https://docs.gempa.de/scanloc/current/)** — advanced association and location reference. **OPS**
- ★ **[MyShake Network Detection](https://arxiv.org/abs/1909.08136)** — spatial-temporal clustering of crowdsourced phone triggers. **METHOD**
- **[Earthworm binder_ew Architecture](https://www.earthwormcentral.org/documentation4/ovr/binder_ew_ovr.html)** — established rule-based real-time association. **OPS HISTORICAL**

---

## 6. Hypocenter location, travel times, and uncertainty

Fast EEW location generally needs precomputed regional travel times and a robust low-latency search; probabilistic and 3-D locators remain valuable as refinement and benchmark systems.

- ★ **[NonLinLoc](https://github.com/ut-beg-texnet/NonLinLoc)** — probabilistic nonlinear location in 1-D and 3-D models. **SW**
- ★ **[HYPOINVERSE](https://www.usgs.gov/software/hypoinverse-earthquake-location)** — established regional earthquake locator. **SW**
- **[HYPOINVERSE User Guide](https://www.usgs.gov/publications/users-guide-hypoinverse-2000-a-fortran-program-solve-earthquake-locations-and)** — detailed method and configuration reference. **METHOD**
- ★ **[hypoDD](https://pubs.usgs.gov/of/2001/0113/)** — double-difference earthquake relocation. **SW**
- **[GrowClust](https://github.com/dttrugman/GrowClust)** — hierarchical relative relocation. **SW**
- ★ **[ADLoc](https://github.com/AI4EPS/ADLoc)** — automatic differentiable earthquake location. **SW**
- ★ **[TauP Toolkit](https://github.com/crotwell/TauP)** — IASPEI travel-time calculation and phase handling. **SW**
- **[TauP Documentation](https://www.seis.sc.edu/taup/)** — model and command reference. **SW**
- **[ObsPy TauP](https://docs.obspy.org/packages/obspy.taup.html)** — Python travel-time interface. **SW**
- **[EarthScope Travel-Time Service](https://service.iris.edu/irisws/traveltime/1/)** — remote TauP-style travel-time calculations. **DATA**
- **[Pyrocko Cake](https://pyrocko.org/docs/current/library/reference/pyrocko.cake.html)** — layered-model ray tracing and travel times. **SW**
- **[Qseek](https://pyrocko.github.io/qseek/)** — octree migration locator and station corrections. **SW**
- **[QuakeMigrate](https://github.com/QuakeMigrate/QuakeMigrate)** — migration-based event location. **SW**
- **[SYNDEPTH](https://www.usgs.gov/software/synthetic-depth-phase-modeling-syndepth)** — synthetic depth-phase modeling. **SW**
- **[ISC Location Procedures](https://www.isc.ac.uk/iscbulletin/iscloc/)** — global catalog location methodology. **METHOD**
- **[SeisComP locator documentation](https://docs.gempa.de/seiscomp/current/base/concepts/locators.html)** — locator interfaces and operational integration. **OPS**
- **[LOCSAT in SeisComP](https://docs.gempa.de/seiscomp/current/apps/locsat.html)** — travel-time-table locator reference. **OPS**
- **[iLoc Documentation](https://www.isc.ac.uk/iscbulletin/iscloc/)** — probabilistic global location concepts. **METHOD**
- **[USGS Slab2](https://www.usgs.gov/data/slab2-comprehensive-subduction-zone-geometry-model)** — subduction-interface geometry for source constraints. **DATA**

---

## 7. Magnitude, source parameters, moment tensors, and finite rupture

Point-source P-wave methods are useful early but can saturate during large earthquakes. FinDer, GNSS, W-phase, moment tensors, and finite-fault methods address different portions of that failure regime.

- ★ **[Allen and Kanamori 2003](https://pubmed.ncbi.nlm.nih.gov/12730599/)** — early P-wave frequency-content EEW magnitude method. **METHOD**
- ★ **[ElarmS Method](https://doi.org/10.1029/2006JB004830)** — network EEW source estimation. **METHOD**
- **[ElarmS Statewide Performance](https://doi.org/10.1029/2008GL036766)** — regional deployment evaluation. **METHOD**
- **[Global Peak-Displacement Relation](https://doi.org/10.1002/2013GL058580)** — \(P_d\)-based rapid magnitude scaling. **METHOD**
- ★ **[Virtual Seismologist Introduction](https://docs.gempa.de/sed-eew/current/base/intro-vs.html)** — Bayesian magnitude and source framework. **METHOD**
- **[scvsmag](https://docs.gempa.de/sed-eew/current/apps/scvsmag.html)** — SeisComP implementation. **SW**
- ★ **[FinDer Original Paper](https://doi.org/10.1111/j.1365-246X.2012.05657.x)** — finite-rupture detection from spatial strong-motion patterns. **METHOD**
- ★ **[FinDer Documentation](https://docs.gempa.de/sed-eew/current/base/intro-finder.html)** — finite-line-source method and operational limitations. **METHOD**
- **[scfinder](https://docs.gempa.de/sed-eew/current/apps/scfinder.html)** — SeisComP FinDer interface. **SW**
- ★ **[TEAM Source](https://github.com/yetinam/TEAM)** — transformer model for PGA, magnitude, and location over time. **SW RESEARCH**
- **[TEAM Paper](https://doi.org/10.1093/gji/ggaa609)** — transformer earthquake alerting model. **METHOD**
- **[TEAM-LM Paper](https://doi.org/10.1093/gji/ggab139)** — real-time magnitude and location estimation. **METHOD**
- **[CREIME](https://doi.org/10.1029/2022JB024595)** — continuous detection and magnitude estimation. **METHOD**
- ★ **[SourceSpec](https://sourcespec.seismicsource.org/)** — spectral source parameters, magnitude, stress drop, and uncertainty. **SW**
- **[SourceSpec Source](https://github.com/SeismicSource/sourcespec)** — implementation and tests. **SW**
- ★ **[GRiD MT](https://wwweic.eri.u-tokyo.ac.jp/GRiD_MT/)** — rapid grid-search moment-tensor system from Japan. **OPS JP**
- **[GRiD MT Paper](https://doi.org/10.1016/j.pepi.2008.02.014)** — method description. **METHOD**
- ★ **[W-Phase Method](https://wphase.unistra.fr/method.html)** — robust rapid long-period moment tensor for large earthquakes. **METHOD**
- **[WISP](https://pubs.usgs.gov/publication/70274079)** — W-phase and finite-source rapid characterization. **METHOD**
- ★ **[MTtime](https://github.com/LLNL/mttime)** — time-domain moment tensor inversion. **SW**
- **[MTfit](https://djpugh.github.io/MTfit/)** — Bayesian moment tensor inversion. **SW**
- ★ **[Grond](https://pyrocko.org/grond/)** — probabilistic source inversion and uncertainty. **SW**
- **[Chimer](https://github.com/pyrocko/chimer)** — rapid source and waveform inversion experiments. **SW**
- ★ **[MudPy](https://github.com/UO-Geophysics/MudPy)** — kinematic rupture modeling, tsunami and ground-motion simulation. **SW**
- ★ **[FaultMod](https://www.usgs.gov/software/faultmod)** — flexible 3-D spontaneous dynamic-rupture finite-element software. **SW**
- ★ **[USGS Finite-Fault Products](https://earthquake.usgs.gov/data/finitefault/)** — rapid finite-fault solutions and data products. **DATA**
- **[SCARDEC](http://scardec.projects.sismo.ipgp.fr/)** — global source-time functions and source parameters. **DATA**
- **[Global CMT](https://www.globalcmt.org/)** — global centroid moment tensor catalog. **DATA**
- **[SeisComP scmag](https://docs.gempa.de/seiscomp/current/apps/scmag.html)** — operational magnitude aggregation and processing. **OPS**
- **[SeisComP scamp](https://docs.gempa.de/seiscomp/current/apps/scamp.html)** — amplitude measurement for magnitude pipelines. **OPS**

---

## 8. Ground-motion prediction, intensity, site response, and source-free wavefields

Ground-motion prediction must be evaluated independently from source accuracy. PLUM-like observed-motion propagation, GMPE ensembles, site response, and numerical wavefield assimilation fail differently and should remain separable.

- ★ **[USGS ShakeMap](https://earthquake.usgs.gov/data/shakemap/)** — operational fusion of observations, GMPEs, site response, PGA, PGV, SA, and MMI. **OPS**
- ★ **[ShakeMap Source](https://code.usgs.gov/ghsc/esi/shakemap)** — implementation and configuration. **SW**
- **[ShakeMap Manual](https://www.usgs.gov/publications/shakemap-manual-technical-manual-users-guide-and-software-guide)** — technical and user guide. **METHOD**
- ★ **[gmprocess Documentation](https://ghsc.code-pages.usgs.gov/esi/groundmotion-processing/)** — standardized strong-motion processing. **SW**
- **[gmprocess Source](https://code.usgs.gov/ghsc/esi/groundmotion-processing)** — maintained USGS processing code. **SW**
- **[gmprocess Paper](https://doi.org/10.1785/0220240021)** — processing design and validation. **METHOD**
- ★ **[OpenQuake Engine](https://github.com/gem/oq-engine)** — hazard, ground-motion, and risk framework. **SW**
- **[OpenQuake hazardlib](https://docs.openquake.org/oq-engine/3.25/manual/api-reference/hazardlib.html)** — extensive GMPE and rupture-model library. **SW**
- **[GMPE Strong-Motion Toolkit](https://github.com/GEMScienceTools/gmpe-smtk)** — GMPE testing, residuals, and comparison. **SW**
- ★ **[OpenSHA](https://opensha.org/)** — open rupture, ground-motion, hazard, and engineering-response framework. **SW**
- **[pyGMM](https://pypi.org/project/pyGMM/)** — Python ground-motion model implementations. **SW**
- ★ **[USGS Vs30 Data](https://earthquake.usgs.gov/data/vs30/)** — site-condition models. **DATA**
- **[USGS Global Vs30 Mosaic](https://www.usgs.gov/data/us-geological-survey-global-vs30-mosaic)** — global site-condition dataset. **DATA**
- ★ **[SCEC UCVM](https://southern.scec.org/software/UCVM)** — unified crustal and velocity-model access. **SW**
- ★ **[SCEC Broadband Platform](https://southern.scec.org/software/bbp)** — scenario ground-motion simulation and validation. **SW**
- ★ **[J-SHIS](https://www.j-shis.bosai.go.jp/en/)** — Japanese subsurface, hazard, and site information. **DATA**
- **[K-NET Site-Condition Database Paper](https://doi.org/10.1177/8755293020988028)** — Japanese strong-motion site characterization. **DATA**
- ★ **[JMA PLUM Technical Page](https://www.data.jma.go.jp/eew/data/nc/plum/index.html)** — source-free local shaking prediction. **OPS JP**
- **[PLUM in Southern California](https://www.usgs.gov/publications/event-detection-performance-plum-earthquake-early-warning-algorithm-southern)** — regional evaluation. **METHOD**
- **[PLUM During Ridgecrest](https://pubs.usgs.gov/publication/70237093)** — performance during a complex sequence. **METHOD**
- ★ **[Real-Time JMA Intensity Approximation](https://www.jstage.jst.go.jp/article/zisin/65/3/65_223/_article/)** — causal time-domain approximation to instrumental intensity. **METHOD JP**
- **[Earlier Real-Time Intensity Method](https://doi.org/10.4294/zisin.60.243)** — low-delay intensity processing. **METHOD JP**
- **[Running-RMS Intensity](https://www.jstage.jst.go.jp/article/jscejseee/68/3/68_673/_article/-char/en)** — alternative causal shaking indicator. **METHOD**
- ★ **[Huygens-Style Local Attenuation Method](https://doi.org/10.1029/2019JB017862)** — local wavefield propagation without complete source characterization. **METHOD**
- ★ **[GRAPES.jl](https://www.usgs.gov/software/grapesjl-graph-prediction-earthquake-shaking-julia-version-100)** — graph-based earthquake shaking prediction. **SW**
- **[OpenAmp](https://doi.org/10.1002/esp4.70054)** — open amplification and site-response resource. **METHOD**
- ★ **[JMA Long-Period Ground-Motion Classes](https://www.jma.go.jp/jma/kishou/know/jishin/ltpgm_explain/about_level.html)** — operational long-period-motion scale. **OPS JP**
- **[JMA Long-Period EEW Criteria](https://www.jma.go.jp/jma/kishou/know/jishin/eew/lpgm_start/lpgm_start.html)** — integration into EEW warnings. **OPS JP**
- **[JMA Long-Period Observation Explanation](https://www.jma.go.jp/jma/kishou/know/jishin/ltpgm_explain/kaisetsu.html)** — processing and interpretation. **OPS JP**
- ★ **[Numerical Shake Prediction](https://gbank.gsj.jp/geolis/geolis_link/201500604/en)** — real-time wavefield simulation concept. **METHOD**
- **[Long-Period Wavefield Data Assimilation](https://doi.org/10.1029/2018GL081163)** — data-assimilative shaking prediction. **METHOD**
- **[3-D Wavefield Data Assimilation](https://doi.org/10.1029/2019JB019047)** — numerical assimilation and forecasting. **METHOD**
- **[NIED Long-Period Prediction Method](https://www.bosai.go.jp/info/press/2022/20230201.html)** — method used for Japanese operational products. **OPS JP**
- **[PEER Ground-Motion Databases](https://peer.berkeley.edu/research/data-sciences/databases)** — NGA and strong-motion datasets. **DATA**

---

## 9. Real-time GNSS and geodetic EEW

GNSS provides unsaturated displacement information for large ruptures, but its useful latency includes waveform accumulation, solution availability, and geodetic processing—not just the inversion runtime.

- ★ **[G-FAST Source](https://github.com/pnsn/GFAST)** — geodetic first-approximation of size and timing. **SW RESEARCH**
- ★ **[G-larmS Value for EEW](https://doi.org/10.1029/2018JB016935)** — real-time GNSS finite-fault and shaking improvement. **METHOD**
- **[Napa G-larmS Demonstration](https://doi.org/10.1002/2014GL061923)** — rapid geodetic source characterization. **METHOD**
- ★ **[USGS Geodetic ShakeAlert Component](https://www.usgs.gov/publications/development-a-geodetic-component-us-west-coast-earthquake-early-warning-system)** — operational integration design. **METHOD**
- **[Value of Real-Time GNSS for EEW](https://doi.org/10.1002/2017GL074502)** — magnitude and alert-value assessment. **METHOD**
- ★ **[BEFORES 3-D Slip Evaluation](https://www.usgs.gov/publications/potential-impact-three-dimensional-distributed-slip-models-derived-real-time-gnss-data)** — current distributed-slip reference. **METHOD**
- ★ **[JPL GREAT Alert](https://gdgps.jpl.nasa.gov/products/great-alert.html)** — real-time global GNSS earthquake analysis. **OPS**
- **[ShakeAlert GNSS Integration Release](https://www.usgs.gov/news/state-news-release/real-time-satellite-data-improves-earthquake-early-warning-system-united)** — operational context. **OPS**
- **[EarthScope GNSS Data](https://www.earthscope.org/data/gnss/)** — high-rate and geodetic data access. **DATA**
- **[RTKLIB](https://github.com/tomojitakasu/RTKLIB)** — open real-time GNSS positioning toolkit. **SW**
- **[UNAVCO GPS/GNSS Archive](https://www.unavco.org/data/gps-gnss/gps-gnss.html)** — geodetic observations and products. **DATA**
- **[IGS Real-Time Service](https://igs.org/rts/)** — real-time orbit, clock, and correction products. **DATA**

---

## 10. Japanese operational and railway-specific methods

This section intentionally repeats several links because Japanese operational and railway methods are often omitted from English-language EEW surveys. JMA’s IPF/PLUM architecture and RTRI’s C-Δ, local P-wave action, ocean-bottom thresholds, and DAS methods are particularly valuable.

### JMA and Meteorological Research Institute

- ★ **[緊急地震速報の仕組み — JMA EEW Mechanism](https://www.jma.go.jp/jma/kishou/know/jishin/eew/shikumi/shikumi.html)** — source-based and PLUM processing. **OPS JP**
- ★ **[IPF法導入](https://www.jma.go.jp/jma/press/1612/13a/EEW_kaizen_201612.html)** — integrated particle-filter source estimation. **OPS JP**
- ★ **[PLUM法導入](https://www.jma.go.jp/jma/press/1803/08c/EEW_kaizen_201803.html)** — propagation of observed shaking. **OPS JP**
- ★ **[2023年震源推定手法統合](https://www.jma.go.jp/jma/press/2308/29a/EEW_kaizen_202308.html)** — unified event identity and duplicate prevention. **OPS JP**
- **[PLUM法技術解説](https://www.data.jma.go.jp/eew/data/nc/plum/index.html)** — method detail. **OPS JP**
- **[JMA EEW Technical Materials Index](https://www.jma.go.jp/jma/kishou/know/jishin/eew/shiryo/shiryo.html)** — papers, reports, and committee material. **OPS JP**
- **[Meteorological Research Institute Seismology Division](https://www.mri-jma.go.jp/Dep/sei/sei_3.html)** — current research themes. **RESEARCH JP**
- **[MRI Seismology Results Index](https://www.mri-jma.go.jp/Dep/sei/list_index.html)** — technical papers and project outputs. **RESEARCH JP**
- **[JMA Numerical Shake-Prediction Overview](https://www.jma.go.jp/jma/kishou/books/hakusho/2019/index4.html)** — operational-development background. **OPS JP**
- ★ **[Real-Time Seismic-Intensity Filter](https://www.jstage.jst.go.jp/article/zisin/65/3/65_223/_article/)** — causal instrumental-intensity approximation. **METHOD JP**
- ★ **[Long-Period Ground-Motion EEW](https://www.jma.go.jp/jma/kishou/know/jishin/eew/lpgm_start/lpgm_start.html)** — warning criteria for long-period shaking. **OPS JP**
- **[Long-Period Ground-Motion History](https://www.data.jma.go.jp/eew/data/ltpgm_explain/rireki.html)** — product revisions and events. **OPS JP**

### RTRI railway EEW and infrastructure protection

- ★ **[C-Δ法](https://www.rtri.or.jp/rd/division/rd61/rd6110/rd61100114.html)** — single-station distance, direction, and magnitude estimation from initial P waves. **METHOD JP**
- ★ **[初期P波による早期運転制御](https://www.rtri.or.jp/rd/division/rd61/rd6110/rd61100115.html)** — site-calibrated P-to-S amplitude prediction for sub-second local action. **METHOD JP**
- ★ **[機械学習を用いた地震警報用地震計](https://www.rtri.or.jp/rd/division/rd61/rd6110/rd61100116.html)** — RNN noise discrimination and CNN source estimation. **METHOD JP**
- ★ **[気象庁情報・PLUM法の鉄道利用](https://www.rtri.or.jp/rd/division/rd61/rd6110/rd61100117.html)** — railway integration of JMA and PLUM information. **OPS JP**
- ★ **[海底地震計単独閾値法](https://www.rtri.or.jp/rd/division/rd61/rd6110/rd61100118.html)** — offshore threshold method with quality safeguards. **METHOD JP**
- ★ **[Multiple-OBS Threshold Method](https://www.rtri.or.jp/eng/rd/seika/2023/01-01.html)** — multi-station offshore thresholding for large events. **METHOD**
- ★ **[DISER](https://www.rtri.or.jp/rd/division/rd61/rd6110/rd61100120.html)** — corridor shaking, structural impact, and inspection prioritization. **OPS JP**
- ★ **[DASによる即時震源推定](https://www.rtri.or.jp/rd/division/rd61/rd6110/rd61100122.html)** — correlated line-array maximum-likelihood source estimation. **METHOD JP**
- ★ **[DASによる沿線地震動分布](https://www.rtri.or.jp/rd/division/rd61/rd6110/rd61100123.html)** — railway-corridor shaking mapping. **METHOD JP**
- **[Optical-Fiber Seismic Monitoring Result](https://www.rtri.or.jp/rd/seika/2023/5-30.html)** — implementation and field-testing summary. **METHOD JP**
- **[RTRI Earthquake Disaster Prevention Laboratory](https://www.rtri.or.jp/rd/division/rd61/rd6110/)** — research index. **RESEARCH JP**
- **[Advanced Railway Seismograph](https://www.rtri.or.jp/eng/rd/seika/2015/01_01.html)** — English description of railway warning instruments. **METHOD**

### Japanese networks, data, and models

- ★ **[MOWLAS](https://www.mowlas.bosai.go.jp/mowlas/)** — integrated Japanese land and ocean observation network. **OPS JP**
- **[MOWLAS Network Components](https://www.mowlas.bosai.go.jp/network/)** — Hi-net, F-net, K-NET, KiK-net, S-net, and DONET. **OPS JP**
- ★ **[K-NET and KiK-net](https://www.kyoshin.bosai.go.jp/en/)** — Japanese strong-motion data. **DATA RESTRICTED**
- **[Hi-net](https://www.hinet.bosai.go.jp/?LANG=en)** — high-sensitivity borehole network. **DATA**
- **[F-net](https://www.fnet.bosai.go.jp/top.php?LANG=en)** — broadband and moment-tensor network. **DATA**
- ★ **[J-SHIS](https://www.j-shis.bosai.go.jp/en/)** — subsurface and hazard data. **DATA**
- ★ **[GRiD MT](https://wwweic.eri.u-tokyo.ac.jp/GRiD_MT/)** — rapid moment tensors. **OPS JP**
- ★ **[OpenSWPC Japanese Documentation](https://openswpc.github.io/ja/)** — Japanese finite-difference wave-propagation code. **SW JP**

---

## 11. Ocean-bottom sensing, offshore networks, and cable dependencies

Ocean-bottom instruments require dedicated treatment of orientation, housing, sediment coupling, pressure cross-sensitivity, water-column effects, and shared cable infrastructure. Japan’s S-net, DONET, and N-net are the strongest operational references.

- ★ **[MOWLAS Offshore Networks](https://www.mowlas.bosai.go.jp/network/)** — S-net and DONET integration. **OPS JP**
- ★ **[N-net Offshore Data Release](https://www.bosai.go.jp/info/press/2025/20251001.html)** — NIED data availability and system context. **OPS JP**
- ★ **[JMA N-net Offshore Integration, 2025](https://www.jma.go.jp/jma/press/2510/08b/20251008_N-net.html)** — offshore stations added to EEW. **OPS JP**
- ★ **[JMA N-net Coastal Integration, 2026](https://www.jma.go.jp/jma/press/2603/06b/20260306_N-net.html)** — coastal stations and revised offshore velocity model. **OPS JP**
- **[N-net Completion](https://www.bosai.go.jp/info/press/2025/20250603.html)** — deployment status. **OPS JP**
- **[N-net Shinkansen Integration](https://www.bosai.go.jp/info/press/2025/20260318.html)** — railway use of offshore information. **OPS JP**
- **[NIED Seafloor Portal](https://www.seafloor.bosai.go.jp/)** — S-net and DONET technical/data portal. **DATA JP**
- ★ **[OBStools](https://github.com/paudetseis/OBStools)** — ocean-bottom seismometer compliance, tilt, and orientation processing. **SW**
- **[OrientPy](https://github.com/nfsi-canada/OrientPy)** — horizontal-component orientation estimation. **SW**
- **[obsinfo](https://github.com/ProjectIDA/obsinfo)** — structured OBS instrumentation metadata. **SW**
- **[Ocean Networks Canada](https://data.oceannetworks.ca/)** — cabled ocean observatory data and instrumentation. **DATA**
- **[Ocean Observatories Initiative](https://oceanobservatories.org/)** — ocean-bottom seismic and pressure observations. **DATA**
- ★ **[RTRI Ocean-Bottom Threshold Method](https://www.rtri.or.jp/rd/division/rd61/rd6110/rd61100118.html)** — quality-controlled single-OBS protective action. **METHOD JP**
- ★ **[RTRI Multiple-OBS Method](https://www.rtri.or.jp/eng/rd/seika/2023/01-01.html)** — spatial corroboration of offshore thresholds. **METHOD**
- ★ **[SMART Cable Recommendation G.9730.1](https://www.itu.int/rec/T-REC-G.9730.1-202408-I/en)** — dedicated SMART submarine cables. **STD**
- ★ **[SMART Cable Recommendation G.9730.2](https://www.itu.int/rec/T-REC-G.9730.2-202408-I/en)** — sensor integration into telecommunications cables. **STD**
- **[Joint Task Force on SMART Cables](https://www.smartcables.org/jtf)** — technical and deployment resources. **OPS**
- **[Scientific and Societal Case for SMART Cables](https://www.itu.int/pub/T-TUT-ICT-2014-03)** — sensing architecture and use cases. **METHOD**

---

## 12. Distributed acoustic sensing and fiber-optic methods

DAS is best modeled as a correlated line array, not as thousands of independent seismometers. Its principal value is geometry, dense moveout information, and offshore or otherwise missing coverage.

- ★ **[DASCore](https://dascore.org/)** — general Python DAS data model and processing framework. **SW**
- **[DASCore Source](https://github.com/DASDAE/dascore)** — implementation and tests. **SW**
- ★ **[DASPy](https://github.com/HMZ-03/DASPy)** — DAS processing, filtering, visualization, and analysis. **SW**
- **[DASPy Paper](https://doi.org/10.1785/0220240124)** — design and capabilities. **METHOD**
- ★ **[FDSN DAS Metadata](https://docs.fdsn.org/projects/das-metadata/en/draft/)** — interrogator, cable, acquisition, and channel metadata. **STD**
- ★ **[SeisBench DAS Workflows](https://github.com/seisbench/seisbench/tree/main/examples)** — learned DAS pickers and training examples. **SW**
- ★ **[PhaseNet-DAS](https://arxiv.org/abs/2302.08747)** — phase picking for DAS arrays. **METHOD**
- **[DeepSubDAS Example](https://github.com/seisbench/seisbench/tree/main/examples)** — submarine DAS model training. **SW**
- ★ **[dEPIC DAS EEW](https://www.nature.com/articles/s41598-025-30568-3)** — real-time submarine DAS integrated with an EEW architecture. **METHOD**
- ★ **[Physics-Based DAS EEW](https://www.nature.com/articles/s41598-025-32269-3)** — cable directional response and source estimation. **METHOD**
- ★ **[DAS Dynamic-Range Limits](https://seismica.library.mcgill.ca/article/view/1371)** — saturation and cycle-skipping during large nearby events. **METHOD**
- **[DAS Magnitude and Ground-Motion Prediction](https://www.nature.com/articles/s41598-023-27444-3)** — amplitude-based source and shaking estimates. **METHOD**
- **[DAS Amplitude Evaluation](https://doi.org/10.1029/2024JB030288)** — quantitative amplitude fidelity. **METHOD**
- **[Immediate DAS Hypocenter Estimation](https://doi.org/10.1785/0120240184)** — rapid location from dense channels. **METHOD**
- ★ **[RTRI DAS Hypocenter Method](https://www.rtri.or.jp/rd/division/rd61/rd6110/rd61100122.html)** — coherent line-array likelihood processing. **METHOD JP**
- ★ **[RTRI DAS Corridor Mapping](https://www.rtri.or.jp/rd/division/rd61/rd6110/rd61100123.html)** — along-route shaking estimation. **METHOD JP**
- ★ **[UW Fiber Lab OOI Experiment](https://fiberlab.uw.edu/projects/ooi/)** — DAS alongside telecommunications traffic. **RESEARCH**
- **[DAS Research Coordination Network](https://das-rcn.org/)** — metadata, datasets, and community standards. **RESEARCH**
- **[SMART Cables](https://www.smartcables.org/)** — telecom-cable seismic and pressure sensors. **OPS**

---

## 13. Wave propagation, Green’s functions, and rupture simulation

These are generally too expensive for the first-alert path, but they are essential for synthetic testing, regional calibration, finite-source research, wavefield-assimilation development, and generating difficult holdout scenarios.

- ★ **[SPECFEM Project](https://specfem.org/)** — spectral-element seismic-wave simulation family. **SW**
- **[SPECFEM2D](https://github.com/SPECFEM/specfem2d)** — 2-D acoustic, elastic, poroelastic, and electromagnetic wave propagation. **SW**
- ★ **[SPECFEM3D Cartesian](https://github.com/SPECFEM/specfem3d)** — regional 3-D wave propagation. **SW**
- **[SPECFEM3D Globe](https://github.com/SPECFEM/specfem3d_globe)** — global 3-D wave propagation. **SW**
- **[SPECFEM++](https://github.com/SPECFEM/specfempp)** — newer performance-oriented implementation work. **SW**
- ★ **[SeisSol](https://github.com/SeisSol/SeisSol)** — high-order dynamic rupture and seismic-wave simulation. **SW**
- **[SeisSol Documentation](https://seissol.readthedocs.io/)** — model setup, friction, rupture, and HPC. **SW**
- ★ **[SW4](https://computing.llnl.gov/projects/serpentine-wave-propagation/software)** — fourth-order 3-D seismic-wave simulation. **SW**
- ★ **[OpenSWPC](https://openswpc.github.io/)** — finite-difference seismic-wave propagation. **SW**
- **[OpenSWPC Japanese Documentation](https://openswpc.github.io/ja/)** — Japanese technical material. **SW JP**
- ★ **[AxiSEM3D](https://github.com/AxiSEMunity/AxiSEM3D)** — global and regional spectral-element wavefields. **SW**
- ★ **[Instaseis](https://instaseis.net/)** — rapid seismograms from precomputed Green’s-function databases. **SW**
- ★ **[Syngine](https://ds.iris.edu/ds/products/syngine/)** — on-demand broadband synthetics. **DATA**
- ★ **[Pyrocko Fomosto](https://pyrocko.org/docs/current/apps/fomosto/tutorial.html)** — Green’s-function store generation and use. **SW**
- **[Pyrocko Green’s Mill](https://greens-mill.pyrocko.org/)** — downloadable Green’s-function stores. **DATA**
- ★ **[PyLith](https://pylith.readthedocs.io/)** — crustal deformation, fault slip, and dynamic rupture. **SW**
- **[Salvus Documentation](https://mondaic.com/docs/)** — modern wave propagation, inversion, and HPC techniques. **SW**
- **[Devito Seismic Examples](https://www.devitoproject.org/examples/seismic/tutorials/)** — symbolic finite-difference modeling and inversion. **SW**
- **[Deepwave](https://github.com/ar4/deepwave)** — differentiable wave propagation in PyTorch. **SW**
- **[SeisCL](https://github.com/gfabieno/SeisCL)** — GPU seismic modeling and inversion. **SW**
- **[JUDI.jl](https://github.com/slimgroup/JUDI.jl)** — Julia seismic inversion interface. **SW**
- ★ **[MudPy](https://github.com/UO-Geophysics/MudPy)** — rupture, ground-motion, and tsunami synthetics. **SW**
- ★ **[FaultMod](https://www.usgs.gov/software/faultmod)** — complex spontaneous dynamic ruptures. **SW**
- ★ **[SCEC Broadband Platform](https://southern.scec.org/software/bbp)** — validated scenario simulation. **SW**
- ★ **[SCEC UCVM](https://southern.scec.org/software/UCVM)** — regional velocity-model access. **SW**
- **[SCEC Dynamic-Rupture Validation](https://strike.scec.org/cvws/)** — benchmark problems and code validation. **METHOD**
- **[SORD](https://github.com/wangyf/SORD)** — 3-D finite-difference dynamic rupture and wave propagation. **SW**

---

## 14. Instrument response, waveform quality, and station-health analysis

Operational EEW requires continuous monitoring of latency, timing quality, calibration, clipping, gaps, orientation, PSD behavior, and common-mode failures. EarthScope MUSTANG and associated tools are the strongest public references.

- ★ **[MUSTANG Services](https://service.earthscope.org/mustang/)** — waveform-quality metrics and noise products. **OPS**
- ★ **[MUSTANG Metrics](https://service.earthscope.org/mustang/metrics/1/query)** — programmatic quality-metric access. **DATA**
- **[MUSTANG Metric Definitions](https://service.earthscope.org/mustang/metrics/docs/1/)** — latency, gaps, spikes, timing, and PSD-related metrics. **OPS**
- **[MUSTANG Noise PSD/PDF](https://service.earthscope.org/mustang/noise-pdf/1/)** — probabilistic noise analysis. **DATA**
- ★ **[ISPAQ](https://ds.iris.edu/ds/nodes/dmc/quality-assurance/)** — station and waveform quality-assurance workflows. **SW**
- ★ **[QuARG Documentation](https://earthscope.github.io/quarg/DOCUMENTATION.html)** — review and triage of quality metrics. **SW**
- ★ **[evalresp](https://ds.iris.edu/ds/nodes/dmc/software/downloads/evalresp/)** — authoritative response evaluation. **SW**
- **[JEvalResp](https://ds.iris.edu/ds/nodes/dmc/software/downloads/JEvalResp/)** — Java response evaluation. **SW**
- ★ **[Nominal Response Library](https://ds.iris.edu/NRL/)** — sensor and datalogger response models. **DATA**
- **[ObsPy Response Removal](https://docs.obspy.org/tutorial/code_snippets/seismometer_correction_simulation.html)** — practical response correction. **SW**
- **[ObsPy PPSD](https://docs.obspy.org/tutorial/code_snippets/probabilistic_power_spectral_density.html)** — probabilistic PSD and station-noise analysis. **SW**
- **[ObsPy Gap and Merge Handling](https://docs.obspy.org/packages/autogen/obspy.core.stream.Stream.html)** — explicit waveform gaps and overlaps. **SW**
- **[pycheron](https://github.com/sandialabs/pycheron)** — automated seismic data-quality analysis. **SW**
- **[StationXML Validator](https://github.com/EarthScope/stationxml-validator)** — metadata validation. **SW**
- **[SeisComP scqc](https://docs.gempa.de/seiscomp/current/apps/scqc.html)** — operational waveform quality control. **OPS**
- **[mseedindex](https://github.com/EarthScope/mseedindex)** — archive completeness and query support. **SW**
- **[PQLX](https://www.iris.edu/hq/programs/epo/pqlx)** — PSD/PDF-based station analysis. **SW**
- **[K-NET/KiK-net Data Caveats](https://www.kyoshin.bosai.go.jp/en/about_pubdata/)** — clipping, metadata, and use restrictions. **DATA**

---

## 15. Waveform, catalog, strong-motion, and benchmark datasets

Training and evaluation should include continuous negative exposure, not only extracted earthquake windows. Access terms differ substantially: K-NET/KiK-net, for example, requires attention to registration and redistribution restrictions.

### Global and regional waveform services

- ★ **[EarthScope FDSN Services](https://service.earthscope.org/fdsnws/)** — station, waveform, and event access. **DATA**
- ★ **[GEOFON](https://geofon.gfz-potsdam.de/)** — global real-time and archived waveforms. **DATA**
- ★ **[ORFEUS EIDA](https://www.orfeus-eu.org/data/eida/)** — European distributed waveform archive. **DATA**
- **[ORFEUS RRSM](https://www.orfeus-eu.org/data/rrsm/)** — rapid strong-motion data and products. **DATA**
- ★ **[SCEDC](https://scedc.caltech.edu/data/)** — Southern California waveforms and catalogs. **DATA**
- **[SCEDC Cloud Data](https://scedc.caltech.edu/data/cloud.html)** — cloud-native access. **DATA**
- **[Southern California AWS Dataset](https://registry.opendata.aws/southern-california-earthquakes/)** — waveform archive on AWS. **DATA**
- ★ **[NCEDC](https://ncedc.org/)** — northern California waveforms, metadata, and catalogs. **DATA**
- **[NCEDC AWS Information](https://ncedc.org/blog/2024/02/09/ncedc-on-aws.html)** — cloud archive access. **DATA**
- **[Swiss EIDA Node](https://eida.ethz.ch/)** — Swiss and regional waveform services. **DATA**
- **[AlpArray Data Access](https://alparray.ethz.ch/en/seismic_network/backbone/data-access/)** — dense European array. **DATA**
- **[SED Waveform Data](https://www.seismo.ethz.ch/en/knowledge/earthquake-data-and-analysis-tools/waveform-data/)** — Swiss data tools. **DATA**
- **[GeoNet New Zealand](https://www.geonet.org.nz/data)** — waveform, strong-motion, GNSS, and hazard data. **DATA**
- **[GeoNet Strong Motion](https://www.geonet.org.nz/data/types/strong_motion)** — New Zealand strong-motion products. **DATA**

### Strong-motion archives

- ★ **[K-NET and KiK-net](https://www.kyoshin.bosai.go.jp/en/)** — roughly national-scale Japanese strong-motion coverage. **DATA RESTRICTED**
- **[K-NET Binary Format](https://www.kyoshin.bosai.go.jp/en/knetbinary/)** — raw-format documentation. **STD**
- **[K-NET HTTPS Layout](https://www.kyoshin.bosai.go.jp/en/https_download/)** — archive access structure. **DATA**
- **[K-NET Tools](https://www.kyoshin.bosai.go.jp/en/tools/)** — conversion and analysis utilities. **SW**
- ★ **[CESMD](https://www.strongmotioncenter.org/)** — U.S. and international strong-motion archive. **DATA**
- **[COSMOS Virtual Data Center](https://www.strongmotion.org/vdc/scripts/default.plx)** — strong-motion search and download. **DATA**
- ★ **[European Strong-Motion Database](https://esm-db.eu/)** — processed and raw European records. **DATA**
- **[ITACA](https://itaca.mi.ingv.it/ItacaNet_31/#/home)** — Italian accelerometric archive. **DATA**
- **[AFAD TADAS](https://tadas.afad.gov.tr/)** — Turkish strong-motion data. **DATA**
- **[PEER NGA Databases](https://peer.berkeley.edu/research/data-sciences/databases)** — curated ground-motion datasets. **DATA**

### Machine-learning datasets

- ★ **[SeisBench Dataset Catalog](https://seisbench.readthedocs.io/en/stable/pages/data/benchmark_datasets.html)** — unified benchmark-dataset index. **DATA**
- **[SeisBench Data API](https://seisbench.readthedocs.io/en/stable/pages/documentation/data/overview.html)** — standardized loading and metadata. **SW**
- ★ **[STEAD](https://github.com/smousavi05/STEAD)** — global earthquake and noise dataset. **DATA**
- ★ **[INSTANCE Paper](https://essd.copernicus.org/articles/13/5509/2021/)** — Italian benchmark dataset. **DATA**
- **[INSTANCE Dataset](https://doi.org/10.13127/instance)** — waveform access. **DATA**
- **[LEN-DB](https://zenodo.org/records/3648232)** — local earthquake and noise dataset. **DATA**
- **[OpenEEW Dataset](https://registry.opendata.aws/grillo-openeew/)** — low-cost accelerometer data. **DATA**
- **[Raspberry Shake Network](https://manual.raspberryshake.org/seismicNetwork.html)** — community waveform network. **DATA**

### Catalogs and source products

- ★ **[USGS ComCat API](https://earthquake.usgs.gov/fdsnws/event/1/)** — earthquake catalog and product access. **DATA**
- **[ComCat Search and Documentation](https://earthquake.usgs.gov/earthquakes/search/)** — interactive query and developer links. **DATA**
- ★ **[International Seismological Centre](https://www.isc.ac.uk/iscbulletin/)** — global reviewed bulletin. **DATA**
- ★ **[Global CMT](https://www.globalcmt.org/)** — centroid moment tensor catalog. **DATA**
- **[SCARDEC](http://scardec.projects.sismo.ipgp.fr/)** — source-time functions. **DATA**
- **[NIED Earthquake Data Index](https://www.bosai.go.jp/activity_special/data/earthquake.html)** — Japanese earthquake datasets. **DATA JP**

---

## 16. Evaluation, replay, latency, and alert-policy references

EEW evaluation must separate telemetry, observation accumulation, computation, policy, and device delivery. It must also score false events, mis-targeted real events, missed alerts, and physically unwarnable sites separately.

- ★ **[ShakeAlert Performance, 2019–2023](https://www.usgs.gov/publications/status-and-performance-shakealertr-earthquake-early-warning-system-2019-2023)** — operational scorecard and failure analysis. **METHOD**
- ★ **[Synthetic Paired-Event Testing](https://www.usgs.gov/publications/testing-shakealert-earthquake-early-warning-system-using-synthesized-earthquake)** — overlapping events, offshore ruptures, and source-track stress tests. **METHOD**
- ★ **[ShakeAlert Ridgecrest Performance](https://www.usgs.gov/publications/shakealert-earthquake-early-warning-system-performance-during-2019-ridgecrest)** — complex sequence evaluation. **METHOD**
- ★ **[Waveform Telemetry Latency During Ridgecrest](https://www.usgs.gov/publications/latency-waveform-data-delivery-southern-california-seismic-network-during-2019)** — upstream data-age methodology. **METHOD**
- ★ **[Limits of EEW Accuracy and Alert Strategy](https://www.usgs.gov/publications/limits-earthquake-early-warning-accuracy-and-best-alerting-strategy)** — irreducible ground-motion uncertainty and policy tradeoffs. **METHOD**
- ★ **[Wireless Emergency Alert Latency and Geofencing](https://www.usgs.gov/publications/latency-and-geofence-testing-wireless-emergency-alerts-intended-shakealertr-earthquake)** — device-delivery evaluation. **METHOD**
- **[ShakeAlert Version 3](https://www.usgs.gov/publications/shakealertr-version-3-expected-performance-large-earthquakes)** — expected large-event performance. **METHOD**
- **[ShakeAlert Technical Papers Index](https://www.shakealert.org/research/technical-papers/)** — broader evaluation bibliography. **OPS**
- ★ **[CSEP](https://www.cseptesting.org/)** — prospective earthquake-forecast testing framework. **OPS**
- ★ **[pyCSEP](https://github.com/SCECcode/pycsep)** — catalog, forecast, region, and statistical-evaluation tools. **SW**
- **[pyCSEP Package](https://pypi.org/project/pycsep/)** — installation and current release information. **SW**
- ★ **[floatCSEP](https://github.com/cseptesting/floatcsep)** — reproducible forecast-experiment orchestration. **SW**
- **[CSEP Documentation](https://docs.cseptesting.org/)** — experiment and test definitions. **OPS**
- ★ **[SeisBench Picker Evaluation](https://doi.org/10.1029/2021JB023499)** — controlled picker benchmarking. **METHOD**
- **[TEAM Evaluation Code](https://github.com/yetinam/TEAM)** — time-dependent magnitude, location, PGA, and warning-time metrics. **SW**
- ★ **[JMA EEW Event History](https://www.data.jma.go.jp/eew/data/nc/pub_hist/index.html)** — actual warning revisions and issuance histories. **DATA JP**
- **[JMA EEW Rules](https://www.jma.go.jp/jma/kishou/know/jishin/eew/shikumi/shousai.html)** — operational thresholds and semantics. **OPS JP**
- ★ **[EEWD Replay and Scenario Client](https://github.com/SED-EEW/EEWD)** — message replay and scenario testing. **SW**
- **[EEWDisplay Operations Guide](https://www.shakealert.org/wp-content/uploads/2024/01/EEWDisplay_OperationsGuide_V2-8-0_-202401-mvcf1.pdf)** — display, latency, wavefront, and scenario semantics. **OPS**
- ★ **[Physical Warning-Time Limits in Japan](https://doi.org/10.1029/2019JB017718)** — site-level physical warning-opportunity analysis. **METHOD**
- **[FEMA IPAWS All-Hazards Feed](https://www.fema.gov/emergency-managers/practitioners/integrated-public-alert-warning-system/technology-developers/all-hazards-information-feed)** — CAP distribution and developer access. **OPS**

---

## 17. Post-event impact, infrastructure response, and aftershock forecasting

These systems are not EEW source estimators, but they provide important lifecycle, revision, uncertainty, facility-prioritization, and operational-forecasting patterns.

- ★ **[USGS PAGER](https://earthquake.usgs.gov/data/pager/)** — rapid population exposure, fatality, and economic-loss estimates. **OPS**
- ★ **[PAGER Scientific Background](https://earthquake.usgs.gov/data/pager/background.php)** — loss-model and exposure methodology. **METHOD**
- **[PAGER References](https://earthquake.usgs.gov/data/pager/references.php)** — source, ground-motion, vulnerability, and loss bibliography. **METHOD**
- ★ **[ShakeCast Source](https://code.usgs.gov/ghsc/esi/shakecast/shakecast)** — facility-specific ShakeMap processing and notification. **SW**
- ★ **[ShakeCast Documentation](https://usgs.github.io/shakecast/)** — deployment and user guide. **OPS**
- **[ShakeCast Manual](https://www.usgs.gov/publications/shakecast-manual)** — architecture and configuration. **METHOD**
- ★ **[USGS Ground Failure](https://earthquake.usgs.gov/data/ground-failure/)** — near-real-time landslide and liquefaction estimation. **OPS**
- ★ **[RTRI DISER](https://www.rtri.or.jp/rd/division/rd61/rd6110/rd61100120.html)** — railway shaking, structural damage, and inspection priority. **OPS JP**
- **[Did You Feel It?](https://earthquake.usgs.gov/data/dyfi/)** — crowdsourced macroseismic observations. **DATA**
- ★ **[USGS Aftershock Forecaster](https://www.usgs.gov/software/aftershock-forecaster)** — desktop ETAS-based forecasting. **SW**
- ★ **[USGS Operational Aftershock Forecasting](https://www.usgs.gov/software/operational-aftershock-forecasting)** — continuously operating forecast server and analyst tools. **OPS**
- **[USGS OAF Source Group](https://code.usgs.gov/groups/esc/oaf)** — server and supporting projects. **SW**
- **[OAF Tools R Package](https://code.usgs.gov/esc/oaf/oaftools-R)** — forecast visualization and evaluation. **SW**
- **[OAF Update Schedule](https://earthquake.usgs.gov/data/oaf/schedule.php)** — operational revision cadence. **OPS**
- ★ **[pyCSEP](https://github.com/SCECcode/pycsep)** — formal earthquake-forecast evaluation. **SW**
- **[ETAS R Package](https://cran.r-project.org/package=ETAS)** — epidemic-type aftershock sequence modeling. **SW**
- **[NESTORE Japan Study](https://arxiv.org/abs/2408.12956)** — early classification of sequence evolution. **METHOD RESEARCH**
- **[Coulomb 3 Documentation](https://pubs.usgs.gov/of/2011/1060/)** — static stress-change modeling. **SW**
- **[OpenQuake Risk](https://docs.openquake.org/oq-engine/latest/manual/risk.html)** — damage and loss modeling. **SW**
- **[FEMA Hazus](https://www.fema.gov/flood-maps/products-tools/hazus)** — standardized hazard and loss assessment. **OPS**

---

## 18. Ambient noise, velocity change, tomography, and site characterization

These methods are more relevant to regional-model improvement, station-health analysis, time-varying medium monitoring, and medium-term scientific research than to the immediate first-alert path. NoisePy and MSNoise are the strongest open ambient-noise references.

- ★ **[NoisePy](https://github.com/noisepy/NoisePy)** — scalable ambient-noise cross-correlation, monitoring, and dispersion. **SW**
- **[NoisePy Documentation](https://noisepy.readthedocs.io/en/latest/)** — workflow and API. **SW**
- ★ **[MSNoise](https://www.msnoise.org/)** — ambient-noise velocity-change monitoring. **SW**
- **[MSNoise Documentation](https://msnoise.org/doc/)** — processing workflow and plugins. **SW**
- ★ **[ASDF](https://seismic-data.org/)** — waveform and provenance container commonly used in noise processing. **STD**
- **[pyasdf](https://github.com/SeismicData/pyasdf)** — ASDF implementation. **SW**
- ★ **[LASIF 2](https://github.com/dirkphilip/LASIF_2.0)** — large-scale full-waveform inversion workflow. **SW**
- ★ **[Geopsy](https://www.geopsy.org/)** — ambient-vibration, array, dispersion, and site-response processing. **SW**
- **[swprepost](https://github.com/jpvantassel/swprepost)** — surface-wave inversion preprocessing and postprocessing. **SW**
- **[disba](https://github.com/keurfonluu/disba)** — surface-wave dispersion calculations. **SW**
- **[evodcinv](https://github.com/keurfonluu/evodcinv)** — dispersion-curve inversion. **SW**
- **[SeisLib](https://github.com/fmagrini/seislib)** — surface-wave tomography and seismic analysis. **SW**
- ★ **[TomoATT](https://github.com/MIGG-NTU/TomoATT)** — adjoint-state travel-time tomography. **SW**
- **[pyGIMLi](https://www.pygimli.org/)** — geophysical inversion including seismic travel-time tomography. **SW**
- **[SimPEG](https://simpeg.xyz/)** — general geophysical inversion framework. **SW**
- **[Computer Programs in Seismology](https://www.eas.slu.edu/eqc/eqccps.html)** — surface waves, synthetic seismograms, and inversion. **SW**
- ★ **[EarthScope Earth Model Collaboration](https://ds.iris.edu/ds/products/emc/)** — global and regional Earth models. **DATA**
- **[Crust1.0](https://igppweb.ucsd.edu/~gabi/crust1.html)** — global crustal model. **DATA**
- ★ **[SCEC CVM Explorer](https://moho.scec.org/cvm-explorer/)** — southern California community velocity models. **DATA**
- ★ **[J-SHIS Subsurface Models](https://www.j-shis.bosai.go.jp/en/)** — Japanese velocity and site information. **DATA**
- **[Japanese 3-D Velocity and Site Dataset](https://data.mendeley.com/datasets/wg6v2v5yrg/1)** — regional modeling reference. **DATA**
- **[Slab2](https://www.usgs.gov/data/slab2-comprehensive-subduction-zone-geometry-model)** — global subduction-slab geometry. **DATA**

---

## 19. User displays, waveform clients, and visualization references

The useful design lesson from these clients is not merely map appearance. It is how they represent revisions, uncertainty, wavefronts, predicted versus observed shaking, alert lifecycle, and data/system health.

- ★ **[EEWD](https://github.com/SED-EEW/EEWD)** — alert map, local intensity, replay, and scenarios. **SW**
- ★ **[GlobalQuake](https://github.com/xspanger3770/GlobalQuake)** — globe, stations, wavefronts, countdowns, and waveform inspection. **SW HISTORICAL**
- ★ **[USGS Swarm](https://github.com/usgs/swarm)** — waveforms, spectrograms, maps, and helicorders. **SW**
- **[JQuake](https://jquake.net/en/)** — Japanese event and warning visualization. **SW**
- ★ **[ShakeAlert EEWDisplay](https://www.shakealert.org/technical-partner-resources/eewdisplay/)** — official demonstration-display concepts. **OPS**
- **[EEWDisplay Operations Guide](https://www.shakealert.org/wp-content/uploads/2024/01/EEWDisplay_OperationsGuide_V2-8-0_-202401-mvcf1.pdf)** — wavefront, latency, finite-rupture, and intensity display. **OPS**
- **[MyShake Browser Extension](https://chromewebstore.google.com/detail/myshake-earthquake-alerts/lpkednlaigfphdigcgpbkoenklfdggkj)** — public desktop-notification endpoint. **OPS**
- **[SeisComP scmv](https://docs.gempa.de/seiscomp/current/apps/scmv.html)** — station, event, and magnitude map. **SW**
- **[SeisComP scrttv](https://docs.gempa.de/seiscomp/current/apps/scrttv.html)** — real-time waveform display. **SW**
- **[SeisGram2K](http://alomax.free.fr/seisgram/SeisGram2K.html)** — interactive waveform review. **SW**
- **[Pyrocko Snuffler](https://pyrocko.org/docs/current/apps/snuffler/index.html)** — extensible waveform browser. **SW**
- **[ObsPy Waveform Plotting](https://docs.obspy.org/tutorial/code_snippets/waveform_plotting_tutorial.html)** — waveform and section plotting. **SW**

---

## 20. Low-cost, crowdsourced, and edge-sensor systems

Low-cost systems are useful for densification and direct local protective action, but their timing, orientation, coupling, calibration, power, and network dependencies must be modeled rather than assumed equivalent to observatory-grade stations.

- ★ **[OpenEEW](https://github.com/openeew/openeew)** — open accelerometer and cloud architecture. **SW**
- **[OpenEEW Sensor](https://github.com/openeew/openeew-sensor)** — hardware design. **SW**
- **[OpenEEW Firmware](https://github.com/openeew/openeew-firmware)** — embedded acquisition code. **SW**
- ★ **[Raspberry Shake Manual](https://manual.raspberryshake.org/)** — instrumentation, response, data, and deployment details. **OPS**
- **[Raspberry Shake Worldwide Network](https://manual.raspberryshake.org/seismicNetwork.html)** — network and data architecture. **OPS**
- **[Raspberry Shake rsudp](https://raspishake.github.io/rsudp/)** — local event detection and modular notification. **SW**
- ★ **[MyShake](https://myshake.berkeley.edu/)** — smartphone sensing and alerts. **OPS**
- ★ **[MyShake Detection and Simulation Paper](https://arxiv.org/abs/1909.08136)** — phone-trigger clustering and synthetic network evaluation. **METHOD**
- ★ **[Android Earthquake Alerts](https://crisisresponse.google/android-alerts/)** — global smartphone-based system. **OPS**
- **[Quake-Catcher Network](https://qcn.stanford.edu/)** — distributed consumer accelerometers. **HISTORICAL**
- **[Community Seismic Network](https://csn.caltech.edu/)** — dense low-cost urban sensing. **RESEARCH**
- **[SeismoCloud](https://www.seismocloud.com/)** — distributed MEMS network. **OPS**
- **[P-Alert Method](https://doi.org/10.1785/0120170105)** — low-cost on-site/regional warning in Taiwan. **METHOD**
- **[Raspberry Shake Instrument Characteristics](https://raspberryshake.org/supporting-information-for-monitoring-rock-falls-with-the-raspberry-shakes/)** — ADC, response, dynamic range, and clipping details. **OPS**

---

## 21. Tsunami and ocean-pressure methods adjacent to EEW

These references are relevant where earthquake, seafloor pressure, GNSS, finite-fault, and tsunami-warning systems share observations or infrastructure.

- ★ **[GeoClaw](https://www.clawpack.org/geoclaw.html)** — depth-averaged geophysical flow and tsunami modeling. **SW**
- ★ **[Tsunami-HySEA](https://edanya.uma.es/hysea/index.php/models/tsunami-hysea)** — GPU-accelerated tsunami simulation. **SW**
- **[EasyWave](https://git.gfz-potsdam.de/geoperil/easywave)** — rapid tsunami simulation. **SW**
- **[NOAA Tsunami Models](https://nctr.pmel.noaa.gov/model.html)** — MOST, SIFT, and operational modeling background. **OPS**
- **[ComMIT](https://nctr.pmel.noaa.gov/ComMIT/)** — community tsunami modeling interface. **SW**
- **[JMA Tsunami Information](https://www.data.jma.go.jp/eqev/data/tsunami/)** — Japanese operational products and history. **OPS JP**
- **[Sequential Tsunami Data Assimilation](https://www.jstage.jst.go.jp/article/jscejj/81/17/81_25-17003/_article/-char/en)** — direct wavefield assimilation. **METHOD**
- **[SMART Cables](https://www.smartcables.org/)** — combined seismic, pressure, and temperature sensing. **OPS**
- **[NIED Seafloor Networks](https://www.seafloor.bosai.go.jp/)** — ocean-bottom seismic and pressure data. **DATA JP**

---

## 22. Particularly useful implementation sequence

The highest-value subset for the proposed program, in approximate implementation order, is:

1. [FDSN SeedLink 4](https://docs.fdsn.org/projects/seedlink/en/v4.0-d0/protocol.html)
2. [miniSEED 3](https://docs.fdsn.org/projects/miniseed3/)
3. [StationXML](https://docs.fdsn.org/projects/stationxml/)
4. [FDSN Source Identifiers](https://docs.fdsn.org/projects/source-identifiers/en/latest/)
5. [libslink](https://github.com/EarthScope/libslink)
6. [libmseed](https://earthscope.github.io/libmseed/)
7. [Earthworm](https://gitlab.com/seismic-software/earthworm)
8. [SeisComP](https://github.com/SeisComP/seiscomp)
9. [ShakeAlert performance evaluation](https://www.usgs.gov/publications/status-and-performance-shakealertr-earthquake-early-warning-system-2019-2023)
10. [JMA EEW architecture](https://www.jma.go.jp/jma/kishou/know/jishin/eew/shikumi/shikumi.html)
11. [JMA IPF consolidation](https://www.jma.go.jp/jma/press/2308/29a/EEW_kaizen_202308.html)
12. [JMA PLUM](https://www.data.jma.go.jp/eew/data/nc/plum/index.html)
13. [SeisBench](https://github.com/seisbench/seisbench)
14. [PhaseNet](https://github.com/AI4EPS/PhaseNet)
15. [EQTransformer](https://github.com/smousavi05/EQTransformer)
16. [real-time signal/noise discrimination](https://arxiv.org/abs/1901.03467)
17. [PyOcto](https://github.com/yetinam/pyocto)
18. [GaMMA](https://github.com/AI4EPS/GaMMA)
19. [GLASS3](https://usgs.github.io/neic-glass3/html/index.html)
20. [Qseek](https://pyrocko.github.io/qseek/)
21. [NonLinLoc](https://github.com/ut-beg-texnet/NonLinLoc)
22. [TauP](https://github.com/crotwell/TauP)
23. [FinDer](https://docs.gempa.de/sed-eew/current/base/intro-finder.html)
24. [TEAM](https://github.com/yetinam/TEAM)
25. [ShakeMap](https://code.usgs.gov/ghsc/esi/shakemap)
26. [gmprocess](https://ghsc.code-pages.usgs.gov/esi/groundmotion-processing/)
27. [G-larmS GNSS evaluation](https://doi.org/10.1029/2018JB016935)
28. [RTRI C-Δ](https://www.rtri.or.jp/rd/division/rd61/rd6110/rd61100114.html)
29. [RTRI local P-wave action](https://www.rtri.or.jp/rd/division/rd61/rd6110/rd61100115.html)
30. [RTRI ocean-bottom thresholding](https://www.rtri.or.jp/rd/division/rd61/rd6110/rd61100118.html)
31. [RTRI DAS source estimation](https://www.rtri.or.jp/rd/division/rd61/rd6110/rd61100122.html)
32. [DASCore](https://dascore.org/)
33. [FDSN DAS Metadata](https://docs.fdsn.org/projects/das-metadata/en/draft/)
34. [dEPIC](https://www.nature.com/articles/s41598-025-30568-3)
35. [MUSTANG](https://service.earthscope.org/mustang/)
36. [ISPAQ and EarthScope QA](https://ds.iris.edu/ds/nodes/dmc/quality-assurance/)
37. [QuARG](https://earthscope.github.io/quarg/DOCUMENTATION.html)
38. [synthetic paired-event ShakeAlert testing](https://www.usgs.gov/publications/testing-shakealert-earthquake-early-warning-system-using-synthesized-earthquake)
39. [CSEP](https://www.cseptesting.org/)
40. [EEWD](https://github.com/SED-EEW/EEWD)