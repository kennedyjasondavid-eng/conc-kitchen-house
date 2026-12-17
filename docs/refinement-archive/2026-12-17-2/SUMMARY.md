---
title: "HOUSE refinement archive — 17 December 2026 (2)"
subtitle: "A meal for one date, and food nobody has checked"
---

# A meal for one date, and food nobody has checked

*17 December 2026, from the early hours to the morning (UTC).*

This edition covers DOOR #398 and EXPO #745.

DOOR #398 holds three things:

- D30c slice 2b, which changes a meal for one date or serves a different meal;
- two corrections to it, which Jason asked for after reading the printed sheet;
- safety slice B, which tells the server what not to give an anaphylactic resident when food on their plate has not been checked.

EXPO #745 closes Session F3's halal work.

Every picture uses invented dishes and rooms ("Gate …", R401 and so on). No resident, room or staff record appears.

## What is most worth seeing

1. **EXPO no longer turns stale words into a production chain** (EXPO #745, Session F3; Jason's ruling 3). This entry leads, as Jason asked.
   - **The case:** the Week 4 Tuesday lunch record on EXPO's frozen test menu. A supervisor removes DOOR's stale halal words.
   - **Before (main):** EXPO silently planned a five-job "look-alike" chain under a name it invented, "Halal Chicken Al Pastor Taco", because the typed dish resembled a recipe.
   - **After:** EXPO shows one *Needs a plan* card. This happens whether the words, the older halal-main field, or both are removed. Removing descriptive words cannot change what is made.
   - **Source:** F3's handoff (§2) on [EXPO #745](https://github.com/kennedyjasondavid-eng/conc-kitchen-expo/pull/745#issuecomment-7803288791). The comparison is described in words because F3 attached no pictures.
2. **An anaphylactic resident is told, on their own row, what not to serve until it is checked** (DOOR, slice B).
   - **When it applies:** a dish typed into the menu that nobody has answered, or a plate the kitchen names (gluten free, diabetic, and so on) whose allergens are not recorded.
   - **What the row says:** "UNRESOLVED — Do not serve … until the supervisor confirms it meets the no soy requirement."
   - **Roommates:** a roommate's row names the room it protects.
   - **Recorded allergens:** when the plate's allergens are recorded and include the resident's own, the row says not to serve it and that the supervisor confirms an alternative.
3. **"Serve a different meal" starts the Christmas dinner from nothing** (DOOR, slice 2b and its correction). A replacement meal no longer inherits the every-week meal's dishes, kitchen plates, marks or allergen ticks. The supervisor's own work and the event name stay.
4. **A saved meal for one date opens as itself** (DOOR, slice 2b).
   - **Before:** pressing Christmas on the grid opened the every-week meal.
   - **After:** it opens the Christmas meal, saving updates it in place, and a copy to another date says so before it is saved.

## EXPO

**Halal production follows DOOR's choice, never a resemblance** (EXPO #745, Session F3; merged as 9a4e4000 with Jason's approval).

- **The rules now:**
  - EXPO never invents a halal dish.
  - DOOR's chosen halal dish decides what is made.
  - A halal dish DOOR marks pork gets no production instruction.
  - A typed halal dish with no established recipe is a *Needs a plan* card.
- **The cases below** come from F3's handoff and use EXPO's frozen test menu.

| Meal | Before | After |
|---|---|---|
| Glazed Ham lunch, no halal dish named | EXPO invented "Glazed Halal Chicken"; Bloor cooked it, the van carried it and Rex reheated it | One "halal dish needed" row and one HUB card ask the supervisor |
| Tandoori Pork, whose halal box DOOR marks pork | A halal Tandoori Chicken chain | No halal job; one row says the box is marked pork |
| A clean halal dish named like a pork recipe | Staged on the pork recipe | A *Needs a plan* card; the kitchen is never sent the pork recipe |

- **Before HUB shows the new rows and cards:** EXPO devices need a reload and a Publish.
- **The "beef sausages" alias:** Jason has ruled it retired as a production authority. That work is not yet commissioned.

## DOOR

