# Shared Albums — original-source portfolio player

Case: `dist/work/shared-albums/`. Embedded player: `dist/work/shared-albums/prototype/`.
This package builds only the embedded player. The surrounding static case, gallery bridge and portfolio are maintained separately.

## Source pins and build

- Shared Albums repository: `https://gitlab.com/picsart/web/miniapp-projects/shared-album.git`
- App commit: `79d9418631f17efd8e44c4adec2f7cd287e86a16` (`@picsart/com-picsart-shared-album` 1.85.2).
- Local checkout: `/Users/micaeladixon/Documents/ChatGPT/shared-albums-portfolio-source`.
- Native design system: Cascade `@picsart/design-system` 8.47.12, React 18.3.1.
- Invitation host shell: `https://gitlab.com/picsart/web/miniapp-projects/invitation-screen.git`, commit `630dd9319ce33a87e5a0d5b45ebdf7e7a842304f`.
- Invitation view reference: cached official `@picsart/cloud-storage` 14.16.1 `InvitationScreen` package. Version 14.13.0 requested by the host was inaccessible (registry 404); the cached adjacent release supplies the section layout and JSS, not a live cloud service.

`vite.config.mjs` aliases `@` to the source checkout. To rebuild elsewhere, supply the same source commit and adjust that path.

```sh
npm ci --ignore-scripts --no-audit --no-fund
npm run build
```

Only `dist/work/shared-albums/prototype/` is replaced. Do not copy source checkout environment files, host bundles, research evidence or development routes into `dist`.

## What was restored after the first narrow version

The initial handmade album wrapper was removed. `main.tsx` now mounts the actual source `Layout` → `Main` → `Header` / `Body` tree, including:

- Original EditorBlank header, back / close / rename controls.
- Seasonal Polaroid intro, feature statements, Add 3 photos, source counter and selection grid.
- Original full-screen pink Cupid creation animation, invitation landing and Cupid feature-discovery overlays.
- Source album cover, participant avatars, photo / print tabs, Cupid’s Edits area, Our Memories grid and sticky upload control.
- Source photo bottom sheet, horizontal filter chooser, loading overlay, original/result review carousel, save/delete controls, reactions and same-sheet comment editing.
- Native print selection grid; host purchase entry is disabled.

Original public CMS assets (onboarding backgrounds, Polaroids, feature icons and five Cupid Lottie files) are downloaded locally and mapped by `source-assets.json`. The full app is rendered in its original product colours and Gilroy typography, inside the portfolio's separate neutral case shell.

Source copies named `*-native.*` retain source component structure/styles. Changes are limited to local photo rendering, lifecycle entry/reset handling, withholding host-only actions and gallery-clock control. `Invitation` is a local host-boundary adapter using the original invitation section layout/JSS, Cascade typography/buttons and native inputs; it is not the complete cloud-storage app.

## Supported interaction contract

The player posts `{type:'album-ready'}` to its same-origin parent only after its scenario listener is installed. While embedded, it retries readiness every 500ms until the first parent scenario/clock arrives, preventing a slow parent case module from missing the only ready event; the interval then stops and is also cleaned up on unmount. It accepts parent `{type:'album-scenario', name}` messages:

- `onboarding` / `reset`: original onboarding start.
- `contribute`: native album home with local fixture photos.
- `editing`: directly opens the native AI filter chooser for the matching photo.
- `comments`: opens the existing comment sheet for that photo.
- `cupid-edits`: native album and suggested edit area.
- `invite`: original Better Together screen, with an enabled local invitation sheet.
- `print`: original print selection screen; checkout disabled.

`?chapter=<name>` supports direct local inspection. Initial interactive entry is onboarding. User-driven prototype state does not advance with gallery time.

## Gallery contract

`?gallery=1&scene=onboarding` runs a 24-second source sequence, beginning with real Cupid creation, then intro, photo selection, invitation and album discovery.

`?gallery=1&scene=filters` runs a 20-second sequence through the actual chooser, loading, review, original/result comparison, save and preserved-original grid. This is the main portfolio card preview.

