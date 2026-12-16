# How HOUSE changed: Wednesday, December 16, 2026 (second edition)

**The rest of the day after the morning edition.** This edition covers nine changes across four apps: DOOR (3), EXPO (2), HUB (2) and CODEX (2), and follows the Beef Stew correction through (C10f, counted in the morning edition). It also records two decisions Jason ruled, the Christmas dinner case study and the standing directions he gave during the day. It describes what changed for the supervisor, cook, driver and planner, in kitchen words. It is a record for looking back, not a plan and not an approval step.

The technical record of each change lives in its row in the [service workplan register](../../service-workplan/Register.csv) and in its pull request. Jason's rulings are in the [rulings index](https://github.com/kennedyjasondavid-eng/conc-kitchen-house/blob/main/HOUSE_RULINGS_INDEX.md) and the [Decisions list](../../service-workplan/Decisions.md). Each change is named in its entry.

- 👀 **Worth seeing yourself.** A change you would notice in the app or on paper.
- ⚖ **Needed Jason's judgement.** A design or operational call that was his to make.
- ✓ **Handled.** A correction verified by tests and an independent reviewer.

Each change had its own independent review before merge. The plating-sheet changes (B30b, D30b, B30f) are safety outputs: Jason approved each as food-safety owner before it merged.

Every screenshot was taken on an isolated copy of the app with invented data: invented room codes (R101 to R610), an invented menu, invented recipes and an invented van schedule. No real resident appears in any of them. The manual plating sheets stay the kitchen's operational authority until a formal handover.

---

## The changes most worth seeing

