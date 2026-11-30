# Original UI used by the portfolio

These are bounded, account-free presentations of Micaela’s existing prototypes. They are not reimplementations of the product screens.

- **Handover:** original `agents-handoff-prototype/app/prototype.tsx` and `warm-handoff/` component/state files; original compiled Cascade styling. Assets are rebased locally. Removed the internal Slack reference from preview options. The only visual adaptation is `handoff/embed.css`, which hides the navigation rail in the portfolio’s narrow phone player so the original composer fits.
- **Voice:** original `ai-teammate-voice-mode-intro/src/components/VoiceCall` bar, stylesheet and 36-bar canvas waveform. Local fixture replaces live microphone, account and conversation services. The original light theme is used. The surrounding state selector is a portfolio demo control, not a product screen.
- **Scheduling:** original static build from `agents-scheduled-jobs/dist`, using that prototype’s local sample-data adapters. Assets rebased to `/work-previews/scheduling/`. The sample storage key is namespaced to this portfolio and reset on each load, so Restart returns to the proposal. Scheduling never creates a production job or spends credits.

`vite.config.mjs` points to the existing local projects for the exact original React/Cascade versions. `node_modules` is an ignored local symlink. Build handover/voice with the Vite commands in `package.json`, then copy the handover public assets and voice ambient SVG to their corresponding output directories. Production serves the already-built, tracked `dist/work-previews/` bundles and needs no local dependency paths.

The source roots are under `/Users/micaeladixon/Documents/AI Agents`. No credentials, live chat transport or microphone access are included.


## Card mode

The gallery embeds only `handoff.html?tile=1` and `voice.html?tile=1`. The parent sends same-origin `portfolio-motion` messages with time and playing state. Handover presents one original component group at a time; voice presents original waveform, streaming caption and control states. `tile.css` changes framing for the card dimensions, without replacing the product controls. Pausing/scrolling offscreen/reading a card stops both the timeline and component animations. The gallery has no extra source-player or “explore” controls.
