---
title: "HOUSE refinement archive — 19 December 2026"
subtitle: "An anaphylactic resident's own plate"
---

# An anaphylactic resident's own plate

*19 December 2026 (UTC).*

This edition covers DOOR #399 (O24), the first safety correction under the new Main. It was approved by Jason as food-safety owner and merged as `5078ee8`.

Every picture uses invented dishes and rooms ("Synth …", R202 and so on). No resident, room or staff record appears.

## What is most worth seeing

1. **A resident whose own plate contains their allergen is taken off it, with a red stop** (DOOR #399, O24; Jason's ruling 2026-12-19). *Needed Jason's judgement.*
   - **The case:** sesame is recorded on the vegan and halal plates only. The regular meal is clean. R202 is vegan and anaphylactic to sesame.
   - **Before:** only the regular meal's ticks decided who was held. R202 stayed in the vegan list, counted on the vegan plate. Their row read "No sesame" in plain type, the same as a preference. There was no alert.
   - **After:** R202 moves to the anaphylactic section and is counted there once; the vegan total drops by one. Their row is red: "ANAPHYLACTIC · Held off the vegan / vegetarian plate · UNRESOLVED — Do not serve the Synth Tofu Stir-fry (sesame). Supervisor to confirm an alternative before service." The alert names the room and the plate. The section line says the named separate meal is not confirmed for them, so it is never printed as their meal.
   - **Why it helps:** the plater can see at a glance that the whole plate is off, and who decides what replaces it. It is the same on the screen, on paper and in the downloaded workbook.

   ![Before: R202 in the vegan list with a plain "No sesame".](images/o24_before_s1.png)

   *Before (main `fc4f846`): R202, R203 and R204 sit on plates that record their allergen, in plain type.*

   ![After: R202, R203 and R204 in the anaphylactic section, red, each held off their plate with the dish and allergen named.](images/o24_after_s1.png)

   *After (`5078ee8`): held, counted once, each row a red stop.*

2. **Answering a dish truthfully now strengthens the protection instead of weakening it.** *Worth seeing.*
   - **Before:** R203's halal main was typed and unanswered, so their row was a red UNRESOLVED. A supervisor answered it through the ordinary "Answer the dishes" walk: it contains sesame. The red row then turned into plain "No sesame", and stayed that way after a reload.
   - **After:** the same answer takes R203 off the halal plate with a red stop, and it holds after a reload.

   ![Before: after the truthful answer, R203's row reads plain "No sesame".](images/o24_before_corrected.png)

   *Before: the correction downgraded the stop.*

   ![After: after the same answer, R203 is in the anaphylactic section with a red stop naming the halal dish.](images/o24_after_corrected.png)

   *After: the correction strengthens it.*

## Everything in this period, by app

**DOOR**
- **O24, DOOR #399.** Everything below is handled in that PR.
  - **Plates covered:** a resident is held off any plate they are actually seated on that records their anaphylactic allergen: vegan, halal, no-pork, the soft or plain plate they are picked for, and a plate the kitchen names. The editor's seating preview seats them the same way.
  - **Roommates:** a roommate is held when their own plate carries the anaphylactic roommate's allergen.
  - **Mixed services:** in a meal with both kinds of hold, "They get" names only the rooms the regular meal holds, and NOT READY lists only those rooms.
  - **Unchanged:** the regular-meal hold and its separate meal, the red rows for unanswered dishes, NOT READY for an unnamed separate meal, and incomplete-menu editing.
  - **Downloads:** a plate-only hold adds no download block.
  - **Scope ruled by Jason (Decisions 76):** the suitability of a named separate meal for a vegan or halal resident is carried into Decisions 74.
- **Counts sent to EXPO, HUB, CODEX and PROOF.** The numbers move but the file's shape does not. Vegan and halal plates are made for fewer people. The separate meal's count rises, and totals are unchanged. Each reader was traced; none loses a held resident's meal.

**CODEX, EXPO, HUB, PROOF:** no shipped change in this period. CODEX's interim 7-day hold correction is prepared separately for Jason's review.

## What was left open
- **A publish-timing gate**, `menu_flow_f6_delivery`. It fails 3 to 4 checks in the cloud container on unchanged main as well. It is recorded on the register as A29a for separate follow-up.
- **Follow-ups from the downstream trace:**
  - a halal frozen item is sized from the Regular count when the Halal count is 0;
  - EXPO's "plated" assumption is weaker than before;
  - no app sizes the separate anaphylactic meal itself (Decisions 74).
- **Not tested:** a real print dialog or PDF, the labels file, Compliance Review, and breakfast and lunch services.
