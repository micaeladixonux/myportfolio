# Shared Albums — photo conversation film

Review-only media, authored by `scripts/render-albums-personality-film.py`. This
directory is not a deployment. No files in `dist` were changed by this task.

## Direction

A soft, tactile album story, distinct from the Agents grid film. Original Cupid
opens briefly; a Polaroid stack carries one memory into the native reaction
picker and then into a conversation. The camera does not travel across a grid.
The foreground photo retains its identity as its viewport opens and closes.
Source controls and Gilroy text are cropped original pixels, not redrawn type.

| Time | Content |
| --- | --- |
| 0–1.7s | Original native Cupid animation, re-rendered with a proportional 4:3 viewport |
| 1.24–3.55s | Staggered native-proportioned photo stack; Better Together and original invitation control |
| 3.55–6.13s | The same photo opens into a detail crop; native reaction picker and selected heart |
| 6.03–9.48s | Two contributors' native comment rows beside the same photo |
| 9.48–10.8s | Soft iris back to Cupid; its 2.7s cycle divides the complete loop |

The poster is the settled photo-and-comments composition at **7.60s**, not Cupid.
`poster-at-card-size.png` previews the actual 350px card reading size.

## Original sources and exact crops

- `dist/assets/work-originals/approved/albums-filters.png`: selected couple photo,
  rectangle `(57, 692, 1069, 1927)`. This is the original photo, never labelled or
  presented as a generated output. It is cropped proportionally, not stretched.
- `dist/assets/work-originals/approved/albums-reactions.png`: native reaction
  picker `(64, 1774, 610, 1931)` and selected heart `(68, 1944, 190, 2066)`.
- `source-previews/card-covers/captures/albums-invite.png`: native hearts
  `(146, 161, 590, 453)`, Better Together glyphs `(210, 610, 577, 663)`, and
  invitation CTA `(282, 1011, 710, 1082)`. The unrelated Pro offer is omitted.
- `source-previews/card-covers/captures/albums-comments.png`: source action row
  `(24, 921, 760, 1024)`, comments heading `(32, 1036, 351, 1091)`, and Alex/Jamie
  rows `(32, 1135, 449, 1254)` / `(32, 1286, 468, 1406)`.
- `cupid-native/cupid-0.jpg` through `cupid-native/cupid-80.jpg`: native SVG renders, 81 frames at 30fps, captured through the local `cupid-render.html` controls at 1160×870. The original source is `native-f8558cc6-c310-4d11-9bc0-467f6f98d5ce.json` (375×718, 162 frames at 60fps). The editorial viewBox is `-62.5 152.5 500 375`: both axes use the same 2.32× scale. The original character, paths and timing are preserved, with more space around the bow and wings. Two redundant background rectangles are omitted so the original full-width gradient can fill the wider composition.
- This replaces the earlier html2canvas captures, which had flattened the portrait geometry into 720×560 despite the live SVG's aspect-ratio setting. Applying proportional scaling later could not repair the already distorted captures.
- `source-previews/case-shared-albums/public/media/background.png`, `memory-2.png`
  and `memory-3.png`: original seasonal paper artwork and sample photo assets.
- Polaroid proportions come from the original `StackImage/styles.ts`: 130px square
  photo; 12px top/side and 24px bottom padding; 8px corner radius. Only their
  editorial placement and motion are new.

The source application is Shared Album commit
`79d9418631f17efd8e44c4adec2f7cd287e86a16`, recorded in the adjacent
`case-shared-albums/README.md`. `source-hashes.json` pins every input file used.

## Boundaries

- The comment names, ages and text are existing local prototype fixture data.
  The film does not claim a real user conversation, invitation delivery or outcome.
- The approved AI-result pair is almost identical. This film deliberately focuses
  on collaboration instead of inventing a before/after transformation.
- No complete phone screenshot or app header is used. Source UI components are
  isolated into readable motion details. The native reaction picker remains intact.
- Soft shadows, paper staging, tap acknowledgements, camera framing and transition
  timing are editorial choreography. They do not represent measured product latency.
- The file is 60fps; original supplied Cupid captures retain their native 30fps
  sampling. All paper, framing and UI-detail transitions are rendered at 60fps.
- The two small background memories are 130px source assets. At their largest
  settled size in a 350px card they remain about 105px wide. The leading photo is
  sourced from the 1012×1235 original crop.
- Source matte removal affects only neutral pixels around native heading glyphs
  and invitation artwork. Text and illustrations are not regenerated. Transparent
  inputs are composited over the light paper; rotation uses premultiplied alpha.

## Reproduce and review

```sh
/tmp/portfolio-media-tools/bin/python scripts/render-albums-personality-film.py --stills
/tmp/portfolio-media-tools/bin/python scripts/render-albums-personality-film.py
```

Output: `case-albums.mp4`, `case-albums.jpg`, `contact-sheet.jpg`, 21 full-resolution
inspection frames, the card-size poster and `validation.json`. The script decodes
every encoded frame, checks count/metadata, records the loop difference and confirms
that the MP4 `moov` atom precedes `mdat` for progressive playback. The contact sheet
includes opening, resting states and transition midpoints.

Motion timing uses the user's Phation-informed guidance: bounded spring, short
stagger, preserved object identity and one focal movement at a time. No paid source
or component code was used.
