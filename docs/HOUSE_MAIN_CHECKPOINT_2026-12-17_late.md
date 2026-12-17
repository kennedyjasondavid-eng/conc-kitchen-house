# HOUSE: Main checkpoint, 2026-12-17 (late, UTC)

A portable checkpoint from Main 6, which took over from `HOUSE_MAIN_CHECKPOINT_2026-12-17.md`. The register (D30c row), the rulings index (2026-12-17 lines) and Decisions 74 and 75 are the record; this note only says where to pick up. Verify against current main before acting.

## Done in this session
- **D30c slice 2b** (DOOR #398, branch `claude/epic-pasteur-ucpsem`): "Change this meal" / "Serve a different meal", a dated meal reopening as itself, copies to another date, no overwrite of another dated meal, the event name moving the meal whole between the two files. Jason's three design rulings, then two corrections (inherited allergen ticks; Undo Last).
- **Slice B** (same PR, separate commits): the R302 UNRESOLVED row for anaphylactic residents and their roommates on a plate with an unverified typed dish or a kitchen-named plate whose allergens are not recorded; a recorded conflict gives the conflict words.
- **Records:** HOUSE #246 (the three 2b rulings, Decisions 75 on dated meals), and this record PR (later rulings, Decisions 74 evidence, register).

## In flight
- **DOOR #398:** awaiting Jason's approval as food-safety owner at its final reviewed and tested head, 978c350 (the register names it; a later head only if re-folded). Every slice independently reviewed and every fold rechecked. Before asking for approval, Main runs the full browser lane at that head, confirms GitHub CI, and rewrites the PR description to that head (it described 05e5330 until then). Merge on Jason's word only; B must not reach staff after the tick removal, which one merge guarantees.
- **EXPO #745 (F3):** held for F3's ruling 3 correction (a typed dish with no established recipe identity gets Needs a plan, never a look-alike production chain). S19/S21 sizing stays out of #745. F3 is also investigating the "beef sausages" alias read-only.

## Next
1. After #398 merges: verify the merge (tree and patch-id against the approved head), the deploy, and write the refinement archive edition for this period (before-and-after pictures are on invented data: the change-or-replace panel, the R601 rows).
2. **The S5b wording slice** (still not started): keep the supervisor's chosen halal words in the halal main box's `displayText`, never turning inherited text into a choice; then send F3 the corrected S5b output.
3. **Decisions 74**, with fresh context: plate composition, recipe identity and its link to production planning, inherited/entered/confirmed facts (rules I1–I5 and the 500-sequence probe), the 42/56 unverified dishes and the 57 unanswered kitchen plates, and Jason's historical context (Reno-era scope). **Decisions 75** (dated meals: one mechanism with an optional occasion?) later.
4. Then the queued Christmas DOOR findings and Jason's open decisions (71, 72, 57–62; C10k; the 13 recipe contradictions; B30d).

## Ways of working (unchanged, plus what this session learned)
- One independent review per slice and a recheck of every fold; Jason approves safety and data changes before merge; Main may merge green, reviewed record PRs; invented data only.
- DOOR browser gates one at a time, no code edits mid-run. In a cloud clone: `git fetch --unshallow`; link `node_modules/playwright` (and `xlsx-js-style`, `jszip` for the workbook gates) and exclude `node_modules` in `.git/info/exclude`.
- Identity gates (`library_recipe_lookup_boundary`, `plain_plate_options`) compare sheets byte for byte: a deliberate sheet change switches itself off there, as D30b, B30f and B do.
- A browser gate with a frozen page clock must move the clock between saves that write the change log (entry ids are the save time).
- For state machines in the editor, an exhaustive short-sequence probe against stated invariants found what single-path checks missed.
