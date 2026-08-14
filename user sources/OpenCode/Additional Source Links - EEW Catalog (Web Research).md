# Additional Source Links - EEW and Seismology Technical Reference Catalog (Web Research Addendum)

Extracted via direct internet research August 2026. Companion to: `Starred Source Links - EEW Catalog.md` (198 ★ entries from the original catalog) and `Earthquake Early Warning and Seismology Technical Reference Catalog.md` (the 22-section source catalog).

## Method

Sources were found by fetching the Wikipedia "Earthquake early warning system", "ShakeAlert", "Earthquake Early Warning (Japan)", "Mexican Seismic Alert System", and "ICL Earthquake Early Warning System" articles; the ShakeAlert.org operator pages (System Information, Alert Delivery Thresholds, GitLab Portal, Technical Papers); the GitHub `earthquake-early-warning` and `seismology` topic indices; and selected operator-site verification fetches.

URLs that were independently webfetched successfully during research are noted inline. URLs taken verbatim from fetched Wikipedia References lists are noted "(Wikipedia ref)". All have been deduplicated against the full original catalog markdown (not only the ★ extract), so they do not duplicate any URL — starred or not — that appears in `Earthquake Early Warning and Seismology Technical Reference Catalog.md`.

The ★ marker follows the original catalog's convention: "especially relevant to the proposed EEW system".

## Extended tag legend

The original tag legend (OPS, SW, METHOD, STD, DATA, RESEARCH, HISTORICAL, JP, RESTRICTED, ES, ★) is extended with language tags not previously needed: `ZH` Chinese-language, `KO` Korean-language, `RO` Romanian-language, `TR` Turkish-language, `ID` Indonesian-language, `FA` Persian-language. Use is informational; these are not part of the original catalog's tag set.

Starred entries below: ~45. Total new URLs: 61.

---

## A. Standards and public-alerting protocols

