# Marketing Studio campaign case player

This adapter builds the **original Google Ads Manager creation popup**, not the Marketing Studio application shell. The public case and gallery live in `dist/work/marketing-campaign/`.

## Source of the UI

- Checkout: `/Users/micaeladixon/Documents/Test/repos/google-ads-manager`
- Verified clean source HEAD: `60b148c70fb3e9a83d77f64a06bc78bd5dea302a`
- Original imports: `Main`, `Header`, `Layout`, `Footer`, `ReviewPopup`, source store, native creative cards, targeting and copy models.
- Original Cascade package installed: `@picsart/design-system` 13.19.4.
- The original source is read-only. Vite aliases only the services and host bridge; `player.css` corrects the popup's dark-theme viewport framing and narrow review layout.
- The gallery renders the real `VideoConceptCard` with the original catalog videos. It is a focused composition of two complete controls, not a cropped full application or screenshot slideshow.

## Build

Run `npm run build` here. The existing `node_modules` symlink points to the source checkout's installed dependencies. Vite writes only `dist/work/marketing-campaign/prototype/` (the case HTML/CSS/JS and gallery wrapper are maintained separately).

The original repo path is intentionally explicit for this local source adapter. Rebuilding on another computer requires that checkout at this path or changing `original` in `vite.config.mjs`. The published artifact is self-contained and does not need the original checkout.

## Boundaries and sample fixtures

- No Google/Picsart account, ads, payments, analytics, Drive or production generation calls run.
- The native setup → creative editing → budget → review → build/update sequence uses local in-memory responses. State resets on reload or Restart.
- `Glow Lab` and `glowlab.example` are sample business details, inherited from the previous local preview fixtures.
- The source recommends 22 prepared images. These fixture variants cycle three existing sample images. Review counts 23 because it also includes the original direction image. Initial video count is 0; native concept selection and Generate add local sample videos.
- Existing source concept preview files are localized. `marketing-studio-home-ad.mp4` is the existing prepared generation-output fixture, not an unused full-app recording.
- The source fallback budget data had three options 15/35/65 but recommended45. The local budget adapter recommends35 so the native Recommended state matches an available sample tier. Figures remain explicitly marked as samples in the original UI.
- Device creative upload is local FileReader/blob data. Logo upload uses a local object URL. Website/linked-logo discovery and Drive selection do not contact external services; their production behavior is outside this portfolio player.
- Native build success uses a local notification: “Sample campaign ready. Your choices are saved in this preview.” It does not claim an ad was published.
- CSP allows only local connections/media/fonts and data/blob images. No raw study exports, participant identities, private source links, tokens or environment files enter `dist`.

## Messaging

The gallery wrapper accepts only same-origin messages from its parent:

`{ type: 'portfolio-motion', time: <seconds>, playing: <boolean> }`

It forwards the clock to the isolated native gallery player. Selection choreography loops every14 seconds. Videos pause at the current frame when `playing:false`; playback resumes without resetting selection state. Hidden gallery documents pause playback. A standalone/non-playing gallery starts on a meaningful selected state.

The case controls send `{type:'campaign-scenario',name:'business'|'assets'|'budget'|'review'}` after `campaign-ready`. These are decision entry points; choosing a different entry resets to a new sample draft. Within the popup, native Back/Continue/review preserve edits.

## Case evidence (private provenance; do not publish this file)

Original Codex chats inspected:

- `01a09fcf-7393-7140-aa45-94215da77ec2` — Update Google Ads campaign flow. The user explicitly corrected an earlier rewrite: preserve original components, make campaign spend and generation credits distinct, move country to Business, treat logo beside the other creative assets, improve responsiveness. The final historical thread records focused patch/MR validation, not a confirmed production merge.
- `01a01520-4fc9-7fa1-bf03-edeb90a33ad7` — Deploy AI Marketing UI to Vercel. Contains the comparative usability study synthesis and design revisions.
- `01a1c5d2-e06d-7cf2-a4bd-4446f10baa5d` — Compare AI Marketing Studio feedback. Journey confusion, generation detours, unclear return to campaign and credit/output ambiguity.
- `/Users/micaeladixon/Documents/Test/output/ai-marketing-design-handoff-2026-11-19/sources/02-september-history-and-research.md`
- `/Users/micaeladixon/Documents/Test/output/ai-marketing-design-handoff-2026-11-19/sources/04-campaign-ui-refinements.md`

