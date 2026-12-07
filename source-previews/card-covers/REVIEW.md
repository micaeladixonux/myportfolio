# Cover review and implementation — 7 December 2026

Reviewed Claude app chat `AI agents UI feature video`, including the completed 16-cover export before its later dot-grid renders. Download retained locally as `source-previews/claude-covers/original/`. Original chat: https://claude.ai/chat/ae84e810-99c8-4723-b4f5-ab038f7e1235

## Findings applied

- The original films open/close on white; a visible UI frame now starts each clip and transitions connect directly to the next visible frame.
- Full-case covers need a broader story than a single interaction. Separate `case-*` covers are supplied for the six case cards; interaction covers remain focused.
- The Marketing film used a light interface; both new covers use styled captures from the actual dark native player.
- Claude's Activation film shows only the earlier first-generation offer. The main case now uses original high-resolution intent → video content → destination exports. The earlier flow stays on its interaction card.
- Claude's own handoff notes identify invented Carbon copy/values and reaction/voice/queue dialogue. Those films are not used. The original exported UI text and original source animation are used instead.
- The matching and scheduling films use matching original UI. Retain the useful footage, remove blank entrance/exit, slow it slightly, and replace only the connected white outer stage with a neutral dot grid. Enclosed white UI pixels are preserved. No screen-wide magenta wipes.
- Cupid is captured directly from its original Lottie at 30fps; no fake substitute animation, app header or white initial frame.
- Video loads near the viewport; original poster remains until video has a decoded frame. Offscreen, flipped, hidden-tab and reduced-motion states pause motion. No global Pause button restored.
- Logos use the real brand assets separately from video framing.

## Source fidelity

All alternative source exports remain unchanged. Crops, camera movements, transitions and demonstration timing are editorial. They illustrate original UI states rather than establishing measured product outcomes. Unsupported original assets remain listed in case checklists, not silently filled with generated material.

`render-card-covers.py` takes original exports as input and renders 960×720 H.264 card loops and JPEG posters. Large film rendering and raw frame capture are local authoring tools, not shipped code. Captured native UI is inspected before use. The interactive case players remain available separately.

## Final source captures

- Handoff was recaptured from the current original prototype after the retained film revealed clipped text in a pan. The full message, transfer and shared-context receipt remain intact.
- Voice uses the original control/status pixels and 20 frames from the actual native waveform canvas; the full transcript is preserved in the case prototype, while the card focuses on controls.
- Marketing uses original Business, video-selection (0 → 1 → 2) and budget UI.
- Shared Albums pairs the original Cupid Lottie with original Polaroid and comments details.
- AR uses seconds 18–27 of the real demo, showing placement and movement of the object in the camera view; the long original remains on the card details.
- Source crop coordinates and reproducible renders live in `scripts/render-card-covers.py`. The native styled capture utility lives in `capture-tool/`; temporarily serve it at `/__capture/` for authoring and remove it from `dist` before release. Raw captures and the original Claude archive stay outside the deployed site.

## Validation

All 22 MP4/JPEG pairs were checked for dimensions, decoded frames and nonempty first/last content. Pale Carbon UI was inspected visually as well as checked numerically. Browser checks cover 390px and desktop, all six case covers, lazy loading, looping, touch flip/return, filters/counts/reset and selected controls without underlines. Case agents exercised the original players and all 52 affected decision tabs after removing trade-off copy.

## Second review: animated UI, rather than screenshot transitions

The 7 December revision replaces the earlier whole-image dissolves with separately animated original UI groups. Shared controls stay in view while message bubbles, choice cards, receipts and field rows arrive or change. Source labels and values are retained. The original AR footage remains unchanged.

- `scripts/render-launch-covers.py` builds the focused interaction films from original UI cutouts, the native voice waveform, the actual Cupid Lottie and original campaign video assets.
- `scripts/render-case-launch-covers.py` supplies the Agents, Marketing and Voice case stories.
- `scripts/render-selected-case-covers.py` supplies Activation, Carbon and Albums. Albums now leads with the actual photo/comment UI, not Cupid.
- Original UI colours remain intact: Marketing/Agents are dark, Carbon/Albums are light, Voice keeps its light pink surface. The portfolio stage is neutral.
- Timeline sheets in `launch-review/` are internal review artefacts, outside `dist`; they are not public case-study content.
- Layout review covered desktop and 390px, compact numbered Albums tabs, Activation's original-ratio phone frames, smaller card logos and restored print-to-Work navigation.

No missing original design states have been invented. Carbon's source contains placeholder material labels; those stay faithful to the source. The full interactive players remain the place to explore each flow.

Final revised media validation: all 22 MP4s decoded end to end, with 960×720 posters and 30fps video; no oversize assets. Hosted review: https://b88f5e5a.portfolio-2026-62m.pages.dev/work/ — six case covers decode/play, interaction read/return pauses and resumes, and 390px view has no horizontal overflow.

## Micaela’s supplied Carbon film

Micaela explicitly selected `carbon official.mp4` on 7 December for the main Carbon Instincts card. It supersedes the generated `case-carbon` film above. Original retained locally in ignored `source-assets/carbon-official.mp4`; delivery produced by `scripts/import-carbon-preview.py`.

The source is 1160×800, 60fps, 8.55 seconds. Delivery adds 35px above and below for the existing 4:3 cards, keeps the complete source and timing, encodes H.264 with fast-start, and supplies a matching poster at 3 seconds. All 513 frames decode successfully; delivery is about 1.6 MB. Carbon is now excluded from the generated-case renderer so a future batch cannot overwrite this selection. Other case and interaction films are unchanged.

The topic filter row has been removed; the card topic labels and two view tabs remain. Legacy topic URLs normalize to the unfiltered work view.
