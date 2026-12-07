# Six case studies and the interaction gallery

Review iteration: 7 December 2026. Production remains on the approved release until Micaela reviews the combined preview.

## Agreed structure

- [x] Define the six main projects: Picsart AI Agents; Picsart × Google Ads AI Marketing Studio; Picsart × OpenAI Voice Mode; Picsart Activation; Carbon Instincts; Shared Albums.
- [x] Create shared project metadata, topic tags and interaction-to-project relationships.
- [x] Dedicated `/work/` page; Case studies is the default view.
- [x] Animated preview cards in a grid in both Case studies and Interactions. Activation main cover uses the full-journey gallery.
- [x] Accessible view toggle and quiet, consistent topic tags/filtering.
- [x] Case cards open full pages; interaction cards retain motion, flip details and parent-case links.
- [x] Restore view, topic and scroll when returning from a case. Browser Back, explicit Work link, focus restoration and pause persistence verified.
- [x] Home Work is a direct navigation link; old #work/#ai-agents routes redirect to full pages. Desktop and 390px alignment checked: equal 60px mobile tap targets, no horizontal overflow. Work route and return integration also passed.

## Parallel ownership

- [x] Work page agent: layout, toggle, filters, grid, motion and return navigation.
- [x] Activation agent: inspect the full source journey, rebuild its branches, decisions, original UI/prototypes and motion.
- [x] AI Agents agent: connected main case, original embedded experiences, and Voice/Marketing project naming.
- [x] Root: shared metadata, home routing, consistent case navigation, integration and verification.

## Activation source coverage

- [x] Inspect intent selection, content/audience questions and distinct photo/edit/video paths. Original Copy & Finessing source group `19060:6864` recovered with 3× exports; cadence/audience and landing branches identified.
- [x] Inspect toolkit previews, credit offers and relevant first/next/video iterations.
- [x] Record exact original sources, supported branches and any unavailable states internally.
- [x] Present the complete design story without inventing research or outcomes.
- [x] Verify actual state transitions and responsive original UI.

## Integration and release

- [x] Desktop and mobile: six previews, view/filter behavior, card navigation, flip return, motion pause/resume and reduced motion.
- [x] Direct Work route, old #work/#ai-agents redirects, Browser Back and Work return links verified. Return focuses the originating project; stable deep links reach native case chapters.
- [x] Check local references, JavaScript syntax, no internal notes or redundant Try links.
- [x] Verify integrated AI Agents: root independently opened native scheduling Review and handoff shared context; original controls and case tags work.
- [x] Verify the rebuilt Activation journey and its main card preview.
- [x] Commit and deploy the combined Cloudflare review preview.
- [x] Verify the deployed preview and record its URL and source commit.
- [ ] Micaela review before production publication.

Activation source finding: newer toolkit frames still contain unfinished placeholders. Earlier first-generation screens will remain a separately identified iteration rather than being presented as a continuous source flow when they were not connected.

Responsive checks: Work page passes 1280px desktop, 390px mobile and 320px narrow phone. Default preview now begins at y495 on a 1280×720 viewport. AI Agents passes 390px native drawer/decision/deep-link checks.

Static verification: 1,943 local HTML/CSS asset and route references resolve; authored JavaScript syntax, deploy asset sizes and whitespace checks pass. Main public case pages contain no internal review/checkpoint copy or redundant Try links.

Activation verification: 12 original screen states; video/photo/AI routes, cadence/audience variants, back/skip/restart, separate earlier creation flow, keyboard tab focus, 390px layout and visible rationale feedback passed. Full-case preview covers all three branches in a 44-second loop with pause/resume. Remaining source gaps are documented in `source-previews/case-ai-onboarding/README.md`.

## Combined review preview

- Preview: https://437229e0.portfolio-2026-62m.pages.dev/work/
- Source commit: `9626340` — Build six-case Work page and expand Activation journeys.
- Public checks: six cases, Activation topic (2 cases / 3 interactions), case opening, original AI intent → content → context → AI Playground, filtered return, and resetting to all six cards passed.
- Production remains on approved release `f053ea5`; no main deployment or DNS change.

## Printed Work navigation and liquid surfaces — 7 December 2026

- [x] Restore Work printing from the home navigation.
- [x] Open the full Work page only when the printed preview is selected; keep the preview on mobile too.
- [x] Add a shared glass material to page controls, cards and decision panels.
- [x] Add sliding selection highlights, pointer reflections, chapter position/progress and decision transitions.
- [x] Keep original prototype styling and interactions inside their existing players.
- [x] Check desktop/mobile printing, navigation and selection controls; audit reduced-motion guards.
- [x] Deploy and verify this review preview; production stays unchanged.

Verification for this revision: desktop and 390px Work printing stays on home until the real card link is selected. Work toggle and flip/Escape return pass; rounded faces retain their original transform/opacity timing and no wrapper backdrop. Activation keyboard focus/selection, Carbon dataset decision and Shared Albums native AI edit entry pass. AI Agents, Marketing Studio, Scheduling and Shared Albums fit 390px without horizontal overflow. Original in-page Carbon product UI is excluded from glass decoration. All 137 main-page local references resolve; authored JavaScript and whitespace checks pass. Reduced motion disables moving highlights and decision transitions; reduced transparency has an opaque fallback.

Review URL: https://981ea7e8.portfolio-2026-62m.pages.dev/
Implementation: `912e604`. Public checks passed: Work prints and remains at home, printed card opens six-case Work grid, glass material loads, Activation keyboard selection moves the highlight and updates the decision. Production is unchanged.

## Work grid and navigation — 7 December 2026

- [x] Add Conversational UX to AI Agents and Carbon Instincts, including relevant conversational interaction cards.
- [x] Show three preview cards per row on desktop, two on tablet and one on mobile.
- [x] Replace the Work header with a glass Back to home button.
- [x] Remove the Work Pause motion control and prevent older saved pause state from freezing previews. Keep reduced-motion preferences.
- [x] Verify filters, layout, navigation and preview playback.
- [x] Deploy and verify the review preview.

Work refinement checks: 1280px has three columns in both views, 900px has two and 390px has one, with no horizontal overflow. Conversational UX returns AI Agents, Voice Mode and Carbon Instincts (and 8 relevant interactions). Three visible previews report playing; no Work pause control remains. Back to home reaches the printer menu. JavaScript syntax and diff checks pass.

Review preview: https://e89dd150.portfolio-2026-62m.pages.dev/work/
Source commits: `cefd192`, `404dd2a`. Published review pane verified at 992px: three columns, no overflow, only Back to home in the header, no Pause motion, correct conversational cases, loaded previews playing. Desktop switches to two columns at 900px and one at 700px. Production remains unchanged.
