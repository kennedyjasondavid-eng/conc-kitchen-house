# HOUSE walkthrough fixes: plan of action, 2026-11-28

On Nov 28 we walked DOOR, EXPO, CODEX and HUB on their live builds, as a novice kitchen supervisor would: menu editing, schedule and job changes, recipe research and writing, and the hand-offs between the apps. The report (a private page Jason holds) found five P1s and logged 90 friction points: [`HOUSE_WALKTHROUGH_FRICTION_LOG_2026-11-28.md`](HOUSE_WALKTHROUGH_FRICTION_LOG_2026-11-28.md), frozen. Jason, 2026-11-28: **"Follow leans on all 6 calls. Put a plan of action together, and submit it for agentic review."** The independent review (FIX FIRST) is folded in §9.

**What we found.** The pipeline holds. A DOOR edit reaches EXPO and HUB; EXPO plans a new recipe dish on its own; a CODEX recipe reaches DOOR's search. The food-safety risk sits in DOOR's menu editor, which stores a meal's allergens and its halal plate apart from the dishes that carry them. Ordinary edits can drop a warning or leave residents on an old dish.

This plan owns the line's status (§0). Each slice is one PR in its own repo, with a gate authored to fail on `main`. Each app's own rules apply (single file, the full suite locally before an app PR, an independent review for a safety or data PR).

## 0. Status

| Slice | What | Repo | State |
| --- | --- | --- | --- |
| H0 | This plan, the frozen friction log, rulings index lines, ledger pointer | HOUSE | Review folded; PR #129 |
| A1 | A typed replacement drops the old dish's meat marks (box and meal grid) | DOOR | Not started |
| A2 | The allergen-removal question names a likely owner; Move only onto a typed dish | DOOR | Not started |
| B8a | EXPO's DOOR-menu review drops editor-only rows (before A4) | EXPO | Not started |
| A6 | A different dish replaces the menu words | DOOR | Not started |
| A5 | The halal plate is a dish: read-in, the five text-only pork meals, vegan and halal CONTAINS always printed, a main change asks about vegan and halal | DOOR | Not started |
| A3a | Every dish owns its allergens; the meal line is worked out; the alt-flag sweep retires | DOOR | Not started |
| A4 | The one-time sort of allergens held by a dish that doesn't name them (menu data, published from DOOR) | DOOR | Not started (after A3a) |
| A3b | The vegan and halal copied floor comes off a plate whose dishes are all answered | DOOR | Not started (after A4) |
| A7 | Lead time at the source: HUB shows EXPO's reason, EXPO holds dated food whose cook day passed, DOOR warns at "Just on" | HUB, EXPO, DOOR (merge in that order) | Not started |
| A8 | Special meal folds into "Just on <date>" | DOOR | Not started |
| A9 | Food EXPO adds for a meal says it isn't on DOOR's menu | EXPO | Not started |
| B1–B8 | Status, landing and hand-off friction (P2), split per repo and feature | DOOR, EXPO, CODEX | Not started |
| C1–C4 | Words and polish (P3), one PR per app | all | Not started |

## 1. Rulings (Jason, 2026-11-28: "Follow leans on all 6 calls")

| Call | Ruling | Refines |
| --- | --- | --- |
| W1 | **Every dish owns its allergens.** The meal's allergen line is worked out from its dishes; Carb-swap and Halal-certified meat stay meal-level marks. Allergens held by a dish that doesn't name them move to their owner through a one-time review by a supervisor. (The walkthrough's "about 30 minutes" estimate is withdrawn: the list is larger than first counted, §3 A4.) | No Second Home (INSIGHTS, 2026-08-31) applied to a plate |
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

  Carb-swap and Halal-certified meat stay meal-level marks.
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

## 4. Phase B: status, landing and hand-offs (P2)

| Slice | Repo | Change | Log |
| --- | --- | --- | --- |
| B1 | DOOR | One delivery strip in the top bar on every screen (today `#enter-sync-bar`). The Save footer resolves to "In the kitchen hh:mm" or "Not sent: Try again". "Connect" only when not connected. One Save, one outbox entry. | 29, 30 |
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

(B8a sits in phase A, before A4.)

## 5. Phase C: words and polish (P3)

One PR per app, from the log's P3 rows: C1 DOOR, C2 EXPO, C3 CODEX, C4 across apps.
- **C4:** the lean is one status shape across the apps ("saved here" → "in the kitchen" / "not sent"), with each app's own verb unchanged to avoid relearning. Jason can rule otherwise.
- **C3 adds the Butter Chicken text.** "74°C (165°F)", about 40 times, and "Curry Ppice Mix" are in staff-saved Library records (`library_shared.json` on the shared-library branch), not the seed, so a data edition can't fix them. Two fixes:
  - a Library save from a connected device;
  - a Check & save flag on °C-first temperatures in saved records (lean).

  Check with the CODEX Guides session before starting.

## 6. Order, delivery and coordination

**Order.** A1 → A2 → B8a → A6 → A5 → A3a → A4 → A3b → A7 (HUB, EXPO, DOOR) → A8 → A9.
- A1 and A2 are small and close the live harm first.
- B8a must land before any DOOR data slice.
- A3b needs A4. A7 lands reader first.
- B1–B4 can follow A2 in DOOR. B5, B6 and B8b–d are EXPO-only and can run beside phase A.
- B7a follows the new-week path plan. B7b–d and C3 are CODEX.
- C slices go last.

**Delivery.**
- One PR per slice, its gate red on `main` first, frozen fixtures, the full suite run locally and its count in the PR.
- A1–A5, A3b and A7 get an independent review: they are safety or menu data.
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
