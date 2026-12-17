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
2. **OUTSTANDING: S5b** (Main's, not started, not commissioned; Jason, 2026-12-17: keep it explicitly outstanding). The DOOR wording slice: keep the supervisor's chosen halal words in the halal main box's `displayText`, and never turn inherited text into a choice. Then the corrected S5b output goes to the next EXPO session, which adds the saved meal to EXPO's 2a fixture and confirms one halal job in the supervisor's words ([F3's handoff](https://github.com/kennedyjasondavid-eng/conc-kitchen-expo/pull/745#issuecomment-7803288791) §4). Until then EXPO gives Check in DOOR for S5b (honest wording).
3. **Decisions 74: the first-principles assessment**, with fresh context, investigation and design only. Its full scope is the whole of Decisions.md row 74: its commission inputs, its method and inputs (a) to (f), with the rulings index for 2026-12-16 and 2026-12-17 and F3's handoff §4 and §5. The strands, so none is missed:
   - **Plate composition:** derive each plate from the dishes actually served. Covers the lead case S26 and S26u (control S28), pork on the halal plate, and meals with the same dishes read differently by creation path (words versus boxes). Also the counted-versus-intended gap (S19/S20), halal certification and suitability, and one plate-composition foundation for allergens, dietary needs, routing and production.
   - **Recipe identity and its link to production planning:**
     - aliases (the "beef sausages" alias, ruled retired as a production authority; the retirement itself is not started);
     - look-alike matching as a planning authority (halal mains now Needs a plan; regular, vegan and side paths still look-alike);
     - DOOR links ignored beside a pork box;
     - divergent planning paths (the Rex lunch path's halal extras; only the first halal main box read without words; leftover halal words on a certified Rex lunch);
     - the frozen CODEX fixture's chicken-al-pastor planner key;
     - "Use this plan" acceptances of halal look-alikes in shared state;
     - a pork box linked by a recipe ID the feed does not know, shown under other words (F3: unresolvable by rule without meat detection).
   - **Row 74's commission inputs:**
     - Session F's lamb, goat and veal finding, and the frozen Wk1 THU sausage lunch;
     - meal ticks that carry the halal plate's meat on pork days;
     - four separate meat-word readers;
     - plurals the editor's meat words miss ("Beef Sausage" read as pork where "Beef Sausages" is not; meatballs, tenders, wings);
     - uncertified beef read as certified by DOOR and not by EXPO, and DOOR's menu reader marking non-pork meat halal-certified unless a halal option exists;
     - Decisions 73;
     - D30c 2c's carried items.
   - **The 2026-12-17 plate-composition symptoms:**
     - the inherited DAIRY check on the halal plate;
     - the dairy conflict on the vegan plate;
     - an UNRESOLVED row that does not establish what the resident receives;
     - 2b's input that a standing house fallback sets the usual accommodation, not suitability.
   - **F3's DOOR-side inputs:**
     - the Wk4 FRI Tandoori box on EXPO's frozen test menu (the Oct 5 edition) carrying the meal's pork flag;
     - a typed halal main that Edit Menu leaves out of the words.
   - **S19/S21:** Main read them as sized to DOOR's count; EXPO gives Needs a plan cards with no amount. The disagreement stands. Sizing from DOOR's counts would be new EXPO work, not commissioned.
   - **Inherited, entered and confirmed facts:** the order-dependent outcomes and four review folds of DOOR #398. Its rules I1–I5 and the exhaustive 500-sequence probe are kept as the testing approach. Carried ticks still print as plain CONTAINS under Change this meal and every-week edits, and a copied dated meal keeps them.
   - **Uncertainty at its source:** the 42 of 56 frozen lunches and dinners with an unanswered typed dish (78 dishes by cause). The 57 kitchen-named plates with no recorded allergens, and why establishing a named plate and its composition are separate exercises. Partly answered plates and the unnamed house default.
   - **Historical test dependencies:** frozen single-menu records doubling as fixtures for unrelated rules, so a data correction reddens unrelated gates. EXPO has 7 gates on the older Wk4 TUE al pastor record, 2 on the Wk4 FRI Tandoori record and 5 using FROZEN_MENU_HALAL_SETTLED (helper `tests/_door_halal_named.mjs`). Each of those gates now settles its record through DOOR's input, keeping its purpose. The 7 on the al pastor record:
     - approved_aliases;
     - board_rules_invariants;
     - planner_keys_adobo;
     - promotion_pins;
     - unverified_roster;
     - lasagna_sauce_names;
     - my_changes_by_meal.

     DOOR's identity gates switch deliberate sheet changes off. Frozen fixtures act as test authority. Jason's method (2026-12-16, row 74):
     - start from INSIGHTS on live versus frozen tests and from HOUSE #241;
     - sample Glazed Halal Chicken, al pastor, frozen vegetables, lasagna sauce and permanent schedule decisions;
     - name the kitchen failure each test catches;
     - vary an unrelated fact on invented inputs, then break the protection and check the test fails;
     - follow saved-choice drift;
     - keep meaningful historical examples;
     - report the smallest justified changes.
   - **Renovation-era assumptions** (Jason's historical context): Reno mode was built against an immovable deadline on a static menu, when hardcoding was explicitly authorised. Recover each decision's scope, circumstances and purpose. Look for local truths that became universal rules and compatibility mechanisms that outlived their purpose: recipe identity, aliases, scheduling, verification, hard pins and per-dish exceptions keyed to one menu's text, word-swap invention and site-wide certification constants (both retired). Aim for multiple menus and kitchens, different preparations sharing familiar names, and deliberately shared production. Preserve operational knowledge and safety protections, and investigate each dependency before recommending removal.
   - **Method:** apply the warning-fatigue lens throughout. Bring before-and-after examples and a sequence of independently reviewable changes. Bring the assessment and proposed direction to Jason before any implementation.
   - **Decisions 75** (dated meals: one mechanism with an optional occasion; Special Meals kept as a kitchen concept) comes later.
4. Then the queued Christmas DOOR findings and Jason's open decisions (71, 72, 57–62; C10k; the 13 recipe contradictions; B30d).

## Ways of working (unchanged, plus what this session learned)
- One independent review per slice and a recheck of every fold; Jason approves safety and data changes before merge; Main may merge green, reviewed record PRs; invented data only.
- DOOR browser gates one at a time, no code edits mid-run. In a cloud clone: `git fetch --unshallow`; link `node_modules/playwright` (and `xlsx-js-style`, `jszip` for the workbook gates) and exclude `node_modules` in `.git/info/exclude`.
- Identity gates (`library_recipe_lookup_boundary`, `plain_plate_options`) compare sheets byte for byte: a deliberate sheet change switches itself off there, as D30b, B30f and B do.
- A browser gate with a frozen page clock must move the clock between saves that write the change log (entry ids are the save time).
- For state machines in the editor, an exhaustive short-sequence probe against stated invariants found what single-path checks missed.
