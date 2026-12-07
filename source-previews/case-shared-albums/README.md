# Shared Albums source prototype

Portfolio case: `dist/work/shared-albums/index.html`.
Interactive player: `dist/work/shared-albums/prototype/`.
Looping gallery detail: `dist/work/shared-albums/gallery.html`.

This is an isolated adapter around the actual Shared Albums React components. The portfolio remains a buildless static site; only this embedded player has a build step. No production account, album, upload, storage, analytics or generation service is used.

## Source pin

- Repository: `https://gitlab.com/picsart/web/miniapp-projects/shared-album.git`
- Commit: `79d9418631f17efd8e44c4adec2f7cd287e86a16`
- Source package: `@picsart/com-picsart-shared-album` 1.85.2
- Local checkout: `/Users/micaeladixon/Documents/ChatGPT/shared-albums-portfolio-source`
- Design system: `@picsart/design-system` 8.47.12 (Cascade), React 18.3.1.

`vite.config.mjs` points its `@` alias at that checkout's `src`. To rebuild elsewhere, adjust the `original` path to a checkout at the same commit. Do not build the host-integrated app or copy its environment files.

```sh
npm ci --ignore-scripts --no-audit --no-fund
npm run build
```

The build replaces only `dist/work/shared-albums/prototype/`. It does not change the surrounding case HTML, CSS, JS or gallery bridge.

## Original components retained

The player imports `OurMemories`, `Preview`, `AlbumCover`, `CommentsContainer`, `Comments`, `CommentInput`, `Reactions`, `BottomSheetWrapper`, the native store slices, interaction hooks and original JSS styles. These retain the real grid, sticky upload, Polaroid stack, photo sheet, comment editing, reaction picker, filter loading, review carousel and save controls.

The small source copies in `adapters/*-native.*` preserve their component structure and styles:

- `Comment-native.tsx` uses the source hook copy with gallery-only edit/type/save events. Interactive editing still uses the same source handlers.
- `buttons-native.ts` disables host-only “Go to editor” controls. They do not silently save or navigate to an unrelated screen.
- `ImageWrapper`, `PreviewImage`, `GeneratedFiltersCarousel` and `StackImage` use `SourcePhoto` for the approved source-screen photo regions.
- `Filters-native.tsx` excludes Animate Me because this isolated demo has no verified matching animation result.

No private source files or source maps are published; the output contains the compiled components and their public demonstration assets.

## Fixture boundaries

- Alex, Jamie, comments and album contents are local demonstration data. Reset restores them; nothing is persisted or sent to Picsart.
- Upload uses a local sample-photo picker rather than the host picker or a storage API. The cover stays stable after adding a photo; its camera control changes the cover explicitly.
- The first memory uses the actual photo pixels from the existing approved `albums-filters.png` screen. Its prepared result uses the corresponding `albums-applied.png` screen. `SourcePhoto` isolates the photo region with SVG viewBox; the surrounding product UI is rendered by native source components, not a screen-sized raster.
- Generation is a deterministic 2.4-second local state transition to that prepared result, not live AI inference. It is available only for the matching first memory. Other photos cannot generate an unrelated fixture.
- Saving creates a new album item after completion and leaves the original intact. Static outputs are not collaborative layered-project editing.
- Other source sample photos are the original repository thumbnails; their source resolution is 130px. They are not presented as newly exported full-resolution product screens.
- Host editor, authentication, invitation delivery, moderation, payments, printing and cloud storage are outside this isolated prototype. Research concept tabs explain the explored alternatives; they are not presented as a shipped concept winner or full host app.

## Gallery motion

`gallery.html` forwards same-origin `portfolio-motion` messages to `prototype/?gallery=1`. The clock uses seconds and the existing portfolio `{time, playing}` contract. An 18-second sequence uses the real source comment state: photo → conversation → edit → text change → save → reset. Pausing freezes the clock; reduced motion freezes the preview. No hand-built success layer substitutes for source UI.

## Assets and isolation

Local media includes original repository demo assets, approved existing portfolio screens, source Gilroy fonts and original reaction files. `source-assets.json` maps the design system's public asset URLs to local files; a Vite transform rewrites those references before bundling. This prevents native reaction image sprites from reaching the CDN.

The player CSP allows only same-origin scripts, assets and connections (plus inline component styles and data/blob images). Production API modules and analytics are aliased to local adapters/no-ops. External developer documentation URLs and the unused dot-Lottie library WASM fallback string can remain in dependency code; they are not used by this fixture, and external connections are blocked by CSP.

Vite reports a large bundle (~953KB / 269KB gzip) and the upstream Lottie `eval` warning. The player uses the native source library for fidelity; no unsafe-eval permission is granted. Tested interactions do not produce application console errors. The case narrative itself needs no React runtime.
