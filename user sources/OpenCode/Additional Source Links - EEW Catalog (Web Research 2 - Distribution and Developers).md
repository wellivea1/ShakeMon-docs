# Additional Source Links - EEW Catalog (Web Research 2 - Distribution and Developers)

Generated 2026-08-12. Companion to the existing technical catalog, starred extract, and first web-research addendum.

## Methodology And Scope

All seven completed research reports were read in full. URLs from the three existing catalogs were normalized for scheme and host case, default ports, fragments, and non-root trailing slashes; obvious same-document aliases were consolidated toward current canonical locations. Failed, dead, stale, or superseded candidate URLs from report exclusion tables were excluded; independently verified canonical replacements remain eligible. Issue, release, milestone, meeting, working-group, forum, workshop, organization, registry, and service-index surfaces were assigned to the companion discovery-hubs document.

This document retains **216 unique technical/reference URLs**. It has **0 normalized exact retained-URL overlaps** with the three existing catalogs and **0 retained-bullet overlaps** with the companion hubs document. The correction table is not part of the retained set; it contains **12 obsolete URLs and 12 replacement URLs (24 unique correction-table URLs)**, including **3 replacement URLs** already present in an existing catalog, **2 replacement URLs** also used as discovery hubs, and **5 replacements** repeated among retained technical entries. The whole document therefore contains **235 unique URLs**. Stars mark **60 entries (27.8%)**, reserved for central architecture, specification, schema, operator-source, and implementation-fixture references. Mutable rolling feeds, branch-head contracts, concrete responses, and commit-pinned fixtures are labeled explicitly. Verification descriptions below reflect the reports and do not imply a fresh HTTP status check.

## USGS PDL And Product Distribution

