# Scheduled work — source-native portfolio player

Built directly from `/Users/micaeladixon/Documents/AI Agents/agents-scheduled-jobs`, which imports the Agents repository `upstream/src` at `0820983066452f8244b8cd06bf45b4d0e7716a5c` and uses Cascade 13.0.11. No source checkout is modified. The original prototype already isolates account/services with local adapters.

Build from portfolio root: `node source-previews/case-agent-scheduling/build.mjs`.

The source config is loaded with the original cwd so its adapter resolution remains intact. The portfolio plugin rebases/localizes assets, isolates sample storage, exports source fixtures to the bridge, and substitutes the original rejected inline timezone experiment with a compact searchable trigger. This preserves Cascade's autocomplete and keyboard controls. It is an adaptation to the accepted trigger/search direction, not a claim to reproduce the later staged full-screen mobile sheet.

`host.tsx` renders the full native App. Message scenarios only reset local source stores and activate existing native controls. React flushSync ensures that old modal instances unmount before a scenario's native action fires. Embedded focus and scroll are kept inside the product frame. No real tasks run, no generation or ad spend occurs, and example receipt amounts are illustrative source fixtures.

Case `/work/agent-scheduling/`; gallery `/work/agent-scheduling/gallery.html`.

Case→native: `{type:'schedule-scenario',name:'chat'|'review'|'manage'|'receipt'|'discovery'}` after child `{type:'schedule-ready'}`. All messages check same origin and parent window.

Gallery accepts `{type:'portfolio-motion',time,playing}` and repeats a 22-second sequence: contextual offer → source review → timing/cost detail → native save confirmation → management → pause. The same native App produces all states. The wrapper only frames the relevant UI, rather than enlarging old JPG screenshots. Paused/reduced-motion clocks hold a visible state. Native entry animations are disabled in gallery mode so a pause cannot freeze a dialog at opacity zero.

Public output excludes source maps, private provenance manifests, docs, research artifacts, and upstream source. CSP restricts connections to the same origin. Original fonts, portraits and illustration assets are bundled locally. Host-only tools retain source notices; they do not connect to a live account.

Evidence is indexed in `SCHEDULED-WORK-CASE-STUDY-CHECKLIST.md`; that file is outside public dist.

## Gallery framing refinement

The gallery uses a 460 × 940 native compact viewport, enlarged to approximately 1:1 inside a 480px card. It frames task details, recurrence/timezone and the credit cap separately, followed by confirmation and management of the same task. Camera interpolation uses only the parent shared clock, so pausing also freezes camera motion. The fixed-position camera iframe prevents native dialog focus from scrolling its wrapper. Targeted browser QA checked 480 × 340 resting frames, direct clock seeks and loop reset. The interactive case is unchanged.

## Ready handshake

The native host repeats `schedule-ready` every 500ms while embedded until the first same-origin parent `schedule-scenario`, or a supported gallery `portfolio-motion`, acknowledges it. Listener registration precedes the first signal; acknowledgement and effect cleanup clear the interval. A browser harness delayed the parent listener by three seconds and confirmed the queued Review scenario opens after the next retry, with retries stopping afterwards.

## Shipped case, original falling scene and native font

Micaela confirmed the work is shipped. The public case now describes shipped work and design decisions; removed the internal acceptance/release checkpoint section, staging/debug commentary and repeated Try CTA. Internal evidence belongs in this adapter/checklist, not the public story.

The previous imported working tree included a later tray/“Gather stickers” experiment. `TaskIllustrations.tsx`, `TaskIllustrations.module.scss` and `illustrationPhysics.js` are now exact copies of source commit `632c351` (original full-workspace falling illustration play) and substituted at build time. Original repositories are unchanged. These preserve the 21 source SVG pieces, staggered falling entrance, collision/settling, mouse-pointer nudge, responsive scale and reduced-motion static state.

Cascade foundation declared `Gilroy-Fonts` but still used remote font URLs, which the isolated player CSP blocked. The build now maps all four original font faces (400/500/600/700) to the bundled source-identical local WOFF2 assets. The native body and form controls use Cascade’s `--fonts-gilroy`. Browser verification at desktop and 390px found Gilroy-Fonts on headings, labels, buttons, inputs and textareas, and no console errors. The original falling entrance and pointer physics were visually checked; mobile retains 21 pieces at the original smaller size.
