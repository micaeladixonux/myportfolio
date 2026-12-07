# Shared Albums case study — 7 December 2026

## Source and evidence

- [x] Read the user-named Codex chat “Find Slack details on shared albums”, chat `01a2505d-2136-7800-b0eb-9cb6445451dc`.
- [x] Read the resulting evidence pack and draft: `/Users/micaeladixon/Documents/Codex/2026-12-07/can-you-look-through/outputs/shared-albums-slack-evidence.md` and sibling `shared-albums-portfolio-draft.md`.
- [x] Find actual repo `https://gitlab.com/picsart/web/miniapp-projects/shared-album.git`; clone into a separate checkout, pin `79d9418631f17efd8e44c4adec2f7cd287e86a16` (package 1.85.2).
- [x] Read source and portfolio AGENTS; preserve the original checkout and production site's other cases.
- [x] Base the story on creator/recipient research, reachable upload, one-sheet comment editing, original-preserving static outputs, storage states and reviewed code contributions.
- [x] Keep launch and iteration claims distinct. Evidence supports February 12, 2026 MVP announcement, not later concept validation or quantified commercial uplift.
- [x] Keep MR91 comments contribution and MR158 save/download/animation contribution traceable in the local evidence pack; do not claim a merge/release status that was not verified.
- [x] Credit Charlotte Pyatt's research planning/interviews and Micaela's design stimulus; do not present the “for” versus “with” concept exploration as a tested winner.
- [x] Do not publish Slack links, research transcripts, private identities, credentials or internal evidence files.

## First-version case

- [x] Build `/work/shared-albums/` in the portfolio's off-white/light-grey shell with the product's original native colours in the player.
- [x] Add contribution context, challenge, interactive decision breakdown, research concepts, constraints, and design-to-code contribution.
- [x] Make decision tabs drive the embedded source prototype: contribute, comments, editing.
- [x] Use keyboard-operable tabs and visible focus states; responsive page/frame sizing.
- [x] Add real native 18-second looping gallery motion at `/work/shared-albums/gallery.html`.
- [x] Parent replaces gallery title with “Shared memories, made together.” and points it at this case; parent owns root metadata/links.

## Native player

- [x] Retain source components and original Cascade/Gilroy presentation rather than approximate HTML screens.
- [x] Implement local fixture adapters for album, users, comments, reactions, upload, generation/save and analytics.
- [x] Keep the actual comments sheet/edit state and use native handlers in gallery motion.
- [x] Use prepared before/result photo regions from approved original screens only for the matching memory. No arbitrary photo is shown as a generated result.
- [x] Preserve originals and append a new saved item; complete save before scrolling to the result.
- [x] Keep the cover stable during upload; change it only through its explicit control.
- [x] Conditionally mount the photo sheet so a closing overlay cannot intercept the next upload action.
- [x] Contain the sheet to the same 480px maximum viewport as the native player when opened directly.
- [x] Disable host-only Go to editor controls; do not simulate an unrelated action.
- [x] Exclude unsupported Animate Me generation from the isolated player.
- [x] Localize source fonts, reaction files and native design-system image assets; keep CSP to same-origin connections.

## Verified

- [x] Build passes with `npm --prefix source-previews/case-shared-albums run build`.
- [x] Case JS syntax check passes.
- [x] Native photo opens, comments remain in the same sheet, editing own comment updates visible text on save (root independent review).
- [x] Close comments/photo, then Upload a photo opens local picker; selecting a sample adds it to the grid.
- [x] First memory → Edit photo → All about me → native loading → review → Add to album produces seventh item beside preserved original (checked independently by root and case agent).
- [x] Gallery time 6.5 opens source comment editor; 8.5 changes text; 10.5 saves; 18.5 resets original comment and photo view. Paused parent clock holds state. Temporary deterministic QA harness removed.
- [x] Root checked desktop and 390px case: no horizontal overflow; decision arrows update selection and player; research tabs work; gallery card→case and return navigation work.
- [x] Source player browser console showed no application error during native save/comment checks.
- [x] Final bundle audit: no source maps, env files, production Picsart API strings, internal Slack/GitLab links or credential markers in public output. Native demo uses local fixtures and CSP blocks outside connections.

## Full native journey revision

- [x] Identify why the first player felt incomplete: its wrapper bypassed the original Layout, Header, onboarding, Cupid’s Edits and navigation.
- [x] Locate original Cupid creation, loading, invitation and tutorial animation assets in the source repository.
- [x] Expand case decisions to onboarding, contribution, AI filters and comments; keep the hero focused on Cupid and the gallery card on AI editing.
- [x] Queue case navigation until the native player signals readiness; make Restart reset both the player and selected decision.
- [x] Restore the native app structure and complete creation, invitation, album and suggested-edit paths.
- [x] Restore the verified filter rail, native generation, before/after review and save behaviour.
- [x] Verify the original Cupid animation is visible and loops in the hero, and that gallery AI editing responds to shared play/pause.
- [x] Check desktop and mobile product interactions, fonts, image quality and frame sizing.
- [x] Deploy a new review preview; retain the approved production release: https://b1aec868.portfolio-2026-62m.pages.dev/work/shared-albums/ .

## Deliberate limits / review next

- [ ] Micaela reviews the first narrative/interaction selection before production publication.
- [x] Root deployed the combined review preview: https://3ba72653.portfolio-2026-62m.pages.dev/work/shared-albums/ . Production awaits review.
- [x] Complete the native onboarding/invitation extension above. Research concepts remain concept breakdowns rather than claimed shipped alternatives.
- [ ] Filter labels and source interaction states are verified. Distinct generation outputs for every filter and a matching Animate Me video still need original result assets. Current review/save uses the prepared source-screen photo pair, not live AI inference. Other original sample photos remain source-resolution thumbnails.
- [ ] Full host editor, account, printing, cloud storage and payment services are outside the portfolio prototype.
- [ ] No retention/revenue uplift is claimed; reliable comparable outcome evidence is still needed for such claims.

Implementation boundaries, exact source component list and rebuild instructions are in `source-previews/case-shared-albums/README.md`.

- [x] Delayed-parent readiness regression reproduced and repaired. With parent listener delayed three seconds, queued editing opens the filter rail; subsequent onboarding stays active after retry stops. Temporary QA files removed.

## Original fidelity corrections — 7 December 2026

- [x] Use the original Cupid shooting-arrow loop without the app header or onboarding screen crop.
- [x] Restore Better Together artwork and original effect-loading animation.
- [x] Match source Cascade Mobile-Web LG CTAs: 44px high, 24px inset, Gilroy 16/24 and original magenta.
- [x] Mock initial photo contribution with three curated images; no personal uploads required.
- [x] Add five distinct original PRD Cupid examples and matching suggestion/filter thumbnails.
- [x] Verify native suggestion → detail → Add to album, preserving the original and adding the saved result.
- [x] Remove redundant Try links and public implementation/QA notes.
- [x] Check desktop and 390px layouts, original assets and no application console errors.

Five suggestion examples are now available. Five paired transformations of the selected photo and the matching Animate Me video remain unverified; prepared source output continues to demonstrate review/save without live generation.

- [x] Verified header-free Cupid hero on the deployed fidelity review: https://c345485f.portfolio-2026-62m.pages.dev/work/shared-albums/ .
