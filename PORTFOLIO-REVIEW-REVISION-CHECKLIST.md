# Portfolio review revisions — 7 December 2026

Approved revisions published on 7 December 2026. Further case-film refinements remain preview only until reviewed.

## Content and layout

- [x] Remove Marketing’s “Study method and limits” disclosure and its copy.
- [x] Remove Marketing’s “Why this choice” disclosure and its copy.
- [x] Remove Activation’s “The decision” disclosures and their copy, in both journeys.
- [x] Put Cadence and Audience comparison screens into phone frames.
- [x] Fix Shared Albums spacing between topics and introduction, heading and decisions, tabs and rationale.
- [x] Match Shared Albums’ compact segmented switch to Intent-led onboarding.
- [x] Match the compact numbered decision-tab styling, including Keep the conversation in place. Confirmed by Micaela.
- [x] Keep the actual comments prototype and its interactions intact.

## Gallery and home

- [x] Make company logos much smaller on cards.
- [x] Rename the main AI Agents card to “AI Agents”.
- [x] Match Back to home to the glass Back to work button, including its arrow.
- [x] Remove the visible “Selected work” eyebrow.
- [x] Restore the earlier single-image Work print; remove the Cupid inset.
- [x] Replace Shared Albums’ case/next-project cover with real album/photo UI.

## Motion direction

- [x] Replace screenshot dissolves with separately animated UI elements: entrance, action, response, readable result.
- [x] Review handoff and campaign examples before extending the motion treatment.
- [x] Update the interaction previews using original product UI and assets.
- [x] Give the six case-study covers short, distinct sequences showing intent → interaction → result.
- [x] Keep original AR footage and Cupid in their relevant product interactions.
- [x] Preserve looping, reduced-motion posters, offscreen pausing and tap-to-flip behaviour.

## Verification and delivery

- [x] Check desktop and 390px layouts, selected states and keyboard tabs.
- [x] Check original prototype controls after disclosure removal.
- [x] Inspect motion at intermediate frames and at actual card size for clipping, readable holds and continuity.
- [x] Validate media and local links, then publish and verify a new review deployment.
- [x] Update the checklist with completed work and any remaining source gaps.

## Review delivery

- Review URL: https://b88f5e5a.portfolio-2026-62m.pages.dev/work/
- Live production remains on its approved version; this release is preview only.
- Verified desktop and 390px layout, all six hosted case-cover videos, mobile details, tap-to-return, pause while reading and resume. No console errors in the final review tab.
- Decoded all 22 videos end to end at 960×720 / 30fps; poster dimensions and file limits passed.
- Checked 10 HTML pages and 74 reachable authored entrypoints; no missing local assets, links, anchors or syntax errors.
- Render review caught and fixed voice background patches, incomplete text, queue tap alignment, a clipped source caption and the AI Agents transition overlap.
- Source constraint: Carbon original exports contain placeholder material labels. Those remain unchanged; no invented values or completed result states were added.

## Carbon preview and simplified browsing

- [x] Swap Carbon Instincts and AI Marketing Studio in the case-study grid. First row: AI Agents, Carbon Instincts, Voice Mode.
- [x] Replace Carbon’s case-card film and poster with Micaela’s supplied `carbon official.mp4`. Retain the complete 8.55-second animation at 60fps; pad to the card ratio without cropping.
- [x] Remove the topic filter row and filtering logic; preserve all card tags and the Case studies / Interactions switch. Legacy topic URLs show the complete grid.
- [x] Verify six cases, 16 interactions, keyboard switching, desktop and 390px layout, no horizontal overflow, and no browser errors.
- [x] Decode all 513 frames of the new 1160×870 delivery video; motion lifecycle checks pass.
- [x] Publish and verify the refreshed review deployment: https://9028ff2b.portfolio-2026-62m.pages.dev/work/?view=case-studies — Carbon plays, loops and decodes at full delivery resolution; no console errors. Production is unchanged.

## Shared Albums tabs — Carbon styling

