# HOUSE: Main checkpoint, 2026-12-19

> Superseded for pickup by [the Main handoff, 2026-12-19](HOUSE_MAIN_HANDOFF_2026-12-19.md); this checkpoint stays as the detailed record.

Main 7 took over from `HOUSE_MAIN_CHECKPOINT_2026-12-17_late.md` with Jason's immediate safety commission (O24 and O25). Decision 74 stays separate and was not touched. The rulings index (2026-12-19 lines, Decisions 76 ruled) and Decisions 77 are the record; this note says where things stand and where to pick up. Verify against current main before acting.

Revisions read: HOUSE `a0cbfe6`, DOOR `fc4f846` (its `index.html` is byte-identical to the `426f47b5` the O24 investigation tested, sha256 `7ded8ff4…c63c7`), CODEX `436cbeb` (the revision O25 tested). No open PR duplicated this work. The commission's evidence bundles stay outside every repository.

## O24: DOOR, an anaphylactic resident's own plate (implementation, draft PR, not merged)

**Ruling** (rulings index, 2026-12-19): held off the plate that records their allergen AND a red stop on their row until a safe alternative is verified; naming an alternative or acknowledging a warning does not establish suitability; nobody disappears from the work.

**Confirmed on current main (invented data):** only the regular meal's ticks decide the hold (`computePlatingData` passes `mealFlags` alone to `getAnaphConflictRooms`). Sesame recorded on the vegan or halal plate left a sesame-anaphylactic resident on it under a plain "No sesame", with no alert and no red. Answering an unanswered halal main truthfully as containing sesame turned the red UNRESOLVED row into that plain line (it held after reload). The investigators' regression (`regression_o24.mjs`) gave red 2/5 on `fc4f846`, as on `426f47b5`.

**The fix** (DOOR branch `claude/cool-ptolemy-4xhffm`; revised after independent review round 1):
- `doorAnaphPlateHolds` with `doorAnaphPlateRecorded`: after ordinary seating, the plate each anaphylactic resident is actually seated on is read for what it is *recorded* to contain: its CONTAINS line less what DOOR carries forward as a precaution (missing evidence is not a recorded conflict), plus the no-pork dish box, the soft or plain plate this resident is picked for when there are several, and the halal plate's recorded dishes when its typed main is unanswered. A clash moves them into the anaphylactic section, counted there once. A roommate moves when the plate they are seated on records the anaphylactic roommate's allergen; an anaphylactic resident held for a roommate stays ANAPHYLACTIC on their row.
- The row (one owner, `doorAnaphPlateHoldRowWords`, sheet and workbook): `ANAPHYLACTIC · Held off the <plate> plate · UNRESOLVED — Do not serve the <dish> (<allergen>). Supervisor to confirm an alternative before service.` The last part is the approved R302 words (`doorHalalUnresolvedRow`); "Held off the … plate" is new, so the plater never reads it as "the plate minus that dish". A roommate's words name the room they protect.
- Residents the regular meal already holds are unchanged (Decisions 76 (d)); round 1's extra stop for them depended on an unrelated plate and was removed.
- The alert names the plate they sit on ("The plate they are seated on records an anaphylactic allergen — Do not serve it to Room …") and claims no replacement for them; in a mixed meal "They get" names only the rooms the meal holds.
- The section line never offers the named separate meal as the meal of a room held off its own plate: with only such rooms it reads "UNRESOLVED — Supervisor to confirm an alternative before service (<meal>, the separate meal named, is not confirmed for these rooms)"; in a mixed meal "<meal> — prepared separately, for Rooms <the rooms the regular meal holds>" (review round 2).
- No new download block: a plate-only hold with no separate meal named is state `plate-hold` (section line "UNRESOLVED — no separate meal named. Supervisor to confirm an alternative before service"). NOT READY for an unnamed separate meal on a regular-meal hold is unchanged.
- The editor's seat preview (`doorSeatsForFacts`) uses the same reader without the meal's boxes, so it misses holds on the no-pork box, halal sides and kitchen-named answered plates; the intake preview (`routeResident`) and the editor's anaphylactic outcome count read the regular meal only. Display only; the sheet and the workbook hold.

