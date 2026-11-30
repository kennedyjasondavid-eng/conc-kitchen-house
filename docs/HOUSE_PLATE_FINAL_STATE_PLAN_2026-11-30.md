# What's on the plate, final state: plan of action, 2026-11-30

Jason, 2026-11-30: "do you think made of parts can live alongside the new DOOR plate system", then "yes, then put a full plan
together to put us in a final state, submit for agentic review".

This plan takes over from P5 of `docs/HOUSE_PLATE_ITEMS_PLAN_2026-11-30.md` (P1 to P4 are done there). It owns the status of
the line from here (§0).

## 0. Status

| Slice | What | Repo | State |
| --- | --- | --- | --- |
| F0 | This plan and the rulings index line | HOUSE | This PR |
| F1 | "Also on the plate" holds a list | DOOR | Not started |
| F2 | Plan the plate from DOOR's links, measured first (shadow census, then switch) | EXPO | Not started |
| F3 | A new CODEX record says how it is made, so EXPO needs no hand entry | CODEX, EXPO | Not started |
| F4 | The chili cheese dogs move onto DOOR's plate (data) | CODEX, DOOR | Not started (after F1, F2, F3) |
| F5 | EXPO's "Made of parts" retires; its entry points open DOOR | EXPO | Not started (after F4) |
| F6 | CODEX's `servedWith` retires | CODEX, EXPO | Not started (after F5) |
| F7 | HUB shows a plate item under its dish (optional) | EXPO, HUB | Needs call C5 |

## 1. The answer to the question

"Made of parts" cannot live alongside DOOR's plate as a second place to say what is on a plate. Two places that answer
the same question drift apart, and nothing compares them. That is the shape of the July freshness incident.

Today there are three places, not two:
- **DOOR's plate:** the dish boxes, each linked to one CODEX record, and since P1 "Also on the plate" (`platextras`).
- **EXPO's "Made of parts":** one A3 composition record per menu line (`pp_identity_envelope.interpretations`), each part
  `{rawText, canonicalKey}`, shared at Publish. It replaces what EXPO reads from that line's words.
- **CODEX's `production.servedWith`:** read only by EXPO's K6, which adds each part as a COOK job.

None of them is in use: the shared plan holds 0 composition events, `snapshots/latest.json` holds none, and
`library_shared.json` holds no `servedWith`. The Wk1 THU chili cheese dogs' parts exist only in
`tests/dish_parts_editor_gate.mjs`. So there is nothing to migrate, and this is the cheapest moment to choose one owner.

## 2. The final state

One owner per fact:

