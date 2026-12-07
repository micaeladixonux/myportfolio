# Carbon-paced case covers — review-only

Five new 4:3 product films and settled-frame JPEG posters. The approved Carbon film was studied at 0.5-second intervals and is unchanged. All outputs stay under this source-preview directory; the authoring script does not write to `dist`, `.release`, global CSS/JS, git, or deployment tools.

## Reference and motion direction

Carbon's 8.55-second / 60 fps reference uses brief, distinct feature beats, close UI details, fast eased camera travel, and visible changes inside the interface. These films borrow that cadence while retaining each product's native dark/light treatment. They use original UI pixels, original campaign footage, and the source voice waveform's 36-bar layout, colours and ambient formula.

The principal transition is a 620 ms opaque directional move. Type never crossfades over other type. Entrance responses generally settle in 480–650 ms. The same opening composition returns at the loop boundary; product actions are never played backwards. Source type remains raster-native; no new product labels, results, claims or metric values were drawn.

Motion timing is informed by the user's `phation-motion` skill and its public Standard-derived guidance. This is original authoring, not paid component code or a claimed Phation audit.

## Film narratives

| Film | Timing | Visible action and response | Poster |
| --- | --- | --- | --- |
| Agents | 0–2.05 s approved campaign visual and request; 2.05–5.35 s Aura's explanation and preparing badge; 5.35–7.0 s completed handoff/brief; 7.0–9.18 s pan to retained visual, request and Bring Aura back; 9.18–9.8 s loop | The request enters, Aura explains Reeva's fit, the preparation state arrives, and the original completed handoff retains its source context. | 1.2 s, complete asset/request composition |
| Marketing | 0–1.9 s close detail of the original Sell more goal; 1.9–6.05 s live concept media; 6.05–8.78 s close detail of the original Recommended $35/day card; 8.78–9.4 s loop | Each original plus control receives a tap, becomes its native quantity control, gains the native magenta outline, and updates the real source selected count. | 4.9 s, both concepts selected |
| Voice | 0–1.4 s control detail opens to transcript space; 1.0–4.25 s the full original request; 4.25–8.25 s Aura's original reply and speaking status; 8.25–9.2 s return | Native listening/speaking status and speaker label change with the request/reply. The original words are split only at word boundaries so the complete sentences read on a small card. Persistent controls and native ambient waveform continue. | 5.7 s, full Aura reply |
| Activation | 0–2.0 s all three original intent options; 2.0–4.85 s video-content choice with original Vlogs selection; 4.85–8.18 s corresponding Videos destination and two complete native tools; 8.18–8.8 s loop | Video editing receives a tap; the matching content-choice screen follows, then the matching destination. No toolkit placeholders or unsupported outcomes are introduced. | 3.8 s, complete content choice |
| Albums | 0–1.8 s original All about me effect selection; 1.8–3.35 s original generation overlay; 3.35–5.65 s original Edited/Save edit state; 5.65–9.78 s source conversation and composer; 9.78–10.4 s loop | Selecting the native effect shows its original loading state, then the original prepared result and save action. The existing source Jamie comment and composer enter in reading order. | 4.9 s, original result and Save edit |

## Source provenance and exact limits

- Agents: `source-previews/card-covers/captures/handoff-{reason,progress,context}.png`, from the existing local product demo.
- Marketing: the native business, concept-choice and budget captures in the same folder; the two original MP4s in `source-previews/case-marketing-campaign/public/media`. Campaign estimates and the inconsistent custom budget field are outside these shots. The visible Recommended $35/day choice is an unchanged source value. Goal and budget shots retain their full original headings and selected cards at a larger reading size.
- Voice: `voice-listening.png`, `voice-speaking.png`, and `source-previews/case-voice/VoiceWaveform.tsx`. The waveform is the source's ambient visualisation, not claimed audio transcription or live input. The film is muted.
- Activation: original `dist/assets/activation/intent.png`, `video-content.png`, and `video-landing.png`. The intermediate context alternatives are omitted from this short feature montage; no new screen or feature claim replaces them.
- Albums: approved `albums-filters.png`, `albums-loading.png`, and `albums-applied.png`, followed by the existing native comments capture. **The approved prepared result is visually near-identical to the input.** The existing source README identifies it as a placeholder; this film preserves those exact source pixels and does not manufacture an AI transformation. Placeholder filter names in loading/result rails are excluded. The shown All about me name comes from the approved chooser. Alex/Jamie and their comments are the existing local demonstration fixtures.

The layout deliberately enlarges native groups and omits irrelevant surrounding app chrome. It is an authored feature film, not a recording of live service requests. No customer data or output image was generated for it.

## Review and validation

- `contact-sheets/five-up-card-scale.jpg`: five posters at 360×270, matching the approximately 350–370 px production card width.
- `contact-sheets/case-*-timeline.jpg`: eight narrative frames per film, including action/result and loop states.
- `contact-sheets/marketing-detail-card-scale.jpg`: the revised Marketing goal, concepts and recommended-budget holds at exactly 359×269.
- `index.html`: independent local review page with all five films and the approved Carbon reference.
- `validation.json`: codec, dimensions, frame count, duration, file bytes, audio absence, full decode, fast-start MP4 atom order, and decoded loop-edge pixel differences.
- `posters/case-*.jpg`: full-resolution native 1160×870 posters chosen at settled frames.

Visual checklist: whole control groups at resting frames; complete voice sentences; no text dissolves; source colour themes retained; controlled travel; source result provenance retained; no invented metric values. A close camera crop may omit surrounding interface context, while the current focal field/control remains whole.

## Reproduce

```sh
/tmp/portfolio-media-tools/bin/python scripts/render-carbon-paced-case-covers.py
```

Add `--stills` to generate review images only, or pass one or more case names to render a subset. The script writes only this folder. Encoding is H.264, yuv420p, 60 fps, CRF 20, no audio, with fast-start metadata. All five are intended to remain below 5 MB each and must remain below 25 MB.