**Tests:** new gate `tests/browser/o24_plate_hold.mjs` (37 checks, each needing the hold AND the stop; red 22/37 on `fc4f846`, 37/37 on the branch), added to CI. Slice B's gate checks 9e and 9g now expect a recorded conflict on a kitchen-named plate to hold the resident (Decisions 76 (c)); the approved words are unchanged. The identity gates (`plain_plate_options`, `library_recipe_lookup_boundary`) pass unchanged: on the frozen real-menu copy (three anaphylactic residents) all 84 sheets are byte-identical, so nobody on that copy is newly held. Node lane: 1494 pass, 0 fail. `menu_flow_f6_delivery` fails 3 to 4 timing checks in this container on unchanged main as well (environmental, not this change).

**Before and after, as the plater reads it** (O24 matrix S1, sesame on the vegan and halal plates only): before, R202 sat in the vegan list reading "No sesame" in plain type, counted on the vegan plate. After, R202 is in the anaphylactic section, red: "ANAPHYLACTIC · Held off the vegan / vegetarian plate · UNRESOLVED — Do not serve the Synth Tofu Stir-fry (sesame). Supervisor to confirm an alternative before service."; the vegan total drops by one; the anaphylactic total rises by one.

**Downstream:** no published shape changes. The values move: `routing_by_meal.json` counts and `_components` follow the plating engine, so a held resident leaves the vegan or halal count and joins Anaphylactic Alternative (EXPO plans one fewer of that plate). Labels read the anaphylactic section and print ANAPHYLACTIC for them. Nothing was published.

**Jason's ruling on Decisions 76 (2026-12-19):** (a)–(f) approved as proposed, (d) keeping today's regular-meal behaviour; the suitability of named alternatives carried into Decisions 74; confirm mixed services and downstream counts, finish the checks and report before merge. Decision 77 stays open.

**Mixed service (one meal with a regular-meal hold and plate holds), checked after the ruling:** each resident is held once, by the right rule, with the right row (regular-meal rooms plain ANAPHYLACTIC with the separate meal; plate-held rooms red with their stop; roommates of both kinds); "They get" names only the regular-meal rooms; counts add up. One fold: with the separate meal not named, the DRAFT banner and NOT READY listed the plate-held rooms as waiting for the meal; they now list only the rooms the meal is for (gate check 4j; independently rechecked).

**Downstream (published values move, the shape does not; traced read-only at EXPO e1b1e7f, HUB 470b072, CODEX 436cbeb, PROOF 0f1092e, HUB functions run on before-and-after numbers):** no reader loses a held resident's meal or double-counts. EXPO and HUB size vegan and halal cards from `_components`, which fall as intended (a dish that falls to 0 keeps EXPO's typed amount: over, never under); HUB's recipe links scale down; CODEX's batch totals keep every section and hold a drop for 7 days; PROOF's meal totals are unchanged and its plant-forward share falls truthfully (held residents are no longer vegan plates). Nobody tells a plate-held room "today's meal contains" its allergen (EXPO and HUB conflict lines read the regular meal only). Follow-ups, none blocking: (1) EXPO and HUB size a halal frozen item from the Regular count when Halal is missing or 0 (existing rule, `index.html` 29436 / 77482 in EXPO, `frozenServeCount` in HUB); if every halal resident on such a meal is held, the item is over-ordered; (2) EXPO's "plated" premise (Anaphylactic Alternative > 0 proves the lockout ran) is weaker now that a plate hold alone makes it true; (3) no app sizes or schedules the separate anaphylactic meal itself (only DOOR's sheet carries it; more residents now rely on it) — for Decisions 74.

