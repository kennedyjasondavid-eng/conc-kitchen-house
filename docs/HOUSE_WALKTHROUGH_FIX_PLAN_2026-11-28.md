# HOUSE walkthrough fixes: plan of action, 2026-11-28

On Nov 28 we walked DOOR, EXPO, CODEX and HUB on their live builds, as a novice kitchen supervisor would: menu editing, schedule and job changes, recipe research and writing, and the hand-offs between the apps. The report (a private page Jason holds) found five P1s and logged 90 friction points: [`HOUSE_WALKTHROUGH_FRICTION_LOG_2026-11-28.md`](HOUSE_WALKTHROUGH_FRICTION_LOG_2026-11-28.md), frozen. Jason, 2026-11-28: **"Follow leans on all 6 calls. Put a plan of action together, and submit it for agentic review."** The independent review (FIX FIRST) is folded in §9.

**Deep dives (same day, after PR #129).** Jason chose four deeper dives before any slice started: HUB for a line cook and a driver, DOOR's daily resident update, two computers and bad networks, and a census of the menu data A4 sorts. They added 20 friction points (log 91–110) and two new live P1s in DOOR, both outside the menu editor: a Needs Review answer is lost (an intake written "Peanut allergy - ANAPHYLACTIC (epipen)" was saved as Halal only), and two computers saving the same meal silently lose one save. They become slices A0 and A10, ahead of or beside phase A. The census rewrites A4 (§3). Their review is folded in §10.

**What we found.** The pipeline holds. A DOOR edit reaches EXPO and HUB; EXPO plans a new recipe dish on its own; a CODEX recipe reaches DOOR's search. The food-safety risk sits in DOOR's menu editor, which stores a meal's allergens and its halal plate apart from the dishes that carry them. Ordinary edits can drop a warning or leave residents on an old dish.

This plan owns the line's status (§0). Each slice is one PR in its own repo, with a gate authored to fail on `main`. Each app's own rules apply (single file, the full suite locally before an app PR, an independent review for a safety or data PR).

## 0. Status

| Slice | What | Repo | State |
| --- | --- | --- | --- |
| H0 | This plan, the frozen friction log, rulings index lines, ledger pointer | HOUSE | Merged (#129) |
| H0b | Deep-dive amendment: log 91–110, A0, A10, B9a–c, C5, A4 from the census, A7 coverage | HOUSE | Merged (#130) |
| **A0** | **Needs Review answers reach the resident; an anaphylactic intake is offered the anaphylactic list; "<food> allergy" read (live P1)** | DOOR | Done: DOOR #295 (`v31-standard.143`), review folded; no real resident lost an answer |
| A1 | A typed replacement drops the old dish's meat marks (box and meal grid) | DOOR | Done: DOOR #296 (`v31-standard.144`); review folded: main box only, another dish only, the four meats only (Processed Meat and Carb-swap stay) |
| A2 | The allergen-removal question names a likely owner; Move only onto a typed dish | DOOR | Done: DOOR #297 (`v31-standard.145`); review folded: an owner read only from its words has a way out (`notIn`), brassicas and added dish words own outright |
| B8a | EXPO's DOOR-menu review drops editor-only rows (before A4) | EXPO | Done (EXPO #695, v9.49.168, 2026-11-28): a slot DOOR only re-saved, agreeing with the text and changing no mark, is not listed; Accept still takes it |
| A6 | A different dish replaces the menu words | DOOR | Done (DOOR #299, `v31-standard.147`, 2026-11-28): a recipe sharing no word with the box replaces its words, with Keep the old words; bracketed notes stay off the menu; the routing warning is an offer. No live data moved (the six mismatched slots are the same dish in other words) |
| A5 | The halal plate is a dish: read-in, the five text-only pork meals, vegan and halal CONTAINS always printed, a main change asks about vegan and halal | DOOR | Done 2026-11-29. Code: DOOR #300 (`v31-standard.148`). Data: DOOR #301 (publication 64, `v31-standard.149`): the five halal boxes hold their dish (three linked, two typed); Halal beef sausages keeps "label not checked" until its label is read. CODEX #431 split the adobo (Pork and Halal Chicken Adobo records). Republish EXPO once |
| A3a | Every dish owns its allergens; the meal line is worked out; the alt-flag sweep retires | DOOR | Done 2026-11-29 (DOOR #302, `v31-standard.150`): the plate box replaces the meal grid, Spicy a meal mark, the sweep retired; independent review folded |
| A4 | The one-time sort of allergens held by a dish that doesn't name them (menu data, published from DOOR) | DOOR | Screen done (DOOR #303, v31-standard.151, 2026-11-29): Menu Config's Sort the allergens list, for Jason or a named lead; independent review folded. The sorting itself (205 on 52 meals) is a lead's work in the app |
| A3b | The vegan and halal copied floor comes off a plate whose dishes are all answered | DOOR | Done (DOOR #304, v31-standard.152, 2026-11-29): only what a regular dish plainly owns comes off an answered plate; Egg and Mustard stay on the vegan plate, so routing does not move until ruled (question below); no printed change on today's menu |
| A7 | Lead time at the source: HUB shows EXPO's reason, EXPO holds dated food whose cook day passed, DOOR warns at "Just on" | HUB, EXPO, DOOR (merge in that order) | Done 2026-11-29: HUB #83 (`needsPlanReason`), EXPO #696 (v9.49.169: the Publish hold, `RECIPE_LEADS`), DOOR #305 (v31-standard.153: the Just on check). Each independently reviewed and folded |
| A8 | Special meal folds into "Just on <date>" | DOOR | Done (DOOR #306, v31-standard.154, 2026-11-29): Edit Menu picks any date and takes an event name (a special meal, written whole); the Special Meal panel is removed, its readers and banner kept; a removal is stamped after the entry it removes. Independent review folded |
| A9 | Food EXPO adds for a meal says it isn't on DOOR's menu | EXPO | Done (EXPO #697, v9.49.170, 2026-11-29): "Not on DOOR's menu: its allergens aren't checked. Add it in DOOR →" in the add dialog and job panel, a non-blocking Needs row; a complete add is no longer a timing "New problem". Independent review folded: an alias-folded recipe never counts as on the menu, the line must match. Fajita Chicken Strips (Wk3 SAT lunch) shows the row |
| **A10** | **Two computers saving one meal: the second save shows what the first changed, never silently drops it (live P1)** | DOOR | Done (DOOR #298, `v31-standard.146`, 2026-11-28): different meals or boxes keep both; the same box keeps the kitchen copy and holds this computer's change until someone chooses (Menu page banner). Independent review FIX FIRST, folded |
| B9a–c | HUB: Today button and open on today; recipe links that resolve to the dish; the driver sheet on a phone in plain van words | HUB | Done (HUB #84, 2026-11-29, with C5): Today opens on today; a Recipe button only when it opens that dish (77 partial/SharePoint buttons gone); the van sheet on a phone with plain van words and tick-as-loaded; one Print menu. Independent review folded (the van total counts no-cooler pans once) |
| B1–B8 | Status, landing and hand-off friction (P2), split per repo and feature | DOOR, EXPO, CODEX | Done 2026-11-29 except B7a (owned by the new-week path plan, slice 4). DOOR #307 (B1–B4, v31-standard.155–158): one delivery strip, the Save footer resolves (held when another computer changed the meal), menu views redraw after the boot sync, Undo the last save, Name their meal now, the soft question counts soft residents. EXPO #698 (B5, B6, B8b–d, v9.49.171–175): Publish shows your changes first and says when held, opens on tomorrow's week, the Menu pill says when DOOR has meals not taken, a Needs row names DOOR's words-vs-recipe cause, new-dish setup lists the halal and vegan plates and a contradicted meat mark is asked about. Recipe Hub #439 (B7b–d): a save names the DOOR meal the recipe answers (only for a shared recipe, never a dish DOOR already links), the scaled link leads with the batch the steps are for, the menu shelf covers the next 7 days. Each independently reviewed and folded |
| C1–C5 | Words and polish (P3), one PR per app (C5 HUB) | all | Done 2026-11-29. C1 DOOR #308 (`v31-standard.159`): Needs Review answers on a pick (Use this tag), the import says what comes next, soft badge words. C2 EXPO #699 (v9.49.176): Add job opens on the week on screen, names the kitchen and why; conflict, day-load and guessed-time chips in words. C3 Recipe Hub #440: a recipe written °C first is flagged, with a one-tap rewrite to °F first; Butter Chicken corrected on the shared Library (`shared-library` `0f69785`); the other 44 are leads' to fix with the one-tap. C4, one status shape across the apps, each app's verbs unchanged: DOOR #308 (`doorStatusWords`: Saved on this computer / In the kitchen hh:mm / Not sent: why), EXPO #699 (`STATUS_WORDS`: On the staff board hh:mm / Not published: / Shared / Not shared:), Recipe Hub #440 (`CX_REACH_WORDS`), HUB #85 (On every HUB device hh:mm / Not saved:). C5 HUB #84. Left for later (need a rebuild or a ruling): EXPO log 52, 57–59, 69, 70, 75; follow-ups in the PRs (EXPO #697 P3-5, #698 P3-4/5/6/8; Recipe Hub #439 per-line safe skip; HUB #84 P3-6/7/8) |
| D1–D5 | Rex's week sheet import, from the Wk2 check (2026-11-29) | DOOR | Done 2026-11-29: D1 DOOR #309 (`.161`), D2 #310 (`.162`), D3 #311 (`.163`), D4 #312 (`.164`), D5 #313 (`.165`); D1 and D2 each with an independent review, folded. Planned the same day (§11); Jason: "add to plan, review proposed action, implement". Wk2 is in the kitchen (DOOR publish 21:01Z) and reads right. Open for Jason: whether Rex's vegan breakfast sausage is the patty (lean: keep apart, ruling 3 of Oct 29) |

## 1. Rulings (Jason, 2026-11-28: "Follow leans on all 6 calls")

| Call | Ruling | Refines |
| --- | --- | --- |
| W1 | **Every dish owns its allergens.** The meal's allergen line is worked out from its dishes; Carb-swap, Halal-certified meat and Spicy (Jason, 2026-11-29, question 6) stay meal-level marks. Allergens held by a dish that doesn't name them move to their owner through a one-time review by a supervisor. (The walkthrough's "about 30 minutes" estimate is withdrawn: the list is larger than first counted, §3 A4.) | No Second Home (INSIGHTS, 2026-08-31) applied to a plate |
| W2 | **The halal plate is a dish like the others.** The five text-only halal lines become halal main boxes. A main change always asks about the vegan and halal dishes. | DOOR redesign D3: Save also stops when the main changes, to ask about the other plates |
| W3 | **A different dish replaces the words.** When a picked recipe shares no real word with the box's words, the menu shows the recipe's name by default. When the two name the same dish, today's rule (keep your words) stands. | DOOR redesign D4 and W3c |
| W4 | **Lead time is checked where the change is made.** DOOR warns at "Just on <date>" with choices. EXPO's Publish holds dated food whose cook day passed, and says why. | Within F1: DOOR warns and offers a date; how and where the dish is cooked stays EXPO's (§3 A7) |
| W5 | **Special meal retires into "Just on <date>".** It duplicated the job, with weaker allergen coverage. | DOOR redesign D1 |
| W6 | **Food EXPO adds for a meal warns that it isn't on DOOR's menu,** and links there. It does not block. | none |

Each has a line in `HOUSE_RULINGS_INDEX.md`. D1, D3 and D4 there are marked as refined.

## 2. Principles carried into every slice

- **No Second Home.** A fact lives with what it is about: an allergen with its dish, a halal dish with the halal plate. Copies that can disagree are what produced P1-1 to P1-3. A tick written onto a linked dish that its CODEX recipe doesn't list is a new second home, so A2 doesn't do it.
- **Check at the source.** A problem should be caught in the app where the change is made: DOOR at "Just on", not EXPO at Publish; CODEX at Save, not in DOOR a week later.
- **Silent when it works, loud when it breaks** (ruling 2026-11-07). A status shows until it resolves. A vegan or halal plate with unknown allergens says so in red, never prints blank.
- **Gates read frozen fixtures, never live data** ("Checks support, never obstruct"). Each slice freezes a dated snapshot of the menu, feed and board it needs. The real-data cross-feed run (INSIGHTS, 2026-11-08: DOOR's live menu, CODEX's feed and EXPO's board together) is a one-time receipt in the PR for A3a, A3b, A5 and A7, not a gate.
- **Cross-repo contract.** A7 is the only slice that adds a field another app reads. It lands reader first (HUB, then EXPO, then DOOR). A3a and A5 keep `menu_current.json`'s published shape, except one additive `_slots` entry (§3 A3a), which the slice checks against every EXPO, HUB and CODEX reader.
- **After a DOOR data slice (A4, A5, A6), republish EXPO** (Menu & Board → Review DOOR menu → Apply), or HUB shows its menu-drift banner until someone does. Each data slice's PR says so.

## 3. Phase A: food safety (DOOR first)

Line numbers are DOOR `index.html` at `main` `1985fdb` (v31-standard.142) unless another app is named, and are a guide only.

### A0. Needs Review answers reach the resident (live P1; log 91–94)
**What happened.** An import of a meal list with two new rows: room 3725 "Halal, Peanut allergy - ANAPHYLACTIC (epipen)" (an intake) and room 3106 "No Spicy, Diabetic" (an update). DOOR read neither allergy, asked in Needs Review, and the supervisor answered No Peanuts and No Spicy. After Generate, 3725 was Halal only and 3106 lost No Spicy. The recent log says "classified as No Peanuts". The peanut stew sheet seats 3725 as a standard meal with no note.

**Cause.** The bug is on the import path only. Enter Changes and the Intake Portal build their own changes and raise no Needs Review items.
- `nrDoneReview` writes the answer to `REGISTRY_MAP[room]`, and returns when there is no record (`if (!r) return;`, l.7431). An intake has no record until Generate, so its answer is dropped.
- For an update, Generate applies the import's queued change over the answered record (`applyQueueToRegistry` → `doorRegistryQueueTransition`, l.8086–8106, which replaces `r.tags` from `c.tags`). The answer is overwritten.
- The import's own warning, "Possible anaphylactic — confirm with H&W", disappears once the item is answered, and nothing offers the anaphylactic list. The changes table says "Auto".

**Change.**
- **When a change is queued for the room, the answer is written only to that change, never to `REGISTRY_MAP`.** For an intake into an occupied room, that record is the old resident's. The change's `c.tags` get the answered tags, and its `c.route` is worked out again with `routeResident` (the section is set from `c.route || 'Regular'`, l.8056 and l.8098). A note answer goes on `c.serviceNote`, which the intake reads (l.8073). The writer that applies it is `doorRegistryQueueTransition`, unchanged.
- With no queued change, the answer goes to the record, as today.
- `nrUndoReview` reverses what was written, on the change or on the record.
- An intake or update whose text says anaphylactic, EpiPen or "severe" keeps a red line in Needs a look until it is settled. Generate asks once, beside `doorAskDischargedAnaphRooms` and `doorAskAnaphRoomsNamingNoAllergen` (l.9428–9431): "Put room 3725 on the anaphylactic list, for peanuts?" Choices: **Put it on the list** (the default) or **Not anaphylactic**. The answer sets `c.isAnaph` and its tags, which the intake and update paths already read (l.8080, l.8103).
- The parser reads "<food> allergy", "allergic to <food>" and "anaphylactic to <food>" for every allergen family DOOR reads (peanut, tree nut kinds, sesame, fish, shellfish and the rest), and "EpiPen", "anaphylactic" and "severe" as signals, never as foods (the "epipen / No epipen" question goes).

**Receipt.** A search finds each answer since Sep 11 whose room's current tags lack the answered tag. Two sources are needed because `RECENT_LOG` is pruned: its "classified as" entries, and `learned_nr.json` `_tags` (kept since 2026-10-19). Any rooms found go to Jason privately, for re-entry by hand (as four rooms were in October). The public PR gives only the count.

**Gate.** Frozen meal list, invented rooms. The intake and update cases above keep their answers through Generate (red on `main`); the anaphylactic intake asks once and lands on the list; the parser reads the new phrases; a row read in full still applies with no question. Independent review required.

### A1. A typed replacement drops the old dish's meat marks (P1-2; log 23–25, 90)
**Cause.** The old dish's ticks are held in two places.
- `doorCarriedTicks` (l.22779) leaves out any tick the new main box carries (`slotFlags`). A typed replacement keeps the old box's flags (`slotAutoSave` l.24566–24568, `_carried`).
- The meal allergen grid (`renderEditFlagGrid`, l.22660) opens with the saved meal ticks set, and `saveMenuEdit` adds every ticked box back in (l.23087–23090, `flags[k] = flags[k] || cb.checked`).

So Pork never reads as the old dish's, and Save asks nothing.

**Change.** Narrowed to the meat marks (`DOOR_MEAT_MARKS`: Pork, Beef, Chicken, Turkey, Processed Meat, Carb-swap), in both the box and the grid. When the main's words change to a typed dish:
- The box drops the old dish's meat marks; it keeps what its own words name (the editor's slot reader, `doorEditorDetectMeat`).
- The grid's matching boxes are cleared.
- The existing question lists them, off by default (`doorTicksQuestion`, W3a).

Allergens (Gluten, Dairy, Egg…) stay where they are until A2, so nothing reaches the removal question before A2 can name its owner. The dropdown wording "Add 'X' manually (no allergen data)" becomes "New dish: you'll say what it contains next" (log 23).

**Gate (frozen fixture of today's Wk3 MON lunch).** "Pulled Pork Sandwich" replaced by a typed "Suya Chicken Skewers":
- the box opens without Pork;
- Save offers Pork off;
- the saved meal has no Pork;
- Gluten, Dairy and Egg are unchanged.

Red on `main`.

### A2. The removal question names a likely owner (P1-1 interim; log 21, 32, 47, 48)
**Change.** In `doorAllergenRemovals` / `doorRemovalQuestion` (l.22911), for each allergen coming off, look for a dish still on the plate whose words, recipe or own ticks name it. DOOR's name readers already know some words: "creamy" reads as Dairy (l.18506), "slaw" and "broccoli" as Brassicas.
- **Owner found, typed dish:** "Steamed Broccoli likely carries this", with **Move to Steamed Broccoli** as the default. It writes that box's tick.
- **Owner found, linked dish:** no Move, because a tick its CODEX recipe doesn't list is a second home that `doorLinkFlags` drops at the next relink. Default is **Keep on the plate**, and the question names the CODEX record to check.
- **No owner found:** **Keep** stays the default. Take off is the alternative.
- **An allergen a served dish's own recipe, ticks or words name** is never offered off. The question says how to change it: "untick it on that dish".
- The X→X wording ("The main changed from 'Suya Chicken Skewers' to 'Suya Chicken Skewers'") becomes "You linked the recipe" (log 47).
- What changes stops reporting plate moves that the default answer cancels (log 21).

**Gate (frozen fixtures).**
- **Wk2 WED lunch** (Oven Fried Chicken replaced by Butter Chicken): Brassicas is offered to Steamed Broccoli (typed) and never offered off.
- **Wk3 MON lunch** (linking Suya Chicken Skewers):
  - Dairy moves to Creamy Coleslaw with no Take-off option, because the coleslaw's own words ("creamy") name it. Move-as-default applies only when the owner is found by its ticks or recipe.
  - Brassicas moves to the coleslaw the same way ("slaw").
  - Egg has no owner DOOR can read, so it defaults to Keep.

Red on `main`.

### B8a. EXPO's DOOR-menu review drops editor-only rows (before A4; log 66)
A4, A5 and A6 rewrite many slots without changing what anyone eats. EXPO's "Review DOOR menu" would list each as "DOOR has now saved the main in its editor; it is still typed in…" ("now linked"). Those rows go (EXPO, the menu review's `/_flags$|_slots$/` handling, about l.57186 and l.67496). Slot changes that move a recipe link stay. Small EXPO PR; it must land before A4.

### A6. A different dish replaces the words (W3; log 16–18, 55)
**Change.** In `slotSelect` / `slotAutoSave` (l.24408 / l.24492), when the picked recipe and the box's words share no real word (the same word rule as `doorCarriedTicks`), the menu shows the recipe's name. The box says "replaces 'Steamed Broccoli'", with **Keep the old words** as the alternative.
- A recipe name's bracketed note is stripped for the menu: "Potato Salad (for Honey BBQ Drums)" shows as "Potato Salad".
- Same-dish words keep today's behaviour (D4, W3c).
- "Renaming the dish?" moves to the end of the suggestions (log 16).

The "EXPO routes on the dish name" warnings (l.24640) go only after the slice confirms EXPO plans a linked slot by recipe ID (EXPO #565 and DOOR `recipeId`). If EXPO still routes some slots by name, the warning becomes an offer ("Show it on the menu as Vegan Vindaloo?") instead.

**Gate (frozen fixtures).**
- Steamed Broccoli picked as Garlic Green Beans saves "Garlic Green Beans" in `<period>`, `_sides` and the vegan line.
- "Bolognese Pasta" linked to Bolognese Sauce keeps its words.
- A bracketed recipe name is stripped.

The real-data receipt shows EXPO's Broccoli van row (log 55) gone.

### A5. The halal plate is a dish (W2; log 12, 20, 33)
**Change.**
- `openMenuEdit` reads `<period>_halal` into the halal main box when no box holds it, as `doorReadInLineVersions` reads vegan lines. An exact recipe name links.
- Data: the five text-only pork meals are saved through the editor with their halal dishes and allergens, then published with a receipt. They are Wk1 FRI dinner, Wk2 TUE dinner, Wk2 THU dinner, Wk3 MON lunch and Wk4 SUN lunch.
  - A halal dish with no CODEX recipe gets its allergens said in DOOR, and the receipt lists it as a CODEX request (§8 Q3).
- Plating: the **vegan and halal** sections always print a CONTAINS line, from their plate's dishes (`doorPlateFacts`, `doorSectionAllergenStr`). Unknown reads "Allergens not recorded: check before serving", in red.
  - The other plates keep today's behaviour, where `doorSectionAllergenStr` (l.16928) returns no line on purpose: gluten-free, a bland plate with the kitchen's alternative, a soft plate with several alternatives, and the anaphylactic plate (which has its own red notice).
- Save: a main change (every week or "Just on") asks once about the vegan and halal dishes (Keep / Change).
- A non-halal-certified meat entering a meal with no halal dish asks what halal residents get. The sheet no longer invents "Halal <main>" (log 33).

**Gate (frozen fixtures).**
- Wk2 TUE dinner's halal section has a CONTAINS line.
- Wk2 SAT lunch's main change asks about the halal dish.
- A one-date chicken change asks.
- In every published meal, the vegan and halal sections have a CONTAINS line or the red unknown line.

Red on `main`. Republish EXPO after the data part.

### A3a. Every dish owns its allergens (W1; log 7, 10, 22, 90)
**Change.**
- **The meal line is worked out on Save.** `<period>_flags` comes from:
  - the regular plate's dish boxes;
  - the words DOOR reads (`doorApplyTextDetectedFlags`);
  - one box, "On the plate but no dish names it".

  Carb-swap, Halal-certified meat and Spicy (Jason, 2026-11-29, question 6) stay meal-level marks.
- **The new box replaces the Meal allergens grid** (log 10). It is stored as an additive `_slots` entry (`plate`), counted with the main slots.
- **The slice checks every reader before claiming "no shape change":**
  - EXPO's `_DATED_MEAL_DROPS` (about l.67400) and its menu review's skip lists (about l.57186, l.67496);
  - HUB's slot reader;
  - CODEX's `_cxDoorMenu`;
  - DOOR's own `MAIN_SLOT_IDS`.
- **Every writer of `<period>_flags` follows the rule, each named in the PR:**
  - `doorWriteEditorMeal` (l.23369);
  - restore original (l.15286);
  - Make Permanent from the banner, which writes `_flagsRaw` (l.17499);
  - Rex's import (l.20889);
  - label repair (l.23304);
  - the workbook import (l.18097).
- **The main stops holding the whole meal's ticks** (the v31-standard.29 rule).
- **The `plate` box's reach.** It counts for the regular plate (`buildUnionFlags` counts it). It is not a side the vegan and halal plates get (`DOOR_LINE_SIDE_IDS`), so a non-empty plate box keeps the vegan and halal plates "not answered" for A3b; their floor stays. `doorSaveAskSnapshot`, `doorTypedDishUnanswered` / `doorMealsTypedUnanswered` and the stale-slots guard ignore it (a box with no words is not a typed dish).
- **`sweepAltFlagPollution` (l.15989) retires in this same PR.** It has already run once on every existing computer. A fresh one would otherwise strip any tick that a vegan or halal box holds and no main box holds, including ticks in the new "plate" box.
- **`doorAllergenRemovals` stays as the backstop.** It compares the stored ticks with what Save would write, so a dish relinked to a recipe whose label isn't checked can't quietly drop one.

**Gate (frozen fixtures).**
- A census of every published lunch and dinner: the worked-out line holds every allergen today's line holds (the model change alone loses no warning).
- Plating sheets and `routing_by_meal.json` are byte-identical, timestamps aside.
- A fresh profile booting the post-A3a overlay loses no meal tick.

Independent review required.

### A4. The one-time sort (W1 data)
**The list.** Any regular-plate box holding a tick that its own recipe or words don't name. The gate checks this rule, not a number. Recounted against `menu_current.json` (review, 2026-11-28):
- 25 meals where a typed main carries ticks and no typed side carries any (including Wk3 SUN and Wk3 MON lunch, which have no `_slots` yet);
- 12 meals whose main is linked but carries ticks its recipe doesn't name. Examples:
  - Wk2 WED lunch, Oven Fried Chicken: Brassicas, Egg, Gluten;
  - Wk2 SAT lunch, Chicken Tenders: Dairy, Egg;
  - Wk3 THU dinner, Pork Griot: Beans, Brassicas, Coconut;
  - Wk4 THU dinner, Teriyaki: Egg, Sesame, Sulphites.
- about 10 meals where a typed side has some ticks but the main still holds others.

**The screen.** "Sort the allergens", in Menu Config, lists each meal with each held allergen. For each one it shows A2's owner suggestion (only when a name reader finds one) and three choices:
- move to a typed dish;
- keep on this dish (the CODEX record to check is named);
- not on this plate. This asks once, as a removal does.

It publishes through DOOR's own publisher, with no hand-edited file. The screen goes once the list is empty.

**Who.** Lean: Jason or a named lead, in the spirit of ruling 13. Ruling 13 itself covers DOOR's allergen word lists and plate rules, not menu ticks, which anyone with a key can change today.

**Receipt.** Before and after for each meal; each plate's CONTAINS; any resident who moves plate, as room counts only. Then republish EXPO.

**Census (deep dive, 2026-11-28; replaces the counts above for planning).** Every regular-plate box on the live menu, read with DOOR's own readers (recipe labels for a linked box, `nameDetectFlags` and the brassica reader for words):
- 54 meals have `_slots`; 2 have none (Wk3 SUN lunch, Wk3 MON lunch). 45 of the 54 hold 181 ticks in a box that doesn't name them, all in the main box.
- **24** are already ticked on the box that names them: dropping them from the main changes nothing. Done by the slice, listed in the receipt, no question.
- **35** have an owner DOOR can read (23 typed boxes, 12 linked): a suggested move, one tap each.
- **122** have no readable owner: 107 in typed mains, 15 in linked mains. A typed main's other ticks are mostly its own allergens (DOOR can't read "Jerk Chicken" for Mustard). So they are asked **once per meal**, not per tick: "Are these Jerk Chicken's: Mustard, Soy, Spicy?", with **Yes, they're its** (the ticks stay on that dish) and **Sort them one by one**. That doesn't make the dish answered for A3b. A second question does: "Is that everything Jerk Chicken contains?" (**Yes, that's all** marks it `declared`; **Not sure** leaves it, and the floor stays.)
- **The 15 in linked mains are a listed, temporary exception to §2** (a tick on a linked dish that its recipe doesn't list). Over-warning is the safe side, so they stay on the dish. Menu Config's list shows each one, with the CODEX record to check, until CODEX lists it or someone takes it off. A2 still never adds a new one.
- **13** of the 181 are Spicy, which the kitchen decides per meal, not per dish. Lean (question 6, §8b): Spicy becomes a meal-level mark like Carb-swap.
- **9** ticks sit only in the meal grid, held by no box (the grid writes them back, A1). Each needs a dish.

So the human work is about 40 meals and about 60 decisions, plus 15 CODEX questions, not 181 decisions. The gate still checks the rule.


### A3b. The copied floor comes off an answered plate (W1, after A4)
**Answered** is strict: every dish on that plate is either linked to a recipe whose label is checked, or marked `declared` by an explicit "this is all it contains". One allergen tick on a typed dish is not enough (S3's looser rule stays for its own banner). Only then does `mergeVegAltAllergenFloor` (l.27393 vegan, l.27428 halal) stop copying the regular meal's allergens onto that plate (log 22).

This is a routing change, not only a wording change: dropping the floor can flip `_vegAltSafe` (l.27407) and move No Egg / No Mustard residents onto the vegan plate.

**Gate.** A census for each plate on frozen fixtures:
- each CONTAINS family lost, with the dish that justifies it;
- each `_vegAltSafe` flip;
- each resident who moves plate.

None may be unexplained. Independent review required.

### A7. Lead time at the source (W4; log 31, 56), HUB → EXPO → DOOR
Within F1: DOOR warns and offers a date; how and where a dish is cooked stays EXPO's.

**HUB (first).** `hubNeedsPlanCard` (HUB l.2034) shows a fixed line, "No plan yet — EXPO will add the work once it's set up". It gains an optional `needsPlanReason` from EXPO and shows it when present ("For Dec 2: the cook day passed; ask the supervisor"). It is additive, and HUB's contract gate covers it.

**EXPO (second).**
- Publish holds a dated meal whose cook, prep or bag day has passed. Its send and reheat cards are replaced by one "Needs a plan" card carrying `needsPlanReason`.
- The Publish dialog and Needs say why. The existing Needs row (EXPO l.51556, "its cook day has passed — cook it fresh or move it") keeps the fresh-cook choice, because that is EXPO's to decide.
- **A lead time per recipe:** EXPO's payload carries, keyed by `recipeId`, the days from the first step of each recipe's rotation chain (prep or cook) to its service. Butter Chicken's is 5 (Wk4 FRI prep → Wk1 WED dinner). A per-meal cook date wouldn't do: DOOR checks before saving, when EXPO has never planned the new dated meal. No one parses "(5d)", which only 67 of 201 COOK cards carry.
- Registered in `schemas/HUB_SCHEDULE_SCHEMA.md`, with DOOR as a new reader, and in EXPO's producer gate.

**DOOR (last).** At "Just on <date>", DOOR reads `hub_schedule.json` (same origin) and looks up each dish's lead time by its slot's `recipeId` only. It checks the chosen date minus that lead against today. A wrong match is worse than none: a dish with no `recipeId`, or one EXPO has no lead for, gets "EXPO plans it; if it is cooked ahead it may be too late". If the first step's day has passed, it offers:
- the next turn (with its date);
- **Save anyway** ("EXPO will hold it until it is planned").

The panel names the board's date.

**Gate (frozen fixtures).** The walkthrough case: Butter Chicken "Just on" Wed Dec 2, saved Sat Nov 28.
- EXPO's payload carries Butter Chicken's lead (5 days) by `recipeId`.
- DOOR offers the two choices.
- EXPO's payload has no send or reheat for it, and has a "Needs a plan" card with a reason.
- HUB shows the reason.

Red on `main` in each repo.

**Coverage (deep dive, 2026-11-28).** A per-recipe lead is derivable from the cycle positions of each recipe's first chain step for 105 recipes. DOOR's menu links 81 of its 202 slots by `recipeId`, and 57 of the 115 main, vegan and halal slots have a lead: about half. Two consequences:
- A vegan or halal version cooked with the main (EXPO's "Cooked with") uses the main's lead, so EXPO publishes that lead under the version's `recipeId` too.
- The generic "EXPO plans it; if it is cooked ahead it may be too late" line will be common until more slots are linked. It is the honest answer; B7a (linking new CODEX recipes on their dish) raises the coverage.

### A8. Special meal folds into "Just on <date>" (W5; log 39)
**Change.**
- The meal view's date choice gains any lunch or dinner date. A chosen date is tied to its own rotation slot: Dec 25 is Wk1 FRI, and the editor opens that slot.
- The meal view gains an **Event name** box, stored in its own field. `specialName` stays the meal line, so EXPO's `_datedMealFor` (about l.67380), which uses `_meal` only when `_meal[''] === specialName`, keeps the meal's parts.
- A dated save with an event name writes `special_meals.json` (EXPO and HUB keep showing "Special meal for Dec 25"). Without one it writes `meal_swaps.json`, as today. Both carry the full `_flagsRaw` set. The 14-entry `SM_ALLERGENS` list `doorSaveJustOn` still uses for `allergens` is widened or dropped.
- The Special Meal panel and its writer are removed; the reader of existing entries stays. DISPLACE retires, since Swap two meals covers moving a meal.

**Gate (frozen fixtures).**
- A Dec 25 dinner with an event name is written and read back through EXPO's real `_datedMealFor`, with its parts and full flags.
- The More menu has no Special meal.
- Existing special entries still plate.

### A9. EXPO food not on DOOR's menu (W6; log 62, 64)
**Change.** When `confirmAddJob` (EXPO l.63525) adds food for a meal and the name matches nothing on DOOR's menu for that meal:
- Review and the card say "Not on DOOR's menu: its allergens aren't checked. Add it in DOOR →". The link uses DOOR's existing `#menu-config/edit/<wk>/<DAY>/<period>` deep link (DOOR `doorParseHashRoute` l.12168).
- A Needs row lists such jobs. Nothing is blocked.
- The same slice fixes Review calling the new job a "New problem" right after its details were given (log 62): the form asks the missing answer.

**Gate.**
- Cranberry Sauce added to Wk2 SUN dinner shows the line and the Needs row.
- A job matching a DOOR dish shows neither.

### A10. Two computers saving one meal (live P1; log 107)
**What happened.** Ana and Ben each had DOOR open. Ana replaced Rice with Corn on the Cob on Wk1 SAT dinner and saved; it reached the kitchen. Ben, whose view was older, changed the main and saved. The kitchen copy read "Beef Tacos, Rice, Sauteed Cabbage": Ana's change was gone, Ben was told "Saved", and no one was warned.

**Cause.** Menu edits merge newest-edit-wins **per day** (`doorMergeMenuOverlayWithCloud` l.11979–12026, keyed `week|DAY`, stamp `dayEditedAt`). That is right for edits to different days, and silently wrong for two edits to the same day. Ana's lunch would be lost to Ben's dinner too. About ten writers save through `saveMenuBaseOverlay`, among them:
- Rex's import (l.20895);
- Make Permanent and put-back (about l.17498);
- the label repair (l.23307);
- answers-only (l.23541).

Several syncs also run the merge (l.9227, 12776, 13471, 26733). So a check in the meal view's Save alone would leave the rest open.

**Change (in the merge, so every writer is covered).**
- **Recording the starting point.** When a day is first edited on a computer, the local overlay's `_meta` records the kitchen stamp it started from (its base).
- **Spotting a conflict.** At any merge, a day is in conflict when both the kitchen copy and the local copy are newer than that base. A conflicted day is neither adopted nor sent: the outbox holds it, and the delivery strip says "Wk1 SAT has changes from two computers".
- **Asking.** The meal view, or a question on Menu Config for the other writers, shows "Ana changed Wk1 SAT at 10:42" with both versions, meal by meal and box by box.
  - **Keep both** is the default when they changed different meals or boxes: each takes the side that changed it.
  - **Use mine** and **Use theirs** are the other choices.
  - When both changed the same box, there is no default.
- **Offline.** A Save made offline meets the same check when it sends.

**Gate.** The two-computer harness (`tests/helpers/door_two_computers.mjs`): the Ana/Ben case keeps both changes (red on `main`); a lunch and a dinner on the same day keep both; the same box asks; a Rex import and a meal-view save on one day are caught; different days merge as today with no question. Independent review required.

## 4. Phase B: status, landing and hand-offs (P2)

| Slice | Repo | Change | Log |
| --- | --- | --- | --- |
| B1 | DOOR | One delivery strip in the top bar on every screen (today `#enter-sync-bar`). The Save footer resolves to "In the kitchen hh:mm" or "Not sent: Try again". "Connect" only when not connected. One Save, one outbox entry. An offline Save says "Offline: it will send when the connection is back" (it already sends by itself on reconnect). | 29, 30, 108 |
| B2 | DOOR | `MEAL_DATA` (l.16289, computed at load) and every first-paint view redraw after the boot menu sync. The menu-source banner is re-checked after it, and never tells a novice to replace the menu first. | 1, 2 |
| B3 | DOOR | Undo Last uses DOOR's dialog and offers Revert for a one-date change. "Put back the original" becomes "Undo my last save", using the change log's `before` copy, with the existing refusal when the meal has changed since (`afterSig`) and noting copies are kept for the newest 10. The first-version restore moves under ⋯. | 36, 37 |
| B4 | DOOR | The anaphylactic Save question adds **Name their meal now**. The soft question defaults to "Go back and add one" when soft residents are on the list, and says how many. | 26, 28 |
| B5 | EXPO | The Publish dialog shows "Your changes (n)" first, others folded with who and when. The button reads "Publishing…" until done. A refusal stays on the button and in Needs until a Publish goes. | 72–74 |
| B6 | EXPO | Opens on the next 7 days from today (or the week holding tomorrow). One Needs count. A capacity row names the date it is about. | 49–51 |
| B7a | DOOR | Owned by the new-week path plan, slice 4 (DOOR offers the new CODEX recipe on its dish; a person confirms). It doesn't need CODEX. Referenced here, not duplicated. | 46, 89 |
| B7b | CODEX | Save names the DOOR menu meal the recipe matches ("This is DOOR's Wk3 MON lunch: link it there"). | 78, 86 |
| B7c | CODEX | The scaled-link screen leads with what the steps are written for ("This link asks for 80; the steps are for 160"). | 79 |
| B7d | CODEX | The "On the menu this week" shelf rolls to the next 7 days. | 82 |
| B8b | EXPO | The menu pill says when DOOR has changes not taken. | 65 |
| B8c | EXPO | A Needs row names the cause when a dish's words and recipe disagree. | 55 |
| B8d | EXPO | New-dish setup asks what the halal and vegan plates get. A meat mark the dish name contradicts is flagged. | 67, 71 |
| B9a | HUB | The Today button works (its action is attached when the board arrives, not only at page load), and HUB opens on today and the days after, with the home site's work first. | 98, 99 |
| B9b | HUB | A Recipe button shows only when the link resolves to that dish. The built-in SharePoint map is retired for any dish CODEX has (Vegan Tender opened a chicken recipe; Vindaloo files a kitchen phone can't open). A name with no match shows no button, never a "could not be matched" page (today the fuzzy `&match=exact` path lands there). Portions stay off links: F3a holds links unscaled until F4/F3b certify the portion basis (`rcpUrlWithFallback`; `conc-kitchen-hub/docs/F3A_FROZEN_GATE_HANDOFF_2026-11-06.md`). Log 102 waits on F3b. | 100, 101 |
| B9c | HUB | A phone gets the driver sheet (today it is desktop-only). The van line reads "1 hot, 5 cold, about 7 bins", one unit per item type, each send says which meal it is for, and items can be ticked as loaded on that device. Desktop gets one Print menu instead of seven entries with two repeats. | 103, 104 |

(B8a sits in phase A, before A4.)

## 5. Phase C: words and polish (P3)

One PR per app, from the log's P3 rows: C1 DOOR, C2 EXPO, C3 CODEX, C4 across apps, C5 HUB.
- **C1 adds the daily update's words** (log 95–97): picking a tag answers an item, with one Undo (four clicks today); the import stops saying "won't block you" before Review greys out Generate; identical duplicate rows aren't asked about; one continue button.
- **C5 (HUB):** staff cards show staff instructions only (no "Rex service-day cook", "Added via chain editor"); one row of site names instead of two, with each Recipe button inside its card; the drift banner says "The board is behind DOOR's menu. Ask the supervisor to publish from EXPO." and drops "Click to retry" and "matches the shared plan" from that state (log 105, 106, 110).
- **C4:** the lean is one status shape across the apps ("saved here" → "in the kitchen" / "not sent"), with each app's own verb unchanged to avoid relearning. Jason can rule otherwise.
- **C3 adds the Butter Chicken text.** "74°C (165°F)", about 40 times, and "Curry Ppice Mix" are in staff-saved Library records (`library_shared.json` on the shared-library branch), not the seed, so a data edition can't fix them. Two fixes:
  - a Library save from a connected device;
  - a Check & save flag on °C-first temperatures in saved records (lean).

  Check with the CODEX Guides session before starting.

## 6. Order, delivery and coordination

**Order.** A0 → A1 → A2 → A10 → B8a → A6 → A5 → A3a → A4 → A3b → A7 (HUB, EXPO, DOOR) → A8 → A9.
- A0 is first: it is live harm on the daily path staff use most, independent of the menu editor.
- A10 follows A2: both touch Save, and A10 is the last live-harm slice before the data work.
- B9a–c and C5 are HUB-only and can run beside phase A. A7's HUB half goes first in its own order.
- A1 and A2 are small and close the menu editor's live harm.
- B8a must land before any DOOR data slice.
- A3b needs A4. A7 lands reader first.
- B1–B4 can follow A2 in DOOR. B5, B6 and B8b–d are EXPO-only and can run beside phase A.
- B7a follows the new-week path plan. B7b–d and C3 are CODEX.
- C slices go last.

**Delivery.**
- One PR per slice, its gate red on `main` first, frozen fixtures, the full suite run locally and its count in the PR.
- A0–A5, A3b, A7 and A10 get an independent review: they are safety, resident or menu data.
- A4 and A5's data are published from DOOR's own editor and publisher, each with a receipt, then EXPO republished.

**Coordination.** A CODEX "Guides" session merged #424 and is landing its leg-texture and Massaman data edition (seed, feeds, seal, the approval block in `index.html`). It confirmed on 2026-11-28 that B7b–d and C3 don't overlap its work, and that the only collision risk is the seal and approvals. No slice here is a CODEX data edition. DOOR, EXPO and HUB had no other session open on 2026-11-28; check again before each slice.

## 7. Risks

- **A3a changes how every meal's line is made.** Guarded by the no-loss census, byte-identical sheets, the fresh-profile check, and the removal question as backstop.
- **A3b changes routing.** Guarded by its own census, strict "answered", and review.
- **A4 is human work, and longer than first thought.** If it is not done, the floor keeps every plate safe, only noisier.
- **A7 reads EXPO's last published board.** If it is stale, DOOR's warning may be off. The panel names the board's date, and EXPO's Publish hold is the backstop.
- **A8 removes a screen staff may know.** "Just on" covers it with the full allergen set.
- **Gates that pin today's behaviour will need dated re-pins** where the behaviour changes on purpose ("test edits reflect kitchen flow"): the save questions, Special meal, the editor's line rebuild, the sweep.

## 8. Questions (answered by the review, 2026-11-28)

1. **Where DOOR reads lead time:** from EXPO's board: a lead time per recipe, keyed by `recipeId`, which EXPO publishes; never by parsing "(5d)" (A7).
2. **Does retiring the main-carries-the-meal rule re-open the sweep's problem?** Yes, unless the sweep retires in the same PR; it does (A3a).
3. **A halal dish with no CODEX recipe:** start with its allergens said in DOOR, and the CODEX request listed in the receipt (A5).
4. **Is "Undo my last save" safe after another computer saves?** Yes, with ↩ Undo Last's existing refusal when the meal has changed since (B3).

## 8b. Open questions for Jason (from the deep dives)

5. **Offline start.** No app opens on a computer that is offline; only a tab already open survives (log 109). Do kitchen computers need to start DOOR, EXPO, HUB or CODEX offline? That needs a service worker, a cached copy per app. Lean: not now. Each app already works offline once open, and HUB, the one most likely opened on a phone in a kitchen with poor signal, keeps its last board. Revisit if a site reports it.
6. **Spicy as a meal-level mark.** 13 of the 181 held ticks are Spicy, which the kitchen decides per meal ("we make the curry mild on Wednesdays"), not per dish. Lean: Spicy joins Carb-swap and Halal-certified meat as a meal-level mark in A3a, so A4 doesn't ask about it. If ruled so, W1 and its `HOUSE_RULINGS_INDEX.md` line change in the same PR. **Ruled (Jason, 2026-11-29): "Meal-level".** W1 and its index line say so. DOOR's editor already treats Spicy as a mark (`FLAG_DEFS` `mealLevel`, no dish pill), so A3a keeps it there and A4 leaves it out.

## 9. Independent review fold (2026-11-28, verdict FIX FIRST)

**P1, folded.**
- **A1:** the meal grid also holds the old ticks (`saveMenuEdit` l.23087–23090, confirmed). A1 narrows to the meat marks, box and grid; its gate is narrowed to match.
- **A3:** split into A3a (model, sweep retired in the same PR, a fresh-profile gate, the removal backstop) and A3b (floor off only on a strictly answered plate, with a routing census).

**P2, folded.**
- **A4's list** is a rule ("a tick its own dish doesn't name"), recounted: 25 + 12 + about 10. The gate checks the rule, and the time estimate is dropped.
- **A7:**
  - It respects F1: no fresh-cook choice in DOOR.
  - EXPO publishes a structured lead field, and the DOOR match is by recipe ID only.
  - DOOR is registered as a reader.
  - HUB needs a reason field (`hubNeedsPlanCard` shows a fixed line, confirmed), so HUB is in the slice.
  - It merges reader first.
- **A2:**
  - Move only onto a typed dish.
  - A linked dish gets Keep plus the CODEX record to check.
  - With no owner found, Keep is the default.
  - The gate's owners are only what DOOR's readers can tell (Egg has none).
- **A5:** CONTAINS is guaranteed only on the vegan and halal plates; the others are listed.
- **A3a:**
  - Every `_flags` writer is named.
  - The new box's storage is stated.
  - EXPO, HUB and CODEX skip lists are checked.
- **Gates:** they read frozen fixtures; the real-data runs become receipts.
- **A8:**
  - The event name gets its own field.
  - A date is tied to its slot.
  - "Full `_flagsRaw` set" replaces "21 families".
  - EXPO's real reader is in the gate.
- **Data slices:** each republishes EXPO, and B8a moves before A4.
- **Friction-log mapping corrected:**
  - #7 to A3a/A4;
  - #27 to C1;
  - #62 to A9;
  - #70 to C2;
  - #23 named in A1.
- **Slices split:** B7 and B8 split; B7a points to the new-week path plan's slice 4.

**Re-check (2026-11-28), folded.** A7's lead is per recipe (by `recipeId`), not per planned meal; A3a's `plate` box reach is stated; A2's Wk3 MON gate follows its own rule (words name it, so no Take-off); A1 names `doorEditorDetectMeat`.

**P3, folded.**
- **Rulings index:** D1, D3 and D4 are marked as refined.
- **Ruling 13:** cited as a lean for A4, not as covering menu ticks.
- **Overclaims removed:** "about 30 minutes", "HUB needs no change", "each item already carries its serve lead".
- **A6:** strips bracketed recipe notes, and checks EXPO's ID routing before removing the warning.
- **B3:** reuses the `afterSig` refusal.
- **`MEAL_DATA`:** the line number is corrected to l.16289.

## 10. Deep-dive amendment review fold (2026-11-28, verdict FIX FIRST)

**P2, folded.**
- **B9b:** portions on links conflict with F3a, which keeps links unscaled until F4/F3b. Dropped from B9b; log 102 points to F3b.
- **A0:**
  - The writer is `doorRegistryQueueTransition`, not `doorApplyDocTags`.
  - An answer goes only to the queued change when there is one, never to the record (which may be the old resident's).
  - `c.route` is worked out again, and a note answer goes on `c.serviceNote`.
  - Undo reverses it.
  - The anaphylactic answer sets `c.isAnaph`, asked in `generateFiles` beside the existing questions (not `anaphCleared`, which is the take-off answer).
  - The bug is import-only.
  - The receipt also reads `learned_nr.json`, and lists rooms privately.
- **A10:**
  - The merge is per day, not per meal.
  - The guard moves into the merge (a per-day base stamp, conflicted days held in the outbox), so all about ten writers and the syncs are covered.
- **A4:**
  - "Yes, they're its" no longer marks `declared`; a separate "Is that everything?" does.
  - The 15 linked-main ticks are a listed, temporary exception to §2.

**P3, folded.**
- The broken B9 table.
- Spicy as meal-level would change W1 (noted in §8b).
- C5 says "behind", not "a day behind", and gains buttons inside cards.
- Log 109 points to §8b Q5.
- Real rooms replaced with "four rooms".

**Checked and fine:**
- the log row numbers;
- the §0 table, the §6 order and the review list;
- the ledger line;
- the census sums (24 + 35 + 122 = 181).

## 11. Phase D: Rex's week sheet import (from the Wk2 check, 2026-11-29)

On Nov 29 a local session imported Rex's Week 2 sheet (Nov 29 to Dec 5) as a novice supervisor would, with Jason answering
its questions. Report: a private doc Jason holds ("DOOR Week 2 import walkthrough"). The week reached the kitchen correctly
(DOOR's publish of 21:01Z: Tue to Thu breakfasts in Rex's new order, each gluten-free plate moved by hand to follow its main;
Saturday as the sheet has it). The import found 14 friction points: 7 mislead, 7 are polish, none blocked. Two share a
cause: the review treats each meal on its own and starts every answer on Every cycle, so one Save writes everything.

Jason, 2026-11-29: "yes add to plan, review proposed action, implement". DOOR only: the import lives in DOOR
(`doorReadRexWeekRows`, `doorPlanRexWeek`, `doorRexSameDish`, `doorRexRecipeFor`, `doorRexBuildMeal`, `doorRexKeptFor`).
EXPO and HUB read DOOR's published menu, which is unchanged in shape.

| Slice | Friction (report #) | What changes | Gate |
|---|---|---|---|
| D1 | 1, 11: meals that trade days | The review finds meals that moved between days or slots within the week (a main's words and recipe now on another day) and shows them as one pair ("Tue and Thu breakfasts swapped"), with one answer for the pair. A pair moves with each main the kitchen plates the meal carries (gluten-free, diabetic, no-dairy, no-egg, bland, soft, anaphylactic, the halal and no-pork lines; `DOOR_KITCHEN_ALT_FIELDS` and the line fields), so a plate can never stay behind on a day whose main it no longer fits. When a main changes and no pair is found, the review lists the meal's kitchen plates and asks once whether each still fits ("Keep / Clear, name it after Save"); a plate whose words name a meat the new main does not (pork sausage on a frittata day) defaults to Clear, in red. | Rex's Wk2 sheet against DOOR's Wk2 as published before 2026-11-29 15:50 local: the three breakfasts read as swaps, the plates move, Thursday keeps no pork plate |
| D2 | 2, 3: what counts as a change | A difference only in case, "and" vs "," or "&", a space inside a word ("Corn Bread"), or accents is the same dish (`doorRexSameDish`), and keeps DOOR's words and recipe link without a question. An item whose only differences are such wording starts on **Keep DOOR's**; a real change starts on Every cycle as now. A near name never links a different recipe by itself: "Sauteed Cabbage" stays typed (or is offered Braised Cabbage as a labelled suggestion), never takes its recipe and Sulphites. | The same Wk2 pair: the 7 wording-only items start on Keep DOOR's, no recipe link is lost, Sauteed Cabbage gains no Sulphites |
| D3 | 4, 5: dishes joined by & or "and" | A meal row's dishes split on ", " and on " & " / " and " between dishes into separate dish boxes, the way the editor reads a meal (D4 of the redesign: whole pieces), unless the joined words are one recipe's name (Mac & Cheese, "Cereal and milk" when a recipe or the menu has it as one dish). The plan never says "Fruit Cup → Seasonal Soup, − Seasonal Soup". | "Tuna Salad Sandwich & Seasonal Soup" reads as two dishes; a breakfast saves its main as one dish, its sides as boxes; a later edit of one plate asks nothing about another's warnings |
| D4 | 6, 7: the vegan line and the automatic changes | Rex's Vegetarian row is read against the vegan line's rules (`doorLineRefusal`: no milk, egg, fish, shellfish or a recipe off the vegan line): a refused piece keeps DOOR's vegan version and the review says so in amber ("Rex's sheet gives vegans “Cereal and milk”; DOOR keeps “Cereal and oat milk”"). The steamed-veg change is applied without a question only when the sheet's meal row and veg row agree; otherwise it is asked, as at Sat lunch. Its summary names only what Save writes (no "− Butternut Squash" when the vegan plate keeps it). | Wed breakfast's vegan plate keeps oat milk with no answer given; Sat dinner is asked, not applied; the summary equals `doorRexBuildMeal`'s result |
| D5 | 8, 9, 10, 12, 13, 14: polish | Breakfast items get **This week only** like lunch and dinner, and their plan lists what leaves as well as what comes; the recipe picker for a new dish starts on its best match when one is plainly the same dish (else "no recipe yet"); "N to look at" counts down as items are answered; More opens on the first click; Menu Config folds its two allergen to-do lines into one quiet line with a count; the editor says Gluten, not Wheat. | One gate per item, in one PR |

Order: D1, then D2 (the two that mislead most; each with an independent review), then D3, D4, D5 (one PR each, D5 last).
Each slice re-runs Rex's Wk2 sheet (to be added beside the Week 1 and Week 4 sheets in DOOR's `tests/fixtures/rex_week/`, with its `.rows.json`; Jason holds the file) end to end through DOOR's real import in a browser gate,
against DOOR's Wk2 as it stood before the Nov 29 import, and checks every published file is unchanged except what the
answers write. No menu data changes in these slices: Wk2 is already right in the kitchen.

Open for Jason (leans, followed unless he rules otherwise): breakfast gets no "This week only" until DOOR's dated readers
(the plating sheet, EXPO's swap reader) read breakfast; the halal and no-pork lines move with their main but never default to Clear.

### 11.1 Independent review fold (2026-11-29, verdict SHIP WITH FIXES)

These override the table above where they differ.
- **D1 moves the whole dish, not a field list** (P1). `DOOR_KITCHEN_ALT_FIELDS` leaves out `gfAlt`, `softAlt`, `_altMeals` and
  `_altMealsNone`, and `gfAlt` is the plate Wk2 moved by hand. A moved meal is carried with `DOOR_DISH_PART_EMPTY` /
  `doorMealCopy`, as the `.50` whole-meal swap already does.
- **D1's meat-word default skips the halal and no-pork lines** (P1). A pork main's halal line always names another meat, so
  "names a meat the new main doesn't" would clear every one. The rule reads only the kitchen plates, and no plate defaults to
  Clear when the meal also moved as part of a group.
- **No breakfast "This week only"** (P1, D1 and D5). Breakfast dated changes print nowhere today (`.114`, A8). D5 drops that
  item; the import says breakfast changes are every cycle, in one line.
- **D1 finds groups, not pairs** (P2). The Wk2 breakfasts rotated across three days. A group is a cycle of moves within one
  period of the week (breakfast to breakfast, lunch to lunch), each move unique; a dish that repeats in the week is never a
  move. Breakfast is included (today's pair code leaves it out).
- **One answer for a group** (P2). The group is answered and remembered as one (`concRexWeekAnswers` keyed by the group);
  an older remembered answer on one member never splits it, it asks again.
- **After Clear, each plate names its fallback** (P2), on screen and on the Menu page, in the plating sheet's own words:
  gluten-free goes to the house plate, diabetic to regular, anaphylactic stays NOT READY until named.
- **D2 never defaults a meal to Keep DOOR's** (P2). Answers are per meal, so a meal holding a real change must not start on
  Keep. Instead wording-only pieces count as the same dish (`same`), so a meal with only wording differences raises no
  question at all.
- **D2: two different cooking words are two dishes** (P2). "sauteed" is in `REX_MODIFIERS`, so today Sauteed Cabbage is the same
  as Braised Cabbage; when both names carry a cooking word and the words differ, they are different dishes.
- **D3 splits only between whole dishes** (P2). " and " / " & " splits only when both sides already stand as dishes (a recipe,
  a dish on DOOR's menu, or a piece DOOR already reads), never off a one-word adjective: "Sweet and Sour Pork", "Salt and
  Pepper Tofu", "Rice and Peas", "Peas & Carrots" stay one. DOOR's own words are re-read the same way, so the gate checks every
  published meal keeps its recipe links.
- **D4 reads Rex's vegan words, not only recipes** (P2). `doorLineRefusal` needs a recipe; plain "milk" has none. Refuse by
  words only for dairy milk, egg, fish and shellfish words, never "oat milk", "soy milk", "coconut milk" or "vegan cheese";
  where DOOR has no vegan version to keep, ask rather than keep nothing.
- **Gates before the Wk2 file arrives** (P3): a frozen made-up fixture in Rex's Wk2 shape, against DOOR's Wk2 menu taken from
  git as it stood before the Nov 29 import (`menu_current.json` at the parent of DOOR's 21:01Z publish); Rex's real file is
  added later as a receipt.
