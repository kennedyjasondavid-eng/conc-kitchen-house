# HOUSE: Main checkpoint, 2026-12-17 (early, UTC)

A portable checkpoint from the Main session that took over from `HOUSE_MAIN_HANDOFF_2026-12-16_late.md`. The register (D30c row), the rulings index and Decisions 74 are the record; this note only says where to pick up. Verify against current main before acting.

## Done since the handoff
- **DOOR #397 (D30c 2c)** merged as 1144fc0, verified (tree identical to the approved 8a99cd9, patch-id equal). It carries the R302 UNRESOLVED row Jason approved (rulings index, 2026-12-17). The deploy succeeded and the served page carries the code.
- **Shared scenarios S19–S28** (`docs/service-workplan/D30C_2C_SHARED_SCENARIOS_2026-12-17.json`) are for Session F3, through Jason.
- **Records** (this PR): the register, Decisions 74 inputs, the warning-fatigue ruling (standing) and refinement archive edition 2026-12-17.

## In flight
- **EXPO #745 (Session F3):** still a draft; F3 is still folding, so check the PR for its current head. It carries the interim rule: no halal job for a halal-line choice DOOR ticks pork. F3 checks it against S19–S28 when they arrive through Jason. It merges with or after #397, on Jason's word.
- **Decisions 74:** commissioned. Its lead case is pork on the halal plate (S26, S26u, control S28). Investigate together, before further individual fixes:
  - the plate-composition symptoms;
  - meals with the same dishes read differently by creation path (words versus boxes);
  - EXPO's historical-test question.
  Apply the warning-fatigue lens throughout. A priority before staff reliance.

## Next
1. **D30c 2b:** "Change this meal" / "Serve a different meal". The design is approved (rulings index, 2026-12-16; mockup `docs/refinement-archive/2026-12-16-2/images/d30c_change_or_replace.png`). Code to start from in DOOR `index.html`: `doorRenderWhenChoice`, `doorJustOnPickDate`, `doorSaveJustOn` (it builds the dated entry from the editor through `doorWriteEditorMeal` and `doorMealCopy`). Open points to settle before building:
   - which boxes count as entered work and are kept when switching;
   - what "genuinely empty" clears (the halal main, the anaphylactic meal, plate ticks, kitchen alternatives, dish links, meal marks), while resident requirements and protections stay;
   - reopening a dated meal. `doorJustOnTarget` refuses a date that already has a swap or special meal ("Revert it from Active Swaps first"), so restoring the saved meal is new behaviour.
2. **The S5b wording slice.** Keep the supervisor's chosen halal words in the halal main box's `displayText`, and never turn inherited text into a choice. Then send the corrected S5b output to F3.
3. **Decisions 74,** with fresh context. Then the queued Christmas DOOR findings and Jason's open decisions (71, 72, 57–62; C10k; the 13 recipe contradictions; B30d).

## Ways of working (unchanged)
One independent review per slice and a recheck of every fold; Jason approves safety and data changes before merge; Main may merge green, reviewed record PRs; invented data only, never DOOR resident, routing or registry files or `published_*`; DOOR browser gates one at a time, no code edits mid-run. In a cloud clone, a gate that reads an old commit needs `git fetch --unshallow`; a scratch worktree needs a `node_modules` link for ES-module imports.
