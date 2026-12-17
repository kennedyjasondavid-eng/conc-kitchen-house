# HOUSE: Main checkpoint, 2026-12-17 (late, UTC)

A portable checkpoint from Main 6, which took over from `HOUSE_MAIN_CHECKPOINT_2026-12-17.md`. The register (D30c row), the rulings index (2026-12-17 lines) and Decisions 74 and 75 are the record; this note only says where to pick up. Verify against current main before acting.

## Done in this session
- **D30c slice 2b** (DOOR #398, branch `claude/epic-pasteur-ucpsem`): "Change this meal" / "Serve a different meal", a dated meal reopening as itself, copies to another date, no overwrite of another dated meal, the event name moving the meal whole between the two files. Jason's three design rulings, then two corrections (inherited allergen ticks; Undo Last).
- **Slice B** (same PR, separate commits): the R302 UNRESOLVED row for anaphylactic residents and their roommates on a plate with an unverified typed dish or a kitchen-named plate whose allergens are not recorded; a recorded conflict gives the conflict words.
- **Records:** HOUSE #246 (the three 2b rulings, Decisions 75), #249 (later rulings, Decisions 74 evidence, register, this checkpoint), #250 (F3's closeout and its Decision 74 inputs) and the closing record PR (merge, H8, archive edition 2026-12-17 (2)).

## State at handoff
- **DOOR #398: merged** as 9094967 with Jason's approval as food-safety owner at 978c350 (tree identical; Pages deploy green; the served index.html matches the merged file). D30c is Done in the register. Unexplained and kept on record: menu_flow_f6_served_order H8 failed once in the full browser lane at 978c350, then passed 3 of 3 reruns there and 2 of 2 on main; the change does not touch publish transport; no cause found. Refinement archive edition 2026-12-17 (2) written.
- **EXPO #745 (F3): merged** as EXPO 9a4e4000 with Jason's approval (final head f8d7b6c9; tree matches the approved 906c43ed; gates and Pages deploy green; live file matches). Session F3 is formally closed; its permanent handoff: [EXPO #745 comment](https://github.com/kennedyjasondavid-eng/conc-kitchen-expo/pull/745#issuecomment-7803288791). Its Decision 74 inputs are folded into Decisions 74 (f).
  - Outstanding from F3, none commissioned: the "beef sausages" alias retirement (ruled; a fresh session, after investigating dependents); a check of the shared plan's acceptedPlan for halal look-alike "Use this plan" acceptances; EXPO's verification of the corrected S5b output (owed by the next EXPO session once Main's S5b wording slice exists); operational: EXPO devices reload and Publish before HUB shows the new halal rows and cards.
  - S19/S21 sizing stays out of #745; sizing halal swaps and extras from DOOR's _components would be new EXPO work, not commissioned. Main read S19/S21 as sized to DOOR's count and EXPO gives Needs a plan cards with no amount: that disagreement stands. The counted-versus-intended gap is DOOR's (Decisions 74).

## Next
1. Done this session: #398 merged and verified, and the archive edition written (its EXPO entry leads with F3's stale-words before-and-after). No further implementation is commissioned.
2. **The S5b wording slice** (not started, not commissioned): keep the supervisor's chosen halal words in the halal main box's `displayText`, never turning inherited text into a choice; then the next EXPO session verifies the corrected S5b output (F3 is closed; [its handoff](https://github.com/kennedyjasondavid-eng/conc-kitchen-expo/pull/745#issuecomment-7803288791) §4).
3. **Decisions 74**, with fresh context: plate composition, recipe identity and its link to production planning, inherited/entered/confirmed facts (rules I1–I5 and the 500-sequence probe), the 42/56 unverified dishes and the 57 unanswered kitchen plates, and Jason's historical context (Reno-era scope). **Decisions 75** (dated meals: one mechanism with an optional occasion?) later.
4. Then the queued Christmas DOOR findings and Jason's open decisions (71, 72, 57–62; C10k; the 13 recipe contradictions; B30d).

## Ways of working (unchanged, plus what this session learned)
- One independent review per slice and a recheck of every fold; Jason approves safety and data changes before merge; Main may merge green, reviewed record PRs; invented data only.
- DOOR browser gates one at a time, no code edits mid-run. In a cloud clone: `git fetch --unshallow`; link `node_modules/playwright` (and `xlsx-js-style`, `jszip` for the workbook gates) and exclude `node_modules` in `.git/info/exclude`.
- Identity gates (`library_recipe_lookup_boundary`, `plain_plate_options`) compare sheets byte for byte: a deliberate sheet change switches itself off there, as D30b, B30f and B do.
- A browser gate with a frozen page clock must move the clock between saves that write the change log (entry ids are the save time).
- For state machines in the editor, an exhaustive short-sequence probe against stated invariants found what single-path checks missed.
