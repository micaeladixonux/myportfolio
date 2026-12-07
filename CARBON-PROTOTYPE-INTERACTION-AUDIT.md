# Carbon prototype interaction audit

7 December 2026. Review preview: https://c73957af.portfolio-2026-62m.pages.dev/work/carbon-instincts/#prototype

This is an interaction audit, separate from the earlier laptop framing check. No production release is part of this work.

## Confirmed findings

The following failures reproduce both inside the portfolio embed and in the directly opened original Figma prototype (`Oqhtv3JXMJWXNGG6VFNbqr`, starting node `1959:33357`). They are source prototype behaviours, not caused by the laptop crop or page CSS.

| Action | Observed behaviour | Status |
| --- | --- | --- |
| Materials → Add New → Material type | The dropdown opens with “Menu Item” overlapping the underlying Name label. | Fixed and replay-verified in the editable copy; embed update pending. |
| Click “Menu Item” | The option is not selected and the dropdown remains open. | Source defect reproduced; repair pending. |
| Focus Name and type “Recycled steel” | The field visually focuses, but “Label” remains unchanged. | Static source field; functional input not implemented. |
| Click List view | The view does not change. | Source affordance has no observed working transition. |
| Click a material card | No material detail view opens. | Source affordance has no observed working transition. |
| Close the material form with X | Returns to the Materials screen. | Passed in both presentations. |
| Create Material → first Searching state | Does not automatically advance; requires a click on its search artwork. | Fixed in copy: automatic transition after 1.2 seconds. |
| First recommendations → Apply Dataset And Save Material | No transition observed. | Fixed in copy: closes the overlay and returns to the library. |
| Select another recommendation | The selected dataset does not change. | Source selection is not fully wired. |
| Advanced Dataset Search → type a requirement | Prompt does not accept text; the send arrow advances a predefined response. | Static source field. |
| Advanced search → second Searching state | Requires clicking the small “Searching…” text to reach results. | Fixed in copy: automatic transition after 1.8 seconds. |
| Advanced search results | Material subtitle changes from Steel, recycled content 50% to Silver 935. | Fixed in copy: Steel context retained. |
| Advanced search → send → second search label → results → Apply → confirmation → Apply Dataset And Save Material | Returns to the Materials library. | Linked presentation path is completable. |

## Audit checklist

- [x] Reproduce Micaela's dropdown screenshot.
- [x] Compare the failures against the original Figma prototype.
- [x] Check selection, text input, list view, material cards and form close.
- [x] Exercise dataset search, recommendations, advanced search, response and apply; record the nonworking and completable branches separately.
- [x] Check whether the source file permits direct repair or duplication into an editable copy: the original is Locked / View only, with Edit disabled; “Duplicate to your drafts” is enabled.
- [x] Repair the confirmed menu-stacking, search-transition, Apply action and context defects in a source copy; distinguish remaining static controls explicitly.
- [x] Retest the repaired flows inside the laptop on desktop and mobile.

The previous successful Add New → Create Material → recommendations test established that the linked presentation path could advance. It did not establish that the form inputs, dropdowns, every branch or save actions worked. Do not describe the prototype as fully functional on that basis.

## Repair route

Work in a separate editable copy of the original Figma file. Preserve the original file and actual design components. Fix the dropdown layout/selection and source transitions in that copy, then retest before replacing the embedded file.

An editable copy has now been created and verified: **Carbon Instincts — Portfolio prototype fixes**, file `3pEWT3Glckh4ooa7ANmZOB`, in the existing Micaela Dixon team Drafts. The copy exposes Design/Prototype editing controls. Original file is unchanged. Sharing has not been modified; no new embed is deployed yet.

### Verified source repair

The form auto-layout parent `1959:40268` used **Last on top**, which painted the Name field above the open Material type menu. Changing the copied parent to **First on top** restores the correct stacking. Playback now shows the three original Menu Item rows on an opaque white menu without the underlying Name label overlapping them. The menu's option-selection behaviour is a separate issue; it has not yet been repaired.

Additional copied-source repairs, each verified in playback:

- First loading frame `1341:41726`: After delay 1,200ms → its original Swap overlay destination.
- First Apply/Save button `1959:40313`: On click → Close overlay, returning to the library.
- Advanced loader Subheader Container `2031:25259`: After delay 1,800ms → its original results destination.
- Results subtitle `2031:25386`: corrected to the existing Steel, recycled content 50% context; checked for readable two-line wrapping.
- Advanced flow: Send → automatic results → Apply → original confirmation → final Save → library passes.

The local website now targets the corrected copy. Independent in-app-browser verification confirms anonymous loading, the corrected file key, and normal/expanded laptop fit. The copy already allowed Anyone can view; no sharing settings were changed. Embedded-flow verification now passes; the combined public preview is the final deployment check. Text inputs, placeholder dropdown options, alternative dataset selection, List view and material-card branches remain source-static. These limits must remain explicit in the handover; no real data creation or backend calls are claimed.

## Integrated interaction verification

Chrome checks pass at desktop and 390×844 mobile sizes using the website's actual laptop embed and `case.js?v=20261207-r10`:

- Normal mode: Add New → clean open Material type menu → Create → automatic recommendations → first Save → library.
- Expanded mode: Create → automatic recommendations → Advanced → Send → automatic results → Apply → original confirmation → Save → library.
- Tap alignment, bezel fit and bottom form actions remain intact. Mobile still displays a scaled desktop design; its content is necessarily small at 390px.
- Browser viewport was restored after checks. Production remains unchanged; the combined review deployment is tracked in NEXT-REVISION-CHECKLIST.md.

The original published Framer case and two local portfolio exports were also checked for an already-built functional Carbon demo link. None was exposed in their links/embeds; the written case mentions Lovable/V0 prototyping without linking those demos.