**Review notes kept, not changed:** the section header lists each held resident's whole anaphylactic list, not only the allergen that held them; the no-pork reader reads the no-pork dish box only (its shared sides are on the meal's own ticks, which the regular hold reads); an unanswered halal main whose plate also names a pork dish skips the halal-side reading (rare).

**Not tested:** a real `window.print()` dialog or PDF, the labels workbook, Compliance Review, EXPO and HUB downstream, breakfast and lunch, soft plates with several alternatives (no single plate string: slice B's row still applies there), linked CODEX recipes on the vegan or halal plate (the dish naming reads their feed allergens as the halal reader does).

**The "DRAFT — could not be assessed" alert** the investigators saw after a download: DOOR renders the plating preview once at start-up on the hidden Plating screen, before its data is ready, and it reads DRAFT there; every path that shows or prints the sheet renders it again (confirmed). The alert was that hidden element. Not a service risk; the exact start-up error was not pinned. Untidy, not commissioned.

## O25: CODEX, which HACCP instruction has authority (assessment only, no implementation)

Reproduced independently on CODEX `436cbeb` with invented recipes, every outside request aborted:
- **Confirmed:** a method saying "Use within 30 days. Reheat to 110 F" prints on the Cook's Card as written while the HACCP card prints 10 days and ≥165 °F; neither paper names the other.
- **Confirmed, reframed:** Check & save (`_cxBeforeSaveChecklist`) looks for words, never values (cooling via `_cxSaysCooled`, reheating by a word list; a todo only when a word is missing). A correct, a wrong and a dangerous method all read "Cooling and storage — done". The investigators' "correct control" never mentioned reheating, so its 165 °F todo was right: the check is blind to numbers, not rewarding bad ones.
- **Confirmed:** an incomplete method ("Simmer.", no kind, no portions) prints a confident "P1 — No-cook / cold · Non-TCS" HACCP card with no verify note. A recipe with no method gets a hold read from a method CODEX generated, which the Cook's Card does not show.
- "Vac bag" moving 7 to 10 days and adding C. botulinum is designed and correct for a reduced-oxygen pack; the defect is that the card does not say which words made it read the dish as bagged. A non-bagged card still names its step "Chilled / ROP hold + transport".
- **Authority:** `haccp/HACCP_PLAN.md` is "DRAFT v0.1", its Food Safety Lead unnamed and its critical-limit sign-off open; it has no vac-bag hold at all. EXPO-2 (10-day vac-bag use-by) and the 2026-11-01 CODEX tables are Jason's rulings, not a signed plan, and no site has verified them. Jason's "as food-safety owner" approvals in the index cover DOOR plating, not HACCP limits. Decisions 22 (one source per rule, values to be verified then approved) and register C10a (owner-table limits on the Cook's Card, Proposed, gated on the safety owner) already cover the ground; the C10h method-number reader (`tests/helpers/edition_library.mjs` `safetyFacts`) can be reused.

**Jason, 2026-12-19 (rulings index):** he establishes and approves CONC's internal kitchen food-safety procedures; no formal HACCP plan is in force; in practice nothing is kept past seven days; the 10 days was intended for edge-case flexibility; neither his clarification nor the software ceiling approves a limit or an extension. A separate strategy inquiry is commissioned. The rest of Decisions 77 stays open; CODEX implementation is held. Evidence kept in `docs/investigations/O25/` (the investigators' bundle, Main's reproduction, the hold census).

**Conflicting staff instructions, found the same day and sent to him for review:** [HOUSE_HOLD_LIMIT_CONFLICTS_2026-12-19.md](HOUSE_HOLD_LIMIT_CONFLICTS_2026-12-19.md). The 10 reaches staff from one CODEX number (HACCP cards for 79 recipes and 70 templates, Guides, templates, method snippets; two recipes type it in their own method) and one EXPO profile value ("keeps up to 10 days"; the scheduler may place a cook 8 to 10 days ahead; a 14-day catch-all for chilled food that is not bagged). HUB's published board holds nothing past 7 days. No reheat or hot-hold instruction below 165 °F / 140 °F was found. Nothing changed.

**Recommendation** (Decisions 77, parts still open): the smallest defensible change is (1) Check & save compares the method's temperatures and use-by days against `CX_SAFE_TEMPS` / `CX_HOLD_LIMITS` for the card's own class, a stop when less safe, quiet when stricter; (2) both papers print the contradiction ("Method says X; this card says Y"); (3) the HACCP card says what it inferred from (the words that made it bagged, a generated method, a missing kind, with "verify on-site"). It must not change a limit, let a method override a table, rewrite author text, block methods with no numbers, or invent a signature. 

## Interim hold ceiling (Jason, 2026-12-19; for his review, not merged)

**CODEX** (branch `claude/cool-ptolemy-4xhffm` in conc-recipe-hub):
- `CX_HOLD_LIMITS` keeps `vacBagCookChillDays: 10` recorded and open. It gains:
  - `interimCeilingDays: 7`;
  - `ceilingWords` ("CONC interim operational ceiling, not a validated HACCP limit");
  - one capped reader, `staffDays(key)`, returning min(limit, ceiling).
- Every staff-facing day count reads `staffDays`: the HACCP card CCP-3 and Hold line (with the words), Guides ("7 days at most", with the words), label snippets, the method generator and the template `{{days:}}` token.
- Data edition `2026-12-19-interim-hold-ceiling`: the two seed methods that typed ten days (Vegan Baked Pasta step 6, Halal Glazed Chicken step 3) say 7. The feeds are rebuilt and resealed.
  - The Vegan Baked Pasta Library settlement is re-pointed. The CONC Library copy follows only after he approves the merge (`edition-library-check --apply`). No live data changed.
- **Draft PR: [conc-recipe-hub#505](https://github.com/kennedyjasondavid-eng/conc-recipe-hub/pull/505)**, head 7293c5b, for Jason's review. Not merged.
  - **New gate:** `tests/interim_hold_ceiling_gate.mjs`, 20 checks; 16 of 19 fail on main.
  - **Fix found while updating gates:** the method engine's own `{days:}` filled the hold days straight from the table, so 108 template methods and 53 drafts still said "use within 10 days". Fixed, and the engine now falls back to the ceiling too.
  - **Re-pins:** every gate that pinned the old words was re-pinned, and frozen lists and digests re-taken. A word diff shows only 10→7 or the ceiling words.
  - **Test results:** node lane 455/455; full suite with Chromium 593/593 on a clean run of 7293c5b; GitHub `tests` check green.
  - **Independent review:** round 1 found five browser gates, the Library copy, an engine fallback that failed open, and the approval wording. All were folded, and the recheck was clean.
  - **Required after merge, with Jason's go:** the CONC Library copy of Vegan Baked Pasta still says 10 days until its shared save is written (`edition-library-check --apply`). The correction is not complete until then. Re-stamp the approval date after that.
  - **Question for Jason:** should CCP-3's "a longer hold would need a validated barrier" add "and the food-safety owner's approval"?
  - **Recorded follow-up, not built:** Check & save has no check for a typed use-by past the ceiling, so methods already saved on devices may still say 10 days.

**EXPO (read-only; proposal, no code):**
- **Today:** 10 is EXPO's hard stop everywhere: the placement loop, scoring, the default keep, move refusal, the board error and the Publish hold. The 7 is soft: a scoring penalty, fridge relief, and the card note "past the usual 7; keeps up to 10 days". Automatic placement reaches 8 to 10 only when no day from 1 to 7 fits. A device's "usual" Settings value can itself be set up to 10.
- **Proposal:**
  - One new profile value, `holdLimits.interimCeiling: 7`, read through one reader as min(ceiling, use-by). `vacBagged` / `vacOverride` / `nonBaggedCeiling` and EXPO-2's meaning are untouched.
  - Every bound becomes min(existing, ceiling). Shorter keeps, hotel-pan 4, raw 3 and frozen 30 are untouched.
  - New moves, pins and Job Edit lanes past 7 are refused ("past CONC's 7-day interim operational ceiling"; not "use-by" or "HACCP").
  - Saved plans are never re-placed silently. A "What the board needs" stop names each one with Move it closer / Drop it, and holds Publish until a supervisor acts.
  - A saved Settings value above 7 shows as "read as 7".
  - Raw seasoning and marinade preps are not counted as holds.
- **Gates to re-pin:** `vac_hold_10_gate`, `soft_bag_lead_gate`, `job_edit_j7_bag_lead_gate`, `k3_bag_usual_gate`; possibly `custom_flow_hold_gate`, `settings_by_kitchen_gate`, `dc12_custom_keeps_range_gate`, `cycle_wrap_lead_gate`.
- **Open question for Jason:** do cooked sauces and companions (exempt from EXPO's hold checks today; `cycle_wrap_lead_gate` pins a Carnitas Sauce placed 10 days ahead) come under the ceiling?

**The 14-day chilled-food fallback (`nonBaggedCeiling`), separately:**
- It is v7.1's old 14-day override ceiling. EXPO-2 cut the vac-bag value to 10 on 2026-11-01. The 14 was kept so the not-bagged class would not change. It was never ruled as a use-by.
- It acts only in EXPO's board check (a fatal error past 14 for cooks that are not bagged; sauces and companions exempt). It does not bound placement.
- A chilled, not-bagged dish can be moved past 7 today: up to 10 after a "go ahead", and 11 to 14 is not refused. It contradicts CODEX's 7 and EXPO's own hotel-pan 4.
- It has never reached a published board. The interim ceiling would cover it; its permanent value belongs to the HACCP inquiry.

**Existing production commitments (verified on the published board, 2026-12-17, release `rel_000065`, and the latest snapshot):**
- Nothing is held past 7 days.
- Seven vac-bagged cooks sit at exactly 7: Pork, Halal Chicken and Vegan Mushroom Carnitas; Butter Chicken; Butter Chickpeas; Pulled Pork Sandwich; Beef Stew.
- One shared-plan setting raises Beef Stew's keep to 8. It is allowed, not used.
- Six raw preps fall 8 days before their meal: carnitas seasonings, beef trim, pulled-pork seasoning, butter-chicken prep, griot marinade. Each is the day before its cook, not cooked food held.
- 30 dishes carry a keep of 10, plus Seasonal Soup and Refried Beans at 8 and the cold-advance default at 8. These are allowed, not scheduled past 7.
- Not checked: device-local Settings and unsaved device moves.

## State at handoff
- **O24 is done.** Jason approved DOOR #399 at `2cab2ade` as food-safety owner. It was merged as `5078ee8` (squash; the tree is identical to the approved commit). The Pages deploy is green and the served `index.html` sha256 matches the merge. DOOR tests on main passed after the merge. Recorded: register D30f (O24, Done); the timing failure as register A29a for separate follow-up; refinement archive edition 2026-12-19. Before approval: four review rounds; gate 37/37 (22 red on main); node lane 1494/0; browser lane 108/109.
- HOUSE record PR (this checkpoint, Decisions 76 and 77, the 2026-12-19 rulings line): draft.
- Merged and deployed: DOOR #399 only, with Jason's approval. Nothing else merged, deployed or published. The CODEX interim correction is separate, for his review.

## Next
1. Done: DOOR #399 merged and verified. Follow-ups: register A29a (timing gate); the downstream trace's three notes.
2. Jason: review the hold-limit conflict list; Decisions 77's remaining choices wait on his strategy inquiry. No CODEX work until he rules.
3. Then the 2026-12-17 checkpoint's queue (S5b outstanding; Decisions 74 as its own inquiry).

## Ways of working (kept)
One independent review per slice and a recheck of every fold; invented data only; DOOR browser gates one at a time with no code edits mid-run; in a cloud clone link `node_modules/playwright`, `xlsx-js-style` and `jszip` and exclude `node_modules` in `.git/info/exclude`.
