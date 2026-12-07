# Scheduled work case study — 7 December 2026

## Sources

- [x] Read “Prototype scheduled jobs UX” chat (`01a13f85-8bb3-7f62-8cd0-8b154cf8975c`), including original engineer brief and recent implementation/review turns.
- [x] Locate actual `/Users/micaeladixon/Documents/AI Agents/agents-scheduled-jobs` prototype; read README, source components, stores, scheduling logic and design review.
- [x] Read `/Users/micaeladixon/Documents/ChatGPT/AI Agents_ Improvements/work/2026-11-30/scheduler/acceptance-review.md`.
- [x] Distinguish prototype simulation checks from staging findings. Preserve the partial acceptance status and outstanding phone/backend checks.
- [x] Identify the rejected inline timezone experiment; use accepted compact searchable-trigger direction in portfolio, with original Cascade autocomplete. Do not claim pixel equality to staged mobile sheet.
- [x] Preserve original source repo unchanged, and keep source/private evidence outside public output.

## Implementation

- [x] Add full `/work/agent-scheduling/` case: problem, role, decisions, native interactive prototype, review findings, delivery boundaries.
- [x] Keep portfolio off-white/light-grey shell; preserve actual product's original dark Cascade UI.
- [x] Embed full source App with native sidebar/header/composer, contextual offer, editor, management, receipts and discovery.
- [x] Source-native gallery detail; replace dim screenshot animation with crisp DOM controls, shared-clock playback and loop.
- [x] Five case decisions drive original controls: Suggest, Review, Stay in control, Understand a run, Discover.
- [x] Scope sample storage; no production API, scheduler execution, generation or ad spend.
- [x] Keep assets local, remove public private provenance and source maps, apply same-origin CSP.
- [x] Keep iframe focus and scrolling from pulling the surrounding portfolio page.

## Verification

- [x] Native build passes.
- [x] Existing source scheduling logic tests: 9 passed, 0 failed (DST, invalid dates/zones, filtering, duplicates, relevance and timing parsing).
- [x] Desktop native Review → timezone search → New York → Schedule → View task → Pause works; paused state displays no upcoming runs and Resume.
- [x] Case Review tab opens native form; receipt tab opens native result; native breakdown expands with source itemization and historical cap.
- [x] Discovery tab exposes original starter cards and illustration interaction.
- [x] Mobile 390px case and source form: single-column inputs, readable timezone trigger and fixed save footer; scroll remains inside frame.
- [x] Gallery starts with a legible contextual card and advances to original form/cost section; explicit pause holds state. Deterministic paused-clock QA verified Review (5s), Saved (13s), Paused (20s) and Repeat (23s), including direct jumps. Temporary QA harness removed.
- [x] Root independently checked full-case mobile create → New York → View task → Pause and return link.
- [x] Tightened gallery to a native 460px compact viewport at approximately 1:1, with separate readable crops of task/instructions, recurrence/timezone, credit cap, confirmation and management. Browser checked at 480 × 340.
- [x] Camera follows the shared clock without CSS transitions; paused clocks hold, direct seeks reach complete target controls, repeat resets. Fixed nested-focus scroll drift.
- [x] Gallery keeps the same scheduled task through confirmation, management and pause.
- [x] Root review preview deployment: https://b1aec868.portfolio-2026-62m.pages.dev/work/agent-scheduling/ .
- [ ] Micaela review before production.

## Publication context

Micaela has confirmed this work is shipped. The public case reflects that confirmation. Historical implementation and acceptance notes remain private evidence, not a public caveat about release status.

## Delayed parent-script readiness

- [x] Native child repeats its same-origin ready signal every 500ms while embedded, until the first supported parent scenario or gallery clock arrives. Cleanup cancels the retry timer.
- [x] Rebuilt native output; original scheduling project untouched.
- [x] Browser harness delayed the parent listener 3 seconds: 6 ready signals arrived before the listener, the seventh delivered Review, native Schedule task opened with Social content ideas, and no further ready signal arrived after acknowledgement. Temporary harness removed.

## Shipped-work polish

- [x] Remove public Evidence & boundaries/checkpoint section, its navigation entry, staging/QA commentary and Try CTA.
- [x] Describe shipped work with public design rationale; no invented metrics.
- [x] Restore original full-workspace falling/hover animation from source commit 632c351, preserving original assets and physics. Remove later tray/Gather stickers variation.
- [x] Map all four Cascade Gilroy weights to source-identical local font files; set native body and form typography explicitly.
- [x] Native build passes. Browser checks at desktop and 390px: original 21-piece drop and settled scene, pointer movement wakes physics, no Gather control, native headings/labels/buttons/inputs/textareas compute Gilroy-Fonts, no browser errors.
- [x] Original source checkout unchanged; source snapshots and private provenance remain outside public output.
- [ ] Root combined review preview and user review before production.
