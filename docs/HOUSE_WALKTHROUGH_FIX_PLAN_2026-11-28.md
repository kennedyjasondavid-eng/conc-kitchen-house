# HOUSE walkthrough fixes: plan of action, 2026-11-28

On Nov 28 we walked DOOR, EXPO, CODEX and HUB on their live builds, as a novice kitchen supervisor would: menu editing, schedule and job changes, recipe research and writing, and the hand-offs between the apps. The report (a private page Jason holds) found five P1s and logged 90 friction points: [`HOUSE_WALKTHROUGH_FRICTION_LOG_2026-11-28.md`](HOUSE_WALKTHROUGH_FRICTION_LOG_2026-11-28.md), frozen. Jason, 2026-11-28: **"Follow leans on all 6 calls. Put a plan of action together, and submit it for agentic review."**

**What we found.** The pipeline holds. A DOOR edit reaches EXPO and HUB; EXPO plans a new recipe dish on its own; a CODEX recipe reaches DOOR's search. The food-safety risk sits in DOOR's menu editor, which stores a meal's allergens and its halal plate apart from the dishes that carry them. Ordinary edits can drop a warning or leave residents on an old dish.

This plan owns the line's status (§0). Each slice is one PR in its own repo, with a gate authored to fail on `main`. Each app's own rules apply (single file, the full suite locally before an app PR, an independent review for a safety or data PR).

## 0. Status

| Slice | What | Repo | State |
| --- | --- | --- | --- |
| H0 | This plan, the frozen friction log, rulings index lines, ledger pointer | HOUSE | In review |
| A1 | A typed replacement dish starts with no allergens; the old dish's ticks are offered off | DOOR | Not started |
| A2 | The allergen-removal question names whose allergens they are, and never offers a served dish's | DOOR | Not started |
| A3 | Every dish owns its allergens; the meal line is worked out from its dishes | DOOR | Not started |
| A4 | The one-time sort of carried allergens on the 26 meals (menu data, published from DOOR) | DOOR | Not started (after A3) |
| A5 | The halal plate is a dish: read-in, the five text-only pork meals, no plate prints without CONTAINS, a main change asks about vegan and halal | DOOR | Not started |
| A6 | A different dish replaces the menu words | DOOR | Not started |
| A7 | Lead time at the source: DOOR "Just on" checks the cook day; EXPO holds dated food whose cook day passed | DOOR + EXPO, paired | Not started |
| A8 | Special meal folds into "Just on <date>" | DOOR | Not started |
| A9 | Food EXPO adds for a meal says it isn't on DOOR's menu | EXPO | Not started |
| B1–B8 | Status, landing and hand-off friction (P2) | DOOR, EXPO, CODEX | Not started |
| C1–C4 | Words and polish (P3), one PR per app | all | Not started |

## 1. Rulings (Jason, 2026-11-28: "Follow leans on all 6 calls")

| Call | Ruling | Refines |
| --- | --- | --- |
| W1 | **Every dish owns its allergens.** The meal's allergen line is worked out from its dishes, with the routing marks kept on the meal (Carb-swap, Halal-certified meat). Today's carried ticks move to their dishes through a one-time review (supervisor work, about 30 minutes). | No Second Home (INSIGHTS, 2026-08-31) applied to a plate |
| W2 | **The halal plate is a dish like the others.** The five text-only halal lines become halal main boxes. A main change always asks about the vegan and halal dishes. | DOOR redesign D3: Save also stops when the main changes, to ask about the other plates |
| W3 | **A different dish replaces the words.** When a picked recipe shares no real word with the box's words, the menu shows the recipe's name by default. When the two name the same dish, today's rule (keep your words) stands. | DOOR redesign D4 and W3c |
| W4 | **Lead time is checked where the change is made.** DOOR warns at "Just on <date>" with choices. EXPO's Publish holds dated food whose cook day passed, and says why. | Adds one additive field to `meal_swaps.json` (A7) |
| W5 | **Special meal retires into "Just on <date>".** It duplicated the job, with weaker allergen coverage. | DOOR redesign D1 |
| W6 | **Food EXPO adds for a meal warns that it isn't on DOOR's menu,** and links there. It does not block. | none |

Each gets a line in `HOUSE_RULINGS_INDEX.md` in this change set.

## 2. Principles carried into every slice

- **No Second Home.** A fact lives with what it is about: an allergen with its dish, a halal dish with the halal plate. Copies that can disagree are what produced P1-1 to P1-3.
- **Check at the source.** A problem should be caught in the app where the change is made: DOOR at "Just on", not EXPO at Publish; CODEX at Save, not in DOOR a week later.
- **Silent when it works, loud when it breaks** (ruling 2026-11-07). A status shows until it resolves. A plate with unknown allergens says so in red, never prints blank.
- **The bug lives where two real feeds meet** (INSIGHTS, 2026-11-08). A3, A5 and A7 run the real-data cross-feed check on their first build: DOOR's live menu, CODEX's feed and EXPO's board together.
- **Cross-repo contract.** A7 changes DOOR's writer and EXPO's reader in paired PRs. No other slice changes a published shape: `menu_current.json` keeps `_flags` and `_slots`, so EXPO, HUB and CODEX read A3 and A5 unchanged.

