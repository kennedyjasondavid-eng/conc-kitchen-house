# How HOUSE changed: Wednesday, December 16, 2026

**Overnight and the morning after.** This edition covers two changes across two apps: DOOR (1) and CODEX (1). It also records the paper design agreed for the next slices and one refinement finding. It describes what changed for the supervisor and cook, in kitchen words. It is a record for looking back, not a plan and not an approval step.

The technical record of each change lives in its row in the [service workplan register](../../service-workplan/Register.csv) and in its pull request. Both are named in each entry.

- 👀 **Worth seeing yourself.** A change you would notice in the app.
- ⚖ **Needed Jason's judgement.** A design or operational call that was his to make.
- ✓ **Handled.** A correction verified by tests and an independent reviewer.

Each change had its own independent review before merge. Beef Stew's allergen change was Jason's call as food-safety owner (Decisions 42(a)).

The screenshots were taken on isolated copies of the apps. They use invented rooms (R951 to R954) and an invented operator. No real resident appears in any of them.

---

## The two changes most worth seeing

1. **[Beef Stew says it contains milk](#beef-stew-declares-milk-c10f)** (C10f). Its roux was made with butter, but the recipe, its allergens and every feed left the butter out.
2. **[Auto-send stays off when DOOR is reopened](#doors-auto-send-stays-off-b20c)** (B20c). Turning it off used to last only until DOOR was reopened, and then the waiting changes were sent.

## At a glance

| App | Changes | What changed for the people using it |
|---|---|---|
| DOOR | 1 | Auto-send off is remembered on that computer, with "Send waiting changes now" and "Turn back on" beside it. |
| CODEX | 1 | Beef Stew lists its butter and declares milk, in the recipe, the CONC Library and every feed. |

---

## CODEX

### Beef Stew declares milk (C10f)

**Where:** CODEX, the Library → Beef Stew. Once linked, DOOR's Plating Sheets for Week 4 Wednesday dinner.

👀 ⚖ · [CODEX #500](https://github.com/kennedyjasondavid-eng/conc-recipe-hub/pull/500) and one CONC Library save · decided by Jason as food-safety owner (Decisions 42(a))

**Before.** The method said "melt butter or use a ladle of beef fat" for the roux. Butter was not in the ingredients, so the allergens read Gluten and Nightshades only. Nothing downstream knew the stew could hold milk.

![Before: Contains Gluten, Nightshades; flour but no butter in the ingredients](images/c10f_before.png)

*Before: flour, but no butter and no milk. The roux step offered butter all the same.*

**Now.** Butter (for the roux) is in the ingredients at 1 lb, provisional until it is checked at the next preparation. The allergens read Gluten, Milk and Nightshades, and the method says the stew is labelled with milk even when beef fat is used instead. The same change reached every feed DOOR, EXPO and PROOF read. The CONC Library copy took the milk, the roux step, the note and the butter row, and kept its own yield: 160 portions of 13 oz. (The picture shows the built-in copy, which makes 135 of 10 oz.)

![After: Contains Gluten, Milk, Nightshades; Butter (for the roux) 1 lb under the flour](images/c10f_after.png)

*After: the butter is listed and milk is declared.*

**Why it helps.** A dairy-allergic resident is protected by what the recipe says, not by what the cook remembers. Rendered beef fat stays an option without changing the label.

**Not yet on the plate.** DOOR's Week 4 Wednesday stew was typed by hand on the menu and is not linked to the recipe, so DOOR's sheets don't show dairy for it yet. Jason is linking it in DOOR himself (Decisions 43). On a test copy of DOOR with invented rooms, once linked, the plating sheet reads "CONTAINS: WHEAT, DAIRY, BEEF, NIGHTSHADES" and the dairy-allergic room is held back.

![Once linked, on invented rooms: the anaphylactic alert holds Room R953 (No Dairy), and the meal reads CONTAINS: WHEAT, DAIRY, BEEF, NIGHTSHADES](images/c10f_linked_after.png)

*Once linked (an illustration on a test copy, not the live menu): the dairy-allergic room is held back. The test copy names no separate meal for that room, so the sheet also says DRAFT / NOT FOR SERVICE, as it should.*

---

## DOOR

### DOOR's auto-send stays off (B20c)

**Where:** DOOR, Settings → Kitchen connection; turn the tile off, then reopen DOOR.

👀 ⚖ · [DOOR #391](https://github.com/kennedyjasondavid-eng/conc-kitchen-door/pull/391) · Jason's call on Decisions 32

**Before.** Turning "Send changes to the kitchen automatically" off lasted until DOOR was reopened. The tile came back on, and the changes that had waited were sent.

![Before: the tile is off, and the note says it is off until DOOR is reloaded](images/b20c_before.png)

*Before: off only until DOOR is reloaded.*

**Now.** Off stays off on that computer, across reopening and in every open tab. The note says so: nothing goes to the kitchen by itself while it is off, and changes wait. "Send waiting changes now" sends them by hand and says what happened. "Turn back on" puts it back.

![After: the tile is off, the note says it stays off when DOOR is reopened, with Send waiting changes now and Turn back on](images/b20c_after.png)

*After: off is remembered, with both ways forward beside it.*

**Why it helps.** A supervisor who holds changes back on purpose isn't overruled by a reopened tab.

---

## What was decided

- **One paper design** for the next three slices (B30b, B30d, H10h), recorded in [HOUSE #209](https://github.com/kennedyjasondavid-eng/conc-kitchen-house/pull/209): how a printed sheet shows its revision, when it was updated, when it was printed, and whether the resident list it used matched the kitchen's. A record, not yet on paper.
- **A refinement finding (C10g):** correcting one recipe took a data edition, a Library save and a separate menu link in DOOR. To a cook it is a routine correction. HOUSE should let a recipe be kept in one place and have it follow through, keeping deliberate local differences and making conflicts plain. Recorded in [the finding](../../service-workplan/C10G_ONE_RECIPE_CORRECTION_FINDING_2026-12-16.md) ([HOUSE #211](https://github.com/kennedyjasondavid-eng/conc-kitchen-house/pull/211)).

---

## Still open at the time (2026-12-16)

- **B30b** ([DOOR #392](https://github.com/kennedyjasondavid-eng/conc-kitchen-door/pull/392)): the kitchen list checked before every plating print and download, with the paper saying whether it matched. Built and reviewed; held for Jason's approval as a safety output (Decisions 36 to 40, 44).
- **H10h** ([HUB #105](https://github.com/kennedyjasondavid-eng/conc-kitchen-hub/pull/105)): a revision on every driver manifest page. Built and reviewed; held on Decisions 35, 41 and 46.
- **B30d:** plating sheet revisions. Waits on B30b.
- **Decisions 45** ([CODEX #501](https://github.com/kennedyjasondavid-eng/conc-recipe-hub/pull/501)): Beef Chili's cold-hold and reheat line back into the CONC Library method, and the safety check reading what the method actually says. In review; held for Jason's go.
- **C10f follow-through:** the DOOR menu link (Jason), then a check on the live sheets and an EXPO republish.
