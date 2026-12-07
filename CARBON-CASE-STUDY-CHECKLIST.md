# Carbon Instincts — first interactive version

Preview work started 7 December 2026. Branch: `codex/carbon-case-study`.

First version: https://c9505fb9.portfolio-2026-62m.pages.dev/work/carbon-instincts/

Deployed to the `portfolio-refresh` preview branch. Production is unchanged.

## Source and story

- [x] Use the existing Carbon case for the problem, contribution, capability/bias mapping, prototyping and design handoff.
- [x] Use the original UI assets already bundled in the production portfolio; no generated replacement UI.
- [x] Follow the original Figma material creation → dataset association → recommendations → advanced-search clarification branch. The searching state advances by clicking its search symbol.
- [x] Build a standalone page at `/work/carbon-instincts/` in the existing buildless site.
- [x] Explain search, correction, allocation and material relationships through interactive details.
- [x] Separate case-study annotations from the original product controls.
- [x] Include the real Figma prototype with restart, expansion and direct-open options.
- [x] Include an original design-handoff artifact from the existing Framer case.
- [x] Mark this as a first version and exclude it from indexing while under review.
- [ ] Review the narrative and visual direction with Micaela.
- [ ] Reconcile MVP versus total project duration, role labels and reported outcome definitions before final copy.
- [ ] Match later UI revisions against the source file where needed; replace source placeholders only with approved original states.

## Implementation

- [x] Keep the original UI colours and source pixels. Responsive cameras frame selected details without stretching the screenshots.
- [x] Provide full-size original-image inspection with a keyboard-dismissable dialog.
- [x] Add three keyboard-operable decision selectors for each of search, correction and allocation.
- [x] Add four selectable material-relationship annotations.
- [x] Pause the opening motion when offscreen or the page is hidden; honour reduced motion.
- [x] Link each Carbon gallery card to its relevant case-study chapter.
- [x] Preserve tap-to-return on the card backs, with a separate case-study link.
- [x] Store gallery scroll, selected card and pause preference for the return journey.
- [x] Keep publication on the `portfolio-refresh` preview deployment until the case is reviewed.

## Verification

- [x] JavaScript syntax and Git whitespace checks pass.
- [x] Desktop: original images load, decision selector changes the camera and explanation, and no horizontal page overflow.
- [x] Desktop: keyboard Home key selects the first decision; image dialog opens and closes.
- [x] Original Figma embed loads inside the case-study page.
- [x] Mobile 390×844: no horizontal page overflow; decision and material controls respond.
- [x] Refined mobile layout: decision selectors precede the original screen; search progress and allocation method crops are readable at 390px.
- [x] Prototype restart recreates the original embed; expansion and close restore the surrounding page.
- [x] Gallery return restores the selected Carbon card and scroll position; keyboard activation returns the card to its motion front.
- [x] Deployed preview: route and source images load, chapter highlighting follows navigation, and there is no horizontal overflow.
- [x] Console review: no case-study errors observed; the third-party Figma embed emitted vendor deprecation/telemetry warnings and a telemetry rate-limit response without blocking display.
- [ ] Review every original prototype branch and source revision with Micaela; the material/dataset branch is verified in the original prototype, while embedded display and wrapper controls are verified in the preview.
- [ ] Publish production only after the first version has been reviewed.

## Source manifest

- Narrative: https://micaeladixon.framer.website/projects/carboninstincts
- Research/design board: https://www.figma.com/board/6PuDGSXbRTgriQv5efHXi5/Picsart-x-Micaela?node-id=0-1
- Live prototype: file `Oqhtv3JXMJWXNGG6VFNbqr`, page `1029:6269`, start node `1959:33357`.
- Original screen assets: `dist/assets/projects/carbon-search.png`, `carbon-explainability.png`, `carbon-allocation.png`, `carbon-designs.png`; `dist/assets/work-originals/carbon-material.png`, `carbon-method.png`.
- Handoff artifact: https://framerusercontent.com/images/CWrIUgbu22UGYBMwRya4whSUFpw.png, acquired through the rendered case page on 7 December. The response is AVIF and is saved with the correct `.avif` extension as `dist/work/carbon-instincts/assets/design-handoff.avif`.
- Prototype embed configuration: https://developers.figma.com/docs/embeds/embed-figma-prototype/

## Known first-version boundaries

- Product UI is original raster imagery plus the original hosted Figma prototype. The local decision controls inspect the design; they do not simulate a live accounting service.
- The Figma embed depends on Figma availability and the source file's viewing permissions. The local annotated screens remain available independently.
- The selected source images have finite resolution; the full-size inspector exposes the original image rather than inventing sharper controls. Native vector exports can replace specific crops in the next fidelity pass.
- This is a first narrative draft. Tradeoffs described beside UI details are design interpretations grounded in the supplied case and screens, for Micaela to refine.
