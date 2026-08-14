# Seismic Processing, Earthquake Early Warning, and Modeling Reference Catalog

Checked August 12, 2026. This catalog prioritizes primary specifications, official operational documentation, original methods papers, maintained scientific software, and historically important implementations. It excludes generic earthquake-map applications and low-value repository clones.

**Labels**

- **Operational** — used by an agency or operational network.
- **Software** — source code or installable scientific package.
- **Method** — original or particularly useful technical paper.
- **Historical** — scientifically useful, but aging, archived, or no longer actively developed.
- **Commercial** — technically relevant, but not open-source.
- **Data** — waveform, metadata, model, or benchmark source.

Licensing should be checked separately. Several strong references are GPL/AGPL, noncommercial, restricted-source, or documentation-only.

---

## 1. Waveform, metadata, and message standards

FDSN specifications should be treated as the canonical starting point for waveform transport, stream identity, and station metadata. QuakeML-RT and CAP are useful interoperability formats but should not automatically become the internal scientific data model.

- [FDSN Standards Documentation Index](https://docs.fdsn.org/en/latest/) — **Official** index for SeedLink, miniSEED, StationXML, source identifiers, and related standards.
- [SeedLink 4 Protocol](https://docs.fdsn.org/projects/seedlink/en/v4.0-d0/protocol.html) — **Official** modern real-time waveform transport specification.
- [miniSEED 3 Specification](https://docs.fdsn.org/projects/miniseed3/en/latest/) — **Official** waveform-record format with modern source identifiers and extensible headers.
- [FDSN StationXML](https://docs.fdsn.org/projects/stationxml/en/latest/) — **Official** station, channel, orientation, response, sensitivity, and epoch metadata.
- [FDSN Source Identifiers](https://docs.fdsn.org/projects/source-identifiers/en/latest/) — **Official** globally unique seismic data-source naming.
- [FDSN Web Services](https://www.fdsn.org/webservices/) — **Official** station, event, waveform, availability, and related service conventions.
- [FDSN Network Registry](https://www.fdsn.org/networks/) — **Official/Data** seismic network codes, operators, and DOIs.
- [QuakeML](https://quake.ethz.ch/quakeml/) — **Official** XML data model for seismic events and associated observations.
- [QuakeML Documents and Real-Time Extensions](https://quake.ethz.ch/quakeml/Documents) — **Official** schema and QuakeML-RT technical material.
- [OASIS Common Alerting Protocol 1.2](https://docs.oasis-open.org/emergency/cap/v1.2/CAP-v1.2-os.html) — **Official** public-warning message standard.
- [Adaptable Seismic Data Format](https://seismic-data.org/) — **Standard/Data** HDF5-based waveform and provenance container.
- [pyasdf](https://seismicdata.github.io/pyasdf/) — **Software** Python implementation of ASDF.
- [SAC File Format Manual](https://ds.iris.edu/files/sac-manual/manual/file_format.html) — **Historical/Official** widely used waveform format reference.
- [PH5](https://github.com/PIC-IRIS/PH5) — **Software/Data** HDF5-based active-source and large-array seismic archive system.
- [EarthScope Data Services](https://service.earthscope.org/) — **Official/Data** current service endpoints for waveform, metadata, event, and quality products.

---

## 2. Streaming acquisition, monitoring, and seismic processing platforms

These are the strongest references for network acquisition, process isolation, data transport, buffering, state management, and operational monitoring. SeisComP and Earthworm are particularly important architecture references even when their complete designs are not adopted.

- [EarthScope libslink](https://github.com/EarthScope/libslink) — **Software** C SeedLink client library.
- [EarthScope libmseed](https://github.com/EarthScope/libmseed) — **Software** mature C miniSEED parser and writer.
- [EarthScope ringserver](https://github.com/EarthScope/ringserver) — **Software** real-time packet ring and SeedLink/DataLink server.
- [EarthScope slinktool](https://github.com/EarthScope/slinktool) — **Software** diagnostic and capture client for SeedLink.
- [SeisComP](https://www.seiscomp.de/) — **Operational/Software** complete acquisition, messaging, processing, catalog, and analyst platform.
- [SeisComP Documentation](https://www.seiscomp.de/doc/) — **Official** architecture, module, configuration, data-model, and operational documentation.
- [SeisComP scautoloc](https://www.seiscomp.de/doc/apps/scautoloc.html) — **Software/Method** automatic event location and association module.
- [SeisComP Locator Concepts](https://www.seiscomp.de/doc/base/concepts/locators.html) — **Official** locator integration and available locator backends.
- [Earthworm Source Repository](https://gitlab.com/seismic-software/earthworm) — **Operational/Software** modular real-time seismic acquisition and processing.
- [ISTI Earthworm Overview](https://www.isti.com/products/earthworm/) — **Official** deployment and architecture overview.
- [AQMS](https://www.isti.com/products/aqms/) — **Operational/Software** Advanced National Seismic System Quake Management System.
- [Antelope Environmental Monitoring System](https://www.brtt.com/) — **Commercial/Operational** mature seismic acquisition and processing architecture.
- [ObsPy](https://docs.obspy.org/) — **Software** broad Python waveform, metadata, event, signal-processing, and service toolkit.
- [Pyrocko](https://pyrocko.org/) — **Software** waveform processing, source modeling, Green’s functions, visualization, and inversion.
- [USGS Swarm](https://www.usgs.gov/software/swarm) — **Software** real-time waveform, spectrum, helicorder, and map monitor.
- [Swarm Source](https://github.com/usgs/swarm) — **Software** source repository and implementation reference.
- [seisplotjs](https://github.com/crotwell/seisplotjs) — **Software** browser and Node.js FDSN, SeedLink/DataLink, waveform, and visualization components.
- [SCOPED](https://seisscoped.org/) — **Software catalog** seismic open-source containers and cloud/HPC processing references.
- [Qseek](https://pyrocko.github.io/qseek/) — **Software** streaming and offline ML picking, octree localization, station corrections, and source characterization.
- [surfQuake](https://projectisp.github.io/surfquaketutorial.github.io/) — **Software** integrated picking, association, location, source parameters, focal mechanisms, and inversion.
- [QuakeFlow](https://github.com/AI4EPS/QuakeFlow) — **Software/Research** scalable ML monitoring workflow integrating PhaseNet, GaMMA, ADLoc, and related modules.
- [PRESTo](https://www.prestoews.org/about.php) — **Historical/Software** integrated regional earthquake early-warning platform.
- [PRESTo Documentation](https://www.prestoews.org/documentation.php) — **Historical** implementation and configuration reference.
- [OpenEEW](https://openeew.com/) — **Software/Hardware** low-cost accelerometer, cloud detection, and alerting project.
- [OpenEEW Repository](https://github.com/openeew/openeew) — **Software** project index and sensor ecosystem.
- [GlobalQuake Archived Repository](https://github.com/xspanger3770/GlobalQuake) — **Historical/Software** public SeedLink-to-detection-to-display implementation.

---

## 3. Instrument response, data quality, station health, and calibration

Quality-control systems are necessary references because low latency is useless when timing, response, orientation, clipping, or stream identity are wrong. MUSTANG, ISPAQ, and QuARG provide useful taxonomies of measurable station-health conditions.

- [EarthScope Data Quality Assurance](https://ds.iris.edu/ds/nodes/dmc/quality-assurance/) — **Official** overview of MUSTANG, ISPAQ, PSDs, PDFs, and trace metrics.
- [MUSTANG Measurements Service](https://service.earthscope.org/mustang/measurements/1/) — **Official/API** station and waveform quality metrics.
- [MUSTANG Noise PSD Service](https://service.earthscope.org/mustang/noise-psd/1/) — **Official/API** power spectral density results.
- [MUSTANG Noise PDF Service](https://service.earthscope.org/mustang/noise-pdf/1/) — **Official/API** probabilistic noise distributions.
- [ISPAQ](https://github.com/iris-edu/ispaq) — **Software** local computation of MUSTANG-style quality metrics.
- [QuARG](https://earthscope.github.io/quarg/DOCUMENTATION.html) — **Software** quality-rule and report generation.
- [Pycheron](https://github.com/sandialabs/pycheron) — **Software** automated seismic data-quality analysis.
- [ObsPy PPSD](https://docs.obspy.org/packages/autogen/obspy.signal.spectral_estimation.PPSD.html) — **Software/Method** probabilistic power spectral densities.
- [ObsPy Instrument Correction Tutorial](https://docs.obspy.org/tutorial/code_snippets/seismometer_correction_simulation.html) — **Technical** response removal and response simulation.
- [EarthScope Nominal Response Library](https://ds.iris.edu/NRL/) — **Data/Official** sensor and datalogger response definitions.
- [StationXML Evaluation Tools](https://github.com/FDSN/StationXML) — **Software/Standard** schema, examples, and validation-related material.
- [New K-NET Real-Time Strong-Motion System](https://www.jstage.jst.go.jp/browse/jaee/spenum/7/2/_contents/-char/ja) — **Method/Japanese** real-time strong-motion network and instrument design reference.

---

## 4. Causal detection, P/S picking, classification, and denoising

SeisBench is the most convenient common evaluation layer, but production selection should be based on causal continuous-stream tests rather than event-window benchmark accuracy. PhaseNet, EQTransformer, classical triggers, OBS-specific models, and independent fallback detectors should all be compared under identical latency clocks.

- [PhaseNet Source](https://github.com/AI4EPS/PhaseNet) — **Software** neural P/S phase probability model.
- [PhaseNet Paper](https://arxiv.org/abs/1803.03211) — **Method** original PhaseNet formulation.
- [EQTransformer Source](https://github.com/smousavi05/EQTransformer) — **Software** joint event detection and P/S picking.
- [EQTransformer Paper](https://doi.org/10.1038/s41467-020-17591-w) — **Method** attention-based joint detection and phase picking.
- [SeisBench Source](https://github.com/seisbench/seisbench) — **Software** shared model, dataset, training, and inference API.
- [SeisBench Model Overview](https://seisbench.readthedocs.io/en/stable/pages/documentation/models/overview.html) — **Technical** supported pickers and waveform models.
- [SeisBench Waveform Models](https://seisbench.readthedocs.io/en/latest/pages/documentation/models/waveform_models.html) — **Technical** model interfaces and streaming application details.
- [Which Picker Fits My Data?](https://doi.org/10.1029/2021JB023499) — **Method/Benchmark** systematic comparison of deep-learning phase pickers.
- [Generalized Phase Detection](https://github.com/interseismic/generalized-phase-detection) — **Software** generalized neural earthquake detection.
- [CRED](https://github.com/smousavi05/CRED) — **Software** convolutional-recurrent earthquake detector.
- [PhaseLink](https://github.com/interseismic/PhaseLink) — **Software** learned phase association from pick sequences.
- [PhaseLink Paper](https://arxiv.org/abs/1809.02880) — **Method** recurrent phase association.
- [PhasePApy](https://github.com/austinholland/PhasePApy) — **Software** traditional automatic phase pickers and association tools.
- [ObsPy Trigger Tutorial](https://docs.obspy.org/tutorial/code_snippets/trigger_tutorial.html) — **Software/Method** STA/LTA and related classical triggers.
- [DeepDenoiser](https://github.com/wayneweiqiang/DeepDenoiser) — **Software** seismic signal denoising.
- [RED-PAN](https://github.com/tso1257771/RED-PAN) — **Software/Research** earthquake detection and phase-picking network.
- [EQNet](https://github.com/AI4EPS/EQNet) — **Software/Research** neural detection and phase picking, including array-oriented workflows.
- [PhaseWorm](https://github.com/jmsaurel/phaseworm) — **Software** PhaseNet integration with Earthworm.
- [PickBlue](https://doi.org/10.1029/2023EA003332) — **Method** transfer-learning picker for ocean-bottom seismic data.
- [EdgePhase](https://doi.org/10.1029/2022GC010453) — **Method** graph-based multi-station phase picking.
- [PhaseNet-DAS](https://arxiv.org/abs/2302.08747) — **Method/Software** phase picking adapted to distributed acoustic sensing.
- [SeisLM](https://github.com/liutianlin0121/seisLM) — **Software/Research** self-supervised seismic waveform foundation model.
- [SeisLM Paper](https://arxiv.org/abs/2410.15765) — **Method** foundation-model pretraining for detection, picking, and classification.
- [FisH](https://arxiv.org/abs/2408.06629) — **Method/Research** end-to-end streaming single-station earthquake characterization.
- [PhaseNO](https://arxiv.org/abs/2510.15281) — **Method/Research** neural-operator approach to phase picking.
- [SeisBench DAS Examples](https://github.com/seisbench/seisbench/tree/main/examples) — **Software** DeepSubDAS and DAS model examples.

---

## 5. Pick association, event nucleation, and concurrent-event handling

Association is usually the weakest part of hobby EEW implementations. Good references preserve multiple possible events, use travel-time consistency, and explicitly handle splits, merges, outliers, dense sequences, and network edges.

- [PyOcto Source](https://github.com/yetinam/pyocto) — **Software** high-throughput four-dimensional space-time phase association.
- [PyOcto Paper](https://seismica.library.mcgill.ca/article/view/1130) — **Method/Benchmark** associator evaluation on synthetic and dense real sequences.
- [GaMMA Source](https://github.com/AI4EPS/GaMMA) — **Software** Gaussian-mixture association using arrival times and amplitudes.
- [GaMMA Paper](https://arxiv.org/abs/2109.09008) — **Method** probabilistic phase association.
- [REAL Source](https://github.com/Dal-mzhang/REAL) — **Software** rapid earthquake association and location.
- [NEIC GLASS3](https://www.usgs.gov/software/neic-glass3) — **Operational/Software** USGS graph-based global association system.
- [GLASS3 Technical Documentation](https://usgs.github.io/neic-glass3/html/index.html) — **Technical** Bayesian stacking and multi-scale nucleation.
- [GLASS3 Source](https://code.usgs.gov/ghsc/neic/algorithms/neic-glass3) — **Software** USGS implementation.
- [Qseek](https://pyrocko.github.io/qseek/) — **Software** migration, stacking, octree search, streaming picks, and source characterization.
- [QuakeMigrate](https://github.com/QuakeMigrate/QuakeMigrate) — **Software** waveform migration and coherence-based event detection/location.
- [MALMI](https://github.com/speedshi/MALMI) — **Software** machine-learning-assisted waveform migration and location.
- [Neuma](https://arxiv.org/abs/2301.02597) — **Method/Research** neural multi-event association.
- [SeisComP scautoloc](https://www.seiscomp.de/doc/apps/scautoloc.html) — **Operational/Software** traditional real-time association and location.
- [QuakeFlow](https://github.com/AI4EPS/QuakeFlow) — **Software** PhaseNet–GaMMA–ADLoc workflow reference.
- [KMA Multi-Algorithm EEW Platform](https://www.nature.com/articles/s41598-026-36429-x) — **Operational/Method** independent algorithms plus correlation and stricter single-algorithm fallback.
- [RTRI DAS/HYPOMH Method](https://www.rtri.or.jp/rd/division/rd61/rd6110/rd61100122.html) — **Method/Japanese** correlated line-array P detections followed by maximum-likelihood source estimation.

---

## 6. Hypocenter location, relocation, velocity models, and travel times

- [NonLinLoc Source](https://github.com/ut-beg-texnet/NonLinLoc) — **Software** nonlinear probabilistic earthquake location.
- [NonLinLoc Documentation](https://nlloc.clam.moe/) — **Technical** octree/grid search, likelihood functions, uncertainty, and 3-D models.
- [HYPOINVERSE](https://www.usgs.gov/software/hypoinverse-earthquake-location) — **Operational/Software** established local-network location program.
- [hypoDD USGS Reference](https://www.usgs.gov/publications/hypodd-a-program-compute-double-difference-hypocenter-locations) — **Software/Method** double-difference relocation.
- [hypoDD Software Page](https://www.ldeo.columbia.edu/~felixw/hypoDD.html) — **Software** source, documentation, and examples.
- [GrowClust3D.jl](https://github.com/dttrugman/GrowClust3D.jl) — **Software** hierarchical relative relocation with 3-D support.
- [Original GrowClust](https://github.com/dttrugman/GrowClust) — **Software** cluster-based relative relocation.
- [ADLoc](https://github.com/AI4EPS/ADLoc) — **Software** automatic-differentiation earthquake location.
- [VELEST](https://seg.ethz.ch/software/velest.html) — **Software/Historical** joint hypocenter and one-dimensional velocity-model inversion.
- [tomoDD](https://www.ldeo.columbia.edu/~felixw/tomoDD.html) — **Software/Method** double-difference tomography.
- [HypoXPy](https://pypi.org/project/hypoxpy/) — **Software** Python location package and experimental locator interface.
- [SeisComP Locator Framework](https://www.seiscomp.de/doc/base/concepts/locators.html) — **Technical** LocSAT, iLoc, NonLinLoc, and locator integration.
- [TauP Toolkit](https://github.com/crotwell/TauP) — **Software** one-dimensional seismic travel-time calculation.
- [Pyrocko Cake](https://pyrocko.org/docs/current/library/reference/cake.html) — **Software** travel-time and ray-path computation.
- [SCEC Unified Community Velocity Model](https://github.com/SCECcode/UCVMC) — **Software/Data** access layer for Southern California velocity models.
- [SCEC Community Velocity Models](https://www.scec.org/research/cvm) — **Data/Technical** regional 3-D crustal models.
- [FM3D/FMTOMO](https://rses.anu.edu.au/~nick/fm3d.html) — **Software** fast-marching travel times and tomography.
- [ak135 Earth Model Reference](https://doi.org/10.1111/j.1365-246X.1995.tb03540.x) — **Method/Data** widely used global one-dimensional model.

---

## 7. Magnitude, spectra, focal mechanisms, moment tensors, and source inversion

SourceSpec, Grond, BEAT, MTUQ, SKHASH, and SCARDEC cover substantially different inverse problems and uncertainty treatments. They are better references than inventing ad hoc magnitude or focal-mechanism equations.

- [SourceSpec Documentation](https://sourcespec.readthedocs.io/en/latest/index.html) — **Software** spectral moment, corner frequency, stress drop, radiated energy, attenuation, and clipping detection.
- [SourceSpec Source](https://github.com/SeismicSource/sourcespec) — **Software** current implementation.
- [SourceSpec Test Runs](https://github.com/SeismicSource/sourcespec_testruns) — **Data/Software** reproducible examples in several waveform formats.
- [Chimer](https://github.com/pyrocko/chimer) — **Software/Research** moment magnitude from observed peak ground motions and synthetic Green’s functions.
- [surfQuake Source Workflow](https://projectisp.github.io/surfquaketutorial.github.io/) — **Software** magnitude, polarity, focal mechanism, and Bayesian moment-tensor workflow.
- [MTtime](https://github.com/LLNL/mttime) — **Software** time-domain full and deviatoric moment-tensor inversion.
- [Grond](https://pyrocko.org/grond/) — **Software** probabilistic joint inversion of waveforms, GNSS, InSAR, point sources, and finite faults.
- [BEAT](https://pyrocko.org/beat/) — **Software** Bayesian multi-dataset source inversion.
- [MTfit Documentation](https://djpugh.github.io/MTfit/) — **Software/Restricted-use** Bayesian focal mechanism and moment-tensor inversion.
- [MTUQ Source](https://github.com/mtuqorg/mtuq) — **Software** moment tensor and point-force inversion with uncertainty.
- [MTUQ Paper](https://academic.oup.com/gji/article/241/2/1373/8052011) — **Method** framework design and sampling approaches.
- [ISOLA-ObsPy](https://github.com/vackar/isola) — **Software** waveform moment-tensor inversion.
- [SKHASH Source](https://code.usgs.gov/esc/SKHASH) — **Software** modern HASH-derived focal-mechanism inversion.
- [SKHASH Paper](https://www.usgs.gov/publications/skhash-a-python-package-computing-earthquake-focal-mechanisms) — **Method** uncertainty-aware polarity and S/P-ratio focal mechanisms.
- [SCARDEC](https://scardec.projects.sismo.ipgp.fr/) — **Data/Method** source-time functions and rapid source characterization.
- [MT5](https://robmccaffrey.github.io/MT5/MT5.html) — **Historical/Software** teleseismic waveform moment-tensor and double-couple inversion.
- [Global CMT Catalog](https://www.globalcmt.org/) — **Data** authoritative centroid moment tensors.
- [EarthScope Source Time Function Product](https://ds.iris.edu/ds/products/stf/) — **Data** source-time-function estimates.
- [Pyrocko Fomosto](https://pyrocko.org/docs/current/apps/fomosto/index.html) — **Software** Green’s-function store construction and management.
- [Instaseis](https://instaseis.net/) — **Software** rapid extraction of synthetic seismograms from precomputed databases.
- [EarthScope Syngine](https://ds.iris.edu/ds/products/syngine/) — **Data/API** on-demand synthetic seismograms.
- [TEAM Source](https://github.com/yetinam/TEAM) — **Software/Research** probabilistic real-time magnitude, location, and PGA prediction.
- [TEAM Paper](https://doi.org/10.1093/gji/ggaa609) — **Method** transformer earthquake alerting model.
- [TEAM-LM Paper](https://doi.org/10.1093/gji/ggab139) — **Method** waveform-based real-time magnitude and location.
- [Gempa Rapid Moment Tensor](https://www.gempa.de/products/moment-tensor/) — **Commercial/Technical** body-, surface-, mantle-, and W-phase inversion integrated with SeisComP.
- [SCARDEC Source-Time-Function Paper](https://doi.org/10.1016/j.pepi.2016.05.012) — **Method** broadband source-time-function extraction.
- [IRIS/USGS ComCat Product Documentation](https://earthquake.usgs.gov/data/comcat/index.php) — **Data/Technical** origins, magnitudes, phases, focal mechanisms, tensors, and finite-fault products.

---

## 8. Finite rupture, GNSS, geodesy, and stress transfer

- [Original FinDer Paper](https://doi.org/10.1111/j.1365-246X.2012.05657.x) — **Method** finite-fault detection from spatial high-frequency ground-motion patterns.
- [SeisComP scfinder/FinDer Documentation](https://docs.gempa.de/sed-eew/current/apps/scfinder.html) — **Technical/Restricted-source** operational finite-fault integration.
- [SED-EEW SeisComP Contributions](https://github.com/SED-EEW/SED-EEW-SeisComP-contributions) — **Software** strong-motion envelopes, Virtual Seismologist, FinDer interfaces, and dissemination modules.
- [REGARD Real-Time GEONET Finite-Fault Paper](https://agupubs.onlinelibrary.wiley.com/doi/full/10.1002/2016JB013485) — **Operational/Method** real-time GNSS centroid and finite-fault estimation.
- [GEONET Technical Overview](https://web1.gsi.go.jp/ENGLISH/geonet_english.html) — **Operational/Data** Japan’s nationwide GNSS network.
- [GSI Crustal Movement Monitoring](https://www.gsi.go.jp/kanshi/index_e.html) — **Operational/Data** geodetic monitoring products.
- [G-FAST Source](https://github.com/pnsn/GFAST) — **Software/Research** geodetic first approximation of size and timing.
- [Real-Time GNSS and Finite-Fault Evaluation](https://agupubs.onlinelibrary.wiley.com/doi/full/10.1029/2018JB016935) — **Method** G-FAST/G-larmS-style large-event estimation.
- [BEFORES 3-D Distributed-Slip Evaluation](https://www.usgs.gov/publications/potential-impact-three-dimensional-distributed-slip-models-derived-real-time-gnss-data) — **Method** recent real-time GNSS finite-fault assessment.
- [M-LARGE](https://agupubs.onlinelibrary.wiley.com/doi/full/10.1029/2023JB027255) — **Method/Research** deep-learning large-earthquake magnitude estimation from GNSS.
- [Local Seismogeodetic EEW](https://doi.org/10.1002/2016JB013766) — **Method** collocated GNSS and accelerometer integration.
- [MudPy](https://github.com/dmelgarm/MudPy) — **Software** kinematic rupture modeling, forward modeling, inversion, and FakeQuakes generation.
- [SRCMOD](http://equake-rc.info/srcmod/) — **Data** published finite-fault rupture models.
- [USGS Finite-Fault Products](https://earthquake.usgs.gov/data/finitefault/) — **Data/Technical** rapid and reviewed finite-fault products.
- [elastic_stresses_py](https://github.com/kmaterna/elastic_stresses_py) — **Software** elastic dislocation and Coulomb stress calculations.
- [Seismicity-Stress Slip Mapping](https://github.com/alomax/seismicity_stress) — **Software/Method** infer finite slip through seismicity–Coulomb-stress spatial correlation.
- [USGS Coulomb 3](https://www.usgs.gov/software/coulomb-3) — **Software** static stress change and fault interaction.
- [Grond Finite-Fault Inversion](https://pyrocko.org/grond/) — **Software** probabilistic seismic-geodetic finite-source inversion.
- [BEAT Distributed-Slip Inversion](https://pyrocko.org/beat/) — **Software** Bayesian finite-source and deformation inversion.

---

## 9. Ground motion, instrumental intensity, site response, and impact fields

ShakeMap and OpenQuake provide strong ground-motion and uncertainty references, while Japanese instrumental-intensity and long-period-motion methods provide important products that MMI-only designs miss.

- [USGS ShakeMap Source](https://code.usgs.gov/ghsc/esi/shakemap) — **Operational/Software** observed and predicted shaking-field generation.
- [ShakeMap Manual](https://ghsc.code-pages.usgs.gov/esi/shakemap/manual4_0/) — **Technical** GMPEs, observations, uncertainty, site correction, and interpolation.
- [OpenQuake Engine](https://github.com/gem/oq-engine) — **Software** probabilistic hazard and risk computation.
- [OpenQuake Documentation](https://docs.openquake.org/oq-engine/) — **Technical** hazard, risk, source, and ground-motion modeling.
- [OpenQuake hazardlib](https://docs.openquake.org/oq-engine/latest/manual/api-reference/hazardlib.html) — **Software** extensive GMPE, source, rupture, and intensity-model library.
- [OpenSHA](https://opensha.org/) — **Software** seismic hazard, earthquake rupture forecasts, and ground-motion calculations.
- [SCEC Broadband Platform](https://github.com/SCECcode/bbp) — **Software** broadband synthetic ground-motion workflow.
- [SCEC CyberShake](https://scec.usc.edu/scecpedia/CyberShake) — **Software/Method** physics-based probabilistic ground-motion simulation.
- [PEER NGA-West2](https://ngawest2.berkeley.edu/) — **Data/Method** ground-motion database and model-development resources.
- [Center for Engineering Strong Motion Data](https://www.strongmotioncenter.org/) — **Data** strong-motion records and engineering products.
- [European Strong-Motion Database](https://esm-db.eu/) — **Data** waveform, response spectra, and metadata.
- [Geopsy](https://www.geopsy.org/index.html) — **Software** ambient vibration, dispersion, array processing, and site characterization.
- [pystrata](https://github.com/arkottke/pystrata) — **Software** equivalent-linear and nonlinear site-response analysis.
- [Strata](https://github.com/arkottke/strata) — **Software** one-dimensional site-response analysis.
- [OpenSees](https://opensees.berkeley.edu/) — **Software** structural and geotechnical dynamic-response simulation.
- [Real-Time Seismic Intensity and Damage Indicators](https://www.jstage.jst.go.jp/article/jaee2001/7/2/7_2_235/_article/-char/ja/) — **Method/Japanese** real-time intensity, SI, PGA, and damage relationships.
- [Predicting the Rise of Real-Time Seismic Intensity](https://www.jstage.jst.go.jp/article/jaee/22/1/22_1_36/_article/-char/ja/) — **Method/Japanese** causal intensity-rise prediction.
- [JMA Long-Period Ground-Motion Classes](https://www.jma.go.jp/jma/kishou/know/jishin/ltpgm_explain/about_level.html) — **Official/Method** velocity-response-spectrum-based long-period classes.
- [JMA Long-Period EEW Criteria](https://www.jma.go.jp/jma/kishou/know/jishin/eew/lpgm_start/lpgm_start.html) — **Operational** long-period motion added to warning criteria.
- [NIED Strong-Motion Monitor](https://www.kmoni.bosai.go.jp/) — **Operational/Data** real-time strong-motion and intensity display.
- [NIED Long-Period Ground-Motion Monitor](https://www.lmoni.bosai.go.jp/monitor/) — **Operational/Data** long-period-motion products.
- [ShakingAlarm](https://doi.org/10.1785/0120170105) — **Method** time-dependent anisotropic ground-motion propagation and predicted shaking contours.
- [Limits of EEW Accuracy and Alert Strategy](https://www.usgs.gov/publications/limits-earthquake-early-warning-accuracy-and-best-alerting-strategy) — **Method** irreducible ground-motion variability and decision tradeoffs.
- [RTRI DISER](https://www.rtri.or.jp/rd/division/rd61/rd6110/rd61100120.html) — **Operational/Method/Japanese** rapid corridor shaking, damage, inspection, and recovery estimation.
- [RTRI Site Amplification from Temporary Arrays](https://www.rtri.or.jp/rd/division/rd61/rd6110/rd61100121.html) — **Method/Japanese** site-response estimation for railway corridors.
- [Taiwan Real-Time MEMS ShakeMaps](https://doi.org/10.3390/s21030943) — **Operational/Method** dense low-cost PGA, PGV, intensity, and spectral-acceleration maps.

---

## 10. Earthquake early-warning systems and distinct regional methods

Operational agencies often publish methods and performance without releasing source code. These references are still essential because they document failure modes, alert policy, telemetry architecture, and techniques that do not appear in open repositories. JMA’s source-based plus PLUM design and KMA’s correlated multi-algorithm architecture are especially useful contrasting models.

### United States and ShakeAlert

- [ShakeAlert Main Site](https://www.shakealert.org/) — **Operational** system overview and partner resources.
- [ShakeAlert Technical Resources](https://www.shakealert.org/technical-partner-resources/) — **Operational/Technical** message delivery, partner architecture, and implementation material.
- [ShakeAlert Public Performance Archive](https://earthquake.usgs.gov/data/shakealert/) — **Data** historical alert products and performance reports.
- [ShakeAlert Version 3 Technical Paper](https://www.shakealert.org/wp-content/uploads/2025/03/ShakeAlert_Version3_BSSA_revision_2_Clean.pdf) — **Operational/Method** current algorithm architecture and alert behavior.
- [ShakeAlert Performance 2019–2023](https://www.usgs.gov/publications/status-and-performance-shakealertr-earthquake-early-warning-system-2019-2023) — **Operational/Benchmark** false, missed, edge, and location failures.
- [Synthetic and Paired-Earthquake ShakeAlert Testing](https://www.usgs.gov/publications/testing-shakealert-earthquake-early-warning-system-using-synthesized-earthquake) — **Method/Benchmark** concurrent, offshore, large-rupture, and out-of-network tests.
- [EEWDisplay](https://www.shakealert.org/technical-partner-resources/eewdisplay/) — **Technical** restricted ShakeAlert display reference.
- [ShakeAlert GeoJSON and ComCat Products](https://earthquake.usgs.gov/data/shakealert/) — **Data** post-event product structure and revisions.

### Japan

- [JMA EEW Technical Mechanism](https://www.jma.go.jp/jma/kishou/know/jishin/eew/shikumi/shikumi.html) — **Operational/Japanese** source estimation, intensity prediction, PLUM, network, and dissemination.
- [JMA IPF Introduction](https://www.jma.go.jp/jma/press/1612/13a/EEW_kaizen_201612.html) — **Operational/Japanese** integrated particle-filter method for simultaneous events.
- [JMA IPF and PLUM Explanation](https://www.jma.go.jp/jma/kishou/books/hakusho/2021/index2.html) — **Technical/Japanese** integrated arrival-time/amplitude processing and source-free shaking prediction.
- [JMA EEW Warning and Forecast Criteria](https://www.jma.go.jp/jma/kishou/know/jishin/eew/shikumi/shousai.html) — **Operational/Japanese** issuance thresholds and observation requirements.
- [JMA EEW Historical Event Pages](https://www.data.jma.go.jp/eew/data/nc/pub_hist/) — **Data/Japanese** revision-by-revision event timelines, magnitudes, locations, and intensity predictions.
- [JMA Long-Period EEW Criteria](https://www.jma.go.jp/jma/kishou/know/jishin/eew/lpgm_start/lpgm_start.html) — **Operational/Japanese** long-period-motion warning integration.

### South Korea

- [KMA Multi-Algorithm Platform](https://www.nature.com/articles/s41598-026-36429-x) — **Operational/Method** ElarmS, RTLoc, MAXEL, correlation analysis, and strict single-algorithm fallback.
- [KMA Paper on PubMed Central](https://pmc.ncbi.nlm.nih.gov/articles/PMC12902117/) — **Open full text** alternate access.

### Taiwan

- [Development of EEW in Taiwan](https://agupubs.onlinelibrary.wiley.com/doi/10.1029/2008GL036596) — **Operational/Method** virtual subnetwork, \(P_d\), \(\tau_c\), and \(\tau_p^{max}\).
- [Taiwan EEW Technology Progress](https://www.fujipress.jp/jdr/dr/dsstr000400040530/) — **Method** regional and onsite system integration.
- [ShakingAlarm](https://doi.org/10.1785/0120170105) — **Method** source-independent time-dependent PGA propagation.
- [P-Alert Real-Time ShakeMaps](https://doi.org/10.3390/s21030943) — **Operational/Method** dense MEMS-based shaking fields.
- [P-Alert Performance for the 2024 Hualien Earthquake](https://www.nature.com/articles/s41598-025-97748-z) — **Method/Benchmark** large recent Taiwan event.
- [Taiwan State of the Art](https://www.usgs.gov/publications/state-art-and-progress-earthquake-early-warning-system-taiwan) — **Technical review** operational methods and progress.
- [eBEAR Taiwan EEW Research](https://tdr.lib.ntu.edu.tw/handle/123456789/4645) — **Method/Thesis** evolving regional architecture.

### Mexico

- [CENAPRED SASMEX Explanation](https://www.gob.mx/cenapred/articulos/conocemas-como-funciona-la-alerta-sismica) — **Operational/Spanish** Mexican seismic alert architecture.
- [SEGOB SASMEX Explanation](https://www.gob.mx/segob/en/articulos/como-funciona-la-alertasismica) — **Operational** public and institutional description.
- [Evolution of SASMEX](https://doi.org/10.1785/gssrl.80.5.694) — **Method/Operational history** Mexican regional warning network.
- [Evaluation of the \(2(t_s-t_p)\) Algorithm](https://doi.org/10.1785/0120150330) — **Method** rapid magnitude/source-distance processing.
- [SASMEX P-Wave Energy Algorithm](https://doi.org/10.1785/0120170115) — **Method** early radiated P-wave energy for warning classification.

### Italy, Switzerland, and central Europe

- [PRESTo](https://www.prestoews.org/about.php) — **Software/Historical** regional EEW.
- [INGV PRESTo Configuration Report](https://collane-editoriali.ingv.it/index.php/rt/en/article/view/491) — **Technical/Italian** operational configuration.
- [PRESTo@CE3RN](https://doi.org/10.1007/s11069-016-2695-0) — **Operational/Method** cross-border regional EEW.
- [SED-EEW SeisComP Contributions](https://github.com/SED-EEW/SED-EEW-SeisComP-contributions) — **Software** envelope, magnitude, FinDer, broker, and logging modules.
- [EEWD](https://github.com/SED-EEW/EEWD) — **Software** QuakeML-RT warning display and local ground-motion calculation.
- [Swiss EEW Research](https://www.seismo.ethz.ch/en/research-and-teaching/fields_of_research/earthquake-early-warning/) — **Technical** Virtual Seismologist, FinDer, and Swiss implementation context.

### China

- [China High-Speed Railway EEW Technologies](https://www.sciopen.com/article/10.1108/RS-11-2023-0046) — **Operational/Method** acquisition, decision, braking, and measured end-to-end delays.
- [Continuous SVM Magnitude Prediction for High-Speed Rail](https://www.sciopen.com/article/10.1108/RS-04-2022-0002) — **Method** time-evolving magnitude estimation from early P-wave features.
- [Combined High-Speed-Rail Monitoring and Warning](https://doi.org/10.1016/j.geog.2017.07.001) — **Method** staged P-wave warning and ground-motion confirmation.
- [Early P-Wave-Energy Railway Warning](https://jvs.sjtu.edu.cn/EN/Y2018/V37/I19/14) — **Method/Chinese** \(IV^2\), \(\tau_c\), and railway warning levels.
- [High-Speed-Rail Warning Decision under Complex Conditions](https://doi.org/10.1093/tse/tdad034) — **Method** combined PGA and environmental-risk decision logic.
- [Simplified High-Speed-Rail Threshold Method](https://www.nature.com/articles/s41598-025-17842-0) — **Method** train–track dynamics and derailment-based threshold design.
- [Hybrid PLUM and Machine-Learning Ground-Motion Prediction](https://seismica.library.mcgill.ca/article/view/2194) — **Method/Research** source-free propagation combined with learned forecasting.
- [EarthX Intelligent Earthquake Monitoring System](https://en.ustc.edu.cn/info/1110/3295.htm) — **Research/Technical** Chinese AI monitoring architecture.

### Open and experimental systems

- [OpenEEW](https://github.com/openeew/openeew) — **Software/Hardware** open low-cost sensor ecosystem.
- [GlobalQuake](https://github.com/xspanger3770/GlobalQuake) — **Historical/Software** independent public-waveform EEW experiment.
- [TEAM](https://github.com/yetinam/TEAM) — **Research** end-to-end probabilistic EEW model.
- [EEWD](https://github.com/SED-EEW/EEWD) — **Software** open warning client.
- [PRESTo](https://www.prestoews.org/) — **Historical/Software** complete regional warning implementation.

---

## 11. Japanese railway, onsite, ocean-bottom, and impact-processing methods

These are unusually valuable because they describe deployed or near-deployed techniques that are not represented well in English-language GitHub surveys. RTRI documents transparent single-station, threshold, OBS, DAS, ML, impact, and site-response methods.

- [RTRI Seismic Analysis Laboratory](https://www.rtri.or.jp/rd/division/rd61/rd6110/) — **Official/Japanese** index of railway seismic research.
- [C-Δ Early Source Estimation](https://www.rtri.or.jp/rd/division/rd61/rd6110/rd61100114.html) — **Method/Japanese** one-second P-wave distance, azimuth, magnitude, and noise discrimination.
- [Sub-Second P-Wave Threshold Using Historical S/P Ratios](https://www.rtri.or.jp/rd/division/rd61/rd6110/rd61100115.html) — **Method/Japanese** site-calibrated local protective action.
- [Railway EEW Machine Learning](https://www.rtri.or.jp/rd/division/rd61/rd6110/rd61100116.html) — **Method/Japanese** RNN noise discrimination and CNN source estimation.
- [Ocean-Bottom Seismometers for Railway EEW](https://www.rtri.or.jp/rd/division/rd61/rd6110/rd61100118.html) — **Operational/Method/Japanese** seafloor attenuation, amplification, quality, and communication handling.
- [Multi-OBS Huge-Earthquake Threshold Method](https://www.rtri.or.jp/eng/rd/seika/2023/01-01.html) — **Method/English** precomputed multi-station offshore thresholds.
- [DAS Early Hypocenter Estimation](https://www.rtri.or.jp/rd/division/rd61/rd6110/rd61100122.html) — **Method/Japanese** coherent line-array detections and HYPOMH maximum-likelihood location.
- [DISER Rapid Damage and Inspection Support](https://www.rtri.or.jp/rd/division/rd61/rd6110/rd61100120.html) — **Operational/Method/Japanese** post-event corridor impact estimation.
- [Temporary-Array Site Amplification](https://www.rtri.or.jp/rd/division/rd61/rd6110/rd61100121.html) — **Method/Japanese** rapid site-response characterization.
- [English RTRI Ocean-Bottom EEW Overview](https://www.rtri.or.jp/eng/rd/seika/2014/01_03.html) — **Method/English** older implementation overview.
- [JMA N-net Operational Integration](https://www.jma.go.jp/jma/press/2603/06b/20260306_N-net.html) — **Operational/Japanese** coastal and offshore Nankai network integration.
- [NIED MOWLAS](https://www.mowlas.bosai.go.jp/) — **Operational/Data** integrated land and seafloor observation networks.
- [K-NET and KiK-net](https://www.kyoshin.bosai.go.jp/) — **Data/Operational** surface and borehole strong-motion records.
- [Hi-net](https://www.hinet.bosai.go.jp/) — **Data/Operational** high-sensitivity seismic network.
- [F-net](https://www.fnet.bosai.go.jp/) — **Data/Operational** broadband and moment-tensor network.
- [NIED Seafloor Observation Portal](https://www.seafloor.bosai.go.jp/) — **Data/Operational** S-net and DONET access.
- [JMA Quarterly Journal of Seismology Archive](https://www.jma.go.jp/jma/kishou/books/kenshin/kenshin3.html) — **Technical/Japanese** agency methodology and operational analyses.
- [JMA Long-Period Prediction Working Group](https://www.jma.go.jp/jma/kishou/shingikai/jishin/tyoshuki_joho_kentokai/wg3/index20171213.html) — **Technical/Japanese** prediction methods, APIs, and implementation studies.
- [Real-Time Intensity Rise Prediction](https://www.jstage.jst.go.jp/article/jaee/22/1/22_1_36/_article/-char/ja/) — **Method/Japanese** intensity time-series forecasting.
- [Real-Time Intensity and Damage Correlation](https://www.jstage.jst.go.jp/article/jaee2001/7/2/7_2_235/_article/-char/ja/) — **Method/Japanese** causal warning metric design.

---

## 12. Distributed acoustic sensing, fiber sensing, and submarine cables

DAS should be studied as a correlated array with common-mode cable, interrogator, coupling, and orientation effects—not as thousands of independent seismometers. Real-time DAS EEW, offshore detection, ML picking, and data-format work are now sufficiently mature to justify a separate architecture track.

- [DAS Data Analysis Ecosystem](https://dasdae.org/) — **Software ecosystem** array-oriented DAS data standards and tooling.
- [DASCore](https://dascore.org/) — **Software** Python DAS data structures, transforms, I/O, and processing.
- [XDAS](https://xdas.readthedocs.io/en/stable/) — **Software** labeled multidimensional DAS processing.
- [DASPy](https://github.com/HMZ-03/DASPy) — **Software** DAS preprocessing, denoising, detection, and visualization.
- [DASPy Paper](https://doi.org/10.1785/0220240124) — **Method/Software** package design and processing methods.
- [Lightguide](https://doi.org/10.5281/zenodo.6580579) — **Software** DAS processing toolkit.
- [dEPIC Real-Time DAS EEW](https://www.nature.com/articles/s41598-025-30568-3) — **Method/Prototype** real-time offshore DAS integration with EEW.
- [Real-Data Offshore DAS EEW](https://doi.org/10.1785/0320230018) — **Method** offshore earthquake warning from fiber observations.
- [PhaseNet-DAS](https://arxiv.org/abs/2302.08747) — **Method/Software** ML phase picking for fiber arrays.
- [DASPack](https://arxiv.org/abs/2507.16390) — **Software/Research** scalable DAS processing framework.
- [DASexplorer](https://zenodo.org/records/21032550) — **Software** DAS visualization and exploration.
- [SeisBench DAS Models](https://github.com/seisbench/seisbench/tree/main/examples) — **Software** DeepSubDAS and DAS training examples.
- [SMART Cables](https://www.smartcables.org/) — **Operational/Technical** telecom cables with seismic, pressure, and temperature sensors.
- [Submarine Optical-Fiber Earthquake Sensing](https://arxiv.org/abs/1801.02698) — **Method** polarization-based transoceanic cable sensing.
- [University of Washington Fiber Lab OOI Experiment](https://fiberlab.uw.edu/projects/ooi/) — **Research** live telecommunications and offshore DAS coexistence.
- [DAS Research Coordination Network](https://www.dasrcn.org/) — **Technical community** standards, workshops, datasets, and methods.
- [SUBMERSE](https://submerse.eu/) — **Research infrastructure** submarine telecom cable sensing and ocean observatories.
- [RTRI DAS Hypocenter Method](https://www.rtri.or.jp/rd/division/rd61/rd6110/rd61100122.html) — **Method/Japanese** line-array P-wave coherence and rapid location.

---

## 13. Numerical wave propagation, dynamic rupture, earthquake cycles, and tsunami simulation

The main high-quality modeling references span spectral elements, discontinuous Galerkin, finite differences, finite elements, precomputed Green’s functions, earthquake-cycle simulators, and shallow-water tsunami solvers.

### Seismic wave propagation and rupture

- [SPECFEM2D](https://github.com/SPECFEM/specfem2d) — **Software** 2-D acoustic, elastic, anisotropic, and poroelastic wave propagation.
- [SPECFEM3D Cartesian](https://github.com/SPECFEM/specfem3d) — **Software** regional 3-D spectral-element wave simulation.
- [SPECFEM3D Globe](https://github.com/SPECFEM/specfem3d_globe) — **Software** global seismic wave propagation.
- [SeisSol](https://github.com/SeisSol/SeisSol) — **Software** high-order discontinuous-Galerkin wave propagation and dynamic rupture.
- [SeisSol Documentation](https://seissol.readthedocs.io/) — **Technical** meshing, friction, rupture, off-fault plasticity, and HPC deployment.
- [OpenSWPC](https://github.com/OpenSWPC/OpenSWPC) — **Software/Japanese** finite-difference wave propagation with topography, ocean, attenuation, MPI, and GPU support.
- [PyLith](https://github.com/geodynamics/pylith) — **Software** quasi-static and dynamic crustal deformation, friction, creep, and spontaneous rupture.
- [PyLith Documentation](https://pylith.readthedocs.io/) — **Technical** fault constitutive models, meshing, and Green’s functions.
- [AxiSEM3D](https://github.com/AxiSEMunity/AxiSEM3D) — **Software** large-scale 3-D spectral-element wave propagation.
- [SW4](https://github.com/geodynamics/sw4) — **Software** fourth-order finite-difference regional wave propagation.
- [pySW4](https://shaharkadmiel.github.io/pySW4/) — **Software** SW4 preprocessing, postprocessing, and runtime visualization.
- [Salvus Documentation](https://mondaic.com/docs/) — **Commercial/Technical** modern spectral-element simulation and inversion.
- [Instaseis](https://instaseis.net/) — **Software** rapid synthetic seismograms from reciprocal databases.
- [EarthScope Syngine](https://ds.iris.edu/ds/products/syngine/) — **API/Data** remote Instaseis synthetic generation.
- [Devito Seismic Tutorials](https://www.devitoproject.org/examples/seismic/tutorials/) — **Software/Method** symbolic finite-difference modeling and inversion.
- [PySIT](https://pysit.org/) — **Software** seismic imaging and inversion research framework.
- [SimPEG](https://simpeg.xyz/) — **Software** geophysical simulation and inverse problems.
- [Fatiando a Terra](https://www.fatiando.org/) — **Software** geophysical modeling, inversion, and data processing.
- [QuakeT](https://gemsciencetools.github.io/quakeT/) — **Software** synthetic datasets and hazard-model compatibility testing.
- [Thrase.jl](https://github.com/Thrase/Thrase.jl) — **Software/Research** high-order finite-difference earthquake-cycle and rupture simulation.

### Earthquake-cycle and rupture-sequence simulation

- [QDYN](https://github.com/ydluo/qdyn) — **Software** quasi-dynamic rate-and-state earthquake-cycle simulator.
- [SEAS Benchmark](https://strike.scec.org/cvws/seas/) — **Benchmark** community comparison of earthquake-cycle simulators.
- [RSQSim](https://github.com/kevinmilner/rsqsim) — **Software/Research** long synthetic earthquake catalogs from fault-system simulations.
- [MudPy](https://github.com/dmelgarm/MudPy) — **Software** rupture modeling, inversion, and synthetic strong motion.
- [SCEC Broadband Platform](https://github.com/SCECcode/bbp) — **Software** deterministic and stochastic broadband ground-motion simulation.
- [SCEC CyberShake](https://scec.usc.edu/scecpedia/CyberShake) — **Method/Infrastructure** physics-based hazard simulation.

### Tsunami generation, propagation, and inversion

- [GeoClaw](https://www.clawpack.org/geoclaw.html) — **Software** adaptive finite-volume tsunami, storm-surge, and inundation modeling.
- [Clawpack](https://www.clawpack.org/) — **Software** hyperbolic conservation-law solvers underlying GeoClaw.
- [JAGURS](https://github.com/jagurs-admin/jagurs) — **Software/Japanese** linear, nonlinear, dispersive, elastic-loading, and stratified-ocean tsunami simulation.
- [JAGURS 2024 Release](https://zenodo.org/records/11238687) — **Software/Versioned** documented release.
- [Tsunami-HySEA](https://github.com/edanya-uma/Tsunami-HySEA) — **Software** GPU shallow-water tsunami generation and propagation.
- [HySEA Technical Site](https://edanya.uma.es/hysea/) — **Technical** tsunami, landslide, multilayer, and other geophysical-flow models.
- [TANDEM](https://tomographyyy.github.io/tandem/) — **Software/Method** adjoint dispersive tsunami synthesis and source inversion.
- [ANUGA](https://github.com/GeoscienceAustralia/anuga_core) — **Software** shallow-water inundation, flood, storm-surge, and tsunami modeling.
- [Tsunami Back-Projection with Ocean-Bottom Pressure Data](https://doi.org/10.1029/2022JC018480) — **Method** pressure-array imaging of tsunami excitation.
- [JAGURS Fault-Parameter Inversion Framework](https://zenodo.org/records/18521698) — **Software/Research** Bayesian optimization of tsunami-source parameters.
- [HydroUQ](https://github.com/NHERI-SimCenter/HydroUQ) — **Software** structural response and uncertainty under tsunami and storm-surge loading.

---

## 14. Ambient-noise processing, monitoring, correlation, and matched filtering

NoisePy and MSNoise cover ambient-noise interferometry and velocity-change monitoring; EQcorrscan and fast matched-filter tools are valuable for weak-event and repeating-event detection.

- [NoisePy](https://github.com/noisepy/NoisePy) — **Software** ambient-noise cross-correlation, stacking, dispersion, and \(dv/v\) monitoring.
- [MSNoise](https://msnoise.org/doc/master/) — **Software** configurable ambient-noise monitoring and velocity-change workflows.
- [SeisNoise.jl](https://github.com/tclements/SeisNoise.jl) — **Software** Julia ambient-noise processing.
- [C4 Project](https://github.com/Denolle-Lab/C4-Project.jl) — **Software/Research** cloud-scale ambient-noise processing.
- [EQcorrscan](https://github.com/eqcorrscan/EQcorrscan) — **Software** matched-filter and template-based earthquake detection.
- [Fast Matched Filter](https://github.com/beridel/fast_matched_filter) — **Software** accelerated multi-channel template matching.
- [MatchAndLocate](https://github.com/beridel/MatchAndLocate) — **Software** matched-filter detection and relative location.
- [FAST](https://github.com/stanford-futuredata/FAST) — **Software/Method** fingerprint-based similar-event discovery without templates.
- [REDPy](https://github.com/ahotovec/REDPy) — **Software** repeating-earthquake detection and clustering.
- [ObsPy Correlation Detector](https://docs.obspy.org/packages/autogen/obspy.signal.cross_correlation.correlation_detector.html) — **Software** template detection.
- [Pyrocko Lassie](https://pyrocko.org/docs/current/apps/lassie/index.html) — **Software** waveform stacking and source detection.
- [SeisGo](https://github.com/xtyangpsp/SeisGo) — **Software** ambient-noise, waveform, and seismic processing utilities.
- [Optimal Noise-Correlation Stacking](https://doi.org/10.1093/gji/ggac410) — **Method** statistically improved noise stacking.
- [Coda-Wave \(dv/v\) Method Comparison](https://doi.org/10.1093/gji/ggab140) — **Method** time-, frequency-, and wavelet-domain monitoring comparison.

---

## 15. Public datasets, benchmark corpora, and observation networks

### Global and regional services

- [FDSN Network Registry](https://www.fdsn.org/networks/) — **Data** network codes and citations.
- [EarthScope Data Services](https://service.earthscope.org/) — **Data/API** waveform, metadata, events, availability, and quality.
- [ORFEUS EIDA](https://www.orfeus-eu.org/data/eida/) — **Data** European waveform federation and routing.
- [GEOFON](https://geofon.gfz-potsdam.de/) — **Data/Operational** global broadband network and event products.
- [NCEDC](https://ncedc.org/) — **Data** northern California waveforms, catalogs, and real-time services.
- [SCEDC](https://scedc.caltech.edu/) — **Data** southern California waveforms, catalogs, and station metadata.
- [USGS ComCat](https://earthquake.usgs.gov/data/comcat/index.php) — **Data** authoritative U.S. event products and contributing networks.
- [ISC Bulletin](https://www.isc.ac.uk/iscbulletin/) — **Data** reviewed global arrivals and hypocenters.
- [EMSC Data Services](https://www.emsc-csem.org/Earthquake_information/services/) — **Data/API** European-Mediterranean rapid event services.
- [ShakeAlert Public Archive](https://earthquake.usgs.gov/data/shakealert/) — **Data** warning revisions and system performance.
- [JMA EEW History](https://www.data.jma.go.jp/eew/data/nc/pub_hist/) — **Data/Japanese** revision-level warning records.

### Machine-learning datasets

- [SeisBench Datasets](https://seisbench.readthedocs.io/en/stable/pages/documentation/data.html) — **Data/Software** unified access to many labeled waveform datasets.
- [STEAD](https://github.com/smousavi05/STEAD) — **Data** global earthquake and noise waveform dataset.
- [INSTANCE](https://doi.org/10.13127/instance) — **Data** Italian seismic waveform dataset with picks and metadata.
- [DiTing Dataset Paper](https://doi.org/10.1785/0220200121) — **Data/Method** large Chinese regional waveform dataset.
- [TEAM Datasets and Download Tools](https://github.com/yetinam/TEAM) — **Data/Software** Italy, Chile, and Japan EEW datasets.
- [OpenEEW AWS Dataset](https://registry.opendata.aws/grillo-openeew/) — **Data** raw low-cost accelerometer archive.
- [PhaseNet Training and Evaluation Data Tools](https://github.com/AI4EPS/PhaseNet) — **Data/Software** preprocessing and model examples.
- [SeisLM](https://github.com/liutianlin0121/seisLM) — **Data/Research** multi-dataset self-supervised waveform pretraining.

### Japan

- [K-NET and KiK-net](https://www.kyoshin.bosai.go.jp/) — **Data** strong-motion surface and borehole recordings.
- [MOWLAS](https://www.mowlas.bosai.go.jp/) — **Data** integrated NIED land and seafloor network.
- [Hi-net](https://www.hinet.bosai.go.jp/) — **Data** high-sensitivity waveforms and catalogs.
- [F-net](https://www.fnet.bosai.go.jp/) — **Data** broadband waveforms and moment tensors.
- [S-net and DONET Portal](https://www.seafloor.bosai.go.jp/) — **Data** ocean-bottom seismic and pressure records.
- [GEONET](https://web1.gsi.go.jp/ENGLISH/geonet_english.html) — **Data** continuous GNSS.
- [JMA Long-Period Motion Results](https://www.data.jma.go.jp/eew/data/ltpgm_explain/rireki.html) — **Data** observed long-period classes and spectra.

### Strong-motion and engineering datasets

- [CESMD](https://www.strongmotioncenter.org/) — **Data** U.S. and international engineering strong motion.
- [European Strong-Motion Database](https://esm-db.eu/) — **Data** processed records and response spectra.
- [PEER NGA-West2](https://ngawest2.berkeley.edu/) — **Data** ground-motion model development.
- [SourceSpecHex](https://ssphex.ipgp.fr/) — **Data** French earthquake source parameters.
- [SRCMOD](http://equake-rc.info/srcmod/) — **Data** finite-fault slip models.
- [SCARDEC](https://scardec.projects.sismo.ipgp.fr/) — **Data** source-time functions.
- [Global CMT](https://www.globalcmt.org/) — **Data** centroid moment tensors.

### Community and low-cost networks

- [Raspberry Shake Station View](https://stationview.raspberryshake.org/) — **Data** global citizen and institutional sensors.
- [Quake-Catcher Network](https://qcn.stanford.edu/) — **Historical/Data** distributed low-cost and laptop accelerometers.
- [MyShake](https://myshake.berkeley.edu/) — **Research/Operational** smartphone sensing, crowdsourcing, and alerts.
- [OpenEEW](https://registry.opendata.aws/grillo-openeew/) — **Data** low-cost accelerometers in multiple countries.

---

## 16. Displays, waveform inspection, alert clients, and dissemination references

- [EEWD](https://github.com/SED-EEW/EEWD) — **Software** QuakeML-RT warning display, ground-motion prediction, replay, and scenarios.
- [USGS EEWDisplay](https://www.shakealert.org/technical-partner-resources/eewdisplay/) — **Technical/Restricted** detailed ShakeAlert display and countdown reference.
- [USGS Swarm](https://www.usgs.gov/software/swarm) — **Software** real-time waveform and spectral inspection.
- [Pyrocko Snuffler](https://pyrocko.org/docs/current/apps/snuffler/index.html) — **Software** interactive waveform inspection and extensible plugins.
- [seisplotjs](https://github.com/crotwell/seisplotjs) — **Software** web waveform and real-time data components.
- [SeisComP GUI Modules](https://www.seiscomp.de/doc/) — **Software** analyst, event, waveform, map, and inventory interfaces.
- [ShakeMap](https://code.usgs.gov/ghsc/esi/shakemap) — **Software** shaking grids, contours, uncertainty, and impact layers.
- [QuakeML-RT](https://quake.ethz.ch/quakeml/Documents) — **Standard** revisioned real-time event messages.
- [Common Alerting Protocol](https://docs.oasis-open.org/emergency/cap/v1.2/CAP-v1.2-os.html) — **Standard** public warning dissemination.
- [GlobalQuake Archived Client](https://github.com/xspanger3770/GlobalQuake) — **Historical/Software** globe, wavefront, station, shaking, and alert visualization.
- [OpenEEW Dashboard and Ecosystem](https://openeew.com/) — **Software** sensor/network monitoring and alert interface.
- [JMA EEW Event Pages](https://www.data.jma.go.jp/eew/data/nc/pub_hist/) — **Operational/UI reference** revision timelines, arrival estimates, maps, and regional predictions.

---

## 17. Particularly distinctive methods worth implementing as independent challengers

These are the references most likely to add genuinely different failure behavior rather than merely another version of the same picker–associator–point-source pipeline:

1. [JMA IPF](https://www.jma.go.jp/jma/press/1612/13a/EEW_kaizen_201612.html) — integrated source estimation and event-identity handling.
2. [JMA PLUM](https://www.jma.go.jp/jma/kishou/know/jishin/eew/shikumi/shikumi.html) — source-free local shaking propagation.
3. [KMA Multi-Algorithm Correlation](https://www.nature.com/articles/s41598-026-36429-x) — fast independent algorithms plus consensus and stricter fallback.
4. [RTRI C-Δ](https://www.rtri.or.jp/rd/division/rd61/rd6110/rd61100114.html) — transparent single-station P-wave source estimate.
5. [RTRI Site-Calibrated S/P Threshold](https://www.rtri.or.jp/rd/division/rd61/rd6110/rd61100115.html) — sub-second fixed-asset action.
6. [RTRI Multi-OBS Thresholding](https://www.rtri.or.jp/eng/rd/seika/2023/01-01.html) — offshore source-zone-specific multi-sensor decision.
7. [RTRI DAS/HYPOMH](https://www.rtri.or.jp/rd/division/rd61/rd6110/rd61100122.html) — correlated line-array likelihood location.
8. [FinDer](https://doi.org/10.1111/j.1365-246X.2012.05657.x) — unsaturated growing finite-fault geometry from ground-motion patterns.
9. [REGARD](https://agupubs.onlinelibrary.wiley.com/doi/full/10.1002/2016JB013485) — real-time GNSS finite-fault inversion.
10. [G-FAST/G-larmS Evaluation](https://agupubs.onlinelibrary.wiley.com/doi/full/10.1029/2018JB016935) — geodetic large-event magnitude and rupture estimation.
11. [ShakingAlarm](https://doi.org/10.1785/0120170105) — anisotropic, time-dependent direct shaking forecast.
12. [Taiwan Virtual Subnetwork and \(P_d/\tau_c\)](https://agupubs.onlinelibrary.wiley.com/doi/10.1029/2008GL036596) — rapid regional and onsite fusion.
13. [SASMEX P-Wave Energy](https://doi.org/10.1785/0120170115) — early radiated energy classification.
14. [SASMEX \(2(t_s-t_p)\)](https://doi.org/10.1785/0120150330) — rapid distance/magnitude proxy.
15. [TEAM](https://doi.org/10.1093/gji/ggaa609) — end-to-end probabilistic multi-station PGA prediction.
16. [PyOcto](https://seismica.library.mcgill.ca/article/view/1130) — high-throughput four-dimensional association.
17. [GLASS3](https://usgs.github.io/neic-glass3/html/index.html) — graph-based multi-scale Bayesian nucleation.
18. [Qseek](https://pyrocko.github.io/qseek/) — ML detection plus migration, stacking, and octree location.
19. [dEPIC](https://www.nature.com/articles/s41598-025-30568-3) — real-time offshore DAS warning.
20. [Real-Time Intensity Rise Prediction](https://www.jstage.jst.go.jp/article/jaee/22/1/22_1_36/_article/-char/ja/) — explicitly causal intensity-time-series modeling.
21. [JMA Long-Period Motion](https://www.jma.go.jp/jma/kishou/know/jishin/ltpgm_explain/about_level.html) — building-relevant long-period product distinct from ordinary intensity.
22. [DISER](https://www.rtri.or.jp/rd/division/rd61/rd6110/rd61100120.html) — separate post-event impact and recovery field.
23. [BEFORES](https://www.usgs.gov/publications/potential-impact-three-dimensional-distributed-slip-models-derived-real-time-gnss-data) — distributed-slip real-time GNSS.
24. [M-LARGE](https://agupubs.onlinelibrary.wiley.com/doi/full/10.1029/2023JB027255) — learned large-earthquake GNSS magnitude.
25. [China High-Speed-Rail End-to-End Timing](https://www.sciopen.com/article/10.1108/RS-11-2023-0046) — sensor-to-braking latency and protective-action architecture.
26. [Hybrid PLUM and ML](https://seismica.library.mcgill.ca/article/view/2194) — source-free physics-inspired propagation with learned correction.
27. [SourceSpec Clipping Detection](https://sourcespec.readthedocs.io/en/latest/index.html) — calibrated spectral source estimates with explicit clipping analysis.
28. [SKHASH](https://www.usgs.gov/publications/skhash-a-python-package-computing-earthquake-focal-mechanisms) — uncertainty-aware polarity and amplitude-ratio focal mechanisms.
29. [NoisePy \(dv/v\) Monitoring](https://github.com/noisepy/NoisePy) — time-varying medium-property observations.
30. [Tsunami Back-Projection](https://doi.org/10.1029/2022JC018480) — direct source-area imaging from ocean-bottom pressure arrays.

---

## 18. References that should be studied but not copied blindly

- **GlobalQuake:** useful end-to-end implementation and UI, but its old detector, association rules, metadata handling, and point-source assumptions are not adequate as the new foundation.
- **PRESTo:** useful integrated architecture, but portions of its stack and UI are old.
- **Earthworm:** excellent process-isolation and operational lessons, but its message/ring architecture should not be reproduced without evaluating modern alternatives.
- **SeisComP:** extremely valuable architecture and interoperability reference, but its AGPL licensing and full-platform complexity require deliberate boundaries.
- **TEAM and other end-to-end neural models:** valuable challenger tracks, not sufficient as the only decision path.
- **MTfit:** technically useful, but its noncommercial restrictions require care.
- **FinDer:** scientifically important, but current source availability and licensing must be checked rather than assumed.
- **Antelope and Salvus:** strong technical references, but commercial.
- **JMA, KMA, SASMEX, and railway systems:** operationally important but often documentation- or paper-only; clean-room implementation and regional recalibration would be required.