The recorded study synthesis reports 19 completed desktop sessions,16/19 preferring guided, median5:39 guided versus2:45 one-page. Presentation order was counterbalanced; one incomplete session excluded;16/19 had prior ads experience. Preference labels were ambiguous and reconciled against verbal answers in that recorded analysis. The page clearly separates that earlier comparison from the later implementation shown. These are usability results, not launch or campaign-performance results.

Original UserTesting XLSX exports are present locally in Downloads (`6164674` and `6164730`, dated2026-08-18). Their sheet structure and qualitative/rating material were inspected. This task did **not** independently rederive every study statistic from the raw workbooks; published numbers come from the existing recorded synthesis, cross-checked against the handoff record. No participant transcript or raw workbook is copied into public assets.

## Verification

Desktop Chrome through native UI:
- Empty destination disables Continue; valid URL re-enables it.
- Changed country UK→Canada; the choice persists into budget and review.
- Selected/incremented actual concept counters, generated3 local videos, observed loading then3 generated cards.
- Opened a prepared image, changed its prompt and regenerated its fixture.
- Set custom budget50; review shows Canada and$50/day.
- Edited review headline to “Morning glow, made simple”, saved, kept editing, reopened review; edit retained.
- Review creatives reports23images and3videos after generation.
- Build completes to native Update state without external services.
- Gallery pause freezes both video currentTime values; resume plays both. Case console and native popup console returned no errors.

Root agent independently verified responsive review in IAB at390px and final gallery integration: full-width title, multiple visible scrolling tabs, readable Keep editing, full-label stacked CTA, return to Budget, selection0→2 and integrated card flip passed. The source adapter fixes double popup padding, header compression, stacked detail/copy grids, intrinsic tab widths, readable Keep editing and stacked full-label actions. Build passes; original lottie dependency emits its existing eval warning and Vite warns about the ~788KB JS chunk. CSP does not allow unsafe-eval; tested paths do not produce a runtime error.

## Dark-theme and copy refinement

The embedded popup and native gallery now use the original Cascade `.dark` theme from `src/styles.scss`. The public case shell remains off-white. Native Gilroy-Fonts, purple actions, inputs, panels, asset selection and Review all retain their source tokens. Removed the obsolete light-theme Back/Keep editing override. The popup notification also uses the native font token.

Removed the public Try popup CTA, sample-data caption, TypeScript/build/service-adapter paragraph and extra demo disclaimers from decision copy. Kept the research comparison and public design rationale. Source/service/verification details remain here, outside the public build.

During390px QA, corrected the native inline-button20px content wrapper clipping wrapped step labels. Budget options stack on narrow hosts so Recommended and descriptions remain legible. These are host-only responsive corrections; the original source checkout is untouched.

Desktop and390px Business, Creative Assets, Budget and Review were inspected in dark mode, including white editable copy on native dark fields, readable Keep editing, full-label Build action and saved copy. Console returned no errors.

## Atlas audit revision — 7 December 2026

- Source popup overlays use presentation semantics rather than pretending to be enormous buttons. The actual dialog, close control and Back control now have meaningful names. These build-time semantic changes leave source UI and the original checkout untouched.
- The public case keeps the recorded one-page/guided study comparison, clearly preceding the later popup. Its comparison graphic is a structural flow diagram, not a reconstructed original research screenshot. Exact original A/B study screen captures have not been recovered.
- Decision rationale and the native popup sit together; secondary tradeoff/method detail is expandable. Public implementation caveats remain excluded.
