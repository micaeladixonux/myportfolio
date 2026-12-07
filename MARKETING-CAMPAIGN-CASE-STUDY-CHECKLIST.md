# Marketing Studio · Create a campaign

## Source and evidence
- [x] Find and read the original campaign chats, source checkout and research handoff.
- [x] Use the actual Google Ads Manager creation popup and native store/components.
- [x] Keep the earlier usability comparison separate from the later UI implementation.
- [x] Publish supported aggregate study findings only; retain private provenance outside dist.
- [x] Document that the recorded study synthesis was not freshly rederived from raw exports.

## Case and gallery
- [x] Build an off-white case page with problem, study comparison, interactive decisions and source-code delivery.
- [x] Embed only the creation popup, not the full Studio application.
- [x] Add native Business, Creative Assets, Budget and Review entry points.
- [x] Place the popup immediately after decision tabs on mobile, with longer explanation below.
- [x] Replace cropped whole-popup thumbnail with two complete original video-concept controls.
- [x] Animate concept selection with tap cues and original media.
- [x] Implement same-origin parent clock, looping selection, meaningful static state, pause and resume.

## Prototype and fixes
- [x] Local service adapters; no account, campaign publication, spend or production generation.
- [x] Empty destination blocks Continue; country selection carries into review.
- [x] Concept increment/generation loading/result and image regeneration work.
- [x] Copy edits persist through Keep editing and reopened review.
- [x] Custom budget persists; local sample build completes.
- [x] Correct inconsistent local recommended-budget fixture (35 matching available35 option).
- [x] Correct review stacking when jumping directly from the case decision.
- [x] Correct mobile review header, double padding, detail/copy grids and scrolling body.
- [x] Correct light-theme Back/Keep editing contrast and narrow full-label footer actions.
- [x] Correct fixed-width source review tabs to intrinsic-width tabs on narrow screens.
- [x] Prune unused commuter asset; all22 published files below25MB (18.09MB total).

## Verification and review
- [x] Build passes with original dependency warnings documented.
- [x] Desktop native flow exercised through local completion; no console errors.
- [x] Both native gallery videos freeze exact frames on pause and play on resume.
- [x] Root independently checked390px review header/details/creatives; final footer fix delivered for recheck.
- [x] Root final integrated390px check passed: readable full-width review header, multiple visible scrolling tabs, stacked full-label actions, Keep editing returns to Budget. Native gallery selection0→2 visible; integrated card flip and case metadata wired.
- [x] Root deployed the review preview and checked the native review popup: https://b1aec868.portfolio-2026-62m.pages.dev/work/marketing-campaign/ .
- [ ] Micaela reviews the first case version and selects any changes.
- [ ] Publish updated version only after review. No deployment or commit performed by this agent.

See `source-previews/case-marketing-campaign/README.md` for source provenance, reproduction, fixture boundaries and detailed verification.

- [x] Delayed-parent readiness regression reproduced and repaired. With case JS delayed three seconds, Review now opens after acknowledgement; retry stops. Native gallery also accepts its late parent clock and stops retrying. Original product repository unchanged.

## Dark theme and public-copy refinement
- [x] Use original Cascade dark theme in the popup and gallery, with original Gilroy-Fonts.
- [x] Keep the surrounding portfolio case off-white.
- [x] Remove Try popup CTA and public engineering/demo commentary; retain rationale and supported study findings.
- [x] Remove obsolete light-only secondary-button override.
- [x] Fix wrapped mobile stage labels and stack budget choices so wording remains legible.
- [x] Inspect Business, Creative Assets, Budget and Review atdesktop and390px; verify dark editing fields and readable footer actions.
- [x] Build succeeds with original dependency warnings; no source-repo edits, commit or deployment.
