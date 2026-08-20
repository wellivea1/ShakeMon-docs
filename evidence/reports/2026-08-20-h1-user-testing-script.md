# H1 user-testing script

- Date: 2026-08-20
- Campaign: `EEW_UI_HISTORICAL_PLAYBACK_ALPHA_GOAL_PROMPT.md` §10
- Applies to: public `main` at or after `5f6f8e9`
- Records: UI and engineering observations only

## What this is for

Finding out whether a person can operate the console: whether they can tell
what is connected, what is being replayed, what is missing, and what the
software is refusing to claim. It is not a scientific evaluation, and an
observation from it never becomes evidence about detector accuracy, latency,
or warning time. If a tester says a trace "looks right", that is a note about
legibility and nothing else.

## Before starting

The console shows this on every screen, and it is the frame for everything
below:

```text
EXPERIMENTAL REPLAY / RESEARCH SOFTWARE
NOT AN OFFICIAL EARTHQUAKE WARNING SOURCE
DO NOT USE FOR PROTECTIVE ACTION
```

Tell the tester that nothing they see is a detection, and that the bundled
demo is a synthetic fixture rather than a recording of an earthquake.

## Launch

Two processes. The daemon first, then the console.

```bash
cargo run -p eewd -- --serve
```

```bash
cargo run -p eew-console
```

The console finds the daemon on the platform-local endpoint by itself.
`EEW_BACKEND_ENDPOINT` overrides it when a second daemon is running.

**Observe:** how long until the console shows `CONNECTED`. Whether the window
before that reads as "starting" or as "broken".

## 1. The bundled demo

1. Read the **Backend** section of the status rail. It names the service, the
   journal sequence, the clock, and how many products have arrived.
2. Read the map. At replay position zero it says *No geographic product has
   been published yet*.
3. Press **Play**, or step forward with `+1 s`.

**Observe:** whether the empty map is understood as "nothing published yet"
rather than "broken". Whether the product count climbing is noticed. Whether
the moment the field appears is legible or startling.

## 2. Navigate

Visit **Map**, **Products**, **Stations**, **Waveforms**, and **Lineage** from
the rail, by clicking and by keyboard.

**Observe:** whether any destination is reached only by mouse. Whether the
selected destination is unambiguous. Whether **Waveforms** with no session
open explains itself.

## 3. Select a station

From the map, from the Stations table, and — with a session open — from the
waveform lanes.

**Observe:** whether a selection made in one place is visible in the others,
and whether clicking empty space clears it in a way the tester expects.

## 4. Replay controls

Reset, −1 s, −0.1 s, Play, +0.1 s, +1 s, End, and the scrubber.

**Observe:** whether the playhead ever appears to move on its own. Whether a
control that did nothing was noticed. Whether the tester can tell, at any
moment, whether the replay is running.

Note especially: the console asks the backend and draws the answer. A control
that appears not to respond is worth recording precisely — it may be a
rejected command that is not being shown clearly enough.

## 5. Open a historical session

Requires a session descriptor pointing at the tester's own waveform files.
There is no bundled one, and there must not be: the repository holds no
provider data.

```json
{
  "schema_version": "eew.historical-session/1",
  "session_id": "your.session",
  "evidence_class": "historical_scientific_replay",
  "provider": "your-provider",
  "endpoint": "your-endpoint",
  "start_unix_nanos": 0,
  "end_exclusive_unix_nanos": 0,
  "channels": ["FDSN:..."],
  "files": [
    { "kind": "waveform_object", "path": "...", "sha256": "...",
      "canonical_source": "FDSN:..." },
    { "kind": "station_metadata", "path": "...", "sha256": "..." }
  ]
}
```

Every digest must be the file's real SHA-256. That is deliberate: a session
that does not say what its files should be would replay whatever happened to
be at that path.

**Observe:** how long verification takes and whether the wait is explained.
What a refusal reads like — deliberately corrupt one file and check that the
tester can tell *which* file and *what* was wrong from the message alone.

## 6. Waveforms

With a session open, visit **Waveforms**.

**Observe:** whether the channel and its units are readable without asking.
Whether a gap is recognised as missing data rather than as a flat signal or a
rendering fault. Whether `min/max envelope` versus `exact samples` means
anything to the tester, and whether it should be worded differently. Whether
the cursor is findable.

## 7. Disconnect and reconnect

Stop the daemon while the console is open. Wait. Start it again.

**Observe:** how long before the console admits it lost the backend. Whether
the frozen view is understood as frozen. Whether anything continues to animate
after contact is lost — **this is a defect if it happens**, and worth stopping
the session to record. Whether recovery is noticed at all.

## 8. Close and reopen

Close the console. Leave the daemon running. Start the console again.

**Observe:** whether the state that returns matches what was there before, and
whether the tester expects it to.

## What to record

For every step: what the tester did, what they expected, what happened, and
what they said. Verbatim confusion is more useful than a rating.

Record specifically:

- any control that appeared to do nothing;
- any number whose units or meaning were unclear;
- any state that was reported healthy while being stale;
- any refusal the tester could not act on;
- any text that clipped, overlapped, or needed scrolling to read;
- anything reachable only with a mouse;
- how long anything took that felt slow.

## What not to record

Impressions about whether the science is right. No tester is being shown a
detection, and there is nothing here to be right or wrong about in that sense.
A note like "the P front looked too fast" is a note about an animation of a
synthetic fixture, and it must not be filed as a finding about arrival-time
modelling.