- [x] Match Carbon’s muted inactive labels, regular selected text, number sizing, spacing and glass highlight radius.
- [x] Preserve the four decisions, prototype switching and keyboard navigation.
- [x] Verify desktop/mobile selection: all four decisions, Home/ArrowDown keyboard controls, 390px layout, no horizontal overflow.
- [x] Remove the Shared Albums example paragraph and case link from About.
- [x] Publish and verify both changes: https://9a5c64b3.portfolio-2026-62m.pages.dev/ — hosted tab styles match; About contains neither the Shared Albums paragraph nor its link. Preview only.

## Home printing and shared chapter navigation

- [x] Keep the simplified printer fallback hidden during startup; reveal the real 3D printer after its first correctly sized frame.
- [x] Use an actual screenshot of all six case-study cards for the Work print, with Carbon in the first row.
- [x] Apply the same monochrome treatment to the paper texture and settled print; retain the whole grid.
- [x] Standardise all eight case-study chapter bars on Carbon’s glass highlight, typography, spacing, sticky behaviour and reading progress.
- [x] Check print → Work → Back to home navigation and the 390px printed-card layout.
- [x] Verify all eight chapter bars: consistent styles, working section links and moving glass selection; mobile scrolling uses 44px targets without page overflow.
- [x] Verify the monochrome screenshot is used on the settled Work card and in its print texture.
- [x] Publish and verify https://f252245e.portfolio-2026-62m.pages.dev/ — initial fallback hidden, rendered printer ready, complete monochrome Work screenshot loaded, shared chapter styling active. Preview only.

## Approved production publication — 7 December 2026

- [x] Publish the approved source commit `e42075a2dd8212522b68628cd0ffb2542a31623b` to the existing Cloudflare Pages production branch.
- [x] Verify https://micaeladixon.com: printer readiness, monochrome Work print, six-case gallery order, Case studies / Interactions switch and return-home behaviour.
- [x] Confirm production indexing metadata and preserve domain/email configuration.
- Production deployment: `af7ea313` — https://af7ea313.portfolio-2026-62m.pages.dev/.

## Carbon-paced case films — separate review

- [x] Assign a dedicated motion agent and inspect the supplied Carbon film as the timing reference.
- [x] Rebuild AI Agents, Marketing Studio, Voice Mode, Activation and Shared Albums previews with focused native UI, clear action/result beats and readable holds.
- [x] Review each film at actual card size and check sharpness, framing, transitions, loop and matching poster. Enlarge Marketing's goal/budget details; correct Voice seams and Agents/Activation clipping.
- [x] Verify dimensions, decoding, loading and desktop/mobile playback; preserve Carbon and all interaction films. Five 1160×870 / 60fps videos, 8.8–10.4 seconds, 0.43–1.38 MB each; all fully decoded.
- [x] Remove poster-to-video opacity crossfades that briefly doubled text; version the changed media and module entrypoints to refresh returning browsers.
- [x] Publish and verify the separate review deployment: https://ca9b6b86.portfolio-2026-62m.pages.dev/work/ — all six films load, loop and play muted, with no gallery console errors or horizontal overflow at 390px. These new films are not part of the approved production release above.

Motion narrative, provenance and export validation: `source-previews/carbon-paced-case-covers/README.md` and `validation.json`. The existing Shared Albums prepared effect result remains visually close to its input; the film uses the original selection, generation and saved-result states without inventing a transformed photograph.

## Motion direction reset after review

Micaela rejected the five-film pass as less engaging than Carbon. Matching frame rate and timing did not capture the reference's camera choreography and feature density.

- [x] Find and inspect the original AI Agents trailer from the same family as Carbon. Confirm the Carbon master in that family is identical to the approved file.
- [x] Put the original Agents montage into the review gallery without retiming or additional cropping; use its matching, handoff, scheduling, reaction, queue, canvas and AR beats.
- [x] Decode all 502 frames and verify hosted playback beside Carbon, correct 1160×870 dimensions, looping and no gallery console errors.
- [x] Publish a one-film direction preview: https://77ab9f24.portfolio-2026-62m.pages.dev/work/. Production is unchanged.
- [x] Review the restored Agents trailer with Micaela: “much better”; keep its energy but give Agents its own grid-based direction.
- [x] Extend the approved quality to Marketing, Activation and Shared Albums with individual directions; retain Voice following Micaela’s clarification below.

