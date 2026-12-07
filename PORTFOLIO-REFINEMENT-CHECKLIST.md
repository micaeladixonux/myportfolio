# Portfolio refinement — 7 December 2026

Preview: https://f458bad5.portfolio-2026-62m.pages.dev

Current request: improve Carbon fidelity and presentation, build further case studies in parallel, and replace the green portfolio shell with off-white/light-grey surfaces.

## Carbon Instincts

- [x] Diagnose the squeezed material image: fixed HTML height conflicts with responsive CSS width.
- [x] Diagnose soft details: small raster crops cannot gain detail through enlargement or camera animation.
- [x] Replace the screenshot cameras with responsive, source-matched animated UI components.
- [x] Preserve original product colours, content and meaningful states.
- [x] Present the original prototype in an embedded laptop PNG frame.
- [x] Remove full-image inspection actions, outbound Figma links, prototype helper instructions and review banner.
- [x] Check layout, interactions, motion and pause/reduced-motion states on desktop and mobile.

## Additional case studies

- [x] Select latest Aura → Reeva handoff and Voice: both have original working source components.
- [x] Build the latest handoff case and a local interactive source-based demo.
- [x] Replace the old handoff gallery motion with the confirmed latest interaction.
- [x] Build the Voice case around its original waveform and control states.
- [x] Link both pages from their existing card backs; preserve tap-to-flip and return position.
- [ ] Verify exact Search & Merch sources before adding a Range case. Do not replace missing originals with approximations.

## Neutral portfolio styling

- [x] Use off-white and light-grey backgrounds with graphite text across home, menu, printer and dialogs.
- [x] Neutralise portfolio shadows, printed paper, artwork and texture colours.
- [x] Preserve the original colour of the showcased product UI and photography.
- [x] Check all four home sections and mobile bottom navigation.

## Integration and preview

- [x] Validate local links, assets, JavaScript syntax and whitespace.
- [x] Check desktop and mobile views, keyboard controls and card return navigation.
- [x] Deploy to the existing `portfolio-refresh` preview branch and verify the deployed pages.
- [x] Share a first combined preview for review. Production publication is a later step.

Agents own disjoint areas: Carbon page, additional case pages, and neutral shell styles. The main agent integrates gallery/navigation and checks the combined result. Remaining narrative/outcome questions stay in the local workshop documents, not visitor-facing helper banners.

Verification: 46 HTML asset/navigation references resolved; JavaScript syntax and whitespace checks passed. Original handoff reducer: seven transition tests passed. Desktop and 390px mobile checks covered the neutral home/dock, three cases, decision tabs, embedded media, gallery flip/return and original component controls. Carbon gallery framing was additionally checked at the actual 326×254px phone-card size.

Deployed checks passed: Carbon prototype loads inside its PNG frame with no outbound Figma links, mobile gallery framing has no clipped search rows, handoff receipt and Voice mute decisions load correctly, and the silver printer renders on the neutral home. A final ready-message handshake fixes selections made before the embedded demo finishes loading. Production remains unchanged.
