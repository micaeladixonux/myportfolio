# Carbon Instincts — interactive case study

Updated 7 December 2026 on `codex/carbon-case-study`.

Previous preview: https://c9505fb9.portfolio-2026-62m.pages.dev/work/carbon-instincts/

This revision replaces the earlier raster-camera implementation. Parent agent owns the combined preview deployment and production decision.

## Requested revision

- [x] Replace enlarged screenshot crops with source-matched HTML/SVG UI details at native browser resolution.
- [x] Animate individual conversation bubbles, progress stages, field controls, rule suggestions and allocation periods.
- [x] Rebuild the material record with its original composition/product/supplier/process layout; remove the stretched image and keep responsive proportions.
- [x] Keep the original product blue, white, labels, placeholder records and hierarchy; use off-white/light-grey/graphite for the surrounding case-study page.
- [x] Remove all original-image inspection buttons and their modal.
- [x] Remove the prototype guide, “choose a detail” helper copy, framing note and first-version/review banner.
- [x] Remove all links to the supplied Figma file/board from the page.
- [x] Keep the actual original prototype embedded in the website, with a transparent 3000×1900 PNG laptop frame.
- [x] Hide the embedded Figma footer using documented `footer=false`; browser inspection confirms no Designs footer or Open in Figma button.
- [x] Keep local Play, Restart, Expand and Close controls.
- [x] Expose reusable gallery detail players at `gallery.html?detail=search|correction|allocation|connections|method`.
- [x] Accept the parent gallery’s `portfolio-motion` clock in seconds, seek CSS animation deterministically, and freeze when its clock is paused/offscreen.
- [x] Respect reduced motion and pause local page animation when hidden/offscreen.

## Interaction verification

- [x] JavaScript syntax checks pass for case.js, ui.js and gallery.js.
- [x] Scoped Git whitespace checks pass.
- [x] Desktop: native UI and laptop PNG load with no horizontal overflow.
- [x] Desktop: material selection changes the active panel and decision explanation.
- [x] Desktop: original Figma prototype loads inside the laptop; Expand and Close work.
- [x] Page-level Figma anchor count is zero; embed chrome has no external Figma link.
- [ ] Parent combined-preview QA: mobile layout, gallery clock/flip/pause, all decision tabs and final deployment.
- [ ] Review narrative emphasis and visual fidelity with Micaela.
- [ ] Reconcile role/duration/outcome definitions before final outcome copy.
- [ ] Publish production only after the preview is reviewed.

## Source and fidelity notes

- Narrative: https://micaeladixon.framer.website/projects/carboninstincts
- Design board: https://www.figma.com/board/6PuDGSXbRTgriQv5efHXi5/Picsart-x-Micaela?node-id=0-1
- Original hosted prototype: file `Oqhtv3JXMJWXNGG6VFNbqr`, page `1029:6269`, node `1959:33357`.
- Native UI reconstructions are based on the supplied `dist/assets/projects/carbon-search.png`, `carbon-explainability.png`, `carbon-allocation.png`, and `dist/assets/work-originals/carbon-material.png`, `carbon-method.png`. These are source-matched DOM/SVG reconstructions, not vector exports from the Figma file. Product labels and sample data are preserved. Screenshot images are no longer enlarged in the case study or reusable players.
- Roboto is bundled for the reconstructed product interface, chosen by visual comparison; exact original text-layer font metadata has not been verified. The existing Montreal font remains on the portfolio page. Fonts downloaded from official Google Fonts CSS and fonts.gstatic.com; included `assets/Roboto-OFL.txt` from https://raw.githubusercontent.com/google/fonts/main/ofl/roboto/OFL.txt.
- Laptop bezel is an original neutral device illustration rendered as a transparent PNG using AppKit. It contains no screen imagery; the iframe is aligned to its transparent display aperture.
- Embed configuration follows https://developers.figma.com/docs/embeds/embed-figma-prototype/ . The actual Figma prototype remains dependent on Figma availability and source viewing permissions.
- Native details illustrate designed controls. Edit/clear/feedback, method selection and range inputs respond locally. Affordances whose next state is not verified (generation, manual search, apply/ignore, save) remain visual artwork, excluded from keyboard focus, rather than fabricated flows. The full source interaction is available in the embedded prototype.
- No invented live carbon values, backend results or outcome metrics are presented.

## Gallery animation timing

- Search and correction: three details, eight seconds each (24-second loop).
- Allocation: suggestion/timeline, eight seconds each (16-second loop).
- Method: eight-second overview plus eight-second distribution focus (16-second loop).
- Connections: four original material panels, five seconds each (20-second loop).
- Reduced motion renders a stable three-second state; the embedded player uses parent same-origin messages and pauses its Web Animations while setting currentTime.

