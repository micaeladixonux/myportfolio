# Published baseline and next review

## Published to micaeladixon.com

- [x] Publish the reviewed `f053ea5` snapshot without the new edits.
- [x] Deploy an isolated Git archive to Cloudflare Pages production (`main`).
- [x] Verify the custom-domain home and handoff case route.

Production release: https://d6d6684e.portfolio-2026-62m.pages.dev
Live site: https://micaeladixon.com/
Source snapshot: `f053ea5`.

## Next preview — awaiting review before publication

- [x] Make the printer shell cream while keeping the portfolio off-white/grey.
- [x] Turn the pixel heart red on hover and keyboard focus.
- [x] Remove the additional handoff thumbnail headline.
- [x] Replace the older Carbon search with the verified associate-dataset/recommendations/refinement flow; keep the icon truly circular.
- [x] Remove implementation/disclaimer copy from card details.
- [x] Replace the low-resolution matching thumbnail with the current original design.
- [x] Find the original Sage AR demonstration in Haykanush's Slack conversation.
- [x] Add the AR video to its card details with in-page playback.
- [x] Use the actual full glassy handoff prototype, preserving its source layout.
- [x] Remove repeated shared-context and handoff-pause links from the case study.
- [x] Verify the shared gallery clock repeats and changed native players continue through multiple loops.
- [x] Improve project-label/title/problem/body hierarchy across the gallery cards.
- [x] Verify desktop/mobile layout, playback controls, flipping and return navigation.
- [x] Deploy a separate preview and share it for review.
- [ ] Publish this revision only after Micaela reviews it.

The production deployment reads only an immutable archive of the approved commit. New changes are being developed in the portfolio checkout for the preview branch.

## Verification findings

- Gallery reading state no longer blocks all motion after returning from a case study. Returning restores the card front; scrolling past a flipped card resumes the visible previews. An explicit visitor pause remains paused after returning.
- Card controls and video controls remain independent. Flipping back pauses the AR video. The web copy contains the original video pixels without audio.
- Handoff uses the complete original source app; matching uses its original native starter, badge and avatar components. Source handoff reducer: 7 tests passed.
- Checked gallery/card fit at 390px and desktop; Carbon stages at 326px, 390px and 900px.
- Carbon follows the verified source prototype and inspected icon geometry. Original SVG export stalled; exact source font is still unverified. The original Figma prototype remains embedded for direct interaction.

## Remaining source fidelity check

- [ ] Verify the exact Carbon typeface and obtain the original icon export when Figma export is responsive.

- Final integration: 21 runtime JavaScript syntax checks and 1,896 local HTML/CSS asset references passed; no missing referenced files.
- Embedded native focus and scrolling are contained inside the prototype, keeping fresh case loads at the introduction.

## Review deployment

Preview: https://5152c94b.portfolio-2026-62m.pages.dev/#work
Implementation commit: `e9fb868`.

Verified the deployed card hierarchy, native handoff and expanded context, gallery return, and real AR video playback in the browser. The live custom domain remains on the reviewed `f053ea5` release; the new build was deployed only to `portfolio-refresh`.

## Card height and laptop fit follow-up

- [x] Keep the AR card at its natural front height; prevent the video on the reverse from stretching the grid.
- [x] Scroll the details inside the flipped AR card, with the full video height and native controls preserved.
- [x] Start the details at the top on each flip.
- [x] Verify desktop and 390px mobile: front/back remain the same height; scrolling reaches the video and playback does not flip the card.
- [x] Fit the original Carbon prototype to the laptop display in normal, expanded and mobile layouts.
- [x] Publish both follow-up fixes to a review preview.

Follow-up preview: https://c73957af.portfolio-2026-62m.pages.dev/
Verified the deployed laptop fit in normal and expanded views. Both the compact AR card and laptop fitting are in this preview; production remains unchanged.

## Carbon prototype interaction follow-up