## Agents-specific grid film

- [x] Check source continuity: queue and campaign handoff belong together; Canvas is a separate brief.
- [x] Author a continuous off-white grid, native queue edit/save, Reeva handoff status change and a separate Canvas artifact/agent prompt.
- [x] Preserve original UI, fonts and controls; omit internal preview headers and invented product states.
- [x] Render 10.8 seconds at 1160×870 / 60fps; decode all 648 frames. First and last rendered compositions match exactly.
- [x] Check card-size framing, desktop/mobile playback, muted looping and no gallery console errors or horizontal overflow at 390px.
- [x] Verify all 42 other cover assets remain byte-identical, including Carbon.
- [x] Publish and verify https://36b24b2a.portfolio-2026-62m.pages.dev/work/: new Agents media loaded at 1160×870, muted and looping, with no console errors. The approved production deployment is unchanged.

Source mapping, reproducible renderer and validation: `source-previews/agents-grid-direction/README.md`, `scripts/render-agents-grid-film.py`, `source-previews/agents-grid-direction/validation.json`.

## Individual motion directions — Marketing, Activation, Albums

- [x] Preserve approved AI Agents; preserve Voice Mode and Carbon exactly, following Micaela's clarification. Record media hashes before edits.
- [x] Assign each of the three remaining films a separate author and distinct motion direction.
- [x] Marketing Studio: dark creative workbench, native campaign choices and moving ad concepts; close pushes keep the UI present through cuts.
- [x] Activation: original Video → Vlogs → cadence → Videos route; the opaque destination slides away to reveal the opening, with no empty loop gap. All return frames contain foreground UI; source seam is identical.
- [x] Shared Albums: tactile photos, native Cupid, invitation, reactions and comments around the same photo. No invented AI transformation.
- [x] Review all three at card size, including transitions and loop seams; fully decode 624 Marketing frames and 648 frames each for Activation and Albums, at 1160×870 / 60fps. Preserve native UI and source text.
- [x] Integrate and check desktop/mobile playback, navigation and reduced-motion behaviour. Six linked case cards, three desktop columns, no overflow at 390px; visible videos resume, offscreen videos pause, lifecycle checks pass. All 38 protected cover assets remain byte-identical.
- [x] Publish and verify https://79755902.portfolio-2026-62m.pages.dev/work/ — all three new films load and loop, final Activation revision is served, no console errors. Printer-beige home accents and arrow removal verified. Production is unchanged.

## Home accents and gallery simplification

- [x] Use the printer's beige `#e8ddc9` behind “human” and “AI”, with dark text.
- [x] Remove arrows from case-study cards and the interaction-card case links; preserve clickable cards, tags, the toggle and back-navigation arrows.
- [x] Verify the home accents and gallery on desktop/mobile: both backgrounds resolve to the printer beige with dark text; no horizontal overflow at 390px. All six case cards remain links, opening AI Agents works, and all sixteen interaction case links have no arrow.
- [x] Refresh the printed Work card with an actual screenshot of the new six-card grid; verify its hosted image loads with the existing black-and-white filter.

## Cupid fit, red heartbeat and publication

- [x] Replace distorted Cupid captures with native SVG frames using one proportional scale and a wider editorial viewport; preserve the rest of the Shared Albums film.
- [x] Restore the original dark highlights behind “human” and “AI” following Micaela’s correction.
- [x] Keep the pixel heart red and add a repeating double heartbeat; disable the animation for reduced motion.
- [x] Match the printer’s top button to the heart’s red.
- [x] Check desktop and 390px home layout; no horizontal overflow, the printer renders with its red button, and dark highlights are restored.
- [x] Decode all 648 updated Albums frames at 1160×870 / 60fps; other cover films remain unchanged.
- [x] Verify final preview https://586444c4.portfolio-2026-62m.pages.dev/: corrected Cupid film loaded and looping; red heartbeat and dark highlights confirmed.
- [x] Publish all approved updates to micaeladixon.com: production deployment `1bb336af`, source commit `d6e96f2`. Includes the approved gallery films, card cleanup, corrected Cupid, restored dark highlights, red heartbeat and red printer button.
- [x] Verify the production home, print → Work → home navigation, six case cards without arrows and the three updated films loading/looping at 1160×870. Red heartbeat/dark highlights confirmed; 390px home has no overflow. Gallery console has no errors, production indexing metadata is enabled.

