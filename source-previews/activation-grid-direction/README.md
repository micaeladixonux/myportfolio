# Activation — UI on a continuous grid

The original onboarding choices are layered over a light grid, following Micaela's request after the first personality film. Dark native choices, magenta selected states and the bright Videos destination retain their source appearance.

## Route and framing

Video editing → Vlogs → weekly cadence → Create / Videos. This is one existing intent-led branch, not a mix of the earlier credit/filter exploration and later onboarding.

- A continuous off-white/lilac grid stays visible around isolated source UI.
- Native question lettering sits on detached dark surfaces. Each choice retains its own original surface and proportions.
- Alternatives leave before the selected card lifts; Next appears after Vlogs has focus.
- The camera moves forward across four groups, ending at the relevant tools.
- A second opening group lives one grid period ahead, allowing a forward-moving seamless loop without reversing the journey.
- Selected outlines use the existing prototype's `#ec43f3` treatment. The native Vlogs card is already selected in its source frame.

All UI text, icons and imagery are original exports from `dist/assets/activation/`. The crop definitions are reused from `scripts/render-activation-personality-film.py`. The original source node IDs and crop mapping are documented in `../activation-personality-direction/README.md`. Only the camera, grid, shadows and component arrangement are editorial additions. No outcome or metric is invented.

## Render and review

Run `/tmp/portfolio-media-tools/bin/python scripts/render-activation-grid-film.py` (`--stills` skips encoding).

Delivery is 1160×870, 60 fps, 10.8 seconds, silent H.264 with fast-start metadata. `validation.json` records full decoding, source hashes and the loop seam. `contact-sheet.jpg` shows complete states and transition midpoints at card scale. `preserved-covers.json` records every other cover asset before this revision.

The original cadence wording is retained. Four of the six content-type choices are shown for legibility; the full case study still contains the complete flow.

## Verified preview

https://c5cd6845.portfolio-2026-62m.pages.dev/work/

All 648 frames decode; authored first/last compositions are identical. Desktop has three columns; mobile at 390px has no horizontal overflow and the card video plays at full delivery resolution. Reduced-motion/visibility/flip lifecycle checks pass. The hosted film and matching poster load with the new cache revision and no console errors. Every other cover is byte-identical. The printed grid screenshot was refreshed and keeps its existing monochrome filter. This is a review preview; production is unchanged.

## Approved publication

Micaela approved this direction and requested publication on 7 December 2026. Source `7e100bc` was deployed to production as `573fc496`. Verified https://micaeladixon.com/work/ serves the grid revision, the matching video/poster load, and playback loops muted at 1160×870 without gallery console errors.
