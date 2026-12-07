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
- Method: eight-second control focus loop.
- Connections: four original material panels, five seconds each (20-second loop).
- Reduced motion renders a stable three-second state; the embedded player uses parent same-origin messages and pauses its Web Animations while setting currentTime.

## Integrated preview verification

Preview: https://f458bad5.portfolio-2026-62m.pages.dev/work/carbon-instincts/

Parent verified desktop and 390px mobile layouts, responsive material relationships, embedded original prototype, zero outbound Figma links, gallery navigation/return and deployed gallery framing. The five gallery details run from shared crisp components; pause and flip suspension were checked across the integrated gallery.
