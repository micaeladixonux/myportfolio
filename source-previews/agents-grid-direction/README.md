# Agents grid direction — 7 December 2026

Micaela liked the restored original trailer's energy, then asked for an Agents-specific direction with a grid background rather than Carbon's choreography copied across projects.

This film uses a continuous off-white square grid, anchored UI details, camera travel between examples, and native magenta action/status accents. The edit is 10.8 seconds at 60 fps, 1160 × 870, silent, with identical opening/closing compositions for the loop.

## Native UI and sequence

- 0–2.8s: native queue → edit first queued request → save the 9:16 request. The queue/input layers are 4× captures in `dist/assets/motion-layers`; the count, overlap, input, controls and text are preserved.
- 3.48–5.35s: the campaign's preparing status becomes the received Reeva status, with its actual approved visual beneath. Crops are from `source-previews/card-covers/captures/handoff-progress.png` and `handoff-context.png`.
- 6.12–8.65s: a separate Canvas example, using the original generated Focus Pal card and the agent's arrangement question from `dist/assets/work-originals/canvas-working.png`.
- 9.12–10.15s: camera returns to the opening queue position, which resets while off screen.

The camera staging is editorial. Canvas is a separate brief, not a transformation of the campaign image. It ends at the actual recorded choice without inventing further colour variants or a result. There is no generated UI copy, new marketing overlay or internal prototype header in the film.

## Reproduce and inspect

`scripts/render-agents-grid-film.py --stills` renders the contact sheet. Without that flag it also exports H.264/faststart video, poster and complete-decode validation. Uses Pillow, NumPy, OpenCV and imageio-ffmpeg. Original sources are retained unchanged.

The installed files are `dist/assets/covers/case-agents.mp4` and `.jpg`. Only their media revision changes; all other cover hashes are recorded in `unchanged-covers.json` for verification. Production stays on the previously approved release while this direction is reviewed.

Review deployment: https://36b24b2a.portfolio-2026-62m.pages.dev/work/. Verified the hosted film loads, plays muted, loops, and reports 1160×870 / 10.8 seconds with no gallery console errors. Local 390px check has no horizontal overflow; reduced-motion, reading-pause and visibility checks pass.