| Fact | Owner | Where |
| --- | --- | --- |
| What the meal is called | DOOR | the menu words (Rex's words) |
| What is on each plate (regular, vegan, halal), item by item | DOOR | the dish boxes and "Also on the plate", each linked to one CODEX record |
| What is in each item: allergens, label read or not, halal | CODEX | the record (DOOR's ticks on a typed item until it has one) |
| How an item is made: bought or cooked, its chain, default kitchen | CODEX | the record's production facts |
| When and where each item is made this cycle: day, kitchen, van, quantity | EXPO | its plan, and Job panel changes for exceptions |
| What staff see | HUB | EXPO's published board |

What changes for people:
- **DOOR** is the one place to say what is on a plate. A dish that is several things (the chili cheese dogs) lists each
  item. A different plate (halal, vegan) can have its own version of an item or go without it, as line versions do today.
- **EXPO** plans each item on DOOR's plate as its own job, by its recipe, and stops guessing from words wherever DOOR has
  linked a recipe. Words are read only for a box DOOR left typed.
- **EXPO's own parts editor goes.** Every place that offered "Made of parts…" offers "Change what's on the plate in
  DOOR →", opening that meal (`#menu-config/edit/<week>/<DAY>/<period>`).
- **Food that is not on the menu** (events, staff meals) stays a hand-added EXPO job, flagged by A9 as not on DOOR's menu.
- **Exceptions for one date** stay Job panel changes (ruling R2 of the dish-parts plan).

## 3. What "Made of parts" can do that DOOR cannot yet, and how each is covered

| Capability | Final home | Slice |
| --- | --- | --- |
| More than one item on a plate | DOOR "Also on the plate" as a list | F1 |
| The parts replace what EXPO reads from the words | EXPO plans from DOOR's links; words only for typed boxes | F2 |
| A different set of parts on each plate | DOOR line versions and the vegan and halal "also gets" boxes; EXPO plans a swap instead of a needs-a-plan card | F1, F2 |
| One batch for an item on several plates (R1) | EXPO's existing de-duplication by recipe key | F2 (kept) |
| A part with no recipe | A CODEX record; until then a needs-a-plan card, never a guess | F3 |
| A new CODEX record EXPO can plan without a curated entry | CODEX production facts read by `_hubImportedRecipe` | F3 |
| Parts follow the dish when DOOR moves it (R2) | Already: the item travels with the meal record | none |
| Anyone can change parts, shared, undoable (R4) | DOOR's Edit Menu (Save, Undo the last save, the change log) | F1 |
| "Parts no longer match the menu" | DOOR's own check: an item names a recipe the list no longer holds | F1 |
| Board preview of parts | DOOR's What changes, then EXPO's board after publish | none |

Never held by "Made of parts", and unchanged: day, kitchen, van, quantity and notes per part (the recipe and the Job panel
own them).

## 4. Slices

### F1, DOOR: "Also on the plate" holds a list
- Store `platextras` as a list of item records (`[{recipeName|manual, recipeId, flags, labelUnchecked, inName:false, lines}]`).
  A stored single record is read as a list of one; Save writes the list. EXPO already reads a list (`_doorPlateExtras`).
- Rewrite the readers that assume one record: `_slotText`, `doorPlateItemsLine`, the main-swap plate check, slot carry-over,
  the box lists for allergens and plating, the plate label check, the Save-ask snapshot and What changes.
- Remove the one-item refusal (`DOOR_PLATE_ITEM_FULL`). Each item asks P1's question once; an answer moves only that item.
- Each item has its own line versions (vegan, halal: gets this, gets instead, doesn't get it), with #314's defaults.
- The vegan and halal "also gets" boxes (`vegextras`, `halalextras`) are lists of linked items too, so a plate can have an
  item the regular plate does not.
- A linked item whose recipe has left today's list is named on the meal, as a typed dish is ("not on the recipe list").
- Gate, red on `main`: two and three items, each asked, each line version, allergens and plate facts adding up, the
  plating sheet line, open and Save of every published meal unchanged (no meal carries a list yet), Rex's import carrying
  the list.

### F2, EXPO: plan the plate from DOOR's links
Today EXPO plans from the words, takes the main box's link as its identity (`_structuredMainIdentity`), and already measures
every box against the words in the identity shadow (`window.__MENU_IDENTITY_SHADOW__`). F2 makes the links the plan.
- **F2a, measure.** A census of today's published menu: for every box of every meal, does the link agree with what EXPO
  plans from the words? Each disagreement is listed in a receipt and ruled one by one (a wrong link is fixed in DOOR; a
  wrong word reading is the finding). No board change.
- **F2b, switch.** For each line, every linked box is planned as its own job by its recipe ID; words are read only for
  boxes with no link. Line versions that swap an item are planned, not turned into a needs-a-plan card. De-duplication
  by recipe key stays, so an item on several plates is one batch. An item with no recipe ID is a needs-a-plan card.
- Gate: `ux_diff` on today's menu shows only the changes F2a ruled, and nothing else. Both P2 gates stay green.
- Order: F2b ships only after every F2a disagreement is ruled.

### F3, CODEX and EXPO: a new record says how it is made
The strips needed a curated RECIPE_DB entry because EXPO imports a new CODEX record with no archetype, so it planned them as
a Thursday cook plus a Saturday reheat.
- EXPO's `_hubImportedRecipe` takes the archetype from the CODEX record's production facts (`chainType`, `type`, `cookSite`):
  `purchased` with a Rex cook site is a same-day Rex cook; a stew is the advance chain; anything it can't read is a
  needs-a-plan card, never a guess.
- The strips' curated entry comes out once the import plans them the same (gate: one same-day Rex job, as P2's P5 check).
- CODEX's editor asks for the production facts a new record needs before it can be shared (bought or cooked, which
  chain, which kitchen), in kitchen words.

### F4, data: the chili cheese dogs on DOOR's plate
Wk1 THU dinner, through DOOR's own Edit Menu and one publish, using the dish-parts rulings R1, R3, R5, R6, R9 and R10:
- **Regular:** Pork Sausages (main), Vegan Chili, Toppings, Seasonal Side. **Halal:** Halal Beef Sausages, Vegan Chili,
  Toppings. **Vegan:** Vegan Hotdog, Vegan Chili, Toppings, Seasonal Side. Buns are stock, no item (R5).
- Vegan Chili is one 80 lb batch for every plate (R1, R9), bagged and sent cold on the AM van the day before (R3). EXPO
  already plans it that way (dish-parts P0).
- Toppings is a CODEX record holding the cheese and the rest, with its allergens (call C3).
- Rex's words stay ("Chili Cheese Hot Dog, Seasonal Side"). Every new item answers P1's question with "It's part of the dish".
- Gate: the meal's allergens on each plate, the board's jobs (one chili batch, one dog job per plate), routing counts
  unchanged.

### F5, EXPO: "Made of parts" retires
- Every entry point (What the board needs rows, the new-dish wizard, the Job panel line, the meal-parts row) offers "Change
  what's on the plate in DOOR →" instead.
- Removed: the parts editor, the composition reader in `_readMealComponents`, My Changes' "Dish parts" section and the
  "parts no longer match the menu" row. A shared composition record that still arrives is refused out loud (a toast and
  the console), never applied.
- The identity envelope keeps its other kinds (aliases, accepted plans).
- Gate: no "Made of parts" path left; the chili cheese dogs plan from DOOR the same as F4's gate; `ux_diff` 0/0/0.

### F6, CODEX and EXPO: `servedWith` retires
- CODEX's editor no longer offers "served with"; the contract marks the field retired; the feed stops writing it.
- EXPO's K6 (`_setDishPartsFromLibrary`, `_appendDishParts`) is removed.
- Order: CODEX stops writing first, then EXPO stops reading. No record carries it today.

### F7, optional: HUB shows a plate item under its dish
The P4 mockup showed the strips under Chicken a la King on HUB. EXPO would send an additive `servedWith` dish name on a
plate item job; HUB would group it under that dish. Needs call C5. No required key, `_schemaVersion` stays 2.

## 5. Order and safety
- F1, F2a and F3 can run side by side. F2b waits for F2a's rulings. F4 waits for F1, F2b and F3. F5 waits for F4, so the
  chili cheese dogs always have a home. F6 waits for F5.
- Every DOOR data change goes through Edit Menu's Save and one stamped publish. EXPO is republished once after each.
- No slice removes a warning. A typed item with no answer stays "not answered"; a label not read stays "check label".
- Older apps: a DOOR page still on `.167` reads a list as its first item until it reloads (W3d's stale-tab reload). EXPO
  already reads a list. HUB reads nothing new until F7.

## 6. Calls for Jason

| Call | Question | Lean |
| --- | --- | --- |
| C1 | EXPO plans from DOOR's links, reading words only for typed boxes (F2)? | Yes, after the census |
| C2 | Only DOOR changes what is on a plate; EXPO's parts editor goes (F5)? This drops R4's "anyone in EXPO". | Yes; leads edit in DOOR |
| C3 | Toppings as one CODEX record (cheese and the rest), or each topping its own item? | One record |
| C4 | Retire CODEX's `servedWith` (F6)? | Yes |
| C5 | HUB groups a plate item under its dish (F7)? | Later, after F4 is in use |
| C6 | Keep the strips' curated EXPO entry once F3 lands? | No, remove it |

## 7. Risks
- **F2b moves the board.** The census turns every move into a ruled line before it ships.
- **A wrong DOOR link plans the wrong food.** Today a wrong link only mislabels; after F2b it plans. The census, A9's check
  and DOOR's recipe search refusals are the guard.
- **More items, more questions in DOOR.** P1's question asks once per item and only when the item is not in the name.