1. **[The plating sheet keeps what is confirmed apart from what must be checked](#confirmed-allergens-apart-from-precautions-d30b)** (D30b). A dish nobody answered no longer passes silently: a boxed CHECK BEFORE SERVING line names it.
2. **[Each row on the plating sheet says what to do at the pass](#rows-say-what-to-do-at-the-pass-b30f)** (B30f). A "Plating instructions" column with short bold instructions, and a section that runs onto page 2 opens again with its plate, allergen lines and headings.
3. **[HUB's vegan and halal lines point to the plating sheet](#hubs-vegan-and-halal-lines-point-to-the-plating-sheet-h10m)** (H10m). HUB stopped working out its own vegan and halal allergens, which could read less protective than DOOR's sheet.
4. **[A plating print checks the kitchen list first](#plating-prints-check-the-kitchen-list-first-b30b)** (B30b). The paper says which service it is for, whether the resident list matched, and when the copy was generated.
5. **[EXPO's Publish says when DOOR could not be checked](#publish-says-whether-door-was-checked-e10a)** (E10a).

## At a glance

| App | Changes | What changed for the people using it |
|---|---|---|
| DOOR | 3 | Plating prints check the kitchen list first; confirmed allergens stand apart from a CHECK BEFORE SERVING box; rows say what to do at the pass and sections repeat on a new page. |
| EXPO | 2 | Publish says whether DOOR was checked; a drag keeps the four-week move with its scope, one date and Undo in reach. |
| HUB | 2 | The driver manifest leads with the run date and a shared ref; vegan and halal lines point to the plating sheet. |
| CODEX | 2 | Scaled paper says why a row kept its amount; a census of step amounts (tests only). Also: Beef Stew's milk followed through to DOOR, EXPO and HUB (counted in the morning edition). |

---

## DOOR

### Plating prints check the kitchen list first (B30b)

**Where:** DOOR, Plating Sheets → Print Sheet (and Download, label sheets, the Compliance Review print).

👀 ⚖ · [DOOR #392](https://github.com/kennedyjasondavid-eng/conc-kitchen-door/pull/392) · Jason's rulings on Decisions 31, 36 to 40 and 44; approved by Jason as food-safety owner

**Before.** A plating sheet printed from an older or unreadable resident list looked the same as one printed from today's. Nothing on the paper said which list it used or how old it was.

**Now.** Print Sheet checks the kitchen's resident list before every print or download, keeps unsent work safe, and lets the supervisor look over a refreshed result before printing. The paper leads with the service it is for (the date and meal), says whether the rooms and restrictions match the kitchen copy, and ends with "Generated" and the time the copy was made. A sheet whose list could not be confirmed can still be printed after one explicit confirmation, with "LIST NOT CONFIRMED" and "Confirm rooms with the shift lead before serving" on every page. Printing straight from the browser (Ctrl+P) says in plain words that the list was not checked for that print, when it was last confirmed (or "Never confirmed"), and points to Print Sheet. Label sheets carry the line in the top margin of each page; the Compliance Review print says "Rooms and restrictions match the kitchen copy" where that was verified, without implying that the compliance assessment itself was checked.

![Two sheet tops. Before: the sheet starts at the anaphylactic alert. After: a boxed line reads "For Mon, Dec 21 dinner (Wk 1 Mon) · RESIDENT LIST NOT CHECKED FOR THIS PRINT. Never confirmed on this computer. To check it, print from Print Sheet. · Generated Dec 16"](images/b30b_paper_line.png)

*Printed straight from the browser on a test copy that has never confirmed its list: after B30b the paper says so, and which service it is for. Print Sheet itself checks the list first.*

**Why it helps.** The person at the pass can tell from the paper alone whether it was made from the list the kitchen holds. Permission to print does not mean the sheet is ready to serve.

### Confirmed allergens apart from precautions (D30b)

**Where:** DOOR, Plating Sheets, on any meal holding a typed dish whose allergens nobody answered.

👀 ⚖ · [DOOR #393](https://github.com/kennedyjasondavid-eng/conc-kitchen-door/pull/393) · Jason's rulings on Decisions 28 and 66, the treatment on the mockup and the CONTAINS line; approved by Jason as food-safety owner

**Before.** When a dish was typed into the menu and its allergens never answered, the sheet either said nothing about it (on a regular plate) or quietly carried the meal's allergens forward as a precaution and printed them under CONTAINS, as if they were confirmed (on a vegan or halal plate).

**Now.** CONTAINS holds only what the plate's dishes confirm. Anything carried forward as a precaution goes in one boxed line per plate, "CHECK BEFORE SERVING: DAIRY — not confirmed", which names the dishes nobody verified ("Potatoes: allergens not verified") and grows as needed without cutting words off. Where nothing is confirmed but questions remain, the CONTAINS line is left off and the box carries it; "Nothing to declare" is kept for plates fully answered. Every room sits where it sat before, keeps its row note, and the anaphylactic hold is unchanged.

![Two sheets side by side for a Monday dinner. After D30b, the regular plate gains "CHECK BEFORE SERVING: Potatoes — allergens not verified", and the vegan plate's CONTAINS loses DAIRY, which moves to a box reading "CHECK BEFORE SERVING: DAIRY — not confirmed / Potatoes: allergens not verified". R201 (Vegan, No Dairy) and the held anaphylactic room R202 are the same on both](images/d30b_beef_stew.png)

*The Beef Stew case on invented rooms. R201 (Vegan, No Dairy) still sits on the vegan plate and is noted dairy-free; the dairy that plate carries is now marked not confirmed, not presented as an ingredient. R202 is held off the plate as before.*

![Two sheets for a Tuesday dinner. Before: nothing is said about Garden Salad. After: both the regular and vegan plates carry "CHECK BEFORE SERVING: Garden Salad — allergens not verified"](images/d30b_regular_plate.png)

*A regular plate: before, a dish nobody answered was invisible on the sheet. Two things in this invented picture are not D30b and were not approved by it: the invented vegan Tofu Bowl was given a Dairy tick for the test, and DOOR's existing rule still seats a No Dairy resident (R201) on the vegan plate with nothing checking that plate's dishes (tracked in Improvements); Garden Salad is a shared side that also goes on the vegan plate, and a line saved through Edit Menu would name it.*

![Two sheets for a Saturday dinner. Before: the vegan plate reads "Gate Veg Curry | CONTAINS: WHEAT, DAIRY". After: no CONTAINS on that plate; a box reads "CHECK BEFORE SERVING: WHEAT, DAIRY — not confirmed / Gate Veg Curry: allergens not verified"](images/d30b_nothing_confirmed.png)

*Nothing confirmed: the box carries it, and the sheet does not claim the plate is clear.*

**Why it helps.** The cook can tell what the plate is known to contain from what still needs a check, on the same paper, without either reading as permission to serve. The plating sheet is the kitchen's allergen authority (Jason), so this is where the distinction belongs.

### Rows say what to do at the pass (B30f)

**Where:** DOOR, Plating Sheets, printed; most visible on a crowded day that runs onto a second page.

👀 ⚖ · [DOOR #394](https://github.com/kennedyjasondavid-eng/conc-kitchen-door/pull/394) · Jason chose Treatment C and ruled its wording; approved by Jason as food-safety owner. Jason asked for this comparison to be kept here.

**Before.** The third column mixed requirements and notes in lower-case shorthand ("dairy-free", "no tomato/potato/pepper", "diabetic"), with different words in the regular and alternative sections. The column had no heading. When a section ran onto page 2, its rows carried on with no plate name, meal line, allergen box or headings above them.

**Now.** The column is headed "Plating instructions". Dietary instructions are short and bold ("No dairy", "No gluten", "Not spicy", "Soft"), the same words in every section. Nightshades and brassicas are named with familiar examples marked as examples: "No nightshades (e.g. tomato, potato, pepper, eggplant)". Other instructions and a lead's own note ("Extra veg, less starch", "Cut into small pieces", "Mince the meat") stay on their own line in italics. An allergy on a Regular Meal row keeps its "Warning:" mark. A section that continues on a new page opens again with its plate name, meal line, CHECK BEFORE SERVING box and column headings. Seats, counts, routing and the anaphylactic hold are unchanged.

![Page 1 of a crowded invented Monday dinner with 78 rooms, before and after. After: a "Restriction / Room / Plating instructions" heading on every section; bold "No dairy", "No gluten", "No nightshades (e.g. tomato, potato, pepper, eggplant)"; italic "Extra veg, less starch" and "Cut into small pieces"](images/b30f_page1.png)

*Page 1, as printed on Letter paper from the merged version. The rooms, seats and counts are the same on both.*

![Page 2 of the same sheet, before and after. Before: it begins with "[Supervisor: specify alternative meal]" and rows, with no plate name or headings. After: it begins with "Special Meal 2 (Gluten Free)", its meal line, "CHECK BEFORE SERVING: Potatoes — allergens not verified" and the column headings; the Regular Meal notes also repeat the meal's CONTAINS line and CHECK box](images/b30f_page2.png)

*Page 2. Before, it started mid-section with no plate name; now a page picked up on its own says which plate its rows belong to.*

Jason chose between three treatments shown on the same crowded sheet: a "Needs" prefix (A), a "Dietary requirements" heading with today's wording (B), and a "Plating instructions" heading with short instructions (C). He also saw C with the unconfirmed allergen repeated beside each room, and ruled it out: the CHECK BEFORE SERVING box says it once per plate.

![Four crops of the same vegan section: Today, A with "Needs dairy-free", B under "Dietary requirements", C under "Plating instructions" with "No dairy"; and C with "(dairy not confirmed)" beside each dairy-free room](images/b30f_treatments.png)

*The three treatments Jason chose between (a comparison mockup, not the final wording: as built, "Soft" stays "Soft" and nightshades read with their examples).*

**Why it helps.** The cook reads one instruction per room in one vocabulary, and a page picked up on its own still says which plate it is for. The sheet keeps the manual sheets' layout, which staff already know (Jason: "Familiarity is itself a usability feature"). With B30f, Jason concluded the current plating-sheet presentation work.

**Left as it was, on purpose.** A diabetic room in a vegan, halal or gluten-free section always reads "Extra veg, less starch"; on the Regular Meal notes it reads so only on a starchy meal, otherwise "Diabetic". That is a kitchen-practice question, kept separate as Decisions 72.

---

## EXPO

### Publish says whether DOOR was checked (E10a)

**Where:** EXPO, ⇪ Publish.

👀 ⚖ · [EXPO #741](https://github.com/kennedyjasondavid-eng/conc-kitchen-expo/pull/741) · Jason ruled Decisions 63 as built

**Before.** Before the Publish dialog opens, EXPO reads DOOR's menu, swaps and special meals. When DOOR could not be reached, the dialog said nothing, so a Publish that checked nothing looked the same as one that did. A swaps or special-meals list DOOR could not send quietly fell back to this computer's last copy.

**Now.** The dialog says what it checked: "checked just now" with DOOR's menu time, or "rebuilt" when DOOR had changes, or, in amber, which list could not be read, from when the board's menu is, and that anything DOOR changed since is not on the board. An imported menu says DOOR was not checked. Publish still goes ahead with no extra confirmation, and the food-safety and rebuild-failed holds are unchanged.

![EXPO's Publish dialog, before and after. Before: "Your changes (0)" and the HUB notes only. After: an amber block reading "DOOR couldn't be reached, so its menu, swaps and special meals were not checked. The board is built from DOOR's menu published Dec 14, 2:30 p.m. (2 days ago)…"](images/e10a_publish.png)

*DOOR unreachable, on invented DOOR files. A check that could not run now reads apart from a change found and rebuilt.*

**Why it helps.** The planner knows whether the board they are sending matches DOOR, without being stopped when it can't be checked.

### A drag keeps the four-week move, with its scope, one date and Undo (E20b)

**Where:** EXPO, the board: drag a cook card to another day.

👀 ✓ · [EXPO #742](https://github.com/kennedyjasondavid-eng/conc-kitchen-expo/pull/742) · built on Jason's ruling on Decisions 21

**Before.** A drop saved an every-4-weeks move and said so on a note that went after six seconds. The one-date choice was a small "just this time" button that named no date; once pressed, the note lost its Undo and its way back.

**Now.** The drop still saves the four-week move, with no dialog. The note names the meal's date, stays up long enough to read (and while pointed at), and "just this time" names that date when pointed at. After choosing one date, the note keeps Undo and offers "every 4 weeks" to go back. A refused drop still saves nothing, and the toolbar Undo still undoes a drag after the note has gone.

![EXPO's drag note, before and after. Right after the drop both read "From now on: every 4 weeks" with "just this time" and Undo. After pressing "just this time": before, the note has no buttons; after, it offers "every 4 weeks" and Undo](images/e20b_drag_toast.png)

*On EXPO's frozen test menu.*

**Why it helps.** The usual move stays one gesture, and the exception and its undoing are in reach without hunting.

---

## HUB

### The driver manifest leads with run date and ref (H10h)

**Where:** HUB, a day → Print → Driver manifest (and the driver workbook).

👀 ⚖ · [HUB #105](https://github.com/kennedyjasondavid-eng/conc-kitchen-hub/pull/105) · Jason's rulings on Decisions 10, 35, 36 (extended to HUB), 41 and 46; approved by Jason

**Before.** A printed manifest carried no revision and no reference, so two copies on the van could not be compared, and nothing said when the schedule behind it was built.

**Now.** Every page starts with the run date and a six-character shared ref, set alike and larger than the rest; then "Local revision N since …" for this computer, when the schedule was built and "Generated" with the time. The ref is the same on any computer for the same instructions and changes only when an instruction does; an identical reprint keeps its number. Above a day's anaphylactic alerts, a small note says the alerts are based on the schedule built at that time and that the resident list was not checked by HUB. The driver workbook carries the line in a row under each day (Decisions 46).

![A printed driver manifest for an invented Thursday van run, before and after. After: under the title, a bold "Run Thu, Nov 5 (Wk 2 Thu) · Ref b168aa" followed by "Local revision 1 since …, Schedule built …, Generated …"](images/h10h_manifest.png)

*On an invented schedule. Times on this line are 24-hour for now; 12-hour time is on the list for the everyday usability pass (Jason).*

**Why it helps.** A driver or shift lead holding two copies compares one ref. The paper says what it is based on, and says plainly that HUB did not check the resident list.

### HUB's vegan and halal lines point to the plating sheet (H10m)

**Where:** HUB, the service menu, phone cards, menu workbook and allergen report.

👀 ⚖ · [HUB #106](https://github.com/kennedyjasondavid-eng/conc-kitchen-hub/pull/106) · Jason's rulings on Decisions 64 and the interim safeguard; approved by Jason

**Before.** HUB worked out vegan and halal allergens itself, and only on dated meals; on the rotation those lines carried no allergen line at all. Its own reading took an unanswered typed dish as nothing to declare. On the Beef Stew dinner, DOOR's vegan plate read DAIRY (carried forward because the Potatoes box was unanswered), while HUB's vegan line showed no dairy. A review across 84 meals found HUB's dated vegan lines dropped DOOR's precaution in 41 of 56.

**Now.** HUB no longer works out a vegan or halal plate's allergens. Every vegan and halal line, rotation and dated, says "Allergens — check the plating sheet before serving." The regular line still shows DOOR's published allergens, unchanged.

![HUB's service menu for an invented week, before and after. Before: vegan and halal lines with no allergen line. After: under each vegan and halal dish, a red box reading "Vegetarian / vegan: Allergens — check the plating sheet before serving." or "Halal: …"](images/h10m_hub_menu.png)

*On an invented menu. The picture shows the rotation lines; the less protective dated reading described above is gone with HUB's own calculation.*

**Why it helps.** HUB can no longer show a less protective answer than the plating sheet. Jason: the plating sheet is the allergen authority, HUB need not be a second one, and this interim may stand as HUB's permanent answer. Publishing more to HUB waits until HUB's users show they need it.

---

## CODEX

### Scaled paper marks its rows (C10i)

**Where:** CODEX, a recipe → set a different count → print the Cook's Card (or download the workbook).

👀 ⚖ · [CODEX #502](https://github.com/kennedyjasondavid-eng/conc-recipe-hub/pull/502) · merged with Jason's approval (Decisions 55)

**Before.** At a scaled count, a row that kept its written amount (oil for the pan, salt to taste, "2-3 cans", "a handful") printed with no word of why; the card only said in its heading how many items were not rescaled.

**Now.** Each such row says why on its own line, in the same words as the recipe screen: "kept as written when scaled", "as needed", or "check this amount". Rows that scale and section headings say nothing. At the written batch the card prints exactly as before. The same words go into both workbook sheets.

![A printed Cook's Card for an invented lentil pot at 180 portions (written for 120), before and after. After: "kept as written when scaled" under Canola oil, "as needed" under Salt, "check this amount" under Diced tomatoes and Fresh herbs](images/c10i_cooks_card.png)

*On an invented recipe.*

**Why it helps.** The cook sees which amounts to judge at today's count, row by row, without working out which "2 items" the heading meant. A follow-up (C10r, Decisions 65) brings the same short labels to the recipe screen.

### The step-amount census (C10j)

✓ · [CODEX #503](https://github.com/kennedyjasondavid-eng/conc-recipe-hub/pull/503) · tests only; nothing a cook sees changed

No picture: this change added a checker and a count, not a screen. It went through every built-in and CONC Library recipe and asked which amounts written in the method steps CODEX can reliably work out at another count. Of 239 built-in and 136 Library step amounts, 9 and 5 can be; bag, pan and bin counts and other equipment account for 142 and 53; 13 and 8 sit in food-safety sentences. An independent sample of 25 found 2 sorted wrongly. It was the evidence for Decision 52, below. Jason: no more elaborate parser just to raise the count.

### Beef Stew's milk followed through (C10f)

**Where:** DOOR's Week 4 Wednesday dinner; EXPO's board; HUB.

⚖ ✓ · [CODEX #500](https://github.com/kennedyjasondavid-eng/conc-recipe-hub/pull/500) (morning edition), then Jason's DOOR link and EXPO republish

No new picture: the morning edition shows the recipe and the linked sheet on a test copy. Jason linked DOOR's Week 4 Wednesday dinner main to Beef Stew in Edit Menu ("the linking experience was easy and clear"). Dairy did not come across, so he ticked it by hand, and his tick stays. The cause was traced: that DOOR page held CODEX's earlier recipe files (opened before the correction, or using its kept copies), not a fault in the recipe or the link. EXPO was republished and HUB's board then matched DOOR. The check found two more things, each now tracked where it belongs: HUB's vegan line missing the dairy (H10m, above) and the link clearing the box's own beef, carb and halal ticks (C10p, Decisions 60). Jason closed C10f for its correction and propagation.

---

## What was decided

### Decision 52: Cook mode at today's count (Option A in principle)

⚖ · Decisions 52 · the work is C10k

Jason approved Option A in principle: Cook mode opens at today's count. Amounts CODEX can prove lead naturally in the steps; ordinary cooking judgement stays ordinary, with a short reference to the scaled ingredient amount rather than amber warnings; equipment sizes, capacities, times, temperatures and ratios are told apart from quantities. A real contradiction is prominent and keeps the disputed amount from reading as an instruction. Safety instructions are never scaled. The original recipe stays in reach. "The objective is for a cook to follow a recipe at today's production quantity with confidence, without needing to understand CODEX's scaling machinery." The 13 contradictions are a separate recipe-quality exercise, with corrections his to approve; for Oven Fried Chicken, whether 150 drumsticks meant each of the two bus bins is to be looked into.

![Three cards at 1.5 times their written count: Pork Adobo with every amount worked out; African Peanut Chicken Stew with one step marked as written for 165; Oven Fried Chicken stopped with "Check before cooking: this step says 150 drumsticks; the ingredient list says 450 for 225". Under each, what Option B would have done](images/d52_cook_mode.png)

*The three examples Jason ruled on (the proposal, from CODEX's own recipes). His ruling softens the middle case: ordinary judgement gets a short reference, not an amber warning. The refined treatment goes back to him before it is built.*

### Treatment C for the plating sheet's row notes

⚖ · built as B30f, above

A "Plating instructions" heading, concise bold dietary instructions, other instructions and lead notes kept apart in italics, one vocabulary across sections, no unconfirmed allergen repeated beside rooms, and enough of the section repeated on a continuation page. The wording keeps each established requirement's meaning and adds no preparation instruction that is not already kitchen practice.

---

## The Christmas dinner case study

A walk of the real Christmas dinner through HOUSE by Jason's consulting session and Session F, told here on invented data. There is no Christmas deadline on what it found: one kitchen works the service independently of HOUSE, and the other kitchen's production sheet is the real deliverable (Session F, in EXPO). The dinner stays a permanent cross-application regression case, and its resolution will be told in a later edition.

**In DOOR** (the main session's work, D30c):

- A special meal saved with an event name was stored as allergen-verified because it had a name, and a special meal carrying a copy of a meal hid "allergens unverified" on screen and in the log. Verification should follow what is actually known about the dishes.
- Replacing a dinner for one date started from the every-week meal and kept its alternatives and allergens: the old halal line, anaphylactic meal and plate ticks. "Take these allergens off the meal?" listed the old dish's allergens, and Keep carried them onto the new meal. In EXPO, that stale halal line then became a halal production job on the date.
- Clearing the halal main box could leave the original halal dish in the saved special meal, or drop an additional halal item. Saving a special meal can publish at once, so this ranks with the first finding.
- An unanswered halal dish whose name suggests pork drops the red not-recorded line (found in D30b's review).

![Two panels for an invented Christmas dinner replacing Week 1 Friday's Chicken Adobo. Today: the halal main, cleared, is saved as Halal Chicken Adobo, and the anaphylactic meal and plate ticks come from the Adobo. Proposed: an "On Dec 25: Change this meal / Serve a different meal" choice; with "Serve a different meal" the halal main, anaphylactic meal and plate ticks start empty](images/d30c_change_or_replace.png)

*The proposal Jason approved (D30c). As approved, "Change this meal" is the default, keeping today's quick path for small one-date changes; the picture shows the other choice selected. A cleared halal box stays cleared, and the event name stays a label only.*

**In EXPO** (Session F's findings, still open at the time): EXPO can silently combine distinct alternative preparations into one batch through name matching; vegan-only and halal-only sides set up for one kitchen can be lost without warning; its reading of compound dish names can override DOOR's dish boundaries; the dated-meal setup reads the rotation's alternatives instead of the meal actually served; its readings of halal production conflict; production coverage can report missing work while setup reports success; and a plan made for a one-off meal persists against that dish name for later services. In HUB, Jason's screenshot showed HUB listing bagging before cooking for both mash batches (H10k).

Jason's answer to the findings: preserve knowledge once it is established, rather than asking another part of HOUSE to rediscover it.

---

## Jason's standing directions from the day

- **Subtract before adding.** HOUSE grew through successive working solutions; look first for what can be removed, consolidated or replaced. Keep hard-won exceptions, safety protections, accessibility and efficient shortcuts.
- **HUB presents, it does not decide.** HUB organises and formats what is established elsewhere; it does not work out dietary answers, production requirements or schedules itself, and says so when information is missing, stale or contradictory. H10m is its first case.
- **The plating sheet is the allergen authority.** DOOR's per-plate determinations must be complete and accurate; refinement concentrates there.
- **Investigate patterns of failure.** Look for the assumption that allowed a defect and its other appearances before settling on a fix, in proportion. "The objective is to progressively reduce the number of ways HOUSE can misunderstand the kitchen."
- **Every commitment accounted for, and less to understand.** Every operational commitment stays accounted for as it travels through HOUSE; where HOUSE cannot account for required work, the operator can see that clearly. "Our objectives are to progressively reduce the number of ways HOUSE can misunderstand the kitchen, and progressively reduce the number of things a kitchen worker needs to understand about HOUSE."
- **Preserve knowledge once it has been established.** One shared reading of dishes and ingredients where possible; an explicit allergen declaration always ahead of a guess from a dish's name.
- **Plating sheets keep the manual sheets' structure** through initial deployment: refine particulars for accuracy, safety, clarity and usability, with no wholesale redesign. After B30f, presentation work stops and the work turns to the accuracy of the information feeding the sheets.

---

## Still open at the time (2026-12-16)

- **D30c slice 1** ([DOOR #395](https://github.com/kennedyjasondavid-eng/conc-kitchen-door/pull/395)): the upcoming special meals list says "allergens not verified" from the saved meal's dishes, never from the event name; saving no longer writes the mark. Reviewed; awaiting Jason's approval before merge.
- **D30c slice 2:** "Change this meal" / "Serve a different meal", and the halal behaviour reversed (a cleared halal dish stays cleared; a halal-certified regular main, a named halal alternative and an outstanding unnamed one told apart). Approved for implementation; back to Jason before merge.
- **Decisions 71:** the Christmas dinner plates, one coordinated answer from the kitchen on halal status, vegan sides, alternatives and labels. Open.
- **Decisions 72:** the diabetic instruction on the plating sheet, a kitchen-practice question. Open.
- **Session F's work:** EXPO implementation for the Christmas production sheet and downstream HUB verification, coordinated with D30c so DOOR, EXPO and HUB agree on the meal actually served.
- **C10k:** Decision 52's refined Cook mode treatment, back to Jason before it is built.
