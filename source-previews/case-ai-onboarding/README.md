# Picsart Activation: source map and implementation

The public case is `dist/work/ai-onboarding/`, titled **Picsart Activation**. It remains buildless and uses the portfolio's neutral shell. `/work/` is the return destination; `#journey` is the interaction anchor. No original product repository was changed. No deployment or commit was made by this agent.

## Source inspection — 7 December 2026

Figma file `lDX8DKlfthsfUqMdeC9OsE`, **Activation**, **Intent-Based Onboarding** page `17002:1078`, inspected through the signed-in picsart.com Chrome profile.

The previous case represented only the three earlier offer/input/editor exports. This revision inspects the broader page and separates two explorations in the public experience: **Intent-led onboarding** and **First AI creation**. They are not represented as one original connected flow.

### Newly exported original screens

All are direct Figma PNG exports at 3×. The image rectangles that had no export setting temporarily received 3× PNG settings; those settings were removed after export. The original source designs were preserved. No synthetic downloaded concept was used.

| Public asset, under `dist/assets/activation/` | Figma node | Original content | Export dimensions |
| --- | --- | --- | --- |
| `intent.png` | `19060:7756` | Three-way task intent | 1125×2436 |
| `video-content.png` | `19060:7400` | Vlogs, Viral Reels, Cartoons & Animations, Ads & Promos, Tutorials, Other | 1125×2397 |
| `photo-content.png` | `19060:7514` | Selfies, Ads & Promos, Memes, Product Shots, Fan Art, Documents, Logos, Other | 1125×2436 |
| `ai-content.png` | `19060:7639` | Viral videos, Daily life, Birthday & Occasions, UGC & Ads, Tutorials, Pranks & Entertainment, Other | 1125×2436 |
| `audience.png` | `19060:7223` | Audience variant | 1125×2436 |
| `cadence.png` | `19060:6923` | Daily, weekly, project-based variant | 1125×2436 |
| `photo-landing.png` | `19060:7321`, `IMG_2689 1` | Existing Create → Photos screenshot | 1107×2397 |
| `video-landing.png` | `19060:7322`, `IMG_2690 1` | Existing Create → Videos screenshot | 1107×2400 |
| `ai-landing.png` | `19060:7323`, `IMG_2692 1` | Existing AI Playground screenshot | 1107×2400 |

These belong to **Video Heavy Flow — Copy & Finessing**, group `19060:6864`. The flow map visibly connects the initial three-way intent to different content questions and separate product destinations, with cadence/audience alternatives.

The native typography is preserved by the original exports. Interactive selection marks use the source's magenta, rounded outlines and bundled original Gilroy. The phone retains the source pixel aspect; the 799px-tall video frame is not vertically stretched to 812px. Three-pixel exports preserve detail in the actual reading and preview sizes. Source content is local; no Figma links are exposed in the public case.

### Broader iterations inspected

- **Video Heavy Flow — Experiment 1**: `19060:8121`. Three intent branches, content choices, cadence questions and separate Create/AI destinations.
- **Video Heavy Flow — Experiment 2**: `19086:5698`. Audience-led version, including a photo toolkit/comparison before the destination.
- **Video Heavy Flow — Experiment 3**: `19086:9066`. Cadence-led routes with direct destinations.
- **Video Heavy Flow — Experiment 4**: `19086:10277`. Audience-led routes with toolkit placement explored on the photo route.
- **✅ 1st Iteration**: inspected as a complete board group, including the earlier offer/photo/toolkit/editor route, variation annotations and continuation endpoints.
- **⏭️ Next Iteration**: group `17908:3582`, inspected with gift/offer variations, context questions, toolkit/editor sequence and first-landing concepts.
- Toolkit `19060:7335` and standalone `19086:11397` were inspected at readable zoom. Both retain **{name of tool}**, **Name here**, and empty red before/after areas. They were not silently turned into a fabricated finished toolkit.

### Earlier first-AI-creation exploration

Original approved assets remain under `dist/assets/work-originals/approved/`:

- Offer `18259:4479`: `onboarding-offer.png`.
- Photo entry/filter sheet `18259:4732`: `onboarding-filters.png`.
- Prepared editor continuation `18038:8017`: `onboarding-edit.png`.
- Star artwork `19361:6484` is preserved in the earlier gallery renderer but not needed by this broader new preview.

