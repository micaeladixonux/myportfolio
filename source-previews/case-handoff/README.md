# Original handoff in the portfolio

The complete native prototype is built from:
`/Users/micaeladixon/Documents/AI Agents/agents-collaboration-current-ui`.
The deployment manifest for `picsart-agents-handoff` identifies that source on 1 December 2026.
The original full app was visually checked at its published URL before this build.

The full build retains the original sidebar, glass header, composer, bubbles, avatars, handoff states and shared-context controls.
It replaces the previous homemade conversation wrapper.

Run the full build from this directory:

```sh
../node_modules/.bin/vite build --config full.vite.config.mjs
```

`full.vite.config.mjs` uses the original Vite config and its Home integration plugin.
Portfolio changes only rebase assets and navigation, namespace sample storage, and attach the playback bridge.
The original `HandoffLifecycle` timer yields to the bridge, so pause, visibility and repeating cycles have one clock.
The native state functions still create every handoff message and transition.
`full-host.css` pauses motion when hidden and suppresses the original research helper caption.

The full app is served at `/work/agent-handoff/prototype/`.
The case page hosts it at full width and supplies controls outside the product UI.
Automatic playback repeats the complete handoff while visible.
Pointer or keyboard interaction gives the person control and stops automatic replay.
The native Pause and Continue controls remain available.
No live product account or backend is attached; the original source already uses its local study adapters.

The smaller gallery at `/work/agent-handoff/demo/?gallery=1` uses the original AgentMatchBadge component with a same-origin portfolio clock.
It has no added marketing headline or conversation wrapper.
Run its build with `../node_modules/.bin/vite build --config vite.config.mjs`.

Validation for the December preview:
- Full native UI compared with the published handoff prototype.
- Original handoff reducer: 7 tests passed.
- Browser checked complete transfer, automatic reset into the next cycle, and explicit playback pause.
- Decision selection holds an original state, opens its real shared context and settles message history before framing the detail.
- Helper footer and redundant case links removed; sidebar/header/composer retain original source styles.
- Same-origin visibility/playback messages; no live backend or generation service added.
- Embedded focus uses preventScroll, including library-managed focus. Embedded scrollIntoView requests are contained in their nearest native scrolling region. Sidebar tab scrolling remains within its horizontal row; initialization cannot pull the outer case page away from the hero.
