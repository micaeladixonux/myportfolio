# Portfolio case-study workshop

Started 7 December 2026. Working draft for discussion with Micaela. The first Carbon Instincts case-study preview is now built; production remains unchanged.

## First version — Carbon Instincts

Micaela selected Carbon Instincts as the first case study. Preview: https://f458bad5.portfolio-2026-62m.pages.dev/work/carbon-instincts/

The revised Carbon page uses source-matched animated HTML/SVG details for search, correction, allocation and material relationships, with the original hosted Figma prototype inside a PNG laptop frame. Full-image inspection, outbound Figma links and helper banners have been removed. Carbon gallery cards reuse the new animated components. Aura → Reeva handoff and Voice now also have standalone interactive first versions using their original source components. The portfolio shell is off-white/light grey. See the three implementation checklists and `PORTFOLIO-REFINEMENT-CHECKLIST.md` for verification and remaining work.

## What we are making

Give each work a proper, directly addressable case-study page. The page should explain the decisions through the original interface, with interactive demonstrations where they make a decision easier to understand. Preserve the motion-card gallery and tap-to-flip behaviour. Proposed navigation: motion front → flip for short context → a distinct link to the full case study. Returning should restore the gallery position and playback state.

Proposed structure after reviewing the new board: project stories provide the context, with directly linkable decision chapters for substantial interactions. A gallery card can enter at its own decision rather than the top of a long general case study. Whether those chapters become separate pages remains an editorial choice with Micaela; the current inventory is not a final selection.

## Findings from source and live inspection

1. The portfolio's handoff is an older Aura → Saga adaptation. `source-previews/handoff/tile.tsx` cycles four fixed story stages and uses no-op callbacks. It cannot demonstrate the newer interaction or the visitor's choices.
2. The newer source is outside this checkout at `/Users/micaeladixon/Documents/AI Agents/agents-collaboration-current-ui`. Its README identifies a later Aura → Reeva flow, and the release manifest in `/Users/micaeladixon/Documents/AI Agents/deployments/picsart-agents-handoff` is dated 1 December 2026. Micaela confirmed on 7 December that this is the handoff she wants included.
3. The published source at https://picsart-agents-handoff.vercel.app/ was inspected on 7 December. “Turn this into a reel” explains Reeva's specialism, transfers the brief and approved visual in the existing thread, shows the completed handoff badge, and produces an acknowledgement and storyboard. “View shared context” exposes the brief, approved version, original request and Bring Aura back control. The UI explicitly identifies this as a simulated research prototype.
4. The current gallery has 17 cards: 13 raster/canvas motion compositions and four embedded presentations. `work-motion.js` draws into a common 520×360 design coordinate system; desktop previews use a 1.45 aspect ratio, mobile 1.28. Additional vertical area can become padding instead of a deliberately reframed composition.
5. Resolution varies by source. Reactions use high-resolution layers (`answer.png` 1792×312; quickbar 1392×240), so their presentation problems cannot be solved merely by exporting more pixels. Matching uses 1280×720 full-page screenshots, scheduling uses a 572×670 JPG, and Carbon uses crops from composite screenshots. These can be enlarged beyond the pixels available in the selected detail.
6. Example: the matching opener selects a 399 px-wide area and draws it at 456 design pixels. At a 520 CSS-pixel card and 2× display density, that requires 912 output pixels from 399 source pixels. A sharper canvas does not restore the missing detail.
7. Several card loops contain text-heavy moments, fading/empty moments or unrelated interface pieces at inconsistent scales. The live first row showed the old handoff as a text excerpt and voice as controls with a large amount of space. The opening still, visual focus and pacing need to be chosen deliberately.
8. Card backs currently contain a problem and a decision. The source does not yet provide case-study routes, decision comparisons, contribution narratives or verified outcomes for each card.

## New source material reviewed on 7 December

### Existing written case studies — primary narrative source

