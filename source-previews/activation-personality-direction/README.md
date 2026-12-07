# Activation — guided choices

Review-only case film. No deployment, commit or `dist/` changes.

The visual direction follows a guided choice: three native intent rows, a focused Video editing selection, content choices arriving independently, the selected Vlogs card and Next action, a weekly cadence choice, and the corresponding light Create → Videos destination. It does not reuse the Agents spatial grid.

## Source and route

Original 3× exports in `dist/assets/activation/`, documented in `source-previews/case-ai-onboarding/README.md`:

| Source | Original Figma node | Detail used |
| --- | --- | --- |
| `intent.png` | `19060:7756` | Complete native question and three intent rows |
| `video-content.png` | `19060:7400` | Native question, Vlogs, Viral Reels, Cartoons & Animations, Ads & Promos, and Next |
| `cadence.png` | `19060:6923` | Native cadence question and three complete choices |
| `video-landing.png` | `19060:7322` | Create, selected Videos tab, AI tools, AI video generator and GenAI studio |

The original branch mapping is also represented in `dist/work/ai-onboarding/prototype.js`: `intent → video → cadence → videoLanding`. The native Vlogs choice is already selected in the source export. The weekly selection outline follows the existing prototype's `#ec43f3` selected style. It is presentation of the same source state, not a newly invented screen.

All visible words, icons, thumbnails and native card surfaces come from these original pixels. Headings are extracted into transparent glyph layers to avoid screenshot rectangles; their original letterforms are retained. The light destination uses source white. The early five-credit offer, star artwork and filter/editor journey are a separate exploration and are deliberately not joined into this route.

## Motion

- 1160×870, 60 fps, 10.8 seconds, silent H.264 with fast-start metadata.
- Individual choice rows settle, then the selected row advances while alternatives leave.
- Native content cards enter on a short stagger; Vlogs becomes the focal object before Next.
- The selected cadence card expands into the corresponding bright destination. Its native Videos tab stays visible in the same growing surface.
- The opening already exists beneath the complete opaque light surface. Sliding the surface away reveals it progressively without an empty stage, text crossfade or reverse-time product state.
- Source frame 0 and the last frame are pixel-identical. The site's existing reduced-motion poster handling remains the integration responsibility of the parent task.

Motion is informed by the user's Phation skill and the MIT Phation Standard v1.0 timing principles (Pham Huy, 2026); no paid component code or third-party video was copied.

## Files

- `case-activation.mp4`: finished review film.
- `case-activation.jpg`: poster featuring the original branching content choices.
- `contact-sheet.jpg`: selected frames at 350px card width.
- `transition-review-final.jpg`: final transition inspection.
- `validation.json`: encoded media, source hashes and decode checks, including the corrected loop return.
- `loop-return-review.jpg`: opaque surface reveal at 9.25, 9.5, 9.7, 9.89, 10.0 and 10.78 seconds.
- `opening.png`, `ending.png`: source seam check.
- Renderer: `scripts/render-activation-personality-film.py`.

## Fidelity limits

This is an editorial animation of original design components, not a recording of a released mobile app. The original cadence wording, including “A few posts per weekly,” is preserved. The preview shows four of the six original content choices for legibility; the complete flow remains in the interactive case. No results, metrics, tool outcomes or research claims are invented. The native landing screenshots have lower source density than the three-times onboarding exports; no synthetic upscale or replacement UI was used.