**Change this meal, or serve a different meal** (D30c slice 2b, DOOR #398).

- **The choice:** "Just on Fri Dec 25" now asks "Change this meal" (the default, today's quick path) or "Serve a different meal".
- **What a different meal clears:** everything the every-week meal brought that nobody touched: its dishes, its kitchen plates (the anaphylactic meal included), its meal marks (Halal-Certified Meat included) and the "no soft plate needed" answer.
- **What stays:** what the supervisor typed, the event name, and any dish they cleared on purpose.
- **Switching back:** returns the untouched dishes, with no question asked.

![Before (DOOR main): "Just on Dec 25" starts from the every-week Adobo, and the Christmas turkey sits on top of its halal dish, plates and allergen ticks.](images/2b_before_just_on.png)

![After: "Serve a different meal". The Adobo's halal dish, side, plate item, kitchen plates and marks are gone; the turkey, the Yule Log and the event name stay; "Check before saving" reads the new meal.](images/2b_after_different.png)

- **Reopening:** a saved Christmas meal opens as itself, from its grid cell, from its date, or after Save. Save changes it in place, and More offers "Serve the every-week meal on Dec 25".
- **Copying:** picking another date copies the meal and says so first ("Copying to Sat, Dec 26. Fri, Dec 25 will stay as saved.").
- **Protection:** a date that already holds another dated meal opens that meal and is never written over.

![After: the saved Christmas meal reopened as itself, "· Fri, Dec 25 only", with no mode choice.](images/2b_after_reopened.png)

![After: picking Dec 26 copies it, and the line says so before anything is saved.](images/2b_after_copy.png)

**Two corrections, from reading the result** (Jason).

- **Inherited ticks:**
  - **The problem:** a dish typed over another kept the old dish's allergen ticks, and the sheet printed them as fact on the new meal. In the Christmas example the Adobo's soy appeared on the turkey and, by accident, held a soy-anaphylactic resident.
  - **Now:** those inherited ticks come off in "Serve a different meal", whichever order the steps happen in. Ticks the supervisor pressed stay, and a confirmed dish keeps its ticks.
  - **Rule:** Jason ruled that HOUSE never relies on inaccurate information for accidental protection. Slice B now gives that protection honestly.
- **Undo Last:** it could not restore a dated meal edited after saving; it would have removed the whole meal. It now says it cannot undo that change, and points to the meal's own controls. Genuine undo is unchanged.

**Anaphylactic residents and unverified food** (slice B, DOOR #398, approved by Jason as food-safety owner).

- **The rows:** an anaphylactic resident, or their roommate, seated on a plate with food nobody has checked gets a red UNRESOLVED row on the sheet and in the workbook.
- **Residents who were only counted:** a resident previously counted on the standard plate is now listed by room.
- **What doesn't change:** holds, seats, counts, the published routing and the separate anaphylactic meal.
- **How a row clears:** answering the dish in DOOR clears it; a recorded conflict turns it into the conflict words. Nothing on the sheet clears it.

![After, Monday (a test meal crowded with anaphylactic residents on purpose): every anaphylactic resident and roommate on a plate with the unanswered stew or cake has a red row naming the dish and the requirement. A roommate's row names the room it protects. R403, who is not anaphylactic, keeps an ordinary "No dairy" line.](images/b_typed_dishes.png)

![After, Friday: the kitchen names the gluten-free plate "Gate GF Pasta Bake" but nobody has recorded what it contains. R601A (gluten free, soy anaphylactic) and roommate R601B are told not to serve it until it is confirmed. Before, their rows said only "No gluten".](images/b_named_plate_unrecorded.png)

![After, Sunday: the plate is recorded with soy. The row now says not to serve it and that the supervisor confirms an alternative; the plate's line reads CONTAINS: SOY, DAIRY.](images/b_named_plate_soy.png)

## How it was checked

- **Independent review:**
  - Every slice was reviewed, and every fold rechecked, before Jason's approval.
  - The tick correction needed four rounds of review. The final recheck tried every sequence of up to four steps on the main and halal dishes, 500 end states against five stated rules, and found no violations. That method and its rules are kept as evidence for Decisions 74.
- **Gates:**
  - Two new gates were each written to fail first: change-or-replace 59/59 and the anaphylactic rows 28/28.
  - DOOR's node lane: 1,494 pass.
  - Full browser lane: 106 of 108 gates passed. menu_flow_f6_delivery fails the same three checks on main.
  - menu_flow_f6_served_order failed its H8 check once. That check covers publish-transport timing, which this change does not touch. It then passed three of three reruns, and two of two on main. That one failure remains unexplained and is recorded as such.
- **Merge:** DOOR #398 merged as 9094967. Its tree is identical to the approved head 978c350.

## What it left open

These are recorded in the register and in Decisions 74 and 75; none is commissioned.

- **DOOR's outstanding edges:**
  - a copy of a dated meal saved under "Change this meal" keeps its inherited ticks;
  - a partly answered kitchen plate reads wholly unchecked;
  - Undo Last can remove an edit synced from another computer;
  - the unnamed house default plate is not read.
- **The assessment (Decisions 74):**
  - Of 56 lunches and dinners on the frozen menu, 42 carry a typed dish nobody has answered.
  - None of the 57 kitchen-named plates has recorded allergens.
  - Establishing a plate and establishing its composition are separate exercises today.
  - Recipe identity is decided by aliases and look-alikes.
  - Many decisions date from the Reno era and need their scope recovered.
- **Dated meals (Decisions 75):** whether special meals and one-date changes are one dated-meal mechanism with an optional occasion. Special Meals stay a kitchen concept.
