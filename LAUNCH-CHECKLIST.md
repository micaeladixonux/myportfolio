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