## 3. Phase A: food safety (DOOR first)

Line numbers are DOOR `index.html` at `main` `1985fdb` (v31-standard.142) and are a guide only.

### A1. A typed replacement starts empty (P1-2; log 23–25, 90)
**Cause.** `doorCarriedTicks` (about l.22779) leaves out any tick the new main's box carries (`slotFlags`). A typed replacement inherits the meal's ticks into that box (the "main carries the meal's ticks" rule from v31-standard.29, and `_carried`). So Pork never reads as the old dish's, and Save asks nothing.
**Change.** When the main's words change to a typed dish, its box starts with only what its words name (`doorApplyTextDetectedFlags`). Carried ticks are listed as the old dish's in the existing question (`doorTicksQuestion`), meat marks off by default as W3a ruled. The open-time read keeps carried ticks out of "answered" (S3 already does).
**Gate.** Wk3 MON lunch, Pulled Pork Sandwich replaced by a typed "Suya Chicken Skewers": the box opens without Pork, Save offers Pork, Gluten, Dairy, Egg and Sulphites off, and the published meal has no Pork. Red on `main`.

### A2. The removal question says whose allergens they are (P1-1 interim; log 21, 32, 47, 48)
**Change.** `doorAllergenRemovals` / `doorRemovalQuestion` (about l.22911): for each allergen coming off, find the dishes still on the plate whose words, recipe or ticks name it. DOOR's name readers already know slaw, broccoli, cheese, mayo, creamy and the like. Show "Creamy Coleslaw may carry this", with **Move to Creamy Coleslaw** as the default (it writes that box's tick) and Take off as the alternative. An allergen a served dish's own recipe, ticks or words name is never offered off. The question replaces the after-the-fact plate-move lines in What changes (log 21). Wording for the X→X case (log 47).
**Gate.** The two walkthrough cases: Wk3 MON lunch linking Suya Chicken Skewers (Dairy, Egg and Brassicas belong to Creamy Coleslaw), and Wk2 WED lunch's one-date Butter Chicken (Brassicas belongs to Broccoli). Red on `main`.

