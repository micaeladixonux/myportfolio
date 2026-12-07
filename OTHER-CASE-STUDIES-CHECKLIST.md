# Agent case studies — first versions

Updated 7 December 2026. These pages are preview work, excluded from indexing.

## Handoff — `/work/agent-handoff/`

- [x] Use the confirmed Aura → Reeva handoff from `agents-collaboration-current-ui`.
- [x] Import the original `AgentMatchBadge` component and its animation styles.
- [x] Copy the original `HandoffTransition` and stylesheet, changing only the local approved-image path.
- [x] Copy the original `handoffModel.ts` reducer without changes.
- [x] Provide a local observable-state adapter instead of product accounts or transport.
- [x] Reuse the original request, specialist explanation, acknowledgement and approved visual.
- [x] Implement reason, transfer, shared-context and pause/resume decision controls.
- [x] Keep the real component's context disclosure, approved-visual preview and Bring Aura back action.
- [x] Move the embedded view to the selected decision with a 6px top inset, keeping the preceding paragraph out of view.
- [x] Add keyboard-operable tabs and a restart control.
- [x] Add gallery mode at `/work/agent-handoff/demo/?gallery=1`.
- [x] Gallery mode follows same-origin `portfolio-motion` messages, using seconds and a playing boolean. Duration: 12 seconds. Reduced-motion resting time: 10 seconds.
- [x] Keep original product colours inside an off-white and grey case-study page.
- [x] No outbound Figma links, inspection links or review banners.
- [x] Build the bounded demo to checked-in static assets; the portfolio still requires no framework build to deploy.
- [x] Original reducer tests: 7 passed, covering exact-request continuity, stopping, resuming, stale events and duplicate starts.
- [x] Root browser QA: current badge loads; context opens; paused state appears; Continue resumes and exposes Pause.
- [x] Final integrated mobile and deployed-preview checks by the parent agent.

## Voice — `/work/agent-voice/`

- [x] Reuse the original `VoiceCallBar`, `VoiceWaveform` and stylesheet already captured in `source-previews/voice/`.
- [x] Keep the original light voice surface, waveform, transcript, controls and accessibility labels.
- [x] Compact the voice host: 56px header, 380px desktop / 340px mobile decision frame, and original controls positioned just below the header.
- [x] Animate listening, thinking, speaking and muted states with a local sample transport.
- [x] Provide manual decision controls that stop the sequence and expose the selected state.
- [x] Preserve mute, keyboard exit, Escape and return-to-voice behaviour in the bounded demo.
- [x] Keep the hero animation paused while offscreen or hidden, and respect reduced motion.
- [x] Use keyboard-operable decision tabs and separate narrative for state visibility, transcripts and modality continuity.
- [x] Cross-link handoff and voice pages.
- [x] No microphone access, live generation, production-account transport or paid services.
- [x] Browser QA by styling agent: component loads without errors; mute and keyboard exit work; keyboard activation returns to voice.
- [x] Final integrated mobile and deployed-preview checks by the parent agent.

## Source record

Handoff source: `/Users/micaeladixon/Documents/AI Agents/agents-collaboration-current-ui`.

- `src/collaboration/HandoffTransition.tsx`
- `src/collaboration/HandoffTransition.module.scss`
- `src/collaboration/handoffModel.ts`
- `src/components/AgentMatchBadge/`
- Original AgentAvatar, ActionButton and FocusTrap dependencies.
- Reeva portrait URL is the exact `icon_url` in the original `study/agents.json`; saved locally.
- Approved visual is copied from original `public/collaboration/editor-image.png`.

Voice source: existing portfolio `source-previews/voice/` captured from the original voice-mode project, with the same DS dependencies.

All design-decision prose is an editorial first draft grounded in these observed behaviours. No quantitative results or release claims were invented. The handoff demo isolates the original product components, while its surrounding conversation layout belongs to the case study. The voice demo's return surface explains modality continuity; it is not a new product-composer design.

## Build commands

From `source-previews/case-handoff/` or `source-previews/case-voice/`:

```sh
../node_modules/.bin/vite build --config vite.config.mjs
```

Outputs are scoped to each page's `demo/` directory. No original project files were modified.

## Deferred source work

Range Search & Merch remains deferred. The original Figma mobile entry is known, but final screens and the full filter/results path need mapping. No kitchen screens, approximate retail UI or outcome claims were added. Root confirmed the second source-backed case should be Voice for this pass.

Final deployed preview: https://f458bad5.portfolio-2026-62m.pages.dev

The parent retains a selected decision until the local iframe sends its ready signal, then synchronises that state. Both original-component demos are rebuilt with this handshake; early selection was verified on the deployed Voice and handoff pages.
