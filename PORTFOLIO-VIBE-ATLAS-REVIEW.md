# Portfolio review through Vibe Atlas

Reviewed 7 December 2026. Review target: [audit baseline](https://e89dd150.portfolio-2026-62m.pages.dev/), at 1280 × 720 and 390 × 844. The approved implementation is tracked below. Production remains unchanged; the updated build is for review.

## Overall direction

The home has an identity worth keeping. The cream printer, printed navigation, pixel heart, portrait and neutral surroundings belong together. The six-case structure is much clearer than a collection of disconnected interactions.

The largest remaining gap is between the depth of the work and how quickly the portfolio communicates it. Several previews reveal very little; long case pages repeat the same visual and verbal structure; evidence of research, ownership and delivery is uneven. More glass or more animations alone will not resolve that.

Aim for a playful entrance, an immediately understandable work collection, and case studies where someone can see a decision change the experience. Preserve the actual product UI, typography, assets and behaviour inside each demonstration.

## Review completed

- [x] Read the Vibe Atlas skill and catalogue operating model.
- [x] Open the authenticated live Atlas. The account's shortlist showed 0 saved and 0 approved entries; the references below are proposals, not previously approved selections. No curation was changed.
- [x] Inspect the original Arc UI Tabs demonstration and change its selected state.
- [x] Play the original Phation Work card hover recording and verify advancing frames.
- [x] Inspect Arc Image compare's original capture, then the creator's live component; keyboard End moved its divider to 100.
- [x] Review home, printed Work, About, Speaking, a talk-card flip and Thoughts.
- [x] Review both Work views, the three-column grid and an interaction-card flip.
- [x] Review all six primary case-study pages and their content structure.
- [x] Sample decision changes in Agents, Marketing, Voice, Activation and Shared Albums; load Carbon's embedded prototype.
- [x] Review mobile home, printed Work, Work controls, Carbon's laptop and Shared Albums' decision/prototype layout.
- [x] Inspect relevant source, case metadata and documented source gaps.

This was a design/content review with sampled interactions, not an exhaustive device, performance or accessibility certification. Original Figma files were not freshly compared pixel by pixel in this pass. Source-fidelity gaps below are identified from the project's source records, separately from observed visual findings.

## Keep

- Cream printer and print-before-navigation behaviour on home.
- Pixel heart, red interaction accent and dithered portrait.
- Off-white/light-grey portfolio shell, with colour coming from the actual projects.
- Six main cases, three desktop columns, Case studies / Interactions switch and topic filters.
- Original UI previews on both views; short flip details for interactions and full pages for the cases.
- Real talk photography and the black-and-white Thoughts artwork.
- Carbon's laptop frame: the desktop screen fit is now substantially better.
- Existing reduced-motion handling, offscreen motion controls and remembered Work view/scroll position.

## Priority 1 — make the work legible and convincing

| ID | Proposed change | Finding / reason | Completion check |
| --- | --- | --- | --- |
| P1-01 | Recut the six main case previews as distinct, short sequences with an immediately useful opening frame. | The Agents preview spends valuable space on a small handoff badge in a large dark field. Activation's full-case cycle is 44 seconds. A visitor should not need a full walkthrough to understand a card. | In roughly 6–10 seconds each preview establishes an action, the system response and a meaningful result. First and last frames are useful; loops do not pass through empty cards. |
| P1-02 | Replace the printed Work image with a readable close-up or small composition of real UI details. | Desktop and mobile show a tiny dark full-screen capture. On mobile, “Work gallery” and “Open” crowd together. | The print gives a recognisable glimpse of the work at its actual small size; label and action have breathing room. Keep print → click → full page. |
| P1-03 | Add a compact evidence summary near the top of each case. | Role/focus is present, but project timing, precise ownership, collaborators, release scope and demonstrated outcome are uneven. “Product design · Interaction · Prototyping · Code” is too broad on its own. | A quick scan answers what problem mattered, what Micaela owned, what changed, and what evidence supports it. Use verified facts or qualitative findings; do not invent uplift. |
| P1-04 | Reduce repeated narrative and vary the case-study composition around the actual decisions. | Most cases repeat a large black/grey two-line heading, principle statement, paragraph, tabs and framed player. Phrases about trust, visibility and control recur without always adding new evidence. | Every section contributes a distinct constraint, choice, rejected alternative, observation or result. Remove sections that only restate the principle. |
| P1-05 | Keep the chosen decision, affected UI and a short explanation in the same viewing area. | Agents' handoff rationale sits below a tall embedded application. On mobile Shared Albums, the selected control and full phone push the explanation out of view. | Selecting a decision makes the relevant UI change and its reason apparent together. Keep longer reasoning available on demand; avoid automatic scrolling that fights interaction. |
| P1-06 | Finish the remaining original-asset gaps before describing the demonstrations as complete. | Activation source records still lack the verified original gift animation and completed toolkit assets. Shared Albums records still lack distinct results for every filter and the matching Animate Me video. | Use the correct original material for each state. If a state cannot be recovered, omit that branch or bound the demo accurately; do not reuse an unrelated result or invent finished source UI. |

## What each full case should become

| Case | Strongest material already present | Highest-value improvement |
| --- | --- | --- |
| **Picsart AI Agents** | Handoff context, scheduling boundaries, recovery, message queue, reactions and real AR footage. | Open with a short connected story of a creative intention crossing specialists. Let an interactive system map jump into the relevant decision. Lead with the three strongest choices; place smaller interactions underneath. Bring forward ownership, constraints, what shipped and research evidence. A small handoff badge cannot represent the whole system. |
| **Picsart × Google Ads AI Marketing Studio** | The clearest research evidence: 19 completed sessions, preference for guidance despite longer completion time, and a working dark campaign popup. | Let readers compare the one-page and guided approaches using the actual study designs. Connect each observed confusion to the exact subsequent change: generation credits versus ad spend, asset selection, recovery and review. Preserve the study's methodological context, but move the detailed method below the central finding. |
| **Picsart × OpenAI Voice Mode** | Readable states, transcript, mute and a return to typing. | Develop the interaction study into a full product case using original evidence for turn-taking, interruption, latency, permission/connection failure and recovery where available. Distinguish muting microphone input from interrupting the agent's output: the current “Let people interrupt” section mainly describes mute. Show the engineering constraints and why this state model was chosen. |
| **Picsart Activation** | Three intent branches, cadence/audience alternatives and separate destinations, now using high-resolution original screens. | Make the branch structure visible at a glance. Compare one design question at a time: cadence versus audience, immediate creation versus another question, toolkit explanation versus direct destination. Separate explored variants from the selected or shipped route using verified history. Keep earlier First AI creation visibly distinct from later intent-led onboarding. Recover the missing original motion; shorten the gallery preview. |
| **Carbon Instincts** | Field-level correction, dataset matching, allocation choices, material relationships, original embedded prototype. | Make the AI expertise tangible: an anonymised example of missing data or uncertainty, the design response, and what testing changed. The capability/bias work currently appears late in prose. Inspect original finished frames to reduce placeholder-heavy moments in the preview without silently rewriting the product. On mobile, lead with readable focused decisions; retain the full laptop as an optional larger exploration. |
| **Shared Albums** | Cupid, real contribution/edit/comment flows, recipient motivation, platform constraints and concrete code contributions. | Make “for someone” versus “with someone” a visual comparison of the original invitation/reveal journeys, rather than mostly changing text. Finish the distinct AI outputs. Show the original versus revised comments interaction and save-to-new-item behaviour as direct evidence of design shipped in code. Keep Cupid expressive at arrival and quiet in the working album. |

## Priority 2 — a more deliberate portfolio shell

| ID | Area | Proposed change and rationale |
| --- | --- | --- |
| P2-01 | Glass and hierarchy | Keep pronounced glass for navigation, active controls and a few floating objects. Use calmer solid reading surfaces for long explanations. Currently borders, highlights, shadows and translucent panels are applied so broadly that interactive controls and passive content can feel equally important. Keep the neutral palette and product colours. |
| P2-02 | Typography | Reduce the constant large black-line/grey-line heading treatment. Use a consistent hierarchy of project title, chapter heading, decision title and supporting text; strengthen grey text where it becomes too faint. Card tags are only 10px in the source and weak at real viewing size. |
| P2-03 | Work hierarchy | Keep three columns. Give each main card a distinctive real-UI composition and a concise outcome/problem summary. Make the full-case link and interaction-flip affordances visibly different while retaining the current arrow/plus logic. Do not add another “explore a flow” step. |
| P2-04 | Topics | Keep Conversational UX on Agents and Carbon. Add result counts to the selected filter, an obvious reset when filtered, and an edge cue for horizontally hidden topics on mobile. Consider the shorter label “Agentic UX” only if it remains clear; avoid adding many more taxonomy terms. |
| P2-05 | Navigation | Use consistent back-link wording and direction across cases. Current variants include “Work gallery,” “All work,” “Back to all work” and different arrow placements. Standardise the chapter behaviour too: the shared progress treatment currently targets the generic chapter-nav label, while Agents uses its own label. Preserve return-to-filter/scroll. |
| P2-06 | Mobile prototypes | Carbon's 1512px desktop UI is fitted into an approximately 310px display inside the laptop: readable as an overview, difficult to operate. Offer a focused decision view plus expanded exploration. Keep original product layouts; do not stretch or redesign the desktop application to make it fit a phone. |
| P2-07 | About | Keep the portrait and personal details. Replace the longer repeated AI-engineer/PM positioning paragraph with one concise account of how Micaela works. Add one concrete, verified example of design → code → review → shipment. Do not restore the removed MSc line or location. |
| P2-08 | Speaking | Preserve the strong event photos. Use consistent event/date/format metadata, feature a small number of talks, and connect the Human + AI recording to its event card rather than presenting it as unrelated duplicate content. Allow a visitor to choose the recording without first reading a flip story. |
| P2-09 | Thoughts | The article and pixel artwork belong visually. The two philosophical statements feel less developed than the real article. Turn them into short original notes with concrete observations from the work, or reduce their prominence until there is more substance. Do not add generic filler essays. |
| P2-10 | End of a case | Add one relevant next-case card with an actual UI preview, followed by the LinkedIn contact. Most endings currently return to the grid; a deliberate next step can connect related expertise without making people restart their search. |

## Priority 3 — polish, accessibility and release preparation

- [x] **Meaningful loading frames.** Newly opened Work views briefly showed empty dark/white preview areas before content loaded. Add a correctly cropped original poster beneath each player and remove it only when the first frame is ready. Home's printer also appeared after an initially empty area on a fresh mobile navigation. Measure cold loads before choosing preloading or asset changes; no performance score was measured in this review.
- [x] **Preview loading strategy.** Work currently inserts native iframe sources eagerly; pausing offscreen playback does not necessarily prevent their initial downloads. Mount/load players near the viewport while keeping their still previews visible. Retain responsive image detail instead of solving this with visibly poor resolution.
- [x] **Touch targets.** Mobile “Say hello” measured 33px tall; topic filters measured 31px. Give these a more comfortable touch area, aiming around 44px without visually bloating the controls.
- [x] **Accessible names.** Shared Albums exposes generic labels such as `reaction-button`, `suggestions-0`, `Touch area` and unnamed buttons/tabs. Marketing exposes very large nested button names around its popup. Audit the embedded controls as well as the portfolio shell. Home's heading includes the heart button's “Print a little about Micaela” label in its accessible heading text; keep the sentence readable independently.
- [x] **Contrast and selection.** Check text and control boundaries against the actual composited glass backgrounds, including inactive tags, grey heading lines and selected states. Do not rely solely on the shadow or hover highlight to communicate selection.
- [x] **Motion cleanup.** Keep loops, reduced-motion support, offscreen pausing and a stable readable frame. Do not restore the removed Work-wide Pause motion button. Eliminate blank loop resets; make manual exploration take priority over autoplay. Consolidate duplicate card hover movement: the base Work CSS uses `transform: translateY(-4px)` and liquid CSS adds `translate: 0 -4px` to the same link.
- [x] **Share and search metadata before release.** Five of the six main case HTML files contain `noindex`; Agents does not. The inspected case files lack individual canonical and Open Graph metadata, and the build has no `robots.txt` or `sitemap.xml`. Keep review deployments non-indexed, but deliberately configure production indexing and per-case social previews for the approved release.
- [x] **Clear public copy.** A targeted source scan found none of the previously criticised checkpoint/fixture/camera-disclaimer phrases in the main case HTML. Keep internal QA and source notes in repository documents. Keep useful research methodology and core rationale; remove the separate trade-off disclosures as requested in the latest review.

## Atlas references to use selectively

No references were saved or approved during this review. These are a small proposed set for the portfolio's presentation layer; they are not replacements for the original Picsart or Carbon interfaces.

| Reference | Proposed role | What was inspected | Reuse boundary |
| --- | --- | --- | --- |
| [OR-arc-ui-tabs — Arc UI Tabs](https://vibe-coding-design-atlas.picsart-3262.chatgpt.site/#OR-arc-ui-tabs) · [creator](https://uiarc.dev/components/tabs) | A consistent, readable selected-state treatment for Work modes and case decision selectors. | Unchanged runnable original; switched Overview → Activity. | The archive records MIT component source at `8302b52ed9dc79ae7ca699b158a98dfdf09656f7`. Use as a coherent reference, not a reason to import a new framework into this buildless site. |
| [PH-work-card-hover — Phation Work card hover](https://vibe-coding-design-atlas.picsart-3262.chatgpt.site/#PH-work-card-hover) · [creator](https://phation.app/m/work-card-hover) | A clearer moment of invitation on a case card: coordinated image, title and entry affordance. | Played the original recording and observed distinct frames; inspected its published motion values. | Original recording is visual evidence; full component source is Pro. Motion values are separately MIT. My recommendation is a restrained adaptation without a repeated marquee over the UI, not an exact reproduction of the entire treatment. |
| [OR-arc-ui-image-compare — Arc Image compare](https://vibe-coding-design-atlas.picsart-3262.chatgpt.site/#OR-arc-ui-image-compare) · [creator](https://uiarc.dev/components/image-compare) | Original-to-revised UI comparisons and before/after edit results where the same crop is meaningful. | Atlas still capture; creator's live slider and keyboard End → 100. | Atlas's runnable fixture lacks its original example photos. Use Micaela's verified original assets for a portfolio adaptation; do not call that adaptation the unchanged source demo. For branches or different layouts, use side-by-side states or a selector instead of forcing a slider. |

The governing lesson from the Atlas is to choose a useful interaction with a clear role. The portfolio does not need every expressive effect in the collection. Avoid cursor trails over reading content, morphing paragraph text, another AI-chat landing page, or glass applied inside source product screens.

## Suggested delivery order

1. **One complete example:** improve the Agents main-card preview, tighten its opening evidence summary, and pair one handoff decision with its UI and rationale. Review this as the standard for the other pages.
2. **Complete the evidence:** close original-asset gaps; add verified contribution/outcome details; build the Marketing comparison and Shared Albums code-change comparison.
3. **Apply the presentation system:** calmer reading surfaces, consistent navigation, purposeful glass, mobile prototype framing and better tags.
4. **Finish the rest of the portfolio:** printed Work preview, About, Speaking and Thoughts refinements.
5. **Release checks:** loading frames, accessibility, motion, route/state preservation and production-specific metadata. Publish only after the updated preview is reviewed.

## Implementation checklist

- [x] All audit changes authorized by Micaela; separate full-case and interaction covers implemented.
- [x] P1-01–05 implemented: new covers, printed Work composition, evidence summaries, tighter narrative, decision/player pairing.
- [x] P1-06 bounded to verified source: unsupported states omitted.
- [ ] Recover original Activation gift/completed-toolkit motion, extra distinct Albums AI results/Animate Me and original Marketing A/B screen exports.
- [x] Each of the six cases has its own evidence-led story and opening preview.
- [x] P2 improvements applied: hierarchy, tags/counts/reset, consistent back links, mobile Carbon expansion, concise About, talk recordings, quieter Thoughts, next-case cards.
- [x] P3 implementation and targeted local checks complete; final review deployment checked below.
- [ ] User review of the new preview.
- [ ] Approved production publication.

The implementation status below supersedes the proposed delivery order. Source-dependent omissions are explicit; they are not filled with invented product screens.

### Review steering

- [x] Remove the selected-control underline throughout the portfolio shell; retain the glass selected surface and stronger weight (7 December 2026).

## Integrated implementation — 7 December 2026

- [x] Original company/product marks on all six case cards and case headers; provenance in `source-previews/card-covers/BRANDS.md`.
- [x] Reviewed the earlier 16-film export in Claude’s “AI agents UI feature video” chat; removed blank openings, unsupported dialogue, the light campaign treatment and long full-flow gallery previews.
- [x] Supplied six distinct full-case loops and sixteen focused interaction loops, with decoded-frame poster transitions and lazy loading.
- [x] Original Cupid Lottie and real AR demo footage included; high-resolution native Marketing and Albums captures used.
- [x] Removed all separate trade-off disclosures across seven case pages, including tab-generated copy; 52 affected tabs exercised successfully.
- [x] Removed selected-control underlines; retained the selected glass surface, weight and accessible state.
- [x] Reduced-motion restoration, flip/read pause, visibility and disposal regression check passed.
- [x] Updated Cloudflare preview deployed and checked: https://cd7dfc90.portfolio-2026-62m.pages.dev/ (review only).

Detailed case evidence and source boundaries: `CASE-EVIDENCE-UPGRADE-CHECKLIST.md`, `RESEARCH-CASES-UPGRADE-CHECKLIST.md`, `PORTFOLIO-SHELL-UPGRADE-CHECKLIST.md`.

Final browser check: all six case cards present; visible covers decode and loop, deferred covers stay unloaded until near the viewport; no broken images. Deployed Agents scheduling “See the receipt” updates with core rationale, zero trade-off disclosures and no selected-state underline. Preview robots remain noindex/nofollow.

### QA observation to retain

The browser tool reported an anonymous MutationObserver error during remote navigation, without a source URL or stack. A focused review of shared UI and native scheduling/handoff observers found guarded DOM targets, with no attributable null-target defect or reproduced broken interaction. No speculative source patch was made; attribution remains unresolved.
