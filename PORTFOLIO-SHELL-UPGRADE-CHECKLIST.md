# Portfolio shell refinement

7 December 2026. Implementation follows `PORTFOLIO-VIBE-ATLAS-REVIEW.md`. Local changes only; no production deployment.

## Implemented

- [x] Printed Work uses a composition of the Agents and Shared Albums case poster details, supplied by the preview workstream. Kept print first, click second and drag-to-arrange.
- [x] Replaced cramped “Open” text on small printed cards with an entry arrow; gave the mobile Work print slightly more width.
- [x] Kept the readable home heading independent of the heart button’s accessible action name.
- [x] Increased the home contact target to 44px. Preloaded the printer module/Three module and made the existing cream fallback visible during initial loading.
- [x] Rewrote About’s repeated positioning into a concise description and a concrete Shared Albums comment/edit-preservation example, grounded in the MR source notes. No unverified merge date, metric, degree or location added.
- [x] Retained all nine Speaking photos and added format/date to their fronts. Human + AI’s recording is reachable directly from its photo card and from its reverse; removed the separate duplicate recording tile. Podcast remains featured.
- [x] Kept the real Thoughts article primary. Existing personal questions now sit in a smaller optional disclosure, without new filler essays.
- [x] Calmed long reading surfaces: opaque neutral notes, less repeated shadow/blur, stronger muted text. Glass remains on navigation and controls.
- [x] Consistent chapter selection includes the Agents chapter navigation. Selected controls have a visible weight/underline distinction in addition to their glass pill.
- [x] Removed the duplicate card hover translation; a single transform owns the movement.
- [x] Standardized case return links to “← Back to work”, preserving Work’s existing return-state handling.
- [x] Added a relevant next-case card to all six cases with an actual project poster and a reason for the connection; existing LinkedIn footer follows.
- [x] Added case logo mounting from the shared project-branding module.
- [x] Case topics and main prototype controls have 44px mobile touch targets.

## Release metadata

- [x] Added `scripts/prepare-release.mjs`, which copies the final static site into a release directory and never publishes.
- [x] Preview: all HTML gets `noindex,nofollow`, plus a Cloudflare `X-Robots-Tag` rule and crawler exclusion.
- [x] Production preparation: only home, Work and the six primary cases are indexable. Embedded players remain noindex. Generates the eight-page sitemap and robots file.
- [x] Both modes add individual canonical/Open Graph/Twitter metadata to the eight main pages, using the project poster sources.
- [x] `.release/` is ignored. Source `dist/` remains buildless and untouched by preparation.

Commands after all workstreams finish:

```sh
node scripts/prepare-release.mjs preview
npx wrangler@4.169.1 pages deploy .release/preview --project-name portfolio-2026 --branch portfolio-refresh
```

Only after the user approves the updated release:

```sh
node scripts/prepare-release.mjs production
npx wrangler@4.169.1 pages deploy .release/production --project-name portfolio-2026 --branch main
```

Remove temporary capture/test routes before preparation. Regenerate after final content/media changes; an earlier prepared directory is only a snapshot.

## Checked

- [x] JS syntax for edited home modules, shared navigation/liquid modules and release preparation.
- [x] Generated metadata checks: 0 indexable preview pages; exactly 8 indexable production pages; one canonical/OG title per main page; preview noindex response header; sitemap has 8 entries.
- [x] Content checks: Work print references the new posters, nine talk photos remain, one direct talk-recording link, one podcast tile, personal Thoughts disclosure.
- [x] Browser at 1280px: home printer; About copy/link; Speaking front/flip/back and direct recording affordance.
- [x] Browser at 390 × 844: home contact 44px; no horizontal overflow; Work prints without navigating until clicked; caption and arrow fit; Thoughts disclosure opens; case reading surfaces have no backdrop blur and no horizontal overflow.
- [x] Shared case navigation and next-case target inspected in browser.
- [x] Independent six-case source check: evidence summary in all six; direct local image/frame/script/stylesheet references resolve; none of the specifically removed checkpoint/fixture/try-comments/inspect-screen/public-board phrases in visible HTML.
- [x] `git diff --check` passed.

## Integration checks remaining

- [ ] New case posters supplied by the preview workstream: verify the actual Work print and all six next-case images after those assets land. Layout was checked while those poster files were still pending.
- [ ] Bump shared stylesheet/module query versions across the case pages in final assembly (case owners control those files).
- [ ] Recheck the integrated release after all agents finish, including source-asset gaps in the individual case checklists.
- [ ] Review updated preview with Micaela; production publication remains separate.

Two generic MutationObserver non-Node errors appeared in browser logs while moving among earlier pages, without a source URL. The edited shell observers all target existing DOM nodes; no visible shell interaction failed. Root was notified so the integrated pass can isolate any remaining player/instrumentation error rather than silently calling the console clean.