Micaela reiterated that [the existing Framer portfolio](https://micaeladixon.framer.website/) must inform the new pages. Read the existing case before asking her to reconstruct its background, contribution or decisions. Use the published account for narrative, Figma for exact screens and iterations, and repositories/prototypes for actual interactive behaviour. Resolve material discrepancies rather than silently merging them.

| Existing case | Narrative already available | How it informs the new portfolio |
| --- | --- | --- |
| [Carbon Instincts](https://micaeladixon.framer.website/projects/carboninstincts) | Senior AI Product Designer; trust in dataset discovery and allocation; capability and bias mapping with AI engineers; listening/thinking/searching/responding states; clarification and manual fallback; reasoning trails, confidence and editability; correction loops; rapid prototyping and design handoff | Primary written basis for the Carbon story. Its stated learning—that exposing reasoning and uncertainty mattered more than false certainty—already gives the proposed decision narrative an anchor. Pair each claim with its original UI and distinguish designed behaviour from measured outcomes. |
| [The Range](https://micaeladixon.framer.website/projects/therange) | Product Designer on the Kitchens project; research/discovery/strategy, accessibility, messaging, navigation, forms, kitchen planning and development handoff | This written case concerns Kitchens. Do not attach its participants, results or duration to the separate Search & Merch story. Keep as background/source material under the existing instruction to remove the kitchen card. |
| [InnerDrive](https://micaeladixon.framer.website/projects/innerdrive) | Teacher CPD Academy; subscription renewal and content findability; interviews, usability testing, card sorting, accessibility, navigation and content structure; reported outcomes and iterative testing | Provides context for the CPD/Spotlight material seen on Page 2 of the Figma file. This association is based on matching subject matter and layer names; exact screen mapping still needs checking. Candidate supporting project, not automatically added to the gallery. |
| [UPDay](https://micaeladixon.framer.website/projects/upday) | Listed on the existing portfolio homepage | Retain the source pointer; excluded from the new selection per Micaela's earlier instruction. Its case body was not reviewed in this pass. |

#### Reconciliation notes before final public copy

- Carbon's published case lists **6 months** and delivery of an MVP in that period; the board lists **8 months** and founding-designer scope. This may reflect MVP versus total engagement. Confirm the distinction before choosing a duration/title.
- Carbon reports **70% faster allocation tasks** and a **9-to-4 workflow reduction**. The board's monthly process-time/beta-customer claims describe other measures; do not combine them into one improvement statistic. Preserve attribution and confirm baseline/scope for the final narrative.
- Carbon already explains Micaela's contribution and major lessons. Follow-up questions should target unresolved details or personal emphasis, not ask her to repeat the entire case.
- Range's published header lists **4 months**, while its research section describes **seven months** and over 60 participants. Its results section describes deployment in progress and future post-launch measurement. That is the historical published account, not a current release-status verification.
- InnerDrive lists task-time improvements of **37%** in its impact summary and **35%** for an A/B test. These may represent different samples/measures; do not silently pick one or present them as the same result. Its renewal and satisfaction claims likewise need their measurement context if reused.
- Carbon's page exposes several original image assets, including a 3917×2606 image and multiple images about 1280 px wide. These are further source candidates, not proof that every UI crop will be sharp at the intended display size.

#### Carbon narrative revised from the existing written case

Working focus: **Helping people judge and correct AI recommendations in carbon accounting.**

The existing account supports this sequence: an opaque, slow dataset-discovery problem → map capabilities and bias → clarify the person's intent → expose search/progress → show match reasoning and confidence → allow edits and manual fallback → use corrections as feedback. The interactive page should make these decisions inspectable using verified original states, while the broader material/allocation architecture provides context. Inspect which UI versions contain each behaviour before writing a definitive chronology.

### Picsart x Micaela board

Source: [Picsart x Micaela](https://www.figma.com/board/6PuDGSXbRTgriQv5efHXi5/Picsart-x-Micaela?node-id=0-1).

The board contains developed Carbon Instincts and Range Search & Merch presentations, including research, strategy, designs and embedded prototypes. Its lower Picsart workshop section contains a problem/ideation framework with visible placeholder priorities, solution text and flow boxes. That section alone is not evidence for the newer agent implementation; use the confirmed agent repository and prototype for that.

**Carbon Instincts / Sequent Plus** is the strongest complete narrative found in this source review:

- The presentation identifies founding-designer, end-to-end product-design work across AI and sustainability.
- It documents manual carbon-accounting work, data complexity and trust/explainability concerns.
- Discovery includes competitor work, stakeholder/user input and workshops; strategy includes journey mapping and AI-bias mapping.
- Explicit tradeoffs include AI transparency versus speed, simplicity versus completeness, geographic coverage and target persona.
- Original designs include material creation, dataset association, AI assistance, calculation context and data quality.
- The board includes outcome claims about beta customers and time savings. Their definitions, measurement method and release status need confirmation before publishing them as results.

**The Range — Search & Merch** has a strong specific before-and-after story:

- Scope includes product listing, filters/sort and header/mega-menu navigation.
- Before-state notes identify SEO content taking priority over products, overwhelming filters, and a weak relationship between filter controls and results.
- After-state notes describe expandable SEO content, category shortcuts, a connected filter bar and clearer navigation priorities.
- The board includes discovery, requirements, validation, handoff, UX review and launch/testing material. Measurement targets on slides are not proof of achieved uplift.
- The embedded original mobile prototype loaded, and opening the hamburger produced its navigation drawer. Other branches have not been comprehensively tested.

### Micaela real projects design file

Source: [Micaela real projects](https://www.figma.com/design/ItyYw9PxSYH55lkymt72ZC/Micaela-real-projects?node-id=0-1).

- Page 1 exposes original header/footer, desktop navigation, mobile menu and kitchen-related components/screens, alongside Voice AI / Trust in AI material.
- Page 2 contains education/CPD, course-topic and Spotlight work. It should not be presented as Range work.
- This is a mixed source library, not a ready-made portfolio selection. Micaela's earlier removal of the kitchen card still applies.
- Search & Merch's board-linked prototype is currently the clearest directly verified source for that case. The relationship between its file and the relevant native frames in this broader file still needs mapping.
- The file is large; this pass inspected representative canvas areas and top-level layers, not every nested frame or screen.

### Verified original prototype entry points

| Work | Source | Observed in this review |
| --- | --- | --- |
| Carbon Instincts | [Original prototype](https://www.figma.com/proto/Oqhtv3JXMJWXNGG6VFNbqr/Designs?page-id=1029%3A6269&node-id=1959%3A33357&starting-point-node-id=1959%3A33357) | Materials library → Add New → two-stage material/dataset drawer → Create Material → Searching state. Later result states still need inspection. |
| Range Search & Merch | [Original prototype](https://www.figma.com/proto/E02FSxLwKVKhcLc0OlM8zC/Search-%26-Merch-(Copy)?page-id=2258%3A6222&node-id=2258%3A8993&starting-point-node-id=2258%3A8993) | Original mobile storefront and opened navigation drawer. Full filter/results flow still needs inspection. |
| Aura → Reeva | [Current research prototype](https://picsart-agents-handoff.vercel.app/) | Specialist explanation, transfer status, shared context, Reeva acknowledgement and storyboard; source confirmed by Micaela. |

## Editorial shortlist to discuss

These are proposed stories and treatments, not public copy or approved replacements.

| Priority | Working story | Decisions that make it substantial | Cover treatment |
| --- | --- | --- | --- |
| Flagship narrative | **Carbon Instincts: making AI-assisted carbon accounting inspectable** | Dataset fit; explanation versus speed; data-quality signals; manual correction; scope of automation | Original light UI: close-up of material details → dataset association/search → a verified match/explanation state. Confirm the last state before animating it. |
| First agent interaction | **Passing the work on without starting over** | Why Reeva; context continuity; ownership; transfer status; recovery and returning Aura | Real current components: specialist explanation → handoff badge → compact shared-context receipt. Retain the native product theme. |
| One focused Range story | **Helping people narrow the search** | Category shortcuts; filter/results connection; product priority versus SEO; mobile navigation | Original brand colours and UI. A readable filter choice followed by its actual results, once that prototype branch is verified; before/after inspection belongs on the full page. |

A project page can supply the common problem, role and constraints once, then let visitors inspect each meaningful decision. For example, Carbon's search, suggestions, material relationships and allocation cards can link to their own chapters without repeating the same introduction five times. Agent handoff, voice, scheduling, reactions and matching should retain distinct demonstrations and decision narratives.

### First story draft: Carbon Instincts

Working premise: **Make the recommendation useful, and make its basis inspectable.** This is an editorial proposal drawn from the board's transparency/speed tradeoff, not a quote from research.

1. **Start at the decision:** show the actual material-to-dataset interaction at readable scale.
2. **Explain the stakes:** the person needs an appropriate dataset, with enough context to judge it; the board documents complexity and trust concerns.
3. **Unpack the choice:** compare an immediate answer with the information needed to understand or question it, using genuine iterations where available.
4. **Let visitors inspect it:** a step-through of the original searching, recommendation, explanation and correction states. Only include states verified in the source.
5. **Connect to the wider product:** show how material, supplier, process and calculation records relate, using actual screens.
6. **Show delivery and evidence:** identify Micaela's contribution, implementation scope and verified outcomes separately from targets or prototype feedback.

The existing Framer case supplies the role, major actions and stated lessons. Remaining evidence needs are narrower: which UI revision is final; contribution boundaries where ambiguous; research evidence supporting the key choice; which parts shipped; and definitions/baselines for the reported outcomes. Reconcile the written case and board before requesting missing information from Micaela.

## Thumbnail direction to review

- One recognisable decision per cover: readable original UI, one focal point, a short coherent sequence and a meaningful resting frame.
- Use original DOM/SVG/components for interaction details where source exists. Isolate them with local sample state, not product accounts or live generation services.
- Where only original Figma/image sources exist, obtain an appropriately sized export of the actual component. Do not redraw a similar-looking interface or upscale a small crop and call it sharp.
- Design desktop and mobile framing separately. The crop, type size and focal point should work at the actual card dimensions.
- Preserve each product's original light/dark theme and colours. Agent portraits appear only when identity is part of the decision.
- Keep motion visible and purposeful: initial state → user action → system response → hold. Avoid a black/empty frame at loop boundaries.
- Preserve pause-on-flip, offscreen suspension, reduced-motion stills and keyboard interaction.
- Review each thumbnail alongside its source before replacing the current card.

## Work inventory and proposed decision focus

These are investigation prompts, not claims about unverified research or impact.

| Current card | What the full page could let someone inspect | Thumbnail work |
| --- | --- | --- |
| Handoff | Why this specialist; continuity; context receipt; ownership; pause/resume and recovery | Replace older Saga loop with confirmed latest Reeva source |
| Voice | Switching modality without losing the task; listening/thinking/speaking/mute; captions and interruption | Original control states and caption at a deliberate, readable scale; investigate newer voice selection separately |
| Carbon search | How reasoning and search progress are exposed; why manual search remains available | Original reasoning/result component, better source than a small composite crop |
| Scheduling | Suggestion → review; recurrence and timezone; credit cap; editing or cancelling later | Use the original scheduling controls rather than magnifying the small JPG |
| Reactions | Feedback attached to a message; discoverability; selected state; acknowledgement | Preserve existing sharp layers, improve framing and opening state |
| AR / Sage | Product recommendation → room entry → floor placement → repositioning and return | Show the actual placement transition; distinguish illustrative room from camera-captured AR |
| Campaign creation | Concept selection; editable headlines; placement constraints; preserving creative context | Original components and existing concept videos, composed around one choice |
| Carbon editable AI suggestions | Inspect, edit, regenerate, feedback and manual input | Get a sharp original field component/export |
| Agent matching | Starting from the person's task; communicating fit; carrying the brief into chat | Use original matching UI instead of a stretched 399 px screenshot region |
| Queue | Current work versus pending instructions; edit/remove; order and acknowledgement | Existing original composer layers; focus the sequence on one queued change |
| Shared Albums | Contribution ownership; generating state; edited result; contextual feedback | Original approved screens; keep transitions faithful to actual states |
| Carbon suggested rules | Reuse versus review; visible rule scope; exceptions and overrides | Original suggestion and allocation timeline, with one legible decision |
| Agent canvas | Which object is being acted on; intent versus execution; progress and completion | Original object-level presence, avoiding whole-screen screenshot scaling |
| Carbon material | Tracing composition, supplier, product and process relationships | Focused movement between connected records, using original detail panels |
| AI onboarding | Invitation to try; input needed; first result; next step | Original approved offer/input/editor states; reframe zooms for each card size |
| Personalisation / Swipe | Gesture choice; meaning of feedback; next item; handling uncertainty | Original card stack at readable size; deliberate gesture and result |
| Carbon allocation method | Choosing a method; included outputs; inspecting changes before saving | Original controls and saved state at native clarity |

## First case-study candidate: handoff

Working title: **Passing the work on without starting over.**

Working question: **How can another agent take over while the person keeps their context, control and sense of who is responsible?**

Opening demonstration: a close-up of the latest matching/handoff badge, then the shared-context receipt. The full page can open outward to the actual conversation when context is useful.

| Decision to explore | Evidence or behaviour available | Proposed interaction on the case-study page |
| --- | --- | --- |
| Explain the recommendation before changing the agent | Aura names Reeva and explains video specialism before transfer | Step between request, explanation and introduction; annotate the reason for the ordering |
| Distinguish finding, transferring and completion | Matching badge progresses through handoff states | Scrub or step through the original badge states with short adjacent explanations |
| Make continuity inspectable | Brief, approved visual/version and exact request are in shared context | Expand the real receipt and inspect the approved visual |
| Make responsibility visible | Reeva acknowledges context; chat identity changes; Aura's departure is recorded | Compare the relevant moments without losing the original speaker identities |
| Preserve control while work is asynchronous | Source includes pause/continue, run guards and recovery paths | Choose a pause or failure scenario and see exactly what resumes and what stays intact |
| Make leaving reversible | Bring Aura back is available in the expanded receipt | Try the return and explain how participation differs from taking over responsibility |
| Connect interaction design to code | Local reducer and seven tests describe transitions and stale-event protection | A compact state diagram linked to user-visible moments; optional code detail, not a wall of implementation notes |

The “why” in the final narrative needs Micaela's account and any existing research/decision evidence. The table describes behaviour observed in source or the published prototype; it does not establish that every behaviour shipped in the production product.

## Proposed page sequence

1. **The moment:** concise title, user problem and a compelling original UI detail.
2. **The brief:** Micaela's role, constraints, collaborators and the scope of this work.
3. **Try the interaction:** a bounded original prototype with a clear reset and optional scenario choices.
4. **Explore the decisions:** five to seven focused sections, each pairing a question, evidence, choice, tradeoff and inspectable UI state.
5. **How it evolved:** genuine earlier versions and rejected alternatives where evidence exists. Do not fabricate a neat design-process story.
6. **What reached delivery:** distinguish designed, prototyped, implemented, tested and released work. Include verified outcomes and limitations; no invented metrics.
7. **Related decisions:** relevant matching, voice, queue or collaboration work; return to the preserved gallery.

The prose must remain readable without running a demo. Give visitors normal scrolling, keyboard controls, reduced motion, and an optional deeper technical layer. No forced scroll choreography or looping motion behind long text.

## Collaboration checklist

- [x] Inspect the 17 current cards and their rendering approach.
- [x] Compare the existing portfolio handoff with the newer published Reeva source.
- [x] Inspect source dimensions and identify concrete resolution/framing issues.
- [x] Draft the work inventory and the first page's decision structure.
- [x] Confirm that Reeva is the latest handoff Micaela wants included.
- [x] Review the supplied FigJam board and representative original Range file content.
- [x] Locate Carbon and Range original prototypes and inspect their entry interactions.
- [x] Draft a source-backed shortlist and proposed cover sequences.
- [x] Cross-check Carbon, Range and InnerDrive written cases on the existing Framer portfolio.
- [x] Add their narrative, contribution and outcome references; flag scope/duration/metric differences for reconciliation.
- [x] Establish the first preview as a project page with directly linked decision chapters; review this format before applying it elsewhere.
- [x] Select Carbon Instincts as the first story and ground its first draft in the existing case, original screens and prototype.
- [ ] Map exact final frames/components and inspect the remaining prototype branches for the first selected story.
- [ ] Verify outcome claims and distinguish prototype, implementation and released work.
- [ ] Prepare a thumbnail comparison using the confirmed original source.
- [x] Build and deploy the Carbon Instincts preview to establish the format together.
- [ ] Review its narrative, original-UI fidelity, interaction and mobile behaviour.
- [ ] Apply the agreed format to the remaining work, with distinct decisions and sources for each.
- [ ] Publish the reviewed pages and covers; verify routes, return navigation and existing gallery interactions.

## Source notes

- Existing published narrative: https://micaeladixon.framer.website/projects/carboninstincts, https://micaeladixon.framer.website/projects/therange and https://micaeladixon.framer.website/projects/innerdrive (read 7 December 2026). Retain useful content in the new pages; do not make the old portfolio a required destination, since Micaela plans to remove it.
- Current portfolio: `dist/work-gallery.js`, `dist/work-motion.js`, `dist/work-gallery.css`, `source-previews/handoff/tile.tsx` and `source-previews/tile.css`.
- Newer handoff: `/Users/micaeladixon/Documents/AI Agents/agents-collaboration-current-ui/README.md`, `src/collaboration/`, `tests/handoff.test.mjs`; deployment README and release manifest in `deployments/picsart-agents-handoff`.
- Prior context read through the Codex chats **Review agent handoff work** and **Summarize AI Agents work**. The latter points to the local track record and source appendix in `/Users/micaeladixon/Documents/ChatGPT/AI Agents_ Improvements/`.
- The older handoff audit is historical evidence, not proof of today's production status. The track record also spans prototypes and engineering contributions; verify release and outcome claims individually before public use.
