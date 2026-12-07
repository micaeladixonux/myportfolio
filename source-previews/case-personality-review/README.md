# Three distinct case-film directions

Micaela approved the Agents grid film, then requested the same quality for other case-study cards with a different personality for each. Her subsequent clarification preserves Voice Mode exactly; Carbon Instincts also stays untouched.

| Film | Direction | Source and authoring |
| --- | --- | --- |
| Marketing Studio | Dark campaign workbench, moving ad concepts, crisp native selections and budget detail | `../marketing-studio-direction/README.md`, `scripts/render-marketing-studio-film.py` |
| Activation | Selected choices move forward through the original video onboarding route and open into the matching tools | `../activation-personality-direction/README.md`, `scripts/render-activation-personality-film.py` |
| Shared Albums | Native Cupid, tactile photos, invitation, reactions and conversation around the same photo | `../albums-personality-direction/README.md`, `scripts/render-albums-personality-film.py` |

Each film has its own visual grammar. None adopts the Agents grid. Native source UI and assets are retained; editorial camera and composition choices isolate the interaction details for card-sized viewing.

`preserved-covers.json` records the pre-change SHA-256 of every cover outside the three requested replacements, including Agents, Voice and Carbon. Per-film validation and frame reviews are stored alongside their authoring notes.

This review also includes the printer-beige highlights behind “human” and “AI” on home, plus removal of arrow icons from gallery cards. Card links, tags, the Case studies / Interactions toggle and back-navigation controls stay in place.

## Review validation

Final preview: https://79755902.portfolio-2026-62m.pages.dev/work/ (home at the same origin). Production was not changed.

- Marketing: 10.4 seconds, 624 decoded frames; Activation and Albums: 10.8 seconds, 648 decoded frames each. All 1160×870, 60fps, silent H.264 with fast-start metadata.
- Final Activation return reveals the opening under its opaque departing destination; no blank frames in the return and identical authored first/last composition.
- Desktop: six linked cards in three columns; new media loads, plays muted and loops. Mobile at 390px: no page overflow, playback resumes on scroll into view. Reduced-motion and flip/read lifecycle checks pass.
- No gallery console errors. All 38 protected cover assets match their recorded hashes, including Agents, Voice and Carbon.
- Beige home highlights resolve to `rgb(232, 221, 201)` with dark text. Gallery arrows removed; tags, navigation and click targets retained.
- Printed Work uses an updated screenshot of the actual grid with its existing monochrome filter.

`hosted-gallery.jpg` shows the finished second row in the final hosted preview. The individual folders include frame reviews, source notes and full decode validation.

## Approved publication

Published on 7 December 2026 following Micaela’s request. Production deployment `1bb336af`, source `d6e96f2`: https://micaeladixon.com/. This also includes the final proportional Cupid render, restored dark home highlights, red double heartbeat and red printer button. Native rendering details are in the Albums folder. Live print-to-work navigation, gallery media loading/looping, desktop/mobile layout and indexing metadata were checked. `production-home.jpg` records the live home.
