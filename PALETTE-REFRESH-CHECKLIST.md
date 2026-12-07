# Neutral portfolio palette — 7 December 2026

## Implemented

- [x] Add one final shell stylesheet, `dist/neutral-theme.css`, after the existing styles.
- [x] Use off-white `#f5f5f7`, white surfaces, light grey `#e8e8ed`, graphite `#1d1d1f` and secondary grey `#6e6e73`.
- [x] Remove sage/green from the home, wordmark, role, heart, menu, glass borders and shadows.
- [x] Neutralise dialog backgrounds, headers, controls, gallery card fronts/backs, case links, About, Thoughts and Speaking card shells.
- [x] Keep original work UI themes, imagery and motion colours unchanged; no global grayscale or recolouring of embedded products.
- [x] Change the printer model to neutral silver/plastic, graphite button, neutral display, white paper and neutral lighting.
- [x] Neutralise hover-texture ink and the dithered portrait ink.
- [x] Keep the native-style mobile dock, rounded surfaces and existing interactions.
- [x] Parent integration updated theme-colour metadata, printed-card canvas colours and cache-busted stylesheet/module references.

## Verification

- [x] JavaScript syntax passes for `printer.js`, `hover-texture.js` and `profile.js`.
- [x] Desktop at 1468px: home and all four sections visibly use the new palette.
- [x] Printer renders with its existing geometry and interactions in the neutral finish.
- [x] Work retains original pink/light and dark UI colours inside neutral cards.
- [x] Mobile at 390×844: all four dock buttons open the intended sheet, and each closes.
- [x] Mobile dock buttons each measure 85.75×60px and fit within the viewport.
- [x] No horizontal overflow: home width 390px; each mobile dialog's scroll width and client width both 372px.
- [x] No browser console errors observed during palette/navigation checks.
- [x] Temporary browser viewport override reset after verification.
- [ ] Verify integrated Cloudflare preview after the parallel case-study work is complete.

## Scope

Only portfolio presentation surfaces and the printer/portrait/background renderers changed. Product demos and photographs retain their original colours. The standalone case-study agents own the matching palette inside their respective new pages.
