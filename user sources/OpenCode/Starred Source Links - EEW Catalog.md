# Starred Source Links - EEW and Seismology Technical Reference Catalog

Extracted from: Earthquake Early Warning and Seismology Technical Reference Catalog.md

Criteria: only items the original catalog marks with a star (★), i.e. "especially relevant to the proposed EEW system".

- Starred entries (incl. cross-section repetitions): 198
- Unique source URLs: 170

Tag legend: OPS operational/official - SW software - METHOD algorithm/method - STD standard/protocol/schema - DATA dataset/archive/service - RESEARCH research prototype - HISTORICAL older/architecturally useful - JP Japanese-language - RESTRICTED access constraints - ES Spanish-language.

Links are grouped by their section in the original catalog. Some URLs appear more than once because the catalog intentionally repeats them under different framings (e.g. English vs. Japanese-language titles, or EEW vs. DAS sections).

---


## Section 1. Data standards, schemas, and interoperability

1. [FDSN Documentation Index](https://docs.fdsn.org/en/latest/)  `STD`
2. [SeedLink 4 Protocol](https://docs.fdsn.org/projects/seedlink/en/v4.0-d0/protocol.html)  `STD`
3. [miniSEED 3 Specification](https://docs.fdsn.org/projects/miniseed3/)  `STD`
4. [FDSN StationXML](https://docs.fdsn.org/projects/stationxml/)  `STD`
5. [FDSN Source Identifiers](https://docs.fdsn.org/projects/source-identifiers/en/latest/)  `STD`
6. [FDSN DAS Metadata Draft](https://docs.fdsn.org/projects/das-metadata/en/draft/)  `STD`
7. [QuakeML Documents](https://quake.ethz.ch/quakeml/Documents)  `STD`
8. [QuakeML-RT 1.2 Schemas](https://quake.ethz.ch/quakeml/Documents)  `STD`

## Section 2. Real-time acquisition, waveform transport, and operational frameworks

9. [libslink](https://github.com/EarthScope/libslink)  `SW`
10. [libmseed](https://earthscope.github.io/libmseed/)  `SW`
11. [Earthworm Source](https://gitlab.com/seismic-software/earthworm)  `SW`
12. [SeisComP Source](https://github.com/SeisComP/seiscomp)  `SW`
13. [SED-EEW SeisComP Contributions](https://github.com/SED-EEW/SED-EEW-SeisComP-contributions)  `SW`
14. [PRESTo Overview](https://www.prestoews.org/about.php)  `HISTORICAL`
15. [ObsPy](https://docs.obspy.org/)  `SW`

## Section 3. Complete EEW systems and operational architectures

16. [ShakeAlert Technical Papers](https://www.shakealert.org/research/technical-papers/)  `OPS`
17. [ShakeAlert Technical Implementation Plan](https://www.usgs.gov/media/files/revised-technical-implementation-plan-shakealert-system)  `OPS`
18. [ShakeAlert Performance, 2019–2023](https://www.usgs.gov/publications/status-and-performance-shakealertr-earthquake-early-warning-system-2019-2023)  `METHOD`
19. [JMA EEW Mechanism](https://www.jma.go.jp/jma/kishou/know/jishin/eew/shikumi/shikumi.html)  `OPS JP`
20. [JMA IPF Introduction](https://www.jma.go.jp/jma/press/1612/13a/EEW_kaizen_201612.html)  `OPS JP`
21. [JMA PLUM Introduction](https://www.jma.go.jp/jma/press/1803/08c/EEW_kaizen_201803.html)  `OPS JP`
22. [JMA 2023 Source-Method Consolidation](https://www.jma.go.jp/jma/press/2308/29a/EEW_kaizen_202308.html)  `OPS JP`
23. [SED-EEW Framework](https://docs.gempa.de/sed-eew/current/)  `OPS`
24. [EEWD Source](https://github.com/SED-EEW/EEWD)  `SW`
25. [GlobalQuake Archived Source](https://github.com/xspanger3770/GlobalQuake)  `SW HISTORICAL`
26. [OpenEEW](https://github.com/openeew/openeew)  `SW`
27. [MyShake Network Detection and Simulation](https://arxiv.org/abs/1909.08136)  `METHOD`

## Section 4. Station-level detection, signal discrimination, and phase picking

28. [ObsPy Trigger Tutorial](https://docs.obspy.org/tutorial/code_snippets/trigger_tutorial.html)  `SW`
29. [SeisBench](https://github.com/seisbench/seisbench)  `SW`
30. [PhaseNet Source](https://github.com/AI4EPS/PhaseNet)  `SW`
31. [PhaseNet Paper](https://arxiv.org/abs/1803.03211)  `METHOD`
32. [EQTransformer](https://github.com/smousavi05/EQTransformer)  `SW`
33. [Reliable Real-Time Signal/Noise Discrimination](https://arxiv.org/abs/1901.03467)  `METHOD`

## Section 5. Phase association and concurrent-event tracking

34. [PyOcto Source](https://github.com/yetinam/pyocto)  `SW`
35. [PyOcto Paper](https://seismica.library.mcgill.ca/article/view/1130)  `METHOD`
36. [GaMMA Source](https://github.com/AI4EPS/GaMMA)  `SW`
37. [GaMMA Paper](https://doi.org/10.1029/2021JB023249)  `METHOD`
38. [REAL](https://github.com/Dal-mzhang/REAL)  `SW`
39. [PhaseLink](https://github.com/interseismic/PhaseLink)  `SW`
40. [NEIC GLASS3](https://www.usgs.gov/software/neic-glass3)  `SW`
41. [Qseek](https://pyrocko.github.io/qseek/)  `SW`
42. [QuakeFlow](https://github.com/AI4EPS/QuakeFlow)  `SW`
43. [MyShake Network Detection](https://arxiv.org/abs/1909.08136)  `METHOD`

## Section 6. Hypocenter location, travel times, and uncertainty

44. [NonLinLoc](https://github.com/ut-beg-texnet/NonLinLoc)  `SW`
45. [HYPOINVERSE](https://www.usgs.gov/software/hypoinverse-earthquake-location)  `SW`
46. [hypoDD](https://pubs.usgs.gov/of/2001/0113/)  `SW`
47. [ADLoc](https://github.com/AI4EPS/ADLoc)  `SW`
48. [TauP Toolkit](https://github.com/crotwell/TauP)  `SW`

## Section 7. Magnitude, source parameters, moment tensors, and finite rupture

49. [Allen and Kanamori 2003](https://pubmed.ncbi.nlm.nih.gov/12730599/)  `METHOD`
50. [ElarmS Method](https://doi.org/10.1029/2006JB004830)  `METHOD`
51. [Virtual Seismologist Introduction](https://docs.gempa.de/sed-eew/current/base/intro-vs.html)  `METHOD`
52. [FinDer Original Paper](https://doi.org/10.1111/j.1365-246X.2012.05657.x)  `METHOD`
53. [FinDer Documentation](https://docs.gempa.de/sed-eew/current/base/intro-finder.html)  `METHOD`
54. [TEAM Source](https://github.com/yetinam/TEAM)  `SW RESEARCH`
55. [SourceSpec](https://sourcespec.seismicsource.org/)  `SW`
56. [GRiD MT](https://wwweic.eri.u-tokyo.ac.jp/GRiD_MT/)  `OPS JP`
57. [W-Phase Method](https://wphase.unistra.fr/method.html)  `METHOD`
58. [MTtime](https://github.com/LLNL/mttime)  `SW`
59. [Grond](https://pyrocko.org/grond/)  `SW`
60. [MudPy](https://github.com/UO-Geophysics/MudPy)  `SW`
61. [FaultMod](https://www.usgs.gov/software/faultmod)  `SW`
62. [USGS Finite-Fault Products](https://earthquake.usgs.gov/data/finitefault/)  `DATA`

## Section 8. Ground-motion prediction, intensity, site response, and source-free wavefields

63. [USGS ShakeMap](https://earthquake.usgs.gov/data/shakemap/)  `OPS`
64. [ShakeMap Source](https://code.usgs.gov/ghsc/esi/shakemap)  `SW`
65. [gmprocess Documentation](https://ghsc.code-pages.usgs.gov/esi/groundmotion-processing/)  `SW`
66. [OpenQuake Engine](https://github.com/gem/oq-engine)  `SW`
67. [OpenSHA](https://opensha.org/)  `SW`
68. [USGS Vs30 Data](https://earthquake.usgs.gov/data/vs30/)  `DATA`
69. [SCEC UCVM](https://southern.scec.org/software/UCVM)  `SW`
70. [SCEC Broadband Platform](https://southern.scec.org/software/bbp)  `SW`
71. [J-SHIS](https://www.j-shis.bosai.go.jp/en/)  `DATA`
72. [JMA PLUM Technical Page](https://www.data.jma.go.jp/eew/data/nc/plum/index.html)  `OPS JP`
73. [Real-Time JMA Intensity Approximation](https://www.jstage.jst.go.jp/article/zisin/65/3/65_223/_article/)  `METHOD JP`
74. [Huygens-Style Local Attenuation Method](https://doi.org/10.1029/2019JB017862)  `METHOD`
75. [GRAPES.jl](https://www.usgs.gov/software/grapesjl-graph-prediction-earthquake-shaking-julia-version-100)  `SW`
76. [JMA Long-Period Ground-Motion Classes](https://www.jma.go.jp/jma/kishou/know/jishin/ltpgm_explain/about_level.html)  `OPS JP`
77. [Numerical Shake Prediction](https://gbank.gsj.jp/geolis/geolis_link/201500604/en)  `METHOD`

## Section 9. Real-time GNSS and geodetic EEW

78. [G-FAST Source](https://github.com/pnsn/GFAST)  `SW RESEARCH`
79. [G-larmS Value for EEW](https://doi.org/10.1029/2018JB016935)  `METHOD`
80. [USGS Geodetic ShakeAlert Component](https://www.usgs.gov/publications/development-a-geodetic-component-us-west-coast-earthquake-early-warning-system)  `METHOD`
81. [BEFORES 3-D Slip Evaluation](https://www.usgs.gov/publications/potential-impact-three-dimensional-distributed-slip-models-derived-real-time-gnss-data)  `METHOD`
82. [JPL GREAT Alert](https://gdgps.jpl.nasa.gov/products/great-alert.html)  `OPS`

## Section 10. Japanese operational and railway-specific methods / JMA and Meteorological Research Institute

83. [緊急地震速報の仕組み — JMA EEW Mechanism](https://www.jma.go.jp/jma/kishou/know/jishin/eew/shikumi/shikumi.html)  `OPS JP`
84. [IPF法導入](https://www.jma.go.jp/jma/press/1612/13a/EEW_kaizen_201612.html)  `OPS JP`
85. [PLUM法導入](https://www.jma.go.jp/jma/press/1803/08c/EEW_kaizen_201803.html)  `OPS JP`
86. [2023年震源推定手法統合](https://www.jma.go.jp/jma/press/2308/29a/EEW_kaizen_202308.html)  `OPS JP`
87. [Real-Time Seismic-Intensity Filter](https://www.jstage.jst.go.jp/article/zisin/65/3/65_223/_article/)  `METHOD JP`
88. [Long-Period Ground-Motion EEW](https://www.jma.go.jp/jma/kishou/know/jishin/eew/lpgm_start/lpgm_start.html)  `OPS JP`

## Section 10. Japanese operational and railway-specific methods / RTRI railway EEW and infrastructure protection

89. [C-Δ法](https://www.rtri.or.jp/rd/division/rd61/rd6110/rd61100114.html)  `METHOD JP`
90. [初期P波による早期運転制御](https://www.rtri.or.jp/rd/division/rd61/rd6110/rd61100115.html)  `METHOD JP`
91. [機械学習を用いた地震警報用地震計](https://www.rtri.or.jp/rd/division/rd61/rd6110/rd61100116.html)  `METHOD JP`
92. [気象庁情報・PLUM法の鉄道利用](https://www.rtri.or.jp/rd/division/rd61/rd6110/rd61100117.html)  `OPS JP`
93. [海底地震計単独閾値法](https://www.rtri.or.jp/rd/division/rd61/rd6110/rd61100118.html)  `METHOD JP`
94. [Multiple-OBS Threshold Method](https://www.rtri.or.jp/eng/rd/seika/2023/01-01.html)  `METHOD`
95. [DISER](https://www.rtri.or.jp/rd/division/rd61/rd6110/rd61100120.html)  `OPS JP`
96. [DASによる即時震源推定](https://www.rtri.or.jp/rd/division/rd61/rd6110/rd61100122.html)  `METHOD JP`
97. [DASによる沿線地震動分布](https://www.rtri.or.jp/rd/division/rd61/rd6110/rd61100123.html)  `METHOD JP`

## Section 10. Japanese operational and railway-specific methods / Japanese networks, data, and models

98. [MOWLAS](https://www.mowlas.bosai.go.jp/mowlas/)  `OPS JP`
99. [K-NET and KiK-net](https://www.kyoshin.bosai.go.jp/en/)  `DATA RESTRICTED`
100. [J-SHIS](https://www.j-shis.bosai.go.jp/en/)  `DATA`
101. [GRiD MT](https://wwweic.eri.u-tokyo.ac.jp/GRiD_MT/)  `OPS JP`
102. [OpenSWPC Japanese Documentation](https://openswpc.github.io/ja/)  `SW JP`

## Section 11. Ocean-bottom sensing, offshore networks, and cable dependencies

103. [MOWLAS Offshore Networks](https://www.mowlas.bosai.go.jp/network/)  `OPS JP`
104. [N-net Offshore Data Release](https://www.bosai.go.jp/info/press/2025/20251001.html)  `OPS JP`
105. [JMA N-net Offshore Integration, 2025](https://www.jma.go.jp/jma/press/2510/08b/20251008_N-net.html)  `OPS JP`
106. [JMA N-net Coastal Integration, 2026](https://www.jma.go.jp/jma/press/2603/06b/20260306_N-net.html)  `OPS JP`
107. [OBStools](https://github.com/paudetseis/OBStools)  `SW`
108. [RTRI Ocean-Bottom Threshold Method](https://www.rtri.or.jp/rd/division/rd61/rd6110/rd61100118.html)  `METHOD JP`
109. [RTRI Multiple-OBS Method](https://www.rtri.or.jp/eng/rd/seika/2023/01-01.html)  `METHOD`
110. [SMART Cable Recommendation G.9730.1](https://www.itu.int/rec/T-REC-G.9730.1-202408-I/en)  `STD`
111. [SMART Cable Recommendation G.9730.2](https://www.itu.int/rec/T-REC-G.9730.2-202408-I/en)  `STD`

## Section 12. Distributed acoustic sensing and fiber-optic methods

112. [DASCore](https://dascore.org/)  `SW`
113. [DASPy](https://github.com/HMZ-03/DASPy)  `SW`
114. [FDSN DAS Metadata](https://docs.fdsn.org/projects/das-metadata/en/draft/)  `STD`
115. [SeisBench DAS Workflows](https://github.com/seisbench/seisbench/tree/main/examples)  `SW`
116. [PhaseNet-DAS](https://arxiv.org/abs/2302.08747)  `METHOD`
117. [dEPIC DAS EEW](https://www.nature.com/articles/s41598-025-30568-3)  `METHOD`
118. [Physics-Based DAS EEW](https://www.nature.com/articles/s41598-025-32269-3)  `METHOD`
119. [DAS Dynamic-Range Limits](https://seismica.library.mcgill.ca/article/view/1371)  `METHOD`
120. [RTRI DAS Hypocenter Method](https://www.rtri.or.jp/rd/division/rd61/rd6110/rd61100122.html)  `METHOD JP`
121. [RTRI DAS Corridor Mapping](https://www.rtri.or.jp/rd/division/rd61/rd6110/rd61100123.html)  `METHOD JP`
122. [UW Fiber Lab OOI Experiment](https://fiberlab.uw.edu/projects/ooi/)  `RESEARCH`

## Section 13. Wave propagation, Green’s functions, and rupture simulation

123. [SPECFEM Project](https://specfem.org/)  `SW`
124. [SPECFEM3D Cartesian](https://github.com/SPECFEM/specfem3d)  `SW`
125. [SeisSol](https://github.com/SeisSol/SeisSol)  `SW`
126. [SW4](https://computing.llnl.gov/projects/serpentine-wave-propagation/software)  `SW`
127. [OpenSWPC](https://openswpc.github.io/)  `SW`
128. [AxiSEM3D](https://github.com/AxiSEMunity/AxiSEM3D)  `SW`
129. [Instaseis](https://instaseis.net/)  `SW`
130. [Syngine](https://ds.iris.edu/ds/products/syngine/)  `DATA`
131. [Pyrocko Fomosto](https://pyrocko.org/docs/current/apps/fomosto/tutorial.html)  `SW`
132. [PyLith](https://pylith.readthedocs.io/)  `SW`
133. [MudPy](https://github.com/UO-Geophysics/MudPy)  `SW`
134. [FaultMod](https://www.usgs.gov/software/faultmod)  `SW`
135. [SCEC Broadband Platform](https://southern.scec.org/software/bbp)  `SW`
136. [SCEC UCVM](https://southern.scec.org/software/UCVM)  `SW`

## Section 14. Instrument response, waveform quality, and station-health analysis

137. [MUSTANG Services](https://service.earthscope.org/mustang/)  `OPS`
138. [MUSTANG Metrics](https://service.earthscope.org/mustang/metrics/1/query)  `DATA`
139. [ISPAQ](https://ds.iris.edu/ds/nodes/dmc/quality-assurance/)  `SW`
140. [QuARG Documentation](https://earthscope.github.io/quarg/DOCUMENTATION.html)  `SW`
141. [evalresp](https://ds.iris.edu/ds/nodes/dmc/software/downloads/evalresp/)  `SW`
142. [Nominal Response Library](https://ds.iris.edu/NRL/)  `DATA`

## Section 15. Waveform, catalog, strong-motion, and benchmark datasets / Global and regional waveform services

143. [EarthScope FDSN Services](https://service.earthscope.org/fdsnws/)  `DATA`
144. [GEOFON](https://geofon.gfz-potsdam.de/)  `DATA`
145. [ORFEUS EIDA](https://www.orfeus-eu.org/data/eida/)  `DATA`
146. [SCEDC](https://scedc.caltech.edu/data/)  `DATA`
147. [NCEDC](https://ncedc.org/)  `DATA`

## Section 15. Waveform, catalog, strong-motion, and benchmark datasets / Strong-motion archives

148. [K-NET and KiK-net](https://www.kyoshin.bosai.go.jp/en/)  `DATA RESTRICTED`
149. [CESMD](https://www.strongmotioncenter.org/)  `DATA`
150. [European Strong-Motion Database](https://esm-db.eu/)  `DATA`

## Section 15. Waveform, catalog, strong-motion, and benchmark datasets / Machine-learning datasets

151. [SeisBench Dataset Catalog](https://seisbench.readthedocs.io/en/stable/pages/data/benchmark_datasets.html)  `DATA`
152. [STEAD](https://github.com/smousavi05/STEAD)  `DATA`
153. [INSTANCE Paper](https://essd.copernicus.org/articles/13/5509/2021/)  `DATA`

## Section 15. Waveform, catalog, strong-motion, and benchmark datasets / Catalogs and source products

154. [USGS ComCat API](https://earthquake.usgs.gov/fdsnws/event/1/)  `DATA`
155. [International Seismological Centre](https://www.isc.ac.uk/iscbulletin/)  `DATA`
156. [Global CMT](https://www.globalcmt.org/)  `DATA`

## Section 16. Evaluation, replay, latency, and alert-policy references

157. [ShakeAlert Performance, 2019–2023](https://www.usgs.gov/publications/status-and-performance-shakealertr-earthquake-early-warning-system-2019-2023)  `METHOD`
158. [Synthetic Paired-Event Testing](https://www.usgs.gov/publications/testing-shakealert-earthquake-early-warning-system-using-synthesized-earthquake)  `METHOD`
159. [ShakeAlert Ridgecrest Performance](https://www.usgs.gov/publications/shakealert-earthquake-early-warning-system-performance-during-2019-ridgecrest)  `METHOD`
160. [Waveform Telemetry Latency During Ridgecrest](https://www.usgs.gov/publications/latency-waveform-data-delivery-southern-california-seismic-network-during-2019)  `METHOD`
161. [Limits of EEW Accuracy and Alert Strategy](https://www.usgs.gov/publications/limits-earthquake-early-warning-accuracy-and-best-alerting-strategy)  `METHOD`
162. [Wireless Emergency Alert Latency and Geofencing](https://www.usgs.gov/publications/latency-and-geofence-testing-wireless-emergency-alerts-intended-shakealertr-earthquake)  `METHOD`
163. [CSEP](https://www.cseptesting.org/)  `OPS`
164. [pyCSEP](https://github.com/SCECcode/pycsep)  `SW`
165. [floatCSEP](https://github.com/cseptesting/floatcsep)  `SW`
166. [SeisBench Picker Evaluation](https://doi.org/10.1029/2021JB023499)  `METHOD`
167. [JMA EEW Event History](https://www.data.jma.go.jp/eew/data/nc/pub_hist/index.html)  `DATA JP`
168. [EEWD Replay and Scenario Client](https://github.com/SED-EEW/EEWD)  `SW`
169. [Physical Warning-Time Limits in Japan](https://doi.org/10.1029/2019JB017718)  `METHOD`

## Section 17. Post-event impact, infrastructure response, and aftershock forecasting

170. [USGS PAGER](https://earthquake.usgs.gov/data/pager/)  `OPS`
171. [PAGER Scientific Background](https://earthquake.usgs.gov/data/pager/background.php)  `METHOD`
172. [ShakeCast Source](https://code.usgs.gov/ghsc/esi/shakecast/shakecast)  `SW`
173. [ShakeCast Documentation](https://usgs.github.io/shakecast/)  `OPS`
174. [USGS Ground Failure](https://earthquake.usgs.gov/data/ground-failure/)  `OPS`
175. [RTRI DISER](https://www.rtri.or.jp/rd/division/rd61/rd6110/rd61100120.html)  `OPS JP`
176. [USGS Aftershock Forecaster](https://www.usgs.gov/software/aftershock-forecaster)  `SW`
177. [USGS Operational Aftershock Forecasting](https://www.usgs.gov/software/operational-aftershock-forecasting)  `OPS`
178. [pyCSEP](https://github.com/SCECcode/pycsep)  `SW`

## Section 18. Ambient noise, velocity change, tomography, and site characterization

179. [NoisePy](https://github.com/noisepy/NoisePy)  `SW`
180. [MSNoise](https://www.msnoise.org/)  `SW`
181. [ASDF](https://seismic-data.org/)  `STD`
182. [LASIF 2](https://github.com/dirkphilip/LASIF_2.0)  `SW`
183. [Geopsy](https://www.geopsy.org/)  `SW`
184. [TomoATT](https://github.com/MIGG-NTU/TomoATT)  `SW`
185. [EarthScope Earth Model Collaboration](https://ds.iris.edu/ds/products/emc/)  `DATA`
186. [SCEC CVM Explorer](https://moho.scec.org/cvm-explorer/)  `DATA`
187. [J-SHIS Subsurface Models](https://www.j-shis.bosai.go.jp/en/)  `DATA`

## Section 19. User displays, waveform clients, and visualization references

188. [EEWD](https://github.com/SED-EEW/EEWD)  `SW`
189. [GlobalQuake](https://github.com/xspanger3770/GlobalQuake)  `SW HISTORICAL`
190. [USGS Swarm](https://github.com/usgs/swarm)  `SW`
191. [ShakeAlert EEWDisplay](https://www.shakealert.org/technical-partner-resources/eewdisplay/)  `OPS`

## Section 20. Low-cost, crowdsourced, and edge-sensor systems

192. [OpenEEW](https://github.com/openeew/openeew)  `SW`
193. [Raspberry Shake Manual](https://manual.raspberryshake.org/)  `OPS`
194. [MyShake](https://myshake.berkeley.edu/)  `OPS`
195. [MyShake Detection and Simulation Paper](https://arxiv.org/abs/1909.08136)  `METHOD`
196. [Android Earthquake Alerts](https://crisisresponse.google/android-alerts/)  `OPS`

## Section 21. Tsunami and ocean-pressure methods adjacent to EEW

197. [GeoClaw](https://www.clawpack.org/geoclaw.html)  `SW`
198. [Tsunami-HySEA](https://edanya.uma.es/hysea/index.php/models/tsunami-hysea)  `SW`