### A3. Every dish owns its allergens (W1; log 7, 10, 22, 90)
**Change.**
- `<period>_flags` is worked out on Save from the regular plate's dish boxes, the words DOOR reads (`doorApplyTextDetectedFlags`) and one box, "On the plate but no dish names it". That box replaces the older Meal allergens grid (log 10). Carb-swap and Halal-certified meat stay meal-level marks. `doorWriteEditorMeal` (about l.23369) is the one writer.
- The main no longer holds the whole meal's ticks. `sweepAltFlagPollution`, written for the old shape, is reviewed and retired or narrowed in the same PR.
- The vegan and halal copied floor (`mergeVegAltAllergenFloor`, #63) stays on until A4 has answered every dish on that plate. Then a plate whose dishes are all answered reads only its own dishes (log 22). This is the safety-critical step and gets its own independent review.
**Gate.** A census of all 84 published meals: the worked-out line holds every allergen today's published line holds (the model change alone loses no warning). Plating sheets and `routing_by_meal.json` are byte-identical before A4, timestamps aside. Real-data cross-feed check with today's CODEX feed.

### A4. The one-time sort (W1 data)
**Change.** A "Sort the allergens" screen in DOOR (Menu Config) lists the 26 lunches and dinners whose main carries ticks no main recipe names while typed sides have none. For each carried allergen it shows the A2 owner suggestion and three choices: move to a dish, keep on the main, or not on this plate. It is answered by Jason or a named lead (ruling 13: allergen rules are Jason's and named leads'), and published through DOOR's own publisher (no hand-edited file). The screen goes once the list is empty.
**Receipt.** Before and after per meal; each plate's CONTAINS; any resident who moves plate, named by room count only.
**Gate.** The list on today's menu is the 26. An answered meal leaves the list. "Not on this plate" asks once, as a removal does.

### A5. The halal plate is a dish (W2; log 12, 20, 33)
**Change.**
- `openMenuEdit` reads `<period>_halal` into the halal main box when no box holds it, as `doorReadInLineVersions` reads vegan lines. An exact recipe name links.
- Data: the five text-only pork meals (Wk1 FRI dinner, Wk2 TUE dinner, Wk2 THU dinner, Wk3 MON lunch, Wk4 SUN lunch) are saved through the editor with their halal dishes and allergens, and published (receipt). The halal dishes on those five need a recipe, or their allergens said; a missing recipe is a CODEX request, listed in the receipt.
- Plating: the halal section prints CONTAINS from the halal plate's dishes (`doorPlateFacts`, `doorSectionAllergenStr`). **No plate prints without a CONTAINS line.** Unknown reads "Allergens not recorded: check before serving", in red.
- Save: a main change (every week or "Just on") asks once about the vegan and halal dishes (Keep / Change), in the existing `doorAsk` style. A non-halal-certified meat entering a meal with no halal dish asks what halal residents get; the sheet no longer invents "Halal <main>" (log 33).
**Gate.** Wk2 TUE dinner's halal section has a CONTAINS line; Wk2 SAT lunch's main change asks about the halal dish; a one-date chicken change asks; all 84 meals' halal sections have a CONTAINS line or the red unknown line. Red on `main`.

### A6. A different dish replaces the words (W3; log 16–18, 55)
**Change.** In `slotSelect` / `slotAutoSave` (about l.24408 / l.24492), when the picked recipe and the box's words share no real word (the same word rule as `doorCarriedTicks`), the menu shows the recipe's name. The box says "replaces 'Steamed Broccoli'" with **Keep the old words** as the alternative. Same-dish words keep today's behaviour (D4, W3c). The "EXPO routes on the dish name" warnings go (log 13, 18); "Renaming the dish?" moves to the end of the suggestions (log 16).
**Gate.** Steamed Broccoli picked as Garlic Green Beans publishes "Garlic Green Beans" in `<period>`, `_sides` and the vegan line. "Bolognese Pasta" linked to Bolognese Sauce keeps its words. EXPO's van row for Broccoli (log 55) no longer appears on the cross-feed run.

### A7. Lead time at the source (W4; log 31, 56), DOOR + EXPO paired
**DOOR.** At "Just on <date>", DOOR reads how far ahead the slot's dishes are cooked from EXPO's published `hub_schedule.json` (public on HUB's Pages, read like DOOR's other HOUSE feeds). Each item already carries its serve lead, for example "WED Lunch (5d)". If the cook day for that date has passed, the panel offers:
- the next turn (with its date);
- **Cook it fresh at Rex on <date>**, which writes additive `_cookFresh: true` on the dated entry in `meal_swaps.json`;
- **Save anyway** (EXPO will hold it).

A dish not on the board says "EXPO plans it; if it is cooked ahead it may be too late".

**EXPO.** EXPO reads `_cookFresh` and plans that dated meal as a same-day Rex cook. Publish holds a dated meal whose cook, prep or bag day has passed: its send and reheat cards are replaced by one "Needs a plan" card ("For Dec 2: the cook day passed"). HUB already renders that card (EX-4), so HUB needs no change. The Publish dialog and Needs say why.

**Schema.** `schemas/` in EXPO notes the additive field. Either PR can merge first: DOOR writing the field before EXPO reads it changes nothing; EXPO reading it before DOOR writes it is a no-op.

**Gate.** The walkthrough case: Butter Chicken "Just on" Wed Dec 2, saved on Sat Nov 28. DOOR offers the choices. EXPO's board has no send or reheat cards for it, and a "Needs a plan" card. Red on `main` in both repos.

### A8. Special meal folds into "Just on <date>" (W5; log 39)
**Change.**
- The meal view's date choice gains any lunch or dinner date (not only the next service) and an **Event name** box.
- A dated save with an event name writes `special_meals.json`, so EXPO and HUB keep showing "Special meal for Dec 25". Without one it writes `meal_swaps.json` as today.
- The Special Meal panel, its 14-flag grid and its writer are removed. The reader of existing entries stays.
- DISPLACE is retired: Swap two meals covers moving a meal.

**Gate.** A Dec 25 dinner with an event name reaches `special_meals.json` with the full 21-family allergen set; the More menu has no Special meal; existing special entries still plate.

### A9. EXPO food not on DOOR's menu (W6; log 64)
**Change.** When `confirmAddJob` (EXPO, about l.63525) adds food for a meal and the name matches nothing on DOOR's menu for that meal, Review and the card say "Not on DOOR's menu: its allergens aren't checked. Add it in DOOR →". The link uses DOOR's existing `#menu-config/edit/<wk>/<DAY>/<period>` deep link. A Needs row lists such jobs. Nothing is blocked.
**Gate.** Cranberry Sauce added to Wk2 SUN dinner shows the line and the Needs row; a job matching a DOOR dish does not.

## 4. Phase B: status, landing and hand-offs (P2)

| Slice | Repo | Change | Log |
| --- | --- | --- | --- |
| B1 | DOOR | One delivery strip in the top bar on every screen (today `#enter-sync-bar`). The Save footer resolves to "In the kitchen hh:mm" or "Not sent: Try again". "Connect" only when not connected. One Save, one outbox entry. | 29, 30 |
| B2 | DOOR | `MEAL_DATA` (about l.16285, computed at load) and every first-paint view redraw after the boot menu sync. The menu-source banner is re-checked after it, and never tells a novice to replace the menu first. | 1, 2 |
| B3 | DOOR | Undo Last uses DOOR's dialog and offers Revert for a one-date change. "Put back the original" becomes "Undo my last save" (the change log's `before` copy); the first-version restore moves under ⋯. | 36, 37 |
| B4 | DOOR | The anaphylactic Save question adds **Name their meal now**. The soft question defaults to "Go back and add one" when soft residents are on the list, and says how many. | 28, 26 |
| B5 | EXPO | The Publish dialog shows "Your changes (n)" first, others folded with who and when. The button reads "Publishing…" until done. A refusal stays on the button and in Needs until a Publish goes. | 72–74 |
| B6 | EXPO | Opens on the next 7 days from today (or the week holding tomorrow). One Needs count. A capacity row names the date it is about. | 49–51 |
| B7 | CODEX + DOOR | **After the Guides edition merges** (§6). CODEX Save names the DOOR meal the recipe matches. The scaled-link screen leads with what the steps are written for. The menu shelf rolls to the next 7 days. DOOR's Menu Config lists "typed dishes that now have a CODEX recipe: link", and a person confirms each (new-week path Q4). | 46, 78, 79, 82, 86, 89 |
| B8 | EXPO | The menu pill says when DOOR has changes not taken. Editor-only rows leave the DOOR review. A Needs row names the cause when a dish's words and recipe disagree. New-dish setup asks what the halal and vegan plates get. A meat mark the dish name contradicts is flagged. | 65–67, 71 |

