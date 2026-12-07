# AI Agents — connected portfolio case

The public case lives at `/work/ai-agents/`. It connects the existing work into a single product story: intention → matching → transfer → recurring work, followed by the smaller controls that preserve creative direction. This folder records its sources; the case is static and requires no separate build.

## Sources used

| Chapter | Existing source used directly | Presentation |
| --- | --- | --- |
| Matching | `source-previews/case-matching/main.tsx`; `/work-previews/matching/` | Original HomeStarters, AgentMatchBadge and AgentAvatar components. The parent clock selects source states. |
| Handoff | `source-previews/case-handoff/`; original `/Users/micaeladixon/Documents/AI Agents/agents-collaboration-current-ui` | Full source app at `/work/agent-handoff/prototype/`; original badge at `/work/agent-handoff/demo/?gallery=1` for the hero. |
| Scheduling | `source-previews/case-agent-scheduling/`; original `/Users/micaeladixon/Documents/AI Agents/agents-scheduled-jobs` | Full source app at `/work/agent-scheduling/prototype/`. Source adapter records Agents upstream `0820983066452f8244b8cd06bf45b4d0e7716a5c` and Cascade 13.0.11. |
| Reactions, queue, canvas | Existing `dist/work-motion.js` renderer, `assets/motion-layers/`, `assets/work-originals/canvas.png` | Original UI crops/layers and existing motion renderer, with time selection and playback. No newly redrawn product UI. |
| Spatial | `dist/assets/work-originals/ar-demo-sage-room.mp4` and its existing poster | The actual 42.866667-second room demonstration, native video controls, muted autoplay when visible, and looping. No synthetic replacement room. |

The handoff original directory has no resolvable Git HEAD; it must not be described as a pinned source commit. Its existing deployment manifest and adapter README identify the source. Inspected public bundle: `index-C260SQNb.js`, SHA256 `2704f6f35ef4610f2a159f561ce2e2fe6f66eed93fecc68a12fec90369a16b13`.

Inspected scheduling bundle: `index-BWbQR-u-.js`, SHA256 `5821aad61054f16f34c471458eebc80bded1c5ab808d0e829dbae724d0360de3`.

Room recording SHA256: `9678244e3ea2fdc23e8948161d37502d06d351fc7248ad02f4ffb0457f06fd87`.

## Interaction and boundary

- Main chapters: `#matching`, `#handoff`, `#scheduling`, `#reactions`, `#queue`, `#canvas`, `#spatial`. `/work/` is the return destination.
- Handoff decisions send its existing `handoff-decision` contract: `reason`, `progress`, `context`, `control`. Playback/reset/visibility use the existing native bridge. Direct interaction yields automatic playback to the person.
- Scheduling decisions send the existing `schedule-scenario` contract: `chat`, `review`, `manage`, `receipt`, after `schedule-ready`.
- The matching/detail previews are authored motion, not arbitrary live application inputs. Their external decision controls seek the original state and hold it until Play. Handoff and scheduling remain interactive source apps.
- `detail.js` only loads the required local source layers and imports the shared renderer. It accepts same-origin, parent-only `portfolio-motion` clocks. Its readiness signal retries until the first supported clock. The renderer's existing durations provide continuous loops.
- Offscreen and hidden-page clocks pause. Reduced-motion preferences hold a readable state. Decision tabs support arrows, Home and End, with a single active tab and labelled panel.
- At narrow widths the new host activates the native `sidebar-close-button` only during initialization or entry into the mobile breakpoint. This preserves the product's actual sidebar control and leaves later manual navigation alone.
- The real room video keeps native playback/seek controls. It is a recording, not a live camera/AR session.
- Existing source adapters supply local fixtures. This case adds no production API, account, upload, generation, ad spend or task execution. Scheduling receipt values remain source examples and are not portfolio outcome claims.
- Narrative is derived from the actual interaction and already established case material. No new metrics, research findings, release dates or claimed outcomes were invented.
- Source evidence, notes and constraints remain outside public `dist`. No “Try…” jump links or implementation commentary were added to the public story.

## Verification — 7 December 2026

- Native handoff context decision opens the real shared-context region with brief, approved visual and original request. Recovery decision shows its paused state and Continue action.
- Scheduling review decision opens the original review dialog with recurrence, local time, time zone and credit limit.
- Original-layer reactions and queue render; queue editing selects the corresponding composer state. Matching keyboard ArrowRight selects the next decision and updates its preview/copy.
- Desktop hero and case shell checked at 1468px. Mobile checked at 390×844, with document width exactly390px and both source drawers closed initially.
- Cold desktop `#handoff` settles below the sticky chapter nav at96px; cold mobile `#scheduling` at71.95px; mobile `#spatial` at72.02px. Immediate observations during smooth scrolling are not the final position.
- Actual video loaded at576×1024 with42.866667-second duration and no media error.
- No browser console errors during these checks. `node --check` passed for both new scripts.
- Title/eyebrow changes in the existing Voice Mode and AI Marketing Studio cases preserve their players and content. Return links point to `/work/`; Voice's related handoff link now points to `/work/ai-agents/#handoff`.

Remaining: parent integration of the shared case tags, combined preview deployment, and Micaela's editorial review. This agent does not publish or change original repositories.
