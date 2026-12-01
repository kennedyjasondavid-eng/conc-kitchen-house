# What's on the plate, final state: plan of action, 2026-11-30

Jason, 2026-11-30: "do you think made of parts can live alongside the new DOOR plate system", then "yes, then put a full plan
together to put us in a final state, submit for agentic review".

This plan takes over from P5 of `docs/HOUSE_PLATE_ITEMS_PLAN_2026-11-30.md` (P1 to P4 are done there). It owns the status of
the line from here (§0).

## Vision

**A meal is a name and a plate.** Whoever writes the menu says what's on the plate, once, in DOOR: each item, on each
plate. Every other app reads it. A cook adds a dish in one place and the plating sheet, the production plan and the staff
board all agree, because none of them keeps its own copy. A dish nobody has written up yet still works, and says plainly
what's missing until someone does.

- **Written once.** Each fact lives in the app whose job it is.
- **Never a guess.** A link plans exactly that recipe; words that don't name one get a "needs a plan" card.
- **Never quieter.** No step takes a warning away.

Before and after mockups of every screen this plan touches: https://claude.ai/artifact/L7FfY8RgUUV2rNmayxwhqi

## 0. Status

| Slice | What | Repo | State |
| --- | --- | --- | --- |
| F0 | This plan and the rulings index line | HOUSE | Done (#149, #150) |
| F1a | Older DOOR pages refuse to save a meal holding a list | DOOR | Done (DOOR #317, v31-standard.168) |
| F1 | "Also on the plate" and the "also gets" boxes hold lists, in DOOR, HUB, CODEX and EXPO together | DOOR, HUB, CODEX, EXPO | Done (DOOR #318, HUB #86, EXPO #703, CODEX #444) |
| F2a | Census: every DOOR box, its link and how EXPO reads it today | EXPO | Done (EXPO #702; DOOR links #321, publication 75) |
| F2b | EXPO plans the plate from DOOR's links, keeping today's refusals | EXPO | Done (EXPO #704, v9.49.181) |
| F3 | A new CODEX record says how it is made; census first | CODEX, EXPO | Done (CODEX #443, #445; EXPO census #702, import #705, v9.49.182) |
| F4 | The chili cheese dogs move onto DOOR's plate (data) | Done (DOOR #327, publication 78: Vegan Chili linked, Toppings typed and label not checked; C3 ruled 2026-11-30: Toppings stays vague, no CODEX record yet) |
| F5 | EXPO's "Made of parts" retires; its entry points open DOOR | Done (EXPO #709, v9.49.189: editor retired; #712, v9.49.190: reader and hot dog splits removed, dog spellings, Sub Bun no-production) |
| F6 | CODEX's "served with" becomes a suggestion in DOOR; EXPO's K6 narrows | Done (EXPO census and K6 #706, v9.49.185; DOOR #326, v31-standard.175; CODEX #446; Wk4 SUN pasta data DOOR #325, publication 77) |
| F7 | HUB shows a plate item under its dish | EXPO, HUB | Done (HUB #90 reader: "Goes with <dish>" on every surface; EXPO #713, v9.49.191: `servedWith` on plate item jobs and chain steps) |
| F8 | The kitchen's alternative plates become plate cards with items, suggested by plate logic | DOOR, EXPO, HUB | Done (DOOR #320, v31-standard.170; EXPO #714, v9.49.192: plans a plate's own items, `servedWith` names the plate; HUB needs no change, it reads `servedWith`) |

**Rulings, Jason 2026-11-30:** "follow leans on all calls, implement; do C5 and C8 as part of this (system is unified, alt
plates get the same look and feel just as optional subs with their own plate logic (suggestions) and no CODEX recipes)".
C1, C2, C3, C4, C6, C7 and C9 follow their leans. C5 (HUB groups items under their dish) and C8 (the kitchen's
alternative plates as items) are in scope now: F7 and F8.

**Independent review (FIX FIRST), folded 2026-11-30:**
- P1: "served with" is in use: 8 shared recipes carry it, and EXPO's K6 plans their parts today (§1, F6 rewritten).
- P1: HUB reads the vegan and halal "also gets" boxes as one record (`menuLineFlags`), so a list would drop allergens from
  HUB's lines silently. F1 updates HUB and CODEX in the same change set.
- P1: a DOOR page on `.167` would save a list away (it reads `recipeName` off an array and leaves the box out). F1a ships
  a guard one release first.
- P2: F1's reader list completed; F2b keeps the structure-wins refusals and leaves out the boxes it must not plan; F3 gets
  a census and a call; F4 keeps Rex's words with the main box's shown words and checks the bun's Gluten.
- Added after Jason's question on dishes with no recipe: §4 and call C7.

## 1. The answer to the question

"Made of parts" cannot live alongside DOOR's plate as a second place to say what is on a plate. Two places that answer
the same question drift apart, and nothing compares them. That is the shape of the July freshness incident.

Today there are three places:
- **DOOR's plate:** the dish boxes, each linked to one CODEX record or typed, and since P1 "Also on the plate"
  (`platextras`).
- **EXPO's "Made of parts":** one A3 composition record per menu line (`pp_identity_envelope.interpretations`), each part
  `{rawText, canonicalKey}`, shared at Publish. It replaces what EXPO reads from that line's words. **Not in use:** the
  shared plan holds 0 composition events and `snapshots/latest.json` none. The chili cheese dogs' parts exist only in
  `tests/dish_parts_editor_gate.mjs`.
- **CODEX's `production.servedWith`:** read by EXPO's K6, which adds each part as a job. **In use:** 8 shared Library
  records (`shared-library` `571b144`):

  | Recipe | Served with |
  | --- | --- |
  | Beef Donburi; Mushroom Donburi (Vegan) | Plain Rice (Rexdale) |
  | Bolognese Sauce; Vegan Bolognese; Vegan White Chili | Pasta |
  | Plain Basa / Plain Chicken Leg / Plain Tofu with Rice and Vegetables (soft plates) | Plain Rice (No Added Salt); Plain Stir-fried Vegetables |

"Served with" says something real that no other owner says: **this recipe usually comes with that one.** That is
knowledge about the recipe (CODEX's), not a statement of what is on this week's plate (DOOR's). The final state keeps it as
a suggestion, not as a planner.

## 2. The final state

One owner per fact:

| Fact | Owner | Where |
| --- | --- | --- |
| What the meal is called | DOOR | the menu words (Rex's words) |
| What is on each plate (regular, vegan, halal), item by item | DOOR | the dish boxes and "Also on the plate", each linked to one CODEX record or typed |
| What is in each item: allergens, label read or not, halal | CODEX | the record; DOOR's answer for a typed item |
| How an item is made: bought or cooked, its chain, default kitchen | CODEX | the record's production facts; EXPO's setup for a typed item (C7) |
| What a recipe usually comes with | CODEX | `servedWith`, shown in DOOR as a suggestion |
| When and where each item is made this cycle: day, kitchen, van, quantity | EXPO | its plan, and Job panel changes for exceptions |
| What staff see | HUB | EXPO's published board |

What changes for people:
- **DOOR** is the one place to say what is on a plate. A dish that is several things lists each item. A different plate
  (halal, vegan) can have its own version of an item or go without it, as line versions do today. When a main is linked to
  a recipe CODEX says usually comes with something, DOOR offers it: "Bolognese Sauce usually comes with Pasta. Add it to
  the plate?"
- **EXPO** plans each linked item on DOOR's plate as its own job, by its recipe, with today's refusals kept. Words are
  read only for a box DOOR left typed.
- **EXPO's own parts editor goes.** Every place that offered "Made of parts…" offers "Change what's on the plate in
  DOOR →", opening that meal (`#menu-config/edit/<week>/<DAY>/<period>`).
- **Food that is not on the menu** (events, staff meals) stays a hand-added EXPO job, flagged by A9.
- **Exceptions for one date** stay Job panel changes (dish-parts ruling R2).

## 3. What "Made of parts" and "served with" do today, and where each goes

| Capability | Final home | Slice |
| --- | --- | --- |
| More than one item on a plate | DOOR "Also on the plate" as a list | F1 |
| The parts replace what EXPO reads from the words | EXPO plans from DOOR's links; words only for typed boxes | F2b |
| A different set of parts on each plate | DOOR line versions and the "also gets" lists; EXPO plans a swap | F1, F2b |
| One batch for an item on several plates (R1) | EXPO's de-duplication by recipe key, kept | F2b |
| A part with no recipe | A typed item (§4) | F1, F2b |
| A new CODEX record EXPO plans without a curated entry | CODEX production facts read by `_hubImportedRecipe` | F3 |
| A recipe's usual companions (served with) | A DOOR suggestion when the main is linked | F6 |
| The companions of the kitchen's alternative plates (soft plates), which DOOR keeps as words | K6 keeps planning these until the alternative plates are items (C8) | F6 |
| Parts follow the dish when DOOR moves it (R2) | Already: the item travels with the meal record | none |
| Anyone can change parts, shared, undoable (R4) | DOOR's Edit Menu: Save, Undo the last save, the change log (C2) | F1 |
| "Parts no longer match the menu" | DOOR: an item whose recipe left the list is named on the meal | F1 |

Never held by either, and unchanged: day, kitchen, van, quantity and notes per part.

## 4. A dish with no CODEX recipe (a typed item)

A typed item is allowed and safe; it is unfinished until a recipe is linked.
- **DOOR:** the item is on the plate like any other. Its allergens are the answer DOOR asks for ("What does it contain?"
  until ticked or "Nothing to declare"); a bought item can carry "label not checked", so allergic residents read "check
  label" on the plating sheet. A typed item never makes a plate "answered" (A3b): the vegan and halal floor stays.
- **EXPO, one rule for every typed box** (today a typed main is read by its words, sometimes by a loose match, while a
  typed plate item is a needs-a-plan card): a typed item is planned only when its words exactly name a recipe or one of
  EXPO's known spellings (`NAME_ALIASES`); otherwise it is a needs-a-plan card. Never a loose match. F2a counts how each of
  today's typed boxes (137) is read, and every loose match is ruled before F2b switches.
- **How it is made (C7):** EXPO's new-dish setup stays the quick path, so a supervisor can plan a dish today; EXPO shows it
  as "not in CODEX yet". Once a CODEX record exists and DOOR's box is linked to it, CODEX's facts win and EXPO's answer is
  set aside (kept for Undo).
- **HUB:** the card shows the dish with no recipe button and no warning (B9b).
- **The way out:** DOOR's "Link to …?" offers a matching recipe; after F3, a new CODEX record plans with no EXPO setup.

## 5. Slices

### F1a, DOOR: older pages leave a list alone
- A DOOR page that finds a list in any list box (`platextras`, `vegextras`, `halalextras`) refuses to open that meal for
  editing: "This meal was changed by a newer DOOR. Reload to edit it." It ships one release before F1, so every page that
  could meet a list knows to refuse. Rex's import and the sort screen skip such a meal the same way.
- Gate, red on `main`: a meal holding a list cannot be saved by this build; every published meal opens as before.

### F1, DOOR with HUB, CODEX and EXPO: list boxes hold lists
- **Store:** `platextras`, `vegextras` and `halalextras` hold a list of item records
  (`[{recipeName|manual, recipeId, displayText, flags, labelUnchecked, declared, inName:false, lines}]`). A single stored
  record is read as a list of one; Save writes the list.
- **DOOR readers to rewrite** (each with a gate case): `_slotText`, `_buildSlotSnapshot`, `doorPlateItemsLine`, the
  main-swap plate check, slot carry-over, the box id lists for allergens and plating, the halal plate's allergens, the
  plate label check, the sort screen (`DOOR_SORT_BOX_IDS`), A7's lead check (`DOOR_LEAD_SLOT_IDS`), A2's removal owners,
  A3b's answered-plate rule (one dish per item), typed-dish answers, A10's three-way merge (per item, not the whole box),
  the stale-slots guard, the `_meal` copy dated swaps carry, the Save-ask snapshot, What changes and Rex's import.
- **HUB, same change set:** `menuLineFlags` reads each item of `vegextras` / `halalextras`, and reads `platextras` on the
  regular, vegan and halal lines (it leaves `platextras` out today). Gate in HUB's `contract-gates.yml`.
- **CODEX, same change set:** its DOOR-menu readers (the menu-name lookup and the menu shelf) read each item of a list.
- **EXPO, same change set:** `vegextras` / `halalextras` join `_MENU_SLOT_IDS`, so the identity shadow stops calling them
  unknown; the menu hash counts each item and its line versions; the DOOR menu review lists item changes.
- Remove the one-item refusal (`DOOR_PLATE_ITEM_FULL`). Each item asks P1's question once.
- A linked item whose recipe has left today's list is named on the meal ("not on the recipe list").
- Gate, red on `main`: two and three items, each asked, each line version, allergens and plate facts adding up on every
  plate, HUB's lines, the plating sheet line, every published meal opening and saving unchanged.

### F2a, EXPO: census
For every box of every lunch and dinner on today's published menu (and the dated swaps' `_meal` slots): the link, the
shown words, and what EXPO plans today (structure, exact name, known spelling, loose match, nothing). A receipt lists every
disagreement and every loose match, each to be ruled. Two found already:
- Wk3 SAT lunch: the regular main "Chicken a la King" is linked to the vegan Garden a la King (the sauce; call C2 of the
  plate-items plan kept it so). Under F2b it must plan the sauce once, not as a vegan dish.
- Wk1 MON lunch: the regular main "Breaded Chicken Burgers" is linked to Halal Breaded Chicken Burgers.

No board change.

### F2b, EXPO: plan the plate from DOOR's links
- Every linked box is planned by its recipe ID, through the same refusals the main box uses today (`_structureWinsSeam`:
  a work-free shell is refused, a recipe the words name is kept, an unreviewed import is refused).
- **Not planned from boxes:** `plate` (ticks only), `softalt`, the kitchen's alternative plates (words), and breakfasts
  (EXPO plans none).
- Typed boxes follow §4's one rule. Line versions that swap an item are planned, not a needs-a-plan card.
- A dated swap or special meal is planned from its `_meal` slots by the same rule, on its date.
- De-duplication by recipe key stays, so an item on several plates is one batch.
- Gate: `ux_diff` on today's menu shows only the changes F2a ruled. Both P2 gates stay green.

### F3, CODEX and EXPO: a new record says how it is made
The strips needed a curated RECIPE_DB entry because EXPO imports a new CODEX record with no archetype and plans it as a
Bloor COOK.
- **Census first:** every recipe EXPO imports from CODEX without curation, what it plans today, and what it would plan from
  CODEX's facts. A receipt and a `ux_diff` gate.
- `_hubImportedRecipe` takes the archetype from the record's production facts (`chainType`, `type`, `cookSite`).
- **The fallback (C9):** a record whose facts it can't read keeps today's Bloor COOK, marked "how it's made: guessed" in
  What the board needs; never silently. (Alternative: a needs-a-plan card.)
- The strips' curated entry comes out once the import plans them the same (C6).
- CODEX's editor asks for the production facts a new record needs before it is shared, in kitchen words.

### F4, data: the chili cheese dogs on DOOR's plate
Wk1 THU lunch (corrected 2026-11-30: the dogs are on lunch; Wk1 THU dinner is the roast chicken legs), through DOOR's Edit Menu and one stamped publish, using dish-parts rulings R1, R3, R5, R6, R9 and R10:
- **Regular:** Pork Sausages (main, shown as "Chili Cheese Hot Dog"), Vegan Chili, Toppings, Seasonal Side.
  **Halal:** Halal Beef Sausages, Vegan Chili, Toppings. **Vegan:** Vegan Hotdog, Vegan Chili, Toppings, Seasonal Side.
- The main box keeps Rex's words as its shown words, so Save keeps "Chili Cheese Hot Dog, Seasonal Side" (D4).
- Buns are stock, no item (R5): the meal keeps its Gluten in the plate box ("On the plate but no dish names it").
- Vegan Chili is one 80 lb batch for every plate (R1, R9), bagged and sent cold on the AM van the day before (R3).
- Toppings is one CODEX record holding the cheese and the rest, with its allergens (C3).
- Gate: each plate's allergens (Gluten from the bun included), the board's jobs (one chili batch, one dog job per plate),
  routing counts unchanged.

### F5, EXPO: "Made of parts" retires
- Every entry point offers "Change what's on the plate in DOOR →" instead.
- Removed: the parts editor, the composition reader in `_readMealComponents`, My Changes' "Dish parts" section and the
  "parts no longer match the menu" row. A shared composition record that still arrives is refused out loud (a toast and
  the console), never applied.
- The identity envelope keeps its other kinds (aliases, accepted plans).
- Gate: no "Made of parts" path left; `ux_diff` 0/0/0.

### F6, CODEX, DOOR and EXPO: "served with" becomes a suggestion
- **Census first:** every job K6 adds on today's board, which recipe it came from, and whether DOOR's plate already names
  it.
- **DOOR:** linking a main whose CODEX record lists `servedWith` offers each companion once, under the box: "Bolognese
  Sauce usually comes with Pasta. Add it to the plate?" (Add puts it in the side box of its role, linked; Not this time
  remembers nothing). Nothing is added by itself.
- **EXPO's K6 narrows:** it stops adding companions to DOOR's regular, vegan and halal plates once F2b plans those plates
  from DOOR. It keeps planning the companions of the kitchen's alternative plates (the soft plates), which DOOR keeps as
  words, until those plates are items (C8).
- For each of today's 8 records, the census rules where the companion lives: a DOOR box on the meals that serve it, or K6
  for an alternative plate.
- Gate: `ux_diff` shows only the ruled moves; no companion leaves the board without a home.

### F7, optional: HUB shows a plate item under its dish
EXPO sends an additive `servedWith` dish name on a plate item job; HUB groups it under that dish. No required key;
`_schemaVersion` stays 2. Needs C5.

### F8, DOOR with EXPO and HUB: the kitchen's alternative plates are plates too
Ruled C8: "alt plates get the same look and feel just as optional subs with their own plate logic (suggestions) and no
CODEX recipes".
- **The look.** Each alternative plate (gluten free, diabetic, no dairy, no egg / mustard, bland, soft, no processed food,
  anaphylactic) is a plate card like the regular, vegan and halal ones, under "Other plates the kitchen makes" (S8), shown
  only when the meal has it or someone adds it.
- **Optional subs.** An alternative plate is the regular plate with substitutions: each regular item is kept, swapped for a
  typed item, or left off, plus items of its own. The items are typed, never linked to a CODEX recipe; each says what it
  contains, as any typed item does (§4).
- **Plate logic suggests.** Each plate offers its own suggestions, never applied by itself: gluten free suggests a swap for
  each item holding Gluten; no dairy for Dairy; no egg / mustard for Egg or Mustard; bland for Spicy; diabetic a lower-carb
  swap for the starch; soft and no processed food a plain protein with plain rice and plain stir-fried vegetables; the
  anaphylactic plate the same plain plate, prepared separately. A suggestion names the item it replaces and why.
- **What it writes.** The plate's items are stored with the meal's boxes; the plate's text field (`<period>_gfAlt` and the
  others, `_altMeals` for soft) is written from its items, so the plating sheet, its seating rules and EXPO's dated-meal
  drops read what they read today. A meal saved before keeps its text and opens with it read in as typed items.
- **Allergens.** An alternative plate's CONTAINS line now comes from its items' answers. Until every item is answered, the
  plate reads as today (the regular plate's floor, or "check the plate"), never quieter.
- **EXPO and HUB.** EXPO plans an alternative plate's items like any typed item (§4: an exact recipe name or known spelling
  plans; anything else a needs-a-plan card), which is where the soft plates' rice and vegetables move from K6 (F6). HUB
  shows them under the plate's dish (F7).
- Gates: every published meal opens with its plates read in and saves unchanged; each suggestion; the CONTAINS rule; a
  `ux_diff` census on EXPO.

## 6. Order and safety
- F1a first; F1 one release later. F2a and the F3 census can run alongside. F2b waits for F2a's rulings and C1. F4 waits for
  F1, F2b and F3. F5 waits for F4 and C2. F6's EXPO part waits for F2b.
- A change to what DOOR publishes updates HUB, CODEX and EXPO in the same change set, or fails loud.
- Every DOOR data change goes through Edit Menu's Save and one stamped publish; EXPO is republished once after each.
- No slice removes a warning. A typed item with no answer stays "not answered"; a label not read stays "check label".

## 7. Calls for Jason

| Call | Question | Lean |
| --- | --- | --- |
| C1 | EXPO plans from DOOR's links, reading words only for typed boxes (F2b)? | Yes, after the census |
| C2 | Only DOOR changes what is on a plate; EXPO's parts editor goes (F5)? This replaces R4's "anyone in EXPO". | Yes; leads edit in DOOR |
| C3 | Toppings as one CODEX record (cheese and the rest), or each topping its own item? | One record |
| C4 | "Served with" becomes a DOOR suggestion, and K6 stops planning DOOR's plates (F6)? | Yes |
| C5 | HUB groups a plate item under its dish (F7)? | Ruled: in scope now |
| C6 | Remove the strips' curated EXPO entry once F3 lands? | Yes |
| C7 | A typed dish: EXPO's setup records how it is made until a CODEX record is linked? | Yes, shown as "not in CODEX yet" |
| C8 | Make the kitchen's alternative plates (soft, gluten free, diabetic…) items too, so K6 can retire? | Ruled: in scope now (F8) |
| C9 | F3's fallback for a CODEX record EXPO can't read: Bloor COOK marked "guessed", or a needs-a-plan card? | Bloor COOK, marked |

## 8. Risks
- **F2b moves the board.** The census turns every move into a ruled line before it ships.
- **A wrong DOOR link plans the wrong food.** Today a wrong link on a side only mislabels; after F2b it plans. The census,
  the kept refusals, A9 and DOOR's recipe search refusals are the guard.
- **A list read as one record somewhere not found.** F1's gate opens and saves every published meal, HUB's and CODEX's
  readers are gated, and F1a stops older DOOR pages.
- **More items, more questions in DOOR.** P1's question asks once per item and only when the item is not in the name.