Both modes accept same-origin parent `{type:'portfolio-motion', time, playing}` messages, in seconds. They render the source app in a fixed 390px phone viewport and crop/pan to the UI detail. Native Lottie, finite source entrance animations and camera position use that clock; pausing does not leave a newly saved photo invisible. Reduced motion freezes the preview. Source gallery scrolling stays inside the native app's scroll container. Seeking into a later stage constructs its required local state; loops reset on wrap.

## Honest fixture boundaries

- No account, album, upload, storage, analytics, invitation-delivery, generation, payment or printing API is called. Alex, Jamie, email input, comments and photos are local fixture data. Reset discards changes.
- Source onboarding's unavailable “FREE month of Pro” incentive was removed. Local invitation actions add a pending row; nothing is sent. Copy link copies only this portfolio prototype URL and falls back to a selectable local URL when clipboard permission is unavailable.
- Upload uses a local sample picker at the host boundary. The original source upload/counter/grid flow then handles those samples. Cover selection changes the cover explicitly. Uploading another memory retains the current cover.
- The first photo uses actual photo pixels from the approved `albums-filters.png` screen. The prepared result comes from its corresponding `albums-applied.png` screen. SVG viewBox extracts the photo area; the UI itself is source React, not a screen-sized screenshot.
- The prepared result is near-identical to the input because the approved prototype uses that placeholder. It is **not evidence of the filter's rendered appearance**. All five chooser selections currently demonstrate the same prepared review fixture; they are not five distinct verified AI results. Do not describe the prototype as live generation or the complete production effect catalog.
- Rail names are verified from the supplied screen and project Slack: All about me, Retro Dance, Cake Cutie, Master Cake and Bday Glow. Animate Me is shown in its original tile but disabled because no matching verified video output is available. The birthday prompts document confirms these effects are different; unrelated creative images have not been substituted.
- Generation is a 2.4-second local loading transition. It is enabled only for the matching first memory; other photos cannot generate an unrelated result. Save creates a new item and retains the original, after completion.
- Other source demo photos are repository thumbnails (130px); they are not newly exported full-resolution originals.
- Cupid’s Edits currently has the corresponding prepared AI suggestion with native before/after and save. Full MP collage/template rendering remains outside this player. A real source `Jewelry009Collage` project was inspected internally, but neither its project document nor incomplete render engine was published as a working template.
- Host editor, real photo/video generation, recipient acceptance, print purchase and account/storage services are outside this static preview. Their controls are disabled or service calls withheld. This is a review prototype, not a claim that every production integration is replicated.

## Verification — 7 December 2026

- Original intro → Add 3 photos → choose 3 samples → native Create Album → full-screen Cupid → Better Together → Continue → actual album UI.
- Direct `editing` entry lands on the full filter chooser without an extra tap. A queued editing selection before the child mounts passes. A 3-second delayed parent listener reproduced a lost-ready race; readiness retry fixes it without resetting the user after acknowledgement.
- Source filter selection shows native loading, original/result review and Add to album; new seventh item appears alongside preserved original.
- Original same-sheet comment editing/save verified in the earlier source build; its implementation remains unchanged.
- Invitation opens from Better Together, accepts a local test email, adds a pending row, and closes. Checked at 390×844 and desktop; no external invitation sent.
- Parent independently checked case decisions, mobile layout, contribution/upload, comment edit/save, generation/save and navigation back to gallery.
- Controlled gallery harness checked loading, review, save, pause/seek and return to source grid. Temporary harness is excluded from the final public build.
- Public JSON files have no external asset URLs. No source maps, test harness, private keys/token patterns or source research files in the prototype output.
- Local CSP permits same-origin resources only (plus inline styles and data/blob images). Source API/analytics boundaries are aliased locally. No external assets needed by tested flows.

Vite reports the existing upstream Lottie `eval` warning and a large source-app bundle (~1.18MB / 340KB gzip). No unsafe-eval is allowed. Current source build's tested native interactions show no application console errors. Unused dependency documentation URLs can remain in bundled code; they are not runtime service requests.
