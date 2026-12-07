# Dedicated work page

## Implementation

- [x] Separate full-page `/work/` with Case studies selected by default.
- [x] Six case cards use actual animated previews, clear titles, summaries and quiet topic tags.
- [x] Interactions retain animated previews, flip details, AR video and links into the parent case.
- [x] Topic filter is separate from the view switch and applies to both views.
- [x] Responsive two-column case grid; one column on mobile.
- [x] Module-relative motion asset URLs work from both the homepage and nested work page.
- [x] URL, history and `portfolio-work-return` storage retain view, topic, motion preference and scroll.
- [x] Keyboard view switching, focus states, reduced motion and global pause.
- [x] Desktop browser check of both views, filters, animated cards and flip-back behavior.
- [x] Mobile browser check of filters, AR details, pause and horizontal overflow.
- [x] Case navigation and Back / Work-link return restore state and position.
- [ ] Root integrated review before deployment.

## Integration

Metadata comes from `dist/work-projects.js`: projects, topics, interactionTags and caseHrefForInteraction. Case links may return to bare `/work/`; the page restores the last saved state. Direct links with `?view=case-studies|interactions&topic=<id>` override the saved view/filter. Existing homepage gallery APIs remain compatible.

## Verification

- Chrome desktop and 390 × 844 mobile: both views, topic counts, keyboard tabs, flip/Escape, paused motion, and no horizontal overflow.
- Shared Albums case link resolves to `#prototype`; Work link restores Interactions + Collaboration and scroll/focus. Browser Back restores the earlier view, motion preference and reading position.
- AR details remain normal card height and scroll to the bundled 42-second video.
- Fixed sticky-control position so changing a view or filter starts at the first result.
- Dedicated case previews support optional `project.previewSrc` while interaction previews retain the original focused motion.
- JavaScript syntax and owned-file whitespace checks pass; no console errors observed.
