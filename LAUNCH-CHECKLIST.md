# Portfolio launch — 30 November 2026

- [x] Preserve the previous website in Git history and the previous Cloudflare deployment.
- [x] Push the complete portfolio to `micaeladixonux/myportfolio` on `main`.
- [x] Deploy and inspect a Cloudflare preview before production.
- [x] Verify printer output, printable section cards, portrait, speaking photography and card flips, thoughts and article/recording/contact destinations.
- [x] Verify all 17 work cards and four embedded motion players, including the onboarding zoom/tap sequence and Shared Albums generation state.
- [x] Verify tap-to-return, keyboard return, global pause/resume and offscreen animation handling.
- [x] Check desktop and 390×844 layouts, mobile bottom navigation and absence of horizontal overflow.
- [x] Fix a zero-width voice waveform error found during mobile dialog transitions; repeat flip/close/reopen checks with no browser errors.
- [x] Publish production deployment `edefabd0` to the existing Cloudflare Pages project `portfolio-2026`.
- [x] Verify all 257 production files against the served content, following Cloudflare HTML redirects.
- [x] Verify `micaeladixon.com` and `www.micaeladixon.com`: Active, SSL enabled, correct site, 17 work cards.
- [x] Preserve the existing email DNS records.

The tested production source is commit `f00d5ceaab83d35233cbce1ce4cfba4e0e2de8d9`. This checklist-only follow-up does not change the deployed files. Checks ran in desktop and mobile-size browser viewports; they do not constitute testing every physical device/browser combination. Reduced-motion handling remains in the existing source; the operating system preference was not changed during this launch.

Future updates: edit this repository, deploy a preview with `npm run deploy:preview`, verify it, then publish with `npm run deploy`. The existing Cloudflare project uses Direct Upload, so a GitHub push alone does not deploy.

## Mobile card flip fix — 30 November 2026

- [x] Replace the shared 180° rotation with two edge-to-front turns; no face rotates beyond 90° or exposes mirrored canvas/iframe content.
- [x] Keep canvas drawing-buffer dimensions stable during the flip, using layout size instead of transformed bounds.
- [x] Check 390×844 and desktop layouts, front/back transitions, keyboard return, quick reversal and the embedded voice player.
- [x] Sample transition frames on Cloudflare preview `e7c1ffb8`: no backwards-facing or overlapping faces; no new console errors.
- [x] Preserve reduced-motion handling, focus, motion pause/resume and all 17 work cards.
- [x] Publish and verify the two changed production assets on both custom domains (`1c8682b5`).
- [x] Version the gallery stylesheet and its module imports after detecting a returning browser's cached copy.
- [x] Verify versioned preview `c887a519`, publish production `93fa44bd`, and confirm the returning live browser loads the new assets. Sample 20 live mobile transition frames: no mirrored or overlapping faces; tap-to-return works.

This fix was checked in browser viewports, not on a physical iPhone.

## Code delivery positioning — 1 December 2026

- [x] Add the designer-who-builds-and-ships message, including pull request and merge request handoffs, beneath the existing home-page introduction.
- [x] Check desktop and 390×844 preview layouts; no horizontal overflow or overlap with the mobile menu.
- [x] Push commit `b6fcf1d` and publish production `349096ae`; verify the new copy on micaeladixon.com after refresh.
- [x] Refine both paragraphs into one shorter sentence retaining AI expertise, PM mindset, design/build/ship in code and PR/MR handoffs; check preview `d89282f7`, including mobile wrapping.
- [x] Apply the user-selected final wording: “With AI expertise and a PM mindset, I design, build and ship in code, handing over PRs and MRs.”

## Approved portfolio refresh — 7 December 2026

- [x] Promote the reviewed `f252245e` version from source commit `e42075a2dd8212522b68628cd0ffb2542a31623b` to production deployment `af7ea313`.
- [x] Verify the live custom domain, printer output, six-case gallery, view toggle and return home.
- [x] Preserve the user-supplied Carbon film and its first-row placement, monochrome gallery print and shared chapter navigation.
- [x] Keep the next five case-film revisions isolated for a separate review preview.

Live: https://micaeladixon.com/ · Immutable deployment: https://af7ea313.portfolio-2026-62m.pages.dev/.