## Activation — grid with native UI

- [x] Preserve the original Video editing → Vlogs → cadence → Videos route and reuse its source UI.
- [x] Place the UI on a continuous light grid with floating choice cards, camera focus and the original magenta selected state.
- [x] Refine transitions: alternatives leave before the selected card lifts; delay Next until the selected card has focus.
- [x] Review the final film at card size, fully decode all 648 frames at 1160×870 / 60fps and verify an identical authored loop seam.
- [x] Integrate the film/poster; verify desktop and 390px mobile playback, no overflow or gallery console errors, and preserved hashes for all other covers. Refresh the monochrome printed grid screenshot.
- [x] Publish and verify https://c5cd6845.portfolio-2026-62m.pages.dev/work/ — new Activation film and poster loaded, muted looping playback at 1160×870, no console errors. Production remains on the prior approved release.

## Approved Activation publication — 7 December 2026

- [x] Publish approved source `7e100bc` to production: deployment `573fc496` (https://573fc496.portfolio-2026-62m.pages.dev/).
- [x] Verify https://micaeladixon.com/work/ serves `20261207-activation-grid`; updated video and poster load at 1160×870 with muted looping playback and no gallery console errors.
- [x] Confirm the canonical gallery URL serves the new release after propagation; production indexing metadata remains enabled.

## Mobile About icon

- [x] Lift and slightly reduce the head; replace the overlapping shoulder arc with a lower, narrower shoulder shape. Preserve the shared 1.6px stroke and 24px viewBox.
- [x] Check the icon at 390px width and confirm tapping About opens the existing About content.
- [x] Prepare the one-file fix on preview: https://b810929d.portfolio-2026-62m.pages.dev/.
- [x] Publish and verify the corrected icon on micaeladixon.com: deployment `a5037cb9`, source `3f929bc`. New head/shoulder geometry confirmed on the live home at 390px, with no horizontal overflow.

## Work gallery refinements — 14 December 2026

- [x] Remove forced scrolling on tab switches at the top of the page.
- [x] Keep both visited galleries mounted; pause inactive videos and reuse their decoded media when returning.
- [x] Replace the measured 460ms switch highlight with a balanced two-column control and a short CSS transition.
- [x] Tighten mobile heading, back-button and controls spacing.
- [x] Remove duplicate client text from card markup; retain the brand logos.
- [x] Replace the distorted Shared Albums interaction video/poster with the original, proportionally rendered Cupid frames. Verified all 81 frames decode at 1160×870; native character proportions are preserved.
- [x] Verify 1280px desktop / 390px mobile layouts, equal 44px-high tabs, no horizontal overflow, pointer and keyboard switching, card flip/return and case-study back navigation. Returning to a gallery preserves video time; hidden galleries have zero playing videos. No console errors. Motion lifecycle regression checks pass.
- [x] Verify preview deployment `cc047c76`: updated switch, cached galleries, corrected Cupid source and logo-only card branding; no console errors.
- [x] Publish and verify production `7d978dae`, source `33ec151`, on micaeladixon.com. Exact tab/highlight sizing confirmed in final preview `517ce1dd`; live site serves the new CSS, no duplicate card-client markup, corrected 1160×870 Cupid looping, inactive gallery videos paused, and no console errors.

## Mobile case-study audit — 14 December 2026

### Spacing
- [x] Review all six case studies at 390px; no outer page overflow found.
- [x] Reduce oversized hero headings and repeated section gaps; preserve source product typography.
- [x] Check narrow 320px layouts and horizontal chapter/tab navigation.

### Prototype fit
- [x] Inspect AI Agents handoff/scheduling, Carbon laptop embed, Voice controls, Activation phone, Marketing popup and Shared Albums phone.
- [x] Verify interactive controls and fix clipping/spacing at narrow widths.

### Responsiveness
- [x] Investigate runtime errors and background animation work.
- [x] Verify offscreen media pause, touch targets, reduced motion and navigation after fixes.
- [x] Preview deployed and all six mobile pages verified: `839941dd`.
- [x] Published source `3a98cd1` to production deployment `acaf5c8a`; canonical micaeladixon.com serves the update on all six routes (HTTP 200). Live Carbon mobile layout verified at 390px.

Verified fixes:
- Shared mobile spacing and headings, with the desktop layout preserved.
- Carbon hero no longer exceeds 320px; back navigation matches the other cases.
- Scheduling review fields stack at narrow widths; full repeat/day labels remain readable.
- Marketing campaign action stays inside the popup and wraps its full label.
- Shared Albums and Marketing players fit the available viewport height.
- One chapter scroll tracker per page; lighter mobile glass effects and quicker tab highlight.
- Visibility-aware clocks for Activation, Marketing and Shared Albums; Activation canvas stops requesting idle frames.

Checks: all six routes at 320×740 and 390×844 on the hosted preview; desktop regression at 1280px. Exercised handoff context, scheduling recurrence, Voice mute/unmute, Activation context-to-destination, Marketing budget tabs, Shared Albums generation/contribution/comment editing, and Carbon’s embedded/expanded desktop player. Carbon remains an original desktop prototype: mobile expansion supports horizontal panning. No physical-device Safari measurement was performed.

Animation lifecycle tests pass for visibility, pause/resume, reduced motion, iframe reload, and history restoration. The browser tool reported a MutationObserver message without a source; temporary page error capture found no matching error in the parent or the two native agent players. The diagnostic script was removed before the preview release.

## Mobile home and editorial audit — 14 December 2026

### Home and printer
- [x] Check 320×640, 390×844 and 640×360 layouts, plus 1280px desktop regression.
- [x] Draw the sized printer before revealing it; remove the return-home opacity flash.
- [x] Ignore touch hover, lower coarse-pointer rendering cost, and stop rendering behind open panels or hidden pages.
- [x] Reserve a separate Clear the desk row; verify it does not overlap the home statement or bottom dock.

### Bottom navigation and Work toggle
- [x] Verify quick About → Work taps leave the Work print ready without opening a stale destination.
- [x] Clear selected panel state on close; preserve print-first Work navigation.
- [x] Verify repeated Case studies / Interactions changes at the top and after scrolling; hidden galleries have no playing videos.
- [x] Use lighter mobile glass layers and quicker card flips, with 44px detail targets.

### About, Speaking and Thoughts
- [x] Check narrow and standard phone widths, sticky close controls, readable typography and panel scrolling.
- [x] Verify long talk details scroll inside flipped cards and return to their photographs.
- [x] Verify article/recording destinations and expand the Thoughts questions.
- [x] Pause the home heart, printer and texture behind open panels. Avoid loading hover artwork on coarse-pointer devices.

### Verification and release
- [x] JavaScript syntax, whitespace, cached-gallery motion and shared preview-clock checks pass.
- [x] Add printer lifecycle coverage for first frame, touch input, idle stop, suspended print timing, visibility and reduced motion.
- [x] Verify hosted preview `eeaae16d`: 320px/390px home and editorial panels, print-to-Work navigation, balanced gallery tabs, hidden-video pausing and Clear the desk reset.
- [x] Publish source `6abce19` to production `3902b104`; verify canonical home and Work HTML, exact CSS/JS asset hashes, live printer readiness and Interactions switching. GitHub branch pushed.

Layout checks used browser viewport overrides, not physical-device Safari performance measurements. Fresh local origin used after the browser retained an older cached HTML response.
