# AI onboarding source and scope

The public case is in `dist/work/ai-onboarding/`. It is buildless, uses original 3× Figma exports already bundled with the portfolio and links from the existing onboarding gallery card. No original product repository is changed.

## Verified source

Figma Activation file `lDX8DKlfthsfUqMdeC9OsE`, Intent-Based Onboarding page `17002:1078`:

- `18259:4479`: 375×812 free first-generation/5-credit invitation. Reinspected in the signed-in work browser on 7 December 2026.
- `19361:6484`: original star artwork.
- `18259:4732`: photo-entry / AI filter sheet.
- `18038:8017`: editor continuation.

Earlier source provenance is recorded in `Micaela Disc Portfolio/WORK-SOURCES.md` and `WORK-FIXES.md`. The latter explicitly identifies unfinished source thumbnail labels. These are hidden from the focused editor presentation, keeping the original image and actual action groups rather than inventing finished tools. Assets remain intact on disk.

## Presentation

- Gallery/hero motion reuses the original source-image renderer, shared clock, tap cues and editorial camera. Motion is an authored presentation of the original UI, not a recording of production.
- The interactive decision walkthrough connects the three verified states: offer → photo entry → prepared editor image. Selecting a decision also opens its original state. No personal photo access is needed.
- Back, Enhance another and Restart navigate those states. Other original action hotspots reveal the relevant case rationale (Continue editing also focuses the image); they do not masquerade as a complete editor or download/account service.
- Source generation output is not invented. The editor image is the prepared original Figma example, not a newly generated result of the adjacent example image.
- There is no verified runnable app matching this exact iteration. `Downloads/picsart-onboarding-prototype.html` is a different intent/personalization concept with synthetic illustrations, so it was not substituted here.
- All source/limitations/testing notes stay in this README rather than the public narrative. No metric, experiment outcome or specific release claim has been invented.

## Verification

Root checked desktop and 390px layout (document scrollWidth = 390px), tab state synchronization, original offer/photo CTA transitions, rationale hotspots, keyboard repeat navigation, visible pointer repeat navigation, and Restart. Motion uses the existing gallery renderer and respects pause/reduced motion. Readiness retries until the first validated same-origin parent step, preventing slow-load selection loss.

Mobile rationale hotspots also focus the updated heading and scroll the explanation into view. Root verified the Download hotspot at 390px: “Finishing is a valid choice.” is focused and visible, with no horizontal overflow.
