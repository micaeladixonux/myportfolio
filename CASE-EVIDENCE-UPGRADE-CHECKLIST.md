# Agents, Voice and Activation evidence pass

Implemented 7 December 2026 on the review checkout. No deployment or commit by this agent.

## Completed

- [x] Read the portfolio AGENTS.md, Vibe Atlas audit and existing case/source records.
- [x] Add concise project summaries to Agents, Voice and Activation: design responsibility, constraint and concrete work shown. No invented conversion uplift, research results, collaborators or dates.
- [x] Remove duplicated hero metadata and repeated principle banners; replace repetitive two-line chapter slogans with decision-specific headings.
- [x] Preserve the actual product UI, typography and interaction components inside the players.
- [x] Keep explanatory surfaces calmer and selected controls distinct.

### AI Agents

- [x] Turn the system overview into three working links: task → specialist, Aura → Reeva, one request → recurring work.
- [x] Each overview link selects the relevant original decision as it navigates: match, shared context or schedule review.
- [x] Place handoff and scheduling decision selectors/rationale beside their players on desktop, above on mobile.
- [x] Keep the short rationale visible; move extended trade-offs into an accessible details disclosure.
- [x] Use the native source sidebar-close action for a player narrower than 950px. The responsive host no longer leaves a large empty source sidebar beside a squeezed conversation. Manual reopening still works.
- [x] Preserve matching, reactions, queue, canvas and the actual AR recording.
- [x] Normalise the chapter-nav label so shared progress handling includes Agents.
- [x] Limit the shipped-work statement to scheduling, which Micaela explicitly confirmed was shipped. Do not imply all explorations share the same release status.

### Voice

- [x] Correct mute-versus-interruption language. Microphone input control is separate from agent speech/output.
- [x] Inspect original `VoiceCallBar.tsx` and expose its existing connecting, audio-unlock, error, expiry-warning and ended states.
- [x] Add a connection/recovery decision lab using the original component, separate from the turn-taking lab.
- [x] Make the existing Enable agent audio control clear its local blocked-audio state; no actual microphone permission or live transport is used.
- [x] Preserve native disabled-microphone, accessible status/error and keyboard exit behaviour.
- [x] Fix missing source theme activation: adapter HTML now has `class="light"`, enabling the original Picsart DS color tokens. Previously the shimmer status was transparent and the primary keyboard control lost its intended color.
- [x] Use `focus({preventScroll:true})` in the copied component's connecting-state focus effect, preserving focus while preventing an embedded example from unexpectedly moving the case page.
- [x] Rebuild only the bounded Voice demo. Original product repository was not modified.

### Activation

- [x] Add a three-route overview that drives the existing original-screen adapter for video, photo and AI.
- [x] Show the selected route and actual destination as an accessible live summary.
- [x] Compare original cadence and audience screens directly.
- [x] Compare the original first-AI-offer screen with the later three-way intent screen. Keep them labelled as different explorations; do not claim a winning/shipped experiment.
- [x] Remove the toolkit tab that used a different destination image as its visual. Replace it with the source-backed first-value/first-intent comparison.
- [x] Keep decision copy before the phone on mobile; use horizontal snap scrolling for readable original comparison screens rather than squeezing two phones into one narrow viewport.
- [x] Preserve the existing 12 original states and their route/selection behaviour.

## Verification

- [x] `node --check` on all three case scripts.
- [x] Voice Vite production build passed (1200 modules). Existing absolute asset references are available under portfolio `dist/`.
- [x] Chrome: original connection, audio recovery, error, ending-soon and ended states all switch and render.
- [x] Enable agent audio removes the unblock control; the connection remains active. Checked at desktop and 390px.
- [x] ArrowRight and End navigate Voice recovery decisions correctly.
- [x] Original Voice status gradient resolves to the actual light-theme DS text tokens; magenta primary keyboard CTA visible after theme fix.
- [x] Activation photo map → Product Shots → Project-based reaches the original Photos destination and matching rationale.
- [x] First-value comparison loads the original onboarding offer; cadence/audience comparisons use their corresponding original high-resolution assets.
- [x] Agents map selects shared context; the original context receipt is visible beside the rationale.
- [x] Focused desktop Agents player closes its source drawer through the original control. Mobile recovery decision selects the correct explanation.
- [x] 390px Voice, Activation and Agents pages report document width 390px, without horizontal page overflow.
- [x] No browser console errors in sampled Activation/Agents flows.
- [x] `git diff --check` passed.

## Source boundaries still requiring original material

- Activation's verified playable gift animation and completed toolkit/comparison assets have not been recovered. No substitute is presented as their original design. The unsupported toolkit visual is omitted from this pass.
- The Voice component provides generic connection error and browser-audio-unlock states; no fabricated permission-denial UI, measured latency result, interruption behavior or research outcome was added.
- The source audience artwork still contains its duplicated “My followers” option. The original exports remain unchanged.
- Parent integration owns card videos, logos, shared shell, final deployment and the combined release review.

## Changed files

- `dist/work/ai-agents/index.html`, `case.css`, `case.js`
- `dist/work/agent-voice/index.html`, `case.css`, `case.js`, rebuilt `demo/`
- `dist/work/ai-onboarding/index.html`, `case.css`, `case.js`
- `source-previews/case-voice/main.tsx`, `fixture.ts`, `index.html`, `VoiceCallBar.tsx`

## Preview runtime integration review

- [x] Fixed loaded covers remaining hidden after reduced motion is switched off. Ready video frames become visible again both on preference change and playback resume (`dist/work-motion.js`).
- [x] A focused lifecycle harness failed before the fix and passed afterward: reduced-motion restore, reading/flip pause, resume, page visibility and observer/listener disposal.
- [x] Chrome desktop: case/interactions switching, topic counts, filtering, flip pause and Escape resume work.
- [x] Open Voice from its flipped interaction card and browser Back restores the Interactions view, Conversational UX filter, focused Voice card and playback.
- [x] 390px: cards stay within the viewport, tap flips to details and tapping the copy returns to the moving preview.
- [x] Browser Back/Forward restores filter changes and their result counts. Offscreen videos remain paused; loaded visible videos loop, muted, inline.
- [x] No console error reproduced on Work or Voice. The reported MutationObserver non-Node error has no obvious source path in the shared liquid module: its targets come from actual matched elements and optional targets are guarded. No speculative observer patch added.
- [x] Runtime syntax and `git diff --check` pass. No deploy or commit.
- [x] Parent completed all 22 cover/poster pairs and checked the final review build.

## Trade-off disclosure removal

- [x] Removed 14 static trade-off disclosures/copy blocks from Agents, Voice, Carbon Instincts, Shared Albums, Activation iteration, legacy handoff and legacy scheduling.
- [x] Removed their obsolete DOM updates and unused trade-off content from the corresponding case data. Core title/body rationale, routes, decision detail and prototype messages remain intact.
- [x] Preserved separately titled Voice “The constraint”, Activation “The decision” and Marketing “Why this choice” content; these are not trade-off sections.
- [x] Browser checked all 52 affected tabs across the seven pages, including Activation iteration keyboard navigation. Panels update with their main rationale, source players remain wired, and no console/null-query errors were reported.
- [x] Syntax checked all seven case scripts; `git diff --check` passed. Shared styles, videos and deployment were not changed.