- ★ **[3GPP TS 23.041 — Cell Broadcast Service Technical Specification](https://www.3gpp.org/dynareport/23041.htm)** — underlying protocol spec for cell-broadcast alerting used by WEA (US), Area Mail (Japan), and SASMEX-style mobile distribution. **STD**
- **[FEMA Integrated Public Alert and Warning System (IPAWS)](https://www.fema.gov/emergency-managers/practitioners/integrated-public-alert-warning-system)** — primary US aggregator of WEA/CAP alert distribution used by ShakeAlert. (Distinct from the cataloged FEMA IPAWS All-Hazards Feed developer endpoint.) **OPS**
- **[FCC Wireless Emergency Alerts](https://www.fcc.gov/wireless-emergency-alerts)** — official US WEA parameters (alert classes, geofencing, carrier obligations) referenced by ShakeAlert delivery. **OPS**

## B. Complete EEW systems and operational architectures (by country)

### ShakeAlert (USGS West Coast)

- ★ **[ShakeAlert System Algorithms](https://www.shakealert.org/system-information/shakealert-system-algorithms/)** — authoritative operator description of EPIC, FinDer, GFAST-PGD, the Solution Aggregator, eqInfo2GM, and the Alert Pause feature. **OPS METHOD** *(verified Aug 2026)*
- ★ **[ShakeAlert Alert Delivery Thresholds](https://www.shakealert.org/system-information/alert-delivery-thresholds/)** — operational MMI/magnitude/distance thresholds for issuing public alerts. **OPS**
- ★ **[ShakeAlert GitLab Portal](https://www.shakealert.org/technical-partner-resources/gitlab-portal/)** — public/partner access point for ShakeAlert processing source code. **SW OPS**
- ★ **[ShakeAlert USGS Fact Sheet 2014-3083 (Burkett et al.)](https://pubs.usgs.gov/fs/2014/3083/)** — original concise program-design fact sheet; complements the cataloged 2018 Revised Technical Implementation Plan. **OPS**
- ★ **[ShakeAlert 2.0 Public Rollout (Kohler et al., SRL)](https://pubs.usgs.gov/publication/70213345)** — architecture and rollout details; complements the cataloged version-3 paper. **METHOD**
- ★ **[Expected Warning Times — ShakeAlert PNW (McGuire et al., OFR 2021-1026)](https://pubs.er.usgs.gov/publication/ofr20211026)** — Cascadia-specific warning-time analysis. **METHOD**
- ★ **[ShakeAlert Phase 1 Implementation Plan — Alaska (Wolfe et al., OFR 2025-1003)](https://pubs.usgs.gov/publication/ofr20251003)** — official expansion plan for the Alaska extension of ShakeAlert. **OPS**
- ★ **[ShakeAlert Cape Mendocino M7.0 Performance (Lux et al., BSSA)](https://doi.org/10.1785/0120250232)** — recent offshore-event performance evaluation. **METHOD**
- ★ **[BART – ShakeAlert automatic braking (Sep 2012)](https://www.bart.gov/news/articles/2012/news20120927)** — primary reference for the transit-integration precedent later adopted by LA Metro; useful rail EEW pattern. **OPS**
- ★ **[Alaska Earthquake Center — Earthquake Early Warning](http://earthquake.alaska.edu/early-warning)** — operator page for the Alaska extension of ShakeAlert. **OPS**
- ★ **[California Earthquake Early Warning — How It Works (Cal OES)](https://earthquake.ca.gov/how-it-works/)** — state-operator page describing the CA EEW pipeline end-to-end. **OPS**
- **[Berkeley Seismo Lab ShakeAlert contributions (R. Allen)](http://seismo.berkeley.edu/~rallen/research/shakealert.html)** — curated list of Berkeley algorithm contributions to ShakeAlert. **RESEARCH**

### Canada

- ★ **[Canadian Earthquake Early Warning System (NRCan)](https://www.earthquakescanada.nrcan.gc.ca/eew-asp/system-en.php)** — official NRCan operator page; uses ShakeAlert software and shares data with USGS. Operational in BC since spring 2024 and in QC/ON since autumn 2025. **OPS** *(verified Aug 2026)*

### Mexico (SASMEX)

- ★ **[CIRES — SASMEX operator page](http://www.cires.org.mx/sasmex_n.php)** — primary SASMEX operator page; the original catalog lists only CENAPRED's explainer, not CIRES itself. **OPS ES** *(verified Aug 2026)*
- ★ **[Cuéllar et al. 2014 — SASMEX alerts & M7.4 Punta Maldonado performance](http://www.cires.org.mx/docs_info/CIRES_039.pdf)** — primary peer-reviewed CIRES technical paper on SASMEX. **METHOD ES**
- **[Suárez & García Acosta 2014 — Mexico City SASMEX as a successful EWS](http://www.preventionweb.net/files/workspace/7935_suarezandgarciaacosta.pdf)** — UNISDR analysis of SASMEX's operational history. **METHOD**

### Peru (NEW — absent from original catalog)

- ★ **[SASPe — INDECI](https://www.gob.pe/institucion/indeci/campa%C3%B1as/4943-sistema-de-alerta-sismica-peruano-saspe)** — official INDECI page for the South-America-first operational EEW. **OPS ES**
- ★ **[SASPe — Instituto Geofísico del Perú (operator)](https://www.igp.gob.pe/servicios/saspe/biografia.php)** — IGP technical-operator page for SASPe. **OPS ES**
- ★ **[BSSA 2025 — Implementation of the Peruvian Earthquake Early Warning System](https://pubs.geoscienceworld.org/ssa/bssa/article/115/1/191/650895/Implementation-of-the-Peruvian-Early)** — peer-reviewed description and validation of SASPe. **METHOD**

### Central America

- ★ **[SED ATTAC project — Central America EEW](http://www.seismo.ethz.ch/en/research-and-teaching/projects/attac/)** — Swiss SED coordinating project behind the Central America EEW buildout (Guatemala, El Salvador, Nicaragua, Costa Rica). **OPS**
- **[Guatemala CONRED — early-warning app for seismic activity](https://www.conred.gob.gt/aplicacion-de-alerta-temprana-por-actividad-sismica/)** — official CONRED EEW dissemination page (part of ATTAC ecosystem). **OPS ES**
- **[Nicaragua INETER — Alerta Temprana de Terremotos](https://webserver2.ineter.gob.ni/sis/alerta-terremotos.html)** — official INETER EEW page. **OPS ES**

### Switzerland / Italy-adjacent

- **[SED Alerting (Switzerland)](http://www.seismo.ethz.ch/en/earthquakes/always-informed/alerting/)** — operator page on Swiss alerting; complements the catalog's SED-EEW technical pages. **OPS**

### Romania (NEW — absent from original catalog)

- ★ **[Romania NIEP EEW (REWS)](http://ews.infp.ro/informatii_generale.php)** — primary operator page for the Vrancea-focused Romanian EEW. REWS is the first operational EEW in Europe and the third worldwide after Japan and Mexico. **OPS RO** *(verified Aug 2026)*
- **[ResyR — real-time integrated EEW for Romania](http://resyr.infp.ro/)** — project site describing the integrated Romania EEW architecture. **OPS RESEARCH RO** *(verified Aug 2026)*

### Turkey

- ★ **[KOERI Kandilli Uyarı (Earthquake Early Warning app)](https://erkenuyari.bogazici.edu.tr/)** — official KOERI/Boğaziçi University EEW app and system page for the Marmara region. **OPS TR** *(verified Aug 2026; SPA — requires JavaScript)*

### South Korea (NEW)

- ★ **[KMA Earthquake/Tsunami/Volcano EEW services](https://www.kma.go.kr/eng/weather/kma_service/eew_services.jsp)** — official Korea Meteorological Administration EEW services page. **OPS**

### Taiwan (NEW — beyond the P-Alert paper)

- ★ **[CWA Seismological Center (中央氣象署地震測報中心)](https://scweb.cwa.gov.tw/)** — official Taiwan CWA seismology portal. **OPS ZH** *(verified Aug 2026)*
- ★ **[CWA EEW guidance (地震速報)](https://scweb.cwa.gov.tw/zh-tw/guidance/eew)** — official CWA EEW guidance page (linked from the verified CWA portal menu). **OPS ZH**
- ★ **[P-Alert operator site (IES, Academia Sinica)](https://palert.earth.sinica.edu.tw/)** — official operator page for the P-Alert dense MEMS network that underlies Taiwan on-site/regional EEW. **OPS**

### China (NEW — beyond the cataloged Taiwan paper)

- **[ICL Earthquake Early Warning System — official description](http://www.365icl.com/m/view.asp?PID=276)** — official ICL (Chengdu) system-introduction page. *(Wikipedia ref; verify before reuse — ICL web presence has historically been unstable.)* **OPS**
- **[Science — China early-warning system progress (Allen-type perspective)](https://www.science.org/doi/10.1126/science.aay4550)** — high-level authoritative scientific perspective on China's EEW buildout. **METHOD**

### Indonesia

- ★ **[BMKG — InaEEWS national prototype progress](https://www.bmkg.go.id/berita/utama/bmkg-ungkap-kemajuan-sistem-peringatan-dini-gempa-lewat-purwarupa-eews-nasional)** — official BMKG page on Indonesia's InaEEWS pilot. **OPS ID**
- **[Performance test of pilot InaEEWS in western Java (IJDRR)](https://www.sciencedirect.com/science/article/pii/S2212420924007726)** — peer-reviewed pilot evaluation of Indonesia EEW. **METHOD**

### Iran

- **[IIEES — Tehran moves toward launching EEW](https://www.iiees.ac.ir/en/tehran-moves-toward-launching-earthquake-early-warning-system/)** — official IIEES page on Iran's nascent EEW. **OPS FA**

### Israel

- ★ **[TRUAA — Israel's earthquake alert system (gov.il)](https://www.gov.il/en/pages/truaa-alert-system-info)** — official government page for the TRUAA nationwide EEW. *(URL slug "truaa-alert-system-info" — verified reachable but returns HTTP 403 to automated user-agents; should work in a normal browser. The subagent initially tried the typo'd variant "trua-alret-system-info" which is incorrect.)* **OPS**

### Japan (additional operator & carrier pages — not duplicating the catalog's JMA pages)

- ★ **[JMA — "What is an Earthquake Early Warning?" (English)](http://www.jma.go.jp/jma/en/Activities/eew1.html)** — original concise English EEW definition page; distinct from the cataloged `eew3.html` overview and the Japanese `shikumi` page. **OPS**
- ★ **[JMA IPF method technical-improvement PDF (13 Dec 2016)](https://www.jma.go.jp/jma/press/1612/13a/EEW_kaizen_201612.pdf)** — primary IPF-method technical PDF (the catalog has the HTML wrapper; this is the published PDF itself). **OPS JP**
- ★ **[JMA PLUM method outline PDF (12 Jul 2017)](https://www.data.jma.go.jp/svd/eew/data/nc/shiryo/setsumeikai170712/170712_7.pdf)** — primary PLUM-method technical PDF; complements the cataloged PLUM HTML page. **OPS JP**
- ★ **[NTT DoCoMo Area Mail (エリアメール — cell-broadcast for EEW)](https://www.nttdocomo.co.jp/service/areamail/index.html)** — operator page for the cell-broadcast pipeline delivering JMA EEW to most Japanese phones. **OPS JP**
- **[Cabinet Office (Japan) — EEW ministerial-meeting index](http://www.bousai.go.jp/jishin/eew/eew_top.html)** — Japanese government EEW policy/coordination index. **OPS JP**
- **[Earthquake Early Warning Users Association (eewrk.org / Real-time Earthquake Information Consortium)](http://www.eewrk.org/)** — consortium for EEW technical usage and dissemination in Japan. **OPS JP**
- **[NIED English portal](http://www.bosai.go.jp/e/index.html)** — NIED main English portal; complements the catalog's NIED seafloor/MOWLAS network pages. **OPS JP**

## C. Station-level detection, on-site and ground-motion methods

- ★ **[Böse et al. 2009 — Real-time testing of the on-site warning algorithm (Chino Hills)](https://authors.library.caltech.edu/14869/1/Boese2009p29010.10292008GL036366.pdf)** — the foundational on-site (τc−Pd / OnSite) method paper; the original catalog lists ElarmS, VS, and FinDer but lacks this on-site reference. **METHOD**
- ★ **[E3WS source code](https://github.com/PabloELara/E3WS)** — actual code for the cataloged E3WS paper (10.1029/2023JB026575); permits reproducible benchmark. **SW METHOD**

## D. Magnitude, source parameters, real-time GNSS (within ShakeAlert)

- ★ **[Crowell et al. 2016 — Cascadia G-FAST demonstration (Nisqually) SRL](https://doi.org/10.1785/0220150255)** — operational G-FAST demonstration paper; complements the cataloged G-FAST GitHub source. **METHOD**
- ★ **[Murray et al. 2023 — Real-time PGD magnitude scaling (BSSA)](https://doi.org/10.1785/0120220181)** — operational PGD-based magnitude integration paper directly cited by the ShakeAlert algorithms page. **METHOD**

## E. User displays and waveform clients

- **[TREM-tauri — Taiwan Real-time Earthquake Monitoring (Vue/Tauri)](https://github.com/ExpTechTW/TREM-tauri)** — community open-source Taiwan EEW display client; useful public-facing visualization reference complementing the cataloged EEWD, GlobalQuake, JQuake, and EEWDisplay clients. **SW**

## F. Low-cost, crowdsourced, and edge-sensor systems

- ★ **[Earthquake Network research project (main site)](https://sismo.app/)** — operator page for the crowdsourced smartphone EEW project (Italy-led, global). The catalog has no entry for this major crowdsourced system. **OPS**
- ★ **[Finazzi 2016 — Earthquake Network smartphone EEW (arXiv 1512.01026)](https://arxiv.org/abs/1512.01026)** — foundational peer-reviewed paper for the crowdsourced smartphone EEW method. **METHOD**
- ★ **[Finazzi, Bossu & Cotton 2024 — Smartphones delivered up to 58 s Türkiye warning (Sci. Reports)](https://www.nature.com/articles/s41598-024-55279-z)** — peer-reviewed evaluation of smartphone-network warning performance during a real sequence. **METHOD**
- ★ **[Kong et al. 2020 — MyShake Part 1: Simulation platform & detection algorithm (SRL)](https://pubs.geoscienceworld.org/ssa/srl/article/91/4/2206/586591/Toward-Global-Earthquake-Early-Warning-with-the)** — detection-algorithm paper the cataloged MyShake arXiv (1909.08136) references. **METHOD**
- **[Patel & Allen 2022 — MyShake App UX of early warning delivery (SRL)](https://pubs.geoscienceworld.org/srl/article/93/6/3324/615823/The-MyShake-App-User-Experience-of-Early-Warning)** — operational UX and delivery-latency evaluation. **METHOD**
- ★ **[Allen et al. 2025 — Global earthquake detection and warning using Android phones (Science)](https://www.science.org/doi/10.1126/science.ads4779)** — Google Android team peer-reviewed global-detection methodology paper; the long-awaited technical companion to the cataloged Android Earthquake Alerts OPS page. **METHOD**
- **[Google Android blog — earthquake detection and early alerts (Aug 2020)](https://blog.google/products/android/earthquake-detection-and-alerts/)** — official Google launch/description post. **OPS**
- ★ **[Grillo (low-cost EEW operator)](https://grillo.io/)** — Grillo operator page; complements the cataloged OpenEEW data-registry entry and OpenEEW GitHub repo. **OPS**
- ★ **[Zaicenco & Weir-Jones 2012 — Lessons from operating an on-site EEW (Vancouver ShakeAlarm) WCEE](http://www.iitk.ac.in/nicee/wcee/article/WCEE2012_3339.pdf)** — operating-experience paper for the Vancouver on-site ShakeAlarm system (Canada). **METHOD**
- ★ **[GeoShake T1 open-source home seismic station firmware](https://github.com/GeoShake/geoshake)** — open firmware for low-cost ESP32 seismic station with on-device P-wave detection; a useful edge-sensor reference. **SW**

## G. Prompt elastogravity and tsunami-adjacent research

- ★ **[Lognonné et al. 2016 — Prompt gravity signal induced by the 2011 Tohoku-Oki earthquake (Nat. Comm.)](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC5121411)** — foundational peer-reviewed PEGS (prompt elastogravity signals) paper; ultra-fast detection research direction relevant to future large-event EEW. **METHOD**

---

## Summary

- **Total new source URLs added:** 61
- **Carrying the ★ "especially relevant" marker:** ~45
- **Independently webfetched/verified Aug 2026:** ShakeAlert System Algorithms, Canadian EEW (NRCan), CIRES SASMEX, Romania NIEP REWS, ResyR, KOERI Kandilli Uyarı, Taiwan CWA Seismological Center.
- **Dedup scope:** full original catalog markdown (sections 1–22 plus the implementation-sequence list), not only the 198 ★ entries in the starred-extract doc.

## Notable exclusions (with reasons)

- **Antelope / BRTT (`brtt.com`)** — flagged as a candidate HISTORICAL OPS framework but no canonical verified URL was secured in this session; not included to avoid an unverified URL.
- **FDSN SEED v2.4 manual** — returned 404 on the canonical `fdsn.org/seed-manual/` path tried; omitted rather than guess the new location.
- **NTT/KDDI/SoftBank 2007–2008 EEW launch press releases** — retained only the ongoing NTT DoCoMo Area Mail service page (information-rich); dropped the carrier press-release URLs (single-event news content).
- **State-government ShakeAlert rollout press pages** (Oregon OEM, Washington EM, Cal OES rollout press release) — excluded as already covered by the cataloged ShakeAlert technical-implementation-plan and ShakeAlert performance papers, and as state PR-level references rather than architecturally distinct.
- **ShakeAlert Technical Partner Resource Center (TPRC) page** — excluded as overlapping with the cataloged ShakeAlert Technical-Partner Resources entry.
- **News coverage** (BBC, NBC, NYT, LA Times, Verge, Mercury News, Excélsior, China Daily, Xinhua English, Times of Israel, NDTV, Hurriyet, Anadolu, Andina, RailTech, etc.) — excluded per the "primary technical documentation" criterion.
- **Bare-IP Iranian EEW citation** (`202.90.199.209`) flagged in Wikipedia references — excluded as suspicious/unverified.
- **Hebrew-language Israel GSI TRUAA page** (`gsi.gov.il/.../Truaa.aspx`) — returns HTTP 403 to bots; replaced with the English `gov.il` TRUAA page (also bot-blocked, noted inline).
- **Community GitHub Minecraft/scratch notification wrappers, KMA/JMA decoder repos, personal yomiage/TTS projects** — excluded as marginal to EEW architecture. Only TREM-tauri (community Taiwan display) was retained under user-displays.

## Suggested follow-up research

If broader coverage is desired, the following catalog gaps remain that this session did not fully close due to URL-verification limits:
- **Antelope/BRTT real-time framework** (commercial; canonical `brtt.com`)
- **DataLink protocol** (gempa/SeisComP real-time messaging layer behind SeedLink) — `docs.gempa.de/.../datalink.html`
- **GSMA standards for Cell Broadcast** (TS 26.x family) — companion to the 3GPP TS 23.041 entry above
- **Real-time picker/association method papers** beyond SeisBench/PhaseNet/EQTransformer — DiTing, MOVEOUT, GPD-family variants
- **OBSIP, RESIF (`seismology.resif.fr`), Geoscience Australia** datasets
- **Specific ICL/CEA technical papers** on the China EEW algorithms (not just the high-level Science perspective)