- [x] Reproduce the material-type dropdown overlap in the portfolio and original Figma prototype.
- [x] Confirm non-selecting dropdown options, static Name input, and unresponsive list/material-card actions in the source.
- [x] Complete the branch audit; repair dropdown stacking, both stalled searches, the first Apply action and inconsistent material context in a separate source copy.
- [x] Retest repaired interactions in the embedded desktop/mobile presentation, in normal and expanded modes.

Detailed steps and source-versus-embed findings: [CARBON-PROTOTYPE-INTERACTION-AUDIT.md](CARBON-PROTOTYPE-INTERACTION-AUDIT.md). The laptop fit is verified separately; it does not establish that every original prototype control works.

The original Figma text fields, placeholder menu selections and secondary library actions remain static. The verified repaired paths are the dataset-association presentation flows, not a live carbon-accounting application.

## Shared Albums full case study

- [x] Read the “Find Slack details on Shared Albums” chat and identify the original project repository.
- [x] Establish the project story and decisions from that source, keeping prototype behaviour distinct from released outcomes.
- [x] Build a standalone case study with the original interactive prototype and individual interaction breakdowns.
- [x] Replace “Make it together. Make it yours.” with the fuller Shared Albums project and link its case study.
- [x] Verify source fidelity, responsive layout, keyboard controls, motion and gallery return.
- [x] Deploy the integrated review preview; production remains pending Micaela's review.

## Combined Carbon and Shared Albums review

Preview: https://3ba72653.portfolio-2026-62m.pages.dev/

- Shared Albums: https://3ba72653.portfolio-2026-62m.pages.dev/work/shared-albums/
- Repaired Carbon prototype: https://3ba72653.portfolio-2026-62m.pages.dev/work/carbon-instincts/#prototype
- Implementation commit: `520ed39`.
- Verified the deployed native Shared Albums player, decision navigation and original local image loading. Deployed gallery scripts point to the replacement native card and case route; deployed Carbon script points to the corrected Figma copy.
- Desktop/mobile interactions, gallery loop/pause, and case return were tested before deployment. JavaScript syntax, authored-source whitespace checks and all 12 local references in the new HTML/CSS pass. Generated third-party JavaScript contains upstream CSS-string whitespace; it was not manually rewritten.
- Production remains at the approved release. Shared Albums uses local sample state and prepared generation output; host account/editor services are outside this demo. Carbon's static source controls are listed in its interaction audit.

## Shared Albums, scheduled work and campaign revision

- [x] Restore Shared Albums Cupid onboarding, invitation, album navigation, filter UI and review/save flow. Distinct effect results and Animate Me still need verified original output assets; see the case checklist.
- [x] Build scheduled work’s original interactive case: suggestion, review, management, receipts and discovery. Card framing now uses readable native close-ups; shared-clock pause/repeat verified.
- [x] Add Marketing Studio / Google Ads Create a campaign popup as an interactive case with source-backed problem, decisions and testing. Original native popup, mobile review/footer and video-concept gallery verified.
- [x] Remove the current collage/personalisation Swipe card from the gallery.
- [x] Inspect the original Swipe to manifest design before considering its replacement case: final flow, original landing, validation, free/paid branches and moodboard confirmed. See `SWIPE-TO-MANIFEST-SOURCE-REVIEW.md`.
- [x] Integrate and verify the completed native players on desktop/mobile; verify motion loops, pauses and resumes. Root checked scheduling New York/save/pause, campaign review/edit return, album creation/Cupid/filter save, and gallery navigation/return.
- [x] Deploy the combined review preview and share its link. Production stays on the approved release until review.


## Combined native case review — 7 December 2026

Preview: https://b1aec868.portfolio-2026-62m.pages.dev/#work
Source: `e000d52`, formatting cleanup `d2fbe26`, and readiness fix `f60e76f`.

