# HOUSE: Main checkpoint, 2026-12-19

Main 7 took over from `HOUSE_MAIN_CHECKPOINT_2026-12-17_late.md` with Jason's immediate safety commission (O24 and O25). Decision 74 stays separate and was not touched. The rulings index (2026-12-19 line) and Decisions 76 and 77 are the record; this note says where things stand and where to pick up. Verify against current main before acting.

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

**Tests:** new gate `tests/browser/o24_plate_hold.mjs` (36 checks, each needing the hold AND the stop; red 21/36 on `fc4f846`, 36/36 on the branch), added to CI. Slice B's gate checks 9e and 9g now expect a recorded conflict on a kitchen-named plate to hold the resident (Decisions 76 (c)); the approved words are unchanged. The identity gates (`plain_plate_options`, `library_recipe_lookup_boundary`) pass unchanged: on the frozen real-menu copy (three anaphylactic residents) all 84 sheets are byte-identical, so nobody on that copy is newly held. Node lane: 1494 pass, 0 fail. `menu_flow_f6_delivery` fails 3 to 4 timing checks in this container on unchanged main as well (environmental, not this change).

**Before and after, as the plater reads it** (O24 matrix S1, sesame on the vegan and halal plates only): before, R202 sat in the vegan list reading "No sesame" in plain type, counted on the vegan plate. After, R202 is in the anaphylactic section, red: "ANAPHYLACTIC · Held off the vegan / vegetarian plate · UNRESOLVED — Do not serve the Synth Tofu Stir-fry (sesame). Supervisor to confirm an alternative before service."; the vegan total drops by one; the anaphylactic total rises by one.

**Downstream:** no published shape changes. The values move: `routing_by_meal.json` counts and `_components` follow the plating engine, so a held resident leaves the vegan or halal count and joins Anaphylactic Alternative (EXPO plans one fewer of that plate). Labels read the anaphylactic section and print ANAPHYLACTIC for them. Nothing was published.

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

**Recommendation** (Decisions 77): the smallest defensible change is (1) Check & save compares the method's temperatures and use-by days against `CX_SAFE_TEMPS` / `CX_HOLD_LIMITS` for the card's own class, a stop when less safe, quiet when stricter; (2) both papers print the contradiction ("Method says X; this card says Y"); (3) the HACCP card says what it inferred from (the words that made it bagged, a generated method, a missing kind, with "verify on-site"). It must not change a limit, let a method override a table, rewrite author text, block methods with no numbers, or invent a signature. The ruling needed first: who signs HACCP limits, and whether anything is signed.

## State at handoff
- DOOR draft PR for O24: [conc-kitchen-door#399](https://github.com/kennedyjasondavid-eng/conc-kitchen-door/pull/399) (branch `claude/cool-ptolemy-4xhffm`). Independent review round 1 found two older plates the hold missed (no-pork, several soft plates), a halal side under an unanswered main, roommate wording, and an inconsistent extra stop; all folded. The re-review result and the full browser lane are recorded in the PR.
- HOUSE record PR (this checkpoint, Decisions 76 and 77, the 2026-12-19 rulings line): draft.
- Nothing merged, deployed or published.

## Next
1. Jason: Decisions 76 (O24 scope), then approval of the DOOR PR as food-safety owner before merge.
2. Jason: Decisions 77 (O25), starting with who signs HACCP limits. No CODEX work until he rules.
3. Then the 2026-12-17 checkpoint's queue (S5b outstanding; Decisions 74 as its own inquiry).

## Ways of working (kept)
One independent review per slice and a recheck of every fold; invented data only; DOOR browser gates one at a time with no code edits mid-run; in a cloud clone link `node_modules/playwright`, `xlsx-js-style` and `jszip` and exclude `node_modules` in `.git/info/exclude`.