## 5. Phase C: words and polish (P3)

One PR per app, from the log's P3 rows: C1 DOOR (18 items), C2 EXPO (13), C3 CODEX (8, after the Guides edition), C4 across apps. For C4 the lean is one status shape across the apps ("saved here" → "in the kitchen" / "not sent") with each app's own verb unchanged, to avoid relearning; Jason can rule otherwise. Recipe-text fixes (a step written "74°C (165°F)", the typo "Curry Ppice Mix" in Butter Chicken) are data-edition work and were offered to the Guides session (§6).

## 6. Order, delivery and coordination

**Order.** A1 → A2 → A6 → A5 → A3 → A4 → A7 → A8 → A9.
- A1 and A2 are small and close the live harm first.
- A6 and A5 are independent of A3. A4 needs A3. A7 pairs DOOR and EXPO.
- B1–B4 can follow A2 in DOOR. B5, B6 and B8 are EXPO-only and can run beside phase A. B7 and C3 wait for CODEX.
- C slices go last.

**Delivery.**
- One PR per slice, its gate red on `main` first, the full suite run locally and its count in the PR.
- A1–A5 and A7 get an independent review: they are safety or menu data.
- A4 and A5's menu data are published from DOOR's own editor and publisher, each with a receipt, under ruling 13.
- Merging is Jason's call.

**Coordination.** A "Guides review pass" session is open in CODEX with a data edition in progress: seed, feeds, seal and `index.html`. No CODEX slice (B7, C3) starts until that edition merges. It was told this plan's CODEX scope on 2026-11-28 and offered the two recipe-text findings. DOOR and EXPO had no other session open on 2026-11-28; check again before each slice.

## 7. Risks

- **A3 changes how every meal's allergen line is made.** The census gate (no warning lost) and the real-data cross-feed run guard it. The vegan floor stays until A4 answers each plate.
- **A4 is human work.** The screen proposes; a lead decides. If it is not done, A3's floor keeps every plate safe, only noisier.
- **A7 reads EXPO's last published board.** If that board is stale, the lead time may be off by a day. The panel names the board's date, and EXPO's Publish hold is the backstop.
- **A8 removes a screen staff may know.** "Just on" covers what it did, with the full allergen set. Existing special entries keep plating.
- **Gates that pin current wording or behaviour** (save questions, Special meal, the editor's line rebuild) will need dated re-pins where the behaviour changes on purpose ("test edits reflect kitchen flow").

## 8. Questions for the review

1. A7: is EXPO's published board the right place for DOOR to read a dish's lead time, or should DOOR read CODEX's food facts? EXPO owns how a dish travels (F1), so the board is the lean.
2. A3: does retiring the main-carries-the-meal rule (v31-standard.29) re-open the `sweepAltFlagPollution` problem it fixed?
3. A5: the five halal dishes may have no CODEX recipe. Is "allergens said in DOOR, CODEX request listed" enough to start?
4. B3: is "Undo my last save" (change-log `before` copy) safe when another computer has saved since?