The new public selector treats this as an earlier alternative to intent-led onboarding. It does not connect the later Create landing to an earlier offer and imply that sequence was an original product flow.

## Interactive coverage

12 original screen states in total:

1. Shared three-way intent.
2. Video content choices, including multi-select, deselect and disabled Next until a choice exists.
3. Photo editing categories.
4. AI content categories.
5. Cadence question.
6. Audience question.
7–9. Separate Videos, Photos and AI Playground destinations.
10–12. Earlier offer, photo entry and prepared editor continuation.

Three routes × two context variants reach the corresponding destination. Back, skip, restart, separate exploration selection and four-step navigation are supported. Source single-choice screens without a Next action advance after a short selection response. The video screen retains its explicit Next action. The route chips record the branch and choices rather than showing a generic path.

The final screens have focused interaction regions for inspecting the rationale of their tools, content collections and inputs. Those regions reveal design decisions; they do not impersonate an entire live editor, AI-generation service or media library. Mobile inspection actions focus and scroll the explanation into view. Main and iteration tab groups support arrow keys, Home/End and retained focus after tab replacement.

The authored adapter connects original board states according to the visible branch map. It is not an export of source application code. Native Figma Present opened a 52-frame view at `18038:5713` (a stars/art state); no modern end-to-end connected application prototype was verified. No source connection beyond the inspected diagram is claimed as production behavior.

## Motion

`gallery.html` / `gallery.js` supplies the hero and full-case grid preview. It now covers all three branches over a 44-second loop with focused original UI details, selection feedback, tap cues and transitions. Resting crops keep complete controls in view. Original screens remain fully opaque rather than fading into an illegible dark state.

It accepts only the same-origin parent `{type:'portfolio-motion',time:number,playing:boolean}` contract. Its own cycle wraps the supplied clock at 44 seconds. Pausing holds that frame; it does not reset the sequence. A meaningful frame exists at time 0 and at reduced-motion time 5.5. Rendering is capped near 30fps and skips repeated paused frames. The case's own hero controller pauses for reduced motion, offscreen content and a hidden document.

The interactive prototype announces readiness immediately, then every 500ms while embedded until the first validated parent command. This avoids losing a first selection when parent JavaScript loads after the iframe. No arbitrary readiness timeout is used.

## Verification performed

- JavaScript syntax checks: `case.js`, `prototype.js`, `gallery.js`.
- Desktop browser: original three-way screen and native typography; video tile pixel alignment; multi-select and complete deselection disabling Next; Tutorials → cadence → Project-based → Videos landing.
- Photo → Product Shots → daily cadence → Photos landing.
- AI → Tutorials → audience → business → AI Playground landing.
- Restart and step navigation, with repeated keyboard arrows retaining focus on Content and Context.
- Separate early journey: offer → photo entry → prepared editor continuation.
- Mobile 390×844: no horizontal overflow (`scrollWidth=390`); source phone fit; photo choices; audience choice; inspecting tools focuses the correct heading and scrolls it visibly into view.
- Preview clock harness: direct original Video, Photo and 45.5s loop states; Play advances; Pause holds visually identical frames across subsequent captures. No browser errors observed.
- Temporary preview harness is removed before handoff.

## Exact remaining source gaps

- The inspected source audience screen duplicates **My followers** on two tiles. The artwork is preserved; no invented audience label is substituted. The second duplicate has a disambiguated accessible label only.
- The source toolkit/comparison and some filter labels remain unfinished. Their sequencing rationale is described, but no invented finished tools or generated examples are presented.
- The earlier Pick a photo path uses the prepared original result as a case walkthrough; no original completed photo picker, actual input-to-result generation, or full editing runtime has been recovered.
- Source offer/gift artwork is visible in the inspected board, but a verified original playable gift animation was not recovered. It is not claimed as reproduced in this revision.
- No research outcome, uplift, winning experiment or shipment statistic is invented. Public evaluation copy describes the design questions, not unsupported completed testing results.
- Micaela's review remains required before production; only the root agent handles preview deployment and integration.