- ★ **[PDL Product Model](https://ghsc.code-pages.usgs.gov/hazdev/pdl/userguide/products/)** — Immutable versions, supersession, deletion, identity, signatures, properties, links, and content. **STD OPS**
- **[PDL Known Product Types](https://ghsc.code-pages.usgs.gov/hazdev/pdl/userguide/products/known-types/)** — Standard product types and event-association properties. **STD OPS**
- ★ **[PDL contents.xml Schema](https://ghsc.code-pages.usgs.gov/hazdev/pdl/userguide/products/contents.xsd)** — Machine-readable contract for product files, formats, captions, and page grouping. **STD**
- **[PDL Receiving Overview](https://ghsc.code-pages.usgs.gov/hazdev/pdl/userguide/receiving/)** — Receiver/listener separation and download-on-interest behavior. **OPS**
- ★ **[AWS Product Receiver](https://ghsc.code-pages.usgs.gov/hazdev/pdl/userguide/receiving/aws-product-receiver.html)** — WebSocket notifications, stale-connection detection, indexes, and catch-up. **OPS SW**
- **[Products-Created-After Client](https://ghsc.code-pages.usgs.gov/hazdev/pdl/userguide/receiving/products-created-after-client.html)** — REST catch-up, pagination, retry, timeout, and realtime-versus-ComCat routing. **OPS SW**
- ★ **[PDL Indexer](https://ghsc.code-pages.usgs.gov/hazdev/pdl/userguide/receiving/indexer.html)** — Product-to-event aggregation, association, preference, archiving, and listener state. **OPS SW**
- **[External Notification Listener](https://ghsc.code-pages.usgs.gov/hazdev/pdl/userguide/receiving/external-notification-listener.html)** — Language-independent process boundary and command contract. **OPS SW**
- **[PDL Sending Overview](https://ghsc.code-pages.usgs.gov/hazdev/pdl/userguide/sending/)** — Current authenticated contribution paths and deprecated socket behavior. **OPS**
- ★ **[AWS Product Sender](https://ghsc.code-pages.usgs.gov/hazdev/pdl/userguide/sending/aws-product-sender.html)** — Presigned uploads, REST metadata, signatures, limits, and routing. **OPS SW**
- **[CLI Product Sender](https://ghsc.code-pages.usgs.gov/hazdev/pdl/userguide/sending/cli-product-sender.html)** — Exact update/delete construction interface for properties, links, files, and versions. **OPS SW**
- ★ **[PDL Version 3 Cloud Migration](https://ghsc.code-pages.usgs.gov/hazdev/pdl/userguide/migrating/)** — Java/client requirements, cloud transport, breaking configuration, and hub retirement. **OPS**
- **[PDL Relaying Guide](https://ghsc.code-pages.usgs.gov/hazdev/pdl/userguide/relaying/)** — Atomic handoff and receiver/InputWedge relay composition. **OPS**
- **[Relay Product Listener](https://ghsc.code-pages.usgs.gov/hazdev/pdl/userguide/receiving/relay-product-listener.html)** — Retry, restart, expiry, and sender fan-out semantics. **OPS SW**
- **[PDL Java API Reference](https://ghsc.code-pages.usgs.gov/hazdev/pdl/javadoc/)** — Class-level receiver, sender, index, storage, signature, and listener APIs. **SW**
- ★ **[PDL Source Repository](https://code.usgs.gov/ghsc/hazdev/pdl)** — Canonical current implementation, tests, packaging, and history. **SW**
- **[EIDS Architecture](https://usgs.github.io/pdl/userguide/EIDS.html)** — Archived predecessor notification/distribution architecture. **HISTORICAL OPS**
- **[EIDS Input Wedge](https://usgs.github.io/pdl/userguide/eidsinputwedge.html)** — Historical directory-polling integration behavior. **HISTORICAL OPS**
- **[EQXML Conversion](https://usgs.github.io/pdl/userguide/eqxml.html)** — Legacy event-message conversion into PDL products. **HISTORICAL STD**
- **[QuakeML Conversion](https://usgs.github.io/pdl/userguide/quakeml.html)** — Historical QuakeML-to-product mapping. **HISTORICAL STD**

## ComCat, Feeds, And Products

- **[FDSN Event Enumerations](https://earthquake.usgs.gov/fdsnws/event/1/application.json)** — Runtime catalogs, contributors, products, event types, and magnitude-type enumeration. **DATA STD**
- **[FDSN Event Service Version](https://earthquake.usgs.gov/fdsnws/event/1/version)** — Lightweight compatibility and health response. **DATA OPS**
- ★ **[GeoJSON Summary Contract](https://earthquake.usgs.gov/earthquakes/feed/v1.0/geojson.php)** — Summary fields, bounding boxes, cadence, and event-detail linkage. **DATA STD**
- ★ **[GeoJSON Detail Contract](https://earthquake.usgs.gov/earthquakes/feed/v1.0/geojson_detail.php)** — Product collections, versions, preference weights, properties, and content. **DATA STD**
- **[CSV Feed Contract](https://earthquake.usgs.gov/earthquakes/feed/v1.0/csv.php)** — Reproducible tabular ingestion field definitions. **DATA STD**
- **[QuakeML Feed Contract](https://earthquake.usgs.gov/earthquakes/feed/v1.0/quakeml.php)** — USGS summary-feed QuakeML usage and rolling-feed forms. **DATA STD**
- **[Atom Feed Contract](https://earthquake.usgs.gov/earthquakes/feed/v1.0/atom.php)** — Syndication fields and notification-consumer behavior. **DATA STD**
- **[KML Feed Contract](https://earthquake.usgs.gov/earthquakes/feed/v1.0/kml.php)** — Static, network-linked, depth/age, and animated variants. **DATA STD**
- ★ **[Feed Lifecycle Policy](https://earthquake.usgs.gov/earthquakes/feed/policy.php)** — Preview, production, deprecation, end-of-life, and semantic-version policy. **OPS STD**
- **[Feed Change Log](https://earthquake.usgs.gov/earthquakes/feed/v1.0/changelog.php)** — Compatibility history for nulls, products, QuakeML, and GeoJSON. **OPS HISTORICAL**
- **[Earthquake Notification Service](https://earthquake.usgs.gov/ens/)** — Event and product-level notification behavior. **OPS**
- ★ **[NEIC Systems Overview And Integration](https://pubs.usgs.gov/publication/ofr20151120)** — Authoritative 24/7 processing architecture, subsystem boundaries, and dependencies. **OPS METHOD HISTORICAL**

## USGS Implementations And AQMS

- ★ **[Earthquake Event Web Service](https://code.usgs.gov/ghsc/hazdev/earthquake-event-ws)** — Canonical ComCat web-service and rolling-feed implementation. **SW DATA**
- **[USGS Earthquake Website](https://code.usgs.gov/ghsc/hazdev/earthquake-website)** — Event-page composition and distributed-product consumption. **SW**
- **[Latest Earthquakes Application](https://code.usgs.gov/ghsc/hazdev/earthquake-latest-earthquakes)** — Production event map/list client. **SW**
- ★ **[libcomcat-python](https://code.usgs.gov/ghsc/esi/libcomcat-python)** — Maintained Python access to catalogs, event details, and products. **SW DATA**
- **[ESI Transfer Utilities](https://code.usgs.gov/ghsc/esi/esi-utils-transfer)** — ShakeMap/PAGER transfer through PDL and related protocols. **SW OPS**
- **[HazDev Broker](https://code.usgs.gov/ghsc/neic/utilities/hazdev-broker)** — Small-message distribution for rapid seismic paths. **SW OPS**
- ★ **[Earthquake Detection Formats](https://code.usgs.gov/ghsc/neic/utilities/earthquake-detection-formats)** — Exchange models for communicating detections between systems. **SW STD**
- ★ **[Earthquake Processing Formats](https://code.usgs.gov/ghsc/neic/utilities/earthquake-processing-formats)** — Service and algorithm-boundary schemas for processing information. **SW STD**
- ★ **[AQMS System Overview](https://aqms-swg.gitlab.io/aqms-docs/aqms-software-overview.html)** — Realtime redundancy, failover, databases, Earthworm integration, alarms, and post-processing. **OPS**
- **[AQMS Messaging](https://aqms-swg.gitlab.io/aqms-docs/aqms-messaging.html)** — PCS, CMS, and alarming documentation entry point. **OPS**
- **[AQMS Products](https://aqms-swg.gitlab.io/aqms-docs/aqms-products.html)** — Origin, magnitude, amplitude, mechanism, tensor, and waveform outputs. **OPS STD**
- **[AQMS Manual Processing](https://aqms-swg.gitlab.io/aqms-docs/aqms-manual-processing.html)** — Analyst review, repicking, relocation, magnitude recomputation, and final alarms. **OPS**
- ★ **[Jiggle User Guide](https://aqms-swg.gitlab.io/jiggle-userdocs/)** — Detailed ANSS analyst event-revision workflow. **OPS SW**
- **[AQMS Jiggle Source](https://gitlab.com/aqms-swg/aqms-jiggle)** — Mature human-in-the-loop analyst implementation. **SW**
- **[ANSS Technical Implementation Guidelines](https://pubs.usgs.gov/publication/ofr0292)** — Foundational instrumentation, communications, processing, product, and distribution requirements. **OPS HISTORICAL**

## FDSN Standards And Registries

- ★ **[StationXML Source And Schemas](https://github.com/FDSN/StationXML)** — Canonical schemas, examples, validation material, and change history. **STD SW**
- **[miniSEED 3 Technical Evaluation](https://github.com/FDSN/miniSEED3-TechnicalEvaluation)** — Design evaluation, compatibility tests, and format tradeoffs. **STD HISTORICAL**
- ★ **[FDSN Data-Center Registry Source](https://github.com/FDSN/datacenter-registry)** — Machine-readable implementation behind data-center discovery. **DATA OPS SW**
- **[FDSN Availability Specification](https://github.com/FDSN/fdsnws-availability)** — Waveform extent and archive-availability query contract. **STD**
- ★ **[Web-Service Commonalities](https://github.com/FDSN/WebServiceSpecificationCommonalities)** — Shared requests, responses, errors, time, and version conventions. **STD**
- ★ **[FDSN Dataselect Specification](https://github.com/FDSN/fdsnws-dataselect)** — Normative waveform-retrieval API source. **STD**
- ★ **[FDSN Station Specification](https://github.com/FDSN/fdsnws-station)** — Normative station/channel metadata API source. **STD**
- ★ **[FDSN Event Specification](https://github.com/FDSN/fdsnws-event)** — Normative event-catalog API source. **STD**
- ★ **[FDSN Source Identifier Source](https://github.com/FDSN/source-identifiers)** — Canonical identifier specification source and history. **STD**
- **[FDSN Authentication Proposal Review](https://github.com/FDSN/Review-New-Auth-Proposal)** — Modern authenticated-access proposal material. **STD RESEARCH**
- **[FDSN JSON Metadata Development](https://github.com/FDSN/JSON-metadata)** — Active JSON metadata representation work. **STD RESEARCH**
- **[FDSN Feature-Adoption Framework](https://www.fdsn.org/wg/framework/)** — Proposal, review, voting, quorum, and implementation criteria. **STD OPS**
- **[FDSN 2025 WG II Summary](https://www.fdsn.org/media/meetings/2025/FDSN_2025_Closing_Plenary__-_WG2_Summary.pdf)** — Current data-exchange and standards activity summary. **STD OPS**
- **[FDSN 2025 WG III Summary](https://www.fdsn.org/media/meetings/2025/FDSN_2025_Closing_Plenary__-_WG3_Summary.pdf)** — Current products, tools, services, and implementation coordination. **STD OPS**
- ★ **[CAP 1.2 Schema](https://docs.oasis-open.org/emergency/cap/v1.2/CAP-v1.2.xsd)** — Normative machine-readable public-alert schema. **STD**

## Real-Time Waveform Transport And Archive

- ★ **[libdali Documentation](https://earthscope.github.io/libdali/)** — DataLink packet transport, stream selection, and ring access API. **SW STD**
- **[slink2dali](https://github.com/EarthScope/slink2dali)** — SeedLink-to-DataLink bridge. **SW OPS**
- **[dalitool](https://github.com/EarthScope/dalitool)** — DataLink inspection, transmission, and troubleshooting. **SW OPS**
- ★ **[slarchive](https://github.com/EarthScope/slarchive)** — SeedLink-to-disk continuous waveform archiver. **SW OPS**
- **[mseedscan2dali](https://github.com/EarthScope/mseedscan2dali)** — Publishes miniSEED archive records through DataLink. **SW OPS**
- **[mseedconvert](https://github.com/EarthScope/mseedconvert)** — Converts and repacks miniSEED generations. **SW**
- **[dataselect](https://github.com/EarthScope/dataselect)** — Server-side waveform selection implementation. **SW DATA**
- ★ **[Portable FDSN Dataselect](https://earthscope.github.io/portable-fdsnws-dataselect/)** — Deployable FDSN service over local miniSEED holdings. **SW DATA OPS**
- **[EarthScope SeedLink Client](https://github.com/EarthScope/seedlink-client)** — Modern client integration reference. **SW**
- **[availability2sync](https://github.com/EarthScope/fdsnws-availability2sync)** — Converts availability results into synchronization requests. **SW DATA**

## EIDA And Federation

- ★ **[EIDA Routing Service Source](https://github.com/EIDA/routing)** — Federated request routing across European data centers. **SW OPS**
- **[EIDA WFCatalog Source](https://github.com/EIDA/wfcatalog)** — Waveform quality and availability catalog implementation. **SW DATA OPS**
- **[EIDA Mediator Service](https://github.com/EIDA/mediatorws)** — Federated station and waveform mediation. **SW OPS**
- ★ **[eidaws](https://github.com/EIDA/eidaws)** — EIDA web-service implementations and shared components. **SW OPS**
- **[EIDA Federator Deployment](https://github.com/EIDA/eidaws-federator-deployment)** — Reproducible federation deployment configuration. **SW OPS**
- **[EIDA Web-Service Tests](https://github.com/EIDA/ws-tests)** — Cross-node conformance and interoperability testing. **SW OPS**
- **[EIDA Data-Center Change Trigger](https://github.com/EIDA/dmtri)** — Automates availability, WFCatalog, and PSD updates after archive changes. **SW OPS**

## SeisComP And Earthworm Operations

- ★ **[SeisComP SeedLink Module](https://docs.gempa.de/seiscomp/current/apps/seedlink.html)** — Acquisition-server configuration, plug-ins, buffers, and streams. **OPS SW**
- **[SeisComP slarchive](https://docs.gempa.de/seiscomp/current/apps/slarchive.html)** — SeedLink archive writer and SDS organization. **OPS SW**
- **[SeisComP msrtsimul](https://docs.gempa.de/seiscomp/current/apps/msrtsimul.html)** — Realistically timed archive replay. **OPS SW**
- **[SeisComP scardac](https://docs.gempa.de/seiscomp/current/apps/scardac.html)** — Archive availability, gap, and overlap computation. **OPS SW**
- **[SeisComP scsohlog](https://docs.gempa.de/seiscomp/current/apps/scsohlog.html)** — Station state-of-health persistence. **OPS SW**
- **[SeisComP diskmon](https://docs.gempa.de/seiscomp/current/apps/diskmon.html)** — Disk-capacity monitoring and alerting. **OPS SW**
- ★ **[SeisComP FDSNWS](https://docs.gempa.de/seiscomp/current/apps/fdsnws.html)** — Integrated event, station, and waveform services. **OPS SW DATA**
- **[SeisComP ew2sc](https://docs.gempa.de/seiscomp/current/apps/ew2sc.html)** — Earthworm-to-SeisComP event bridge. **OPS SW HISTORICAL**
- **[SeisComP dlsv2inv](https://docs.gempa.de/seiscomp/current/apps/dlsv2inv.html)** — DataLink stream inventory conversion. **OPS SW**
- **[SeisComP RecordStream](https://docs.gempa.de/seiscomp/current/base/concepts/recordstream.html)** — Common abstraction for SeedLink, archive, file, and other inputs. **OPS SW**
- ★ **[Earthworm wave_serverV](http://www.earthwormcentral.org/documentation4/ovr/wave_serverV_ovr.html)** — Tank storage, retrieval, indexing, and continuity handling. **OPS HISTORICAL**
- **[Earthworm export](http://www.earthwormcentral.org/documentation/cmd/export_cmd.html)** — Ring-message export and resilient inter-host transport. **OPS HISTORICAL**
- **[Earthworm tankplayer](http://www.earthwormcentral.org/documentation/cmd/tankplayer_cmd.html)** — Deterministic waveform replay. **OPS HISTORICAL**
- **[Earthworm statmgr](http://www.earthwormcentral.org/documentation4/ovr/statmgr_ovr.html)** — Heartbeat, error supervision, and restart architecture. **OPS HISTORICAL**
- **[Guralp Scream Network Forwarding](https://www.guralp.com/documents/html/MAN-SWA-0001/s7.html)** — UDP transport, buffering, sequence gaps, and TCP backfill. **OPS HISTORICAL**
- **[Nanometrics NAQS Server Guide](https://www.ipgp.fr/~arnaudl/NanoCD/documentation/Nanometrics/Software/NAQSServer/NAQSServer_UserGuide_14826R4.pdf)** — Acquisition server, buffering, retransmission, and client operations. **OPS HISTORICAL**
- **[PIQQA](https://github.com/EarthScope/piqqa)** — Waveform-quality reports from EarthScope metrics. **SW OPS**
- **[ObsPlus Documentation](https://niosh-mining.github.io/obsplus/versions/latest/)** — Structured waveform, event, station, and indexing workflows. **SW**

## Global EEW Systems And Performance

- ★ **[SASMEX Dedicated Seismic Network](https://doi.org/10.1785/0220170184)** — Network architecture, telemetry, alert generation, and operational history. **OPS METHOD**
- **[SASMEX Retrospective And Future Challenges](https://doi.org/10.3389/feart.2022.827236)** — Performance, dissemination, thresholds, blind zones, and public response. **OPS METHOD**
- **[SASMEX 2(tS-tP) Evaluation](https://doi.org/10.1785/0120150330)** — Detection/classification performance and large-event saturation. **METHOD**
- **[SASMEX P-Wave Energy Algorithm](https://doi.org/10.1785/0120170115)** — Operational thresholding from P-wave energy in the S-P interval. **METHOD**
- **[SASMEX Three-Second P-Wave-Coda Algorithm](https://doi.org/10.1785/0120180079)** — Fast in-slab earthquake classification. **METHOD**
- **[ASTUTI Costa Rica](https://doi.org/10.1029/2021AV000407)** — Smartphone network, cloud architecture, thresholds, latency, and real-event performance. **METHOD OPS**
- **[Costa Rica Regional EEW Results](https://doi.org/10.3389/feart.2021.700843)** — Real-time VS and FinDer results from the national network. **METHOD OPS**
- **[Southwestern British Columbia EEW](https://doi.org/10.3389/feart.2021.684084)** — Offshore sensors, GNSS, on-site processing, detection, and commissioning. **OPS METHOD**
- **[G-FAST For Great Chilean Earthquakes](https://doi.org/10.1785/0220170180)** — Replay latency, dropout, finite-fault, and magnitude performance. **METHOD**
- **[Chilean GNSS Network For EEW](https://doi.org/10.1785/0220180011)** — Network architecture, position-stream latency, and warning readiness. **OPS DATA**
- **[JMA EEW During The 2016 Kumamoto Earthquake](https://doi.org/10.1186/s40623-016-0567-1)** — Operational failure analysis and next-generation method evaluation. **OPS METHOD JP**
- **[Railway EEW System And Performance](https://doi.org/10.2208/journalofjsce.1.1_322)** — Detection, train control, thresholds, and operational results. **OPS METHOD JP**
- **[First Stage Of South Korea EEW](https://doi.org/10.1785/0220170062)** — KMA architecture, target latency, accuracy, and outcomes. **OPS METHOD**
- **[Chinese Nationwide EEW And Lushan Performance](https://doi.org/10.3390/rs14174269)** — National architecture, timeline, source accuracy, blind zone, and dissemination. **OPS METHOD**
- **[Fujian EEW System](https://doi.org/10.1785/0120150143)** — Regional network architecture and operational algorithms. **OPS METHOD**
- **[On-Site EEW In Zhaotong](https://doi.org/10.1016/j.cageo.2013.03.018)** — Single-station hardware/software design and field deployment. **METHOD OPS**
- **[Changning Sequence EEW Performance](https://doi.org/10.3389/feart.2021.699941)** — Dense MEMS and low-latency upgrade performance. **OPS METHOD**
- **[Dense MEMS Array For EEW](https://doi.org/10.3390/mi10110735)** — Hardware, range, noise, fidelity, ShakeMap output, and economics. **METHOD DATA**
- **[Hybrid Sichuan-Yunnan Demonstration](https://doi.org/10.1785/0220190101)** — MEMS/broadband telemetry, source errors, and delays. **OPS METHOD**
- **[FinDer Deployment In Southwest China](https://doi.org/10.3389/feart.2021.699560)** — Rupture triggering, density requirements, expansion, and warning times. **METHOD**
- **[Prototype EEW For Northern India](https://doi.org/10.1080/13632469.2019.1625828)** — Network spacing, streaming, processing, and performance. **OPS METHOD**
- **[Uttarakhand EEW Dissemination App](https://doi.org/10.1007/s10950-022-10124-6)** — Mobile distribution, authentication, cloud, and delivery architecture. **OPS METHOD**
- **[New Zealand Public EEW Requirements](https://doi.org/10.1057/s41599-020-00613-9)** — Threshold, channel, message, and protective-action requirements. **METHOD**
- **[New Zealand Sectoral EEW Analysis](https://doi.org/10.1016/j.ijdrr.2020.101765)** — Infrastructure and institutional integration requirements. **METHOD**
- **[TRUAA Seismic-Network Upgrade](https://doi.org/10.1785/0220200169)** — Dense stations, sub-second packets, redundant telemetry, and active-active centers. **OPS METHOD**
- **[TRUAA Implementation And Status](https://doi.org/10.1785/0220200176)** — EPIC integration, playback, policy, and processing delay. **OPS METHOD**
- **[Israel EEW Toward Operations](https://doi.org/10.3389/feart.2021.684421)** — Limited-operation thresholds, latency, GMPE, and source errors. **OPS METHOD**
- ★ **[PRESTo Concepts And Architecture](https://doi.org/10.1016/j.soildyn.2010.06.008)** — Acquisition, event evolution, source estimation, and ground motion. **SW METHOD**
- **[PRESTo Mobile Warning Application](https://doi.org/10.5194/nhess-20-921-2020)** — Alert reception, lead time, intensity, and instructions. **OPS METHOD**
- **[Nationwide Italian EEW Feasibility](https://doi.org/10.1002/2014JB011669)** — Replay, synthetic testing, warning-time maps, and deployment feasibility. **METHOD**
- **[EEW Scaling Relations For Bucharest](https://doi.org/10.1029/2007GL029396)** — Amplitude scaling, uncertainty, and warning potential. **METHOD OPS**
- **[Istanbul Network And Algorithm Optimization](https://doi.org/10.1029/2010JB007447)** — Station optimization, declaration parameters, false alarms, and misses. **METHOD**
- **[EPIC In Bursa](https://doi.org/10.3390/app13084985)** — Local Pd/period calibration and real-time replay. **METHOD OPS**
- **[Tehran EEW Feasibility](https://doi.org/10.1007/s10950-021-10014-3)** — PRESTo integration and civil-protection lead-time estimates. **METHOD**
- **[EEW In Switzerland](https://doi.org/10.3389/feart.2021.707654)** — SeisComP, VS/FinDer benchmarking, latency, redundancy, and concurrent events. **OPS METHOD**
- **[Four Years Of EEW In Southern Iberia](https://doi.org/10.3389/feart.2021.696191)** — Continuous PRESTo detections, false alerts, bias, and improvements. **OPS METHOD**
- **[European Regional EEW Algorithm Comparison](https://doi.org/10.3389/feart.2021.686272)** — PRESTo versus VS/scanloc on continuous data. **METHOD**
- **[Potential EEW Effectiveness Across Europe](https://doi.org/10.1038/s41467-021-27807-2)** — Continental warning time, density, exposure, hazard, and impact mapping. **METHOD**

## Detection And Picking

- **[PhaseNO](https://github.com/sun-hongyu/PhaseNO)** — Geometry-aware multi-station neural-operator phase picker. **SW METHOD**
- ★ **[EQCCT And EQCCTPro](https://github.com/ut-beg-texnet/eqcct)** — Production detector/picker with parallel continuous processing. **SW METHOD**
- **[scmlpick](https://github.com/ut-beg-texnet/scmlpick)** — Near-real-time EQCCT integration with SeisComP messaging. **SW OPS**
- **[RED-PAN](https://github.com/tso1257771/RED-PAN)** — Joint real-time detection and picking with multitask attention. **SW METHOD**
- **[USTC-Pickers](https://github.com/JUNZHU-SEIS/USTC-Pickers)** — Transfer-learned regional pickers for domain-shift studies. **SW METHOD**
- **[OBSTransformer](https://github.com/alirezaniki/OBSTransformer)** — Picker for noisy ocean-bottom waveforms. **SW METHOD**
- **[PLAN](https://github.com/sixu0/PLAN4Earthquake_Monitoring)** — Joint multi-station picking, association, and location. **SW RESEARCH**
- **[PALM](https://github.com/YijianZhou/PALM)** — Continuous picking, association, location, and matched-filter refinement. **SW METHOD**
- **[MALMI](https://github.com/speedshi/MALMI)** — Migration directly from learned phase probabilities. **SW METHOD**
- ★ **[EQcorrscan](https://github.com/eqcorrscan/EQcorrscan)** — Mature matched-filter and subspace detection toolkit. **SW METHOD**

## Association And Catalog Workflows

- **[DoubleF](https://github.com/Lonngfei/DoubleF)** — Unified association and location using adaptive Sobol sampling. **SW METHOD RESEARCH**
- **[easyQuake](https://github.com/jakewalter/easyQuake)** — End-to-end detection, location, magnitude, and catalog workflow. **SW**
- **[AIMBAT](https://github.com/pysmo/aimbat)** — Automated and interactive arrival measurement. **SW**
- **[obsplus](https://github.com/niosh-mining/obsplus)** — Indexed waveform, event, station, and bulk-catalog workflows. **SW**
- ★ **[SCEDC Seismo-Service](https://github.com/SCEDC/seismo-service)** — Operational picker, associator, locator, and AQMS review services. **SW OPS**
- **[AQMS NextGen Associator](https://gitlab.com/aqms-swg/aqms.nextgen/associator)** — Current AQMS associator component. **SW OPS**
- **[HypoPN SeisBench Local](https://gitlab.com/aqms-swg/aqms.nextgen/hypopn-lambda-seisbench-local)** — On-premises PhaseNet/SeisBench picker service. **SW OPS**
- ★ **[ANSS Data Formats](https://gitlab.com/anss-netops/anss-data-formats)** — Emerging schemas and library for event-detection exchange. **STD SW**
- ★ **[SCSN Process Formats](https://github.com/SCEDC/process-formats)** — Concrete JSON service request/response contracts. **STD OPS**
- **[pystp](https://github.com/SCEDC/pystp)** — Python access to SCEDC waveform and metadata transfer. **SW DATA**
- **[SCEDC Catalog Status](https://github.com/SCEDC/SCEDC-catalog-status)** — Machine-readable provisional/final curation state. **DATA OPS**
- **[SCEDC Catalogs](https://github.com/SCEDC/SCEDC-catalogs)** — Versioned SCSN parametric catalogs. **DATA OPS**
- **[SCEDC Data Tutorials](https://github.com/SCEDC/tutorials)** — Reproducible catalog, waveform, and cloud access. **SW DATA**
- ★ **[QuakeScope](https://github.com/SeisSCOPED/QuakeScope)** — Reproducible cloud-native petabyte-scale picking and reruns. **SW DATA**
- **[MsPASS](https://github.com/mspass-team/mspass)** — Scalable waveform/metadata processing with distributed execution. **SW**
- **[Requake](https://github.com/SeismicSource/requake)** — Repeating-earthquake catalog and waveform workflow. **SW METHOD**

## GNSS And Finite Sources

- ★ **[Ginan](https://github.com/GeoscienceAustralia/ginan)** — Operational PPP and correction-service toolkit for high-rate displacement. **SW OPS**
- **[PRIDE PPP-AR](https://github.com/PrideLab/PRIDE-PPPAR)** — Multi-GNSS precise point positioning with ambiguity resolution. **SW**
- **[GNSS-SDR](https://github.com/gnss-sdr/gnss-sdr)** — Software receiver for acquisition, tracking, timing, and latency inspection. **SW**
- ★ **[USGS Finite Fault Product](https://code.usgs.gov/ghsc/neic/algorithms/finite-fault-product)** — Current rapid finite-fault product generation and packaging. **SW OPS**
- ★ **[NEIC FiniteFault](https://code.usgs.gov/ghsc/neic/algorithms/neic-finitefault)** — Maintained finite-fault inversion workflow. **SW OPS**
- **[Kite](https://github.com/pyrocko/kite)** — InSAR displacement processing for source inversion. **SW METHOD**
- **[PyGRT](https://github.com/Dengda98/PyGRT)** — Layered-medium synthetics and static deformation. **SW METHOD**
- **[REGARD Real-Time GNSS Analysis](https://doi.org/10.1186/s40623-016-0564-4)** — Operational real-time displacement and rapid finite-fault precedent. **METHOD OPS**

## DAS And Dense Arrays

- ★ **[Xdas](https://github.com/xdas-dev/xdas)** — Larger-than-memory labeled DAS processing and lazy I/O. **SW**
- **[Unidas](https://github.com/DASDAE/unidas)** — Interoperability among major DAS data structures. **SW STD**
- **[Seabed DAS Saturation Detection](https://github.com/DASDAE/das_saturation_detection)** — First-break and coherence tools for saturation failures. **SW RESEARCH**
- **[Semi-Supervised DAS Arrival Picking](https://doi.org/10.1038/s41467-023-43355-3)** — Reduced-label dense-array phase detection. **METHOD**

## Ground Motion And Site Response

- ★ **[USGS Ground Motion Packet](https://code.usgs.gov/ghsc/esi/ground-motion-packet)** — Maintained GeoJSON interchange for station-level metrics and products. **STD SW OPS**
- **[pyStrata](https://github.com/arkottke/pystrata)** — Equivalent-linear and nonlinear site response. **SW METHOD**
- **[Baker GMM Collection](https://github.com/bakerjw/GMMs)** — Auditable ground-motion model implementations. **SW METHOD**

## Datasets And Method Papers

- ★ **[DiTing Benchmark Dataset](https://doi.org/10.1016/j.eqs.2022.01.022)** — Large regional waveforms and earthquake/non-earthquake labels. **DATA METHOD**
- **[USTC-Pickers Paper](https://doi.org/10.1016/j.eqs.2023.03.001)** — Transfer learning, regional evaluation, and picker comparison. **METHOD**
- **[MALMI Paper](https://doi.org/10.1785/0220220071)** — Location from machine-learning phase-probability functions. **METHOD**

## Machine-Readable API, Schema, And Feed Fixtures

These entries are implementation/replay artifacts rather than portal links. "Rolling" responses are mutable; branch-head schemas and service contracts can change; routing and event responses may update; commit-pinned repository fixtures and USGS product-revision URLs are reproducible.

- ★ **[PDL product.xsd](https://code.usgs.gov/ghsc/hazdev/pdl/-/raw/d682534461b54dd13705e5279e1d54ae269a890f/etc/schema/product.xsd)** — Commit-pinned machine-readable PDL product schema. **STD**
- ★ **[PDL indexer.xsd](https://code.usgs.gov/ghsc/hazdev/pdl/-/raw/d682534461b54dd13705e5279e1d54ae269a890f/etc/schema/indexer.xsd)** — Commit-pinned machine-readable indexer configuration schema. **STD**
- **[PDL product.xml Example](https://code.usgs.gov/ghsc/hazdev/pdl/-/raw/d682534461b54dd13705e5279e1d54ae269a890f/etc/examples/product.xml)** — Commit-pinned product XML fixture. **DATA STD**
- **[PDL Origin Test Product](https://code.usgs.gov/ghsc/hazdev/pdl/-/raw/d682534461b54dd13705e5279e1d54ae269a890f/etc/test_products/ci37645983/ci-origin-ci37645983-1494867948050.xml)** — Commit-pinned replayable origin-product fixture. **DATA STD**
- **[USGS Event Catalog Enumeration](https://earthquake.usgs.gov/fdsnws/event/1/catalogs)** — Mutable authoritative XML catalog list. **DATA STD**
- **[USGS Event Contributor Enumeration](https://earthquake.usgs.gov/fdsnws/event/1/contributors)** — Mutable authoritative XML contributor list. **DATA STD**
- **[ShakeMap Rupture-Set Example](https://raw.githubusercontent.com/usgs/shakemap-scenarios/master/rupture_sets/example.json)** — Mutable branch-head scenario-rupture example. **DATA**
- ★ **[Versioned DYFI GeoJSON Product](https://earthquake.usgs.gov/product/dyfi/us7000pn9s/us/1782405200369/dyfi_geo_10km.geojson)** — Immutable-revision intensity aggregation fixture. **DATA**
- ★ **[Versioned Finite-Fault GeoJSON Product](https://earthquake.usgs.gov/product/finite-fault/us7000pn9s_1/us/1766012962527/FFM.geojson)** — Immutable-revision finite-fault fixture. **DATA**
- **[Versioned PAGER Alerts Product](https://earthquake.usgs.gov/product/losspager/us7000pn9s/us/1744780945901/json/alerts.json)** — Immutable-revision alert-level fixture. **DATA**
- **[Versioned PAGER Losses Product](https://earthquake.usgs.gov/product/losspager/us7000pn9s/us/1744780945901/json/losses.json)** — Immutable-revision loss-probability fixture. **DATA**
- **[Versioned OAF Product](https://earthquake.usgs.gov/product/oaf/us7000pn9s/us/1775240087950/forecast.json)** — Immutable-revision aftershock-forecast fixture. **DATA**
- ★ **[Versioned ShakeMap Rupture Product](https://earthquake.usgs.gov/product/shakemap/us7000pn9s/us/1749216983926/download/rupture.json)** — Immutable-revision rupture-geometry fixture. **DATA**
- **[Versioned ShakeMap Info Product](https://earthquake.usgs.gov/product/shakemap/us7000pn9s/us/1749216983926/download/info.json)** — Immutable-revision processing-metadata fixture. **DATA**
- ★ **[Versioned ShakeMap Station List](https://earthquake.usgs.gov/product/shakemap/us7000pn9s/us/1749216983926/download/stationlist.json)** — Immutable-revision station ground-motion fixture. **DATA**
- ★ **[Multi-Product ComCat Event Example](https://earthquake.usgs.gov/earthquakes/feed/v1.0/detail/us7000necw.geojson)** — Mutable preferred-event metadata with multiple product types, versions, weights, and content links. **DATA**
- ★ **[EMSC Event Service WADL](https://www.seismicportal.eu/fdsnws/event/1/application.wadl)** — Mutable API-v1 machine-readable service contract. **STD DATA**
- **[EMSC Catalog Enumeration](https://www.seismicportal.eu/fdsnws/event/1/catalogs)** — Mutable service catalog list. **DATA**
- **[EMSC Live JSON Query](https://www.seismicportal.eu/fdsnws/event/1/query?limit=1&format=json)** — Mutable one-event response example. **DATA**
- **[GEOFON Live GeoJSON Event List](https://geofon.gfz.de/eqinfo/list.php?fmt=geojson)** — Mutable event-list response. **DATA**
- **[GeoNet MMI-Filtered Quake Collection](https://api.geonet.org.nz/quake?MMI=5)** — Mutable GeoJSON-v1 collection. **DATA**
- **[GeoNet Concrete Event Example](https://api.geonet.org.nz/quake/2026p588884)** — Mutable event response using the versioned GeoJSON media schema. **DATA**
- **[GeoNet Measured Intensity Feed](https://api.geonet.org.nz/intensity?type=measured)** — Mutable measured-intensity response. **DATA**
- **[GeoNet Reported Intensity Feed](https://api.geonet.org.nz/intensity?type=reported)** — Mutable public-reported-intensity response. **DATA**
- ★ **[EarthScope FedCatalog WADL](https://service.earthscope.org/irisws/fedcatalog/1/application.wadl)** — Mutable API-v1 federated-routing service contract. **STD DATA**
- **[EarthScope FedCatalog Data Centers](https://service.earthscope.org/irisws/fedcatalog/1/datacenters)** — Mutable JSON data-center response. **DATA**
- **[EarthScope Concrete Routing Response](https://service.earthscope.org/irisws/fedcatalog/1/query?network=IU&station=ANMO&channel=BHZ&starttime=2026-08-01&endtime=2026-08-02&format=text)** — Time-bounded but mutable waveform availability/routing response. **DATA**
- ★ **[EIDA Routing WADL](https://www.orfeus-eu.org/eidaws/routing/1/application.wadl)** — Mutable API-v1 federated-routing contract. **STD DATA**
- **[EIDA Global Routing Configuration](https://www.orfeus-eu.org/eidaws/routing/1/globalconfig?format=fdsn)** — Mutable FDSN-form routing configuration. **DATA OPS**
- **[EIDA Concrete WFCatalog Route](https://www.orfeus-eu.org/eidaws/routing/1/query?service=wfcatalog&format=json&network=NL&station=HGN)** — Mutable route-resolution response. **DATA**
- ★ **[EIDA WFCatalog OpenAPI Definition](https://www.orfeus-eu.org/data/eida/webservices/wfcatalog/wfcatalog.yaml)** — Mutable machine-readable waveform-QA service definition. **STD DATA**
- **[JMA Earthquake/Volcano Atom Feed](https://www.data.jma.go.jp/developer/xml/feed/eqvol.xml)** — Mutable rolling feed. **DATA JP**
- **[JMA Additional-Warning Atom Feed](https://www.data.jma.go.jp/developer/xml/feed/extra.xml)** — Mutable rolling feed. **DATA JP**
- ★ **[Concrete JMA XML Message](https://www.data.jma.go.jp/developer/xml/data/20260812191001_0_VXSE53_270000.xml)** — Timestamped implementation/replay fixture. **DATA STD JP**
- ★ **[JMAXML Versioned Schema Bundle](<https://xml.kishou.go.jp/jmaxml_20241031_Schema(xsd).zip>)** — Versioned XSD bundle. **STD JP**
- **[JMAXML Versioned Code Tables](https://xml.kishou.go.jp/jmaxml_20260806_Code.zip)** — Versioned code-table bundle. **STD JP**
- **[NRCan 30-Day Earthquake Atom Feed](https://earthquakescanada.nrcan.gc.ca/cache/earthquakes/canada-30-en.atom)** — Mutable rolling Canadian feed. **DATA**

## Dead Or Redirected Replacements

These correction URLs are not retained-source entries and are excluded from the **216** count.

| Obsolete or failed URL | Current useful replacement | Correction |
|---|---|---|
| `https://github.com/usgs/pdl` | `https://code.usgs.gov/ghsc/hazdev/pdl` | Legacy repository to current USGS GitLab. |
| `https://github.com/usgs/earthquake-event-ws/releases` | `https://code.usgs.gov/ghsc/hazdev/earthquake-event-ws/-/releases` | Legacy release route to current project releases. |
| `https://ghsc.code-pages.usgs.gov/hazdev/pdl/userguide/products/contents.html` | `https://ghsc.code-pages.usgs.gov/hazdev/pdl/userguide/products/contents.xsd` | Missing HTML page to actual schema. |
| `https://service.earthscope.org/fdsnws/availability/1/` | `https://github.com/FDSN/fdsnws-availability` | Retired service to maintained specification. |
| `https://registry.opendata.aws/scedc-pds/` | `https://registry.opendata.aws/southern-california-earthquakes/` | Retired registry slug to current dataset entry. |
| `https://docs.fdsn.org/projects/stationxml/en/latest/versions.html` | `https://docs.fdsn.org/projects/stationxml/en/latest/overview.html` | Removed version page to current guidance. |
| `https://docs.fdsn.org/projects/miniseed3/en/latest/versions.html` | `https://docs.fdsn.org/projects/miniseed3/` | Removed version page to current specification. |
| `http://www.earthwormcentral.org/documentation4/ovr/transport_ovr.html` | `http://www.earthwormcentral.org/documentation4/ovr/wave_serverV_ovr.html` | Missing overview to strongest retained transport/storage reference. |
| `https://github.com/EarthScope/dlclient` | `https://earthscope.github.io/libdali/` | Retired client route to current DataLink library. |
| `https://www.emsc-csem.org/Services/` | `https://www.seismicportal.eu/fdsn-wsevent.html` | Retired EMSC route to current event-service documentation. |
| `https://earthquake.usgs.gov/data/comcat/contributor.php` | `https://earthquake.usgs.gov/data/comcat/catalog/` | Dead contributor route to current provenance index. |
| `https://pubs.usgs.gov/of/2015/1120/pdf/ofr2015-1120.pdf` | `https://pubs.usgs.gov/of/2015/1120/ofr20151120.pdf` | Incorrect report PDF path to verified document path. |