## Integrated preview verification

Preview: https://f458bad5.portfolio-2026-62m.pages.dev/work/carbon-instincts/

Parent verified desktop and 390px mobile layouts, responsive material relationships, embedded original prototype, zero outbound Figma links, gallery navigation/return and deployed gallery framing. The five gallery details run from shared crisp components; pause and flip suspension were checked across the integrated gallery.


## Source-fidelity revision — next preview (7 December 2026)

- [x] Open the original Figma prototype and follow Materials → Add New → Create Material → Associate a dataset → Recommended datasets → Advanced Dataset Search.
- [x] Inspect the search label, stepper and 45×45 Search group in the original Figma design at 100%.
- [x] Replace the older Silver 935 / Reasoning / 5-results search sequence with the verified dataset-association drawer, recommendations and clarification question.
- [x] Keep the original material context: Steel, recycled content 50%; preserve the source's sample dataset records and previous-use tags.
- [x] Fix the oval: search circle has explicit square width/height/minimums, aspect ratio 1:1 and no flex shrink. Icon has a fixed 45×45 viewport in every size.
- [x] Recreate the inspected magnifier plus two filled sparkle shapes with native SVG. Figma's view-only SVG export stalled; this is an inspected reconstruction, not a successful original vector export.
- [x] Frame gallery recommendations around one readable complete record. Show the apply and advanced-search actions in successive beats rather than squeezing the full drawer into a thumbnail.
- [x] Update the case's search decision copy and tabs to match the verified source flow.
- [x] Interpolate the parent clock between messages for smooth motion, loop beyond the first cycle, and honour explicit playing=false, document visibility and reduced motion.
- [x] Remove the forced eight-second reset from every CSS animation, so animations retain their own durations.
- [x] Use contain for the embedded original prototype so Create Material is not cropped off a short laptop screen. The same footer=false and no-outbound-link configuration remain.
- [x] Browser QA: gallery at 326×254 shows full search, recommendation/action and refinement/composer details; circle90×90 and icon45×45 verified.
- [x] Browser QA: actual case at 390px and 900px wide. All three recommended records and both actions fit the 440/450px stage. Clarification/composer fits; case circle120×120 and icon45×45 verified.
- [x] Browser QA: a playing message at23 seconds automatically advances through24 into the second search cycle. Paused sparkle transforms and opacity remain identical across separate observations.
- [x] Browser console has no errors. All three JavaScript files and scoped whitespace checks pass.
- [x] Remove the temporary QA fixture after verification.
- [ ] Parent combined preview deployment and review with Micaela.

Source details: loading label node1342:41954; original Search group1341:41791. Inspected source size45×45, magnifier stroke3.1px, artwork#464E5F, circle120×120. Source text-layer font is tokenized as fontFamily; the actual font family remains unverified, so the existing bundled Roboto is retained. These remaining fidelity limits must not be described as a pixel-perfect original export.

Combined updated preview: https://5152c94b.portfolio-2026-62m.pages.dev/work/carbon-instincts/
Preview deployment is complete; Micaela’s review and exact Carbon font/icon-export checks remain open.


## Laptop display fit — 7 December 2026

- [x] Inspect the original frame in Figma: node 1959:33357 is 1512×982.
- [x] Identify the letterboxing: Figma reserves 48px on each side and 60px above/below its canvas, in addition to aspect-ratio gutters.
- [x] Match the laptop aperture to the 1512:982 source ratio. Render the iframe at 1608×1102, then scale the complete source canvas to the display with ResizeObserver.
- [x] Mask only Figma's surrounding presentation padding/navigation behind the bezel. Keep contain, fixed source content, footer=false and device-frame=false; do not crop any original form content.
- [x] Verify normal and expanded desktop: the original canvas fills the display; Add New → Create Material → search → recommendations works, and all bottom actions remain visible.
- [x] Verify 390px mobile in normal and expanded modes: full original screen fits with no internal black gutters; Add New opens the complete form including Create Material. Closing expanded mode retains the form state.
- [x] Remove temporary mobile QA page; case.js syntax and scoped whitespace checks pass.
- [x] Cache versions for case.css and case.js are 20261207-r9. Root gallery and root index were not changed.
- [ ] Parent combined preview deployment.

The embedded canvas remains dependent on Figma. The framing compensates for the current measured Figma player margins; if Figma changes its player chrome, recheck those margins against the source screen before changing the crop.