- [x] Deployed all three native cases and verified the public gallery contains the new scheduling, campaign and Shared Albums cards, without the old Swipe card.
- [x] Public Shared Albums AI decision opens the original filter rail; public scheduled Review opens the native editable form; public campaign Review opens the original review popup.
- [x] Local desktop/mobile interaction checks, gallery loop/pause/return checks, scheduling's nine existing logic tests, JavaScript syntax and 40 new local HTML/CSS references passed.
- [x] Rechecked first-load decision navigation: public scheduling opens Review on the first selected click; campaign queues Review even with its native JavaScript delayed seven seconds.
- [x] Fix the separately reproduced late-parent case: all three native players retry readiness until the first validated parent command. Three-second delayed-parent tests passed, and retries stopped after acknowledgement. Rebuilt native bundles; 40 local HTML/CSS references still resolve.
- [x] Deploy the verified readiness fix to the combined preview. Public campaign Review, scheduling Review and Shared Albums AI filters all open correctly; final gallery contains all three cases and no old Swipe card.
- [ ] Micaela reviews this preview before production publication.

Shared Albums still needs distinct verified filter-result assets and the matching Animate Me video. Prepared sample results demonstrate generation/review/save; they are not live inference. Scheduling and campaign services also use local sample state. These limitations remain in their source README/checklists. The live custom domain remains at approved release `f053ea5`.


## Source fidelity and public case cleanup — 7 December 2026

- [x] Scheduled work: use locally served Gilroy, restore original falling-object interaction, remove internal acceptance/checkpoint copy; user confirms shipped.
- [x] Campaign: restore original dark theme and remove internal demo/implementation notes; verify desktop/mobile.
- [x] Remove redundant Try-style case entry links throughout existing public case pages; retain functional product controls.
- [x] Shared Albums: isolated looping Cupid hero, original inset CTAs/loading, mocked photos, restored invitation art, five original Cupid examples. Paired generation outputs remain prepared source examples.
- [x] Add AI onboarding case with original UI, interactive decisions, animation and rationale.
- [x] Verify combined desktop/mobile experience: scheduling, campaign and Shared Albums native interactions; onboarding state navigation and visible mobile rationale feedback; no horizontal overflow at 390px.
- [x] JavaScript syntax for 10 authored files, 55 local HTML/CSS references, deploy asset sizes and authored-source whitespace checks pass.
- [x] Publish and verify the combined review preview.
- [ ] Micaela review before updating production.

Review preview: https://c345485f.portfolio-2026-62m.pages.dev/#work
Implementation commit: `f275fbe`. Production remains at approved release `f053ea5`.

- [x] Public gallery → new AI onboarding case → gallery return works; case state selection loads original controls.
- [x] Public campaign uses the original dark surface; Shared Albums hero shows only Cupid shooting the arrow; scheduled work no longer contains the Gather stickers control.
- [x] Local fonts, desktop/mobile interactions, CTA sizing, sample photo creation and native effect review/save were checked before deployment.

The onboarding case is an interactive original-design walkthrough, not a recovered runnable app. Shared Albums now has five original PRD effect examples; paired per-photo generation results and Animate Me video remain outstanding. These scope notes stay in internal source documentation.

## Six main cases and dedicated Work page — 7 December 2026

Current working checklist: [WORK-ARCHITECTURE-CHECKLIST.md](WORK-ARCHITECTURE-CHECKLIST.md).

- [x] Agreed six main cases, including Shared Albums.
- [x] Keep animated preview grids in both Case studies and Interactions.
- [x] Shared topic metadata and unique parent cases for all 16 interactions.
- [x] Finish and verify Work routing, filters and return state.
- [x] Complete the full original Activation journey and its decisions.
- [x] Integrate the main AI Agents case and consistent case navigation.
- [x] Deploy and verify the combined review preview.
- [ ] Micaela review before production.

Review preview: https://437229e0.portfolio-2026-62m.pages.dev/work/
Implementation commit: `9626340`. Six full case studies and 16 interactions; animated previews in both grids. Original Activation branches expanded to 12 screen states and a 44-second motion loop. Public routing, filters, return state and AI destination checked. Production remains `f053ea5`.
