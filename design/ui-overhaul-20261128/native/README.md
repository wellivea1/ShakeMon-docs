# ShakeMon native map sketch

Open [run.ps1](run.ps1) from PowerShell to launch the standalone Rust/egui window. The launcher uses the local executable when available. Run the following in this directory to rebuild with the pinned Cargo lock and cached dependencies.

```powershell
.\run.ps1 -Rebuild -Offline
```

The sketch opens on the South Bay map with one alert-status control. **Historical replay** identifies the recording mode. The original desktop title bar owns window movement, resize, minimize and close.

| Control | Action |
| --- | --- |
| Drag the map, scroll, double-click | Pan, zoom around the pointer, reset the view |
| **D** or **Details** | Toggle the resizable waveform dock |
| Click a station in Details | Select its waveform row |
| **Z**, **N**, **E** | Switch the component for all three stations |
| **1**, **2** | Select the earthquake archive or afternoon capture in the dock |
| Click or drag a trace, or use **←** and **→** | Set the shared sample-time cursor, or move by one second |
| **R**, **+**, **−** | Reset or zoom the map |
| **Esc** | Close the dock |

The quiet view shows only geographic context and the alert-status card. Details exposes the station markers and their hit targets. Each station triangle shows simultaneous coverage of its E, N and Z recording channels in the cursor’s display bin. A filled triangle means all three have samples. Left-half fill means one or two have samples. A hollow triangle with a short interior bar means all three are missing. The waveform rows show the selected component. Four corner brackets indicate selection. The dock’s optional hollow diamond and center dot locate the reviewed external CI/USGS origin. The morning archive and afternoon captured stream keep their own stations, clocks, counts and coverage. See the [source data and display boundaries](../data-provenance.md).

The executable embeds the shared trace envelopes, geographic vectors, base texture and the reference client’s Inter and JetBrains Mono fonts. The included terrain texture can be regenerated from the review’s local map data and relief with `python prepare_map.py` using Pillow and Node.js. Rust loads the geographic texture in four quadrants for adapters with a 2048-pixel startup limit. Building or launching the sketch uses the included terrain.
