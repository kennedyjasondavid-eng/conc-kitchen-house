# How HOUSE changed: Tuesday, December 15, 2026 (second edition)

**The second refinement batch, the same afternoon.** This edition covers four changes across two apps: DOOR (2) and HUB (2). It also covers the first finished-product assessment, made twice and apart. It describes what changed for the supervisor, cook and driver, in kitchen words. It is a record for looking back, not a plan and not an approval step.

The technical record of each change lives in its row in the [service workplan register](../../service-workplan/Register.csv) and in its pull request. Both are named in each entry.

- 👀 **Worth seeing yourself.** A change you would notice in the app.
- ⚖ **Needed Jason's judgement.** A design or operational call that was his to make.
- ✓ **Handled.** A correction verified by tests and an independent reviewer.

Every change had its own independent review, and each review found something worth fixing before merge. Two of the changes (B30c, H10f) change what prints about anaphylactic residents. Jason approved both as food-safety owner on 2026-12-15.

The screenshots were taken on isolated copies of the apps. They use invented rooms (T903 to T907) and test dishes, or HUB's frozen test schedule, whose warnings name no one. No real resident appears in any of them.

---

## The four changes most worth seeing

1. **[The anaphylactic banner names only the rooms the meal is held from](#the-anaphylactic-banner-names-the-right-rooms-b30c)** (B30c). It used to name every anaphylactic room, including rooms whose allergy wasn't in the meal.
2. **[The anaphylactic warning goes on HUB's paper](#hubs-printouts-carry-the-anaphylactic-warning-h10f)** (H10f). The board showed it, but the day, task and driver sheets left it behind.
3. **[DOOR's auto-send tile tells the truth](#doors-auto-send-tile-shows-its-real-state-b20a)** (B20a). Its tick never changed, and its first click did nothing.
4. **[A HUB note that fails to save keeps its words](#a-failed-hub-note-keeps-its-words-h10g)** (H10g). It used to vanish, and had to be typed again from memory.

## At a glance

| App | Changes | What changed for the people using it |
|---|---|---|
| DOOR | 2 | The anaphylactic banner names the right rooms and what they get. The auto-send tile shows its real state and says what turning it off means. |
| HUB | 2 | The anaphylactic warning is printed on the day, task and driver sheets. A note that fails to save is kept. |

---

## DOOR

### The anaphylactic banner names the right rooms (B30c)

👀 ⚖ · [DOOR #390](https://github.com/kennedyjasondavid-eng/conc-kitchen-door/pull/390) · approved by Jason as food-safety owner

**Before.** When a meal held something for an anaphylactic resident, the red banner named every anaphylactic room in the building. It said "Do not deliver to these rooms or roommates". For a dairy dinner it named a peanut-allergy room too. A plater could hold a meal from someone who could safely eat it, while the same sheet counted that room in the Standard meal. The roommate actually held was not named.

![Before: the banner names T903, whose allergy is peanuts, for a dairy dinner, and leaves out the roommate T905b](images/b30c_before.png)

**Now.** The banner names only the rooms the meal is held from. Each room carries its own allergen in this meal, and a roommate says whose roommate it is. The second line says what they get: "They get: Plain Chicken and Rice — prepared separately". The same words appear on screen, in print and in the workbooks. Who is held, and every count, is unchanged.

![After: Room T905a (No Dairy); Room T905b (roommate of T905a), and what they get](images/b30c_after.png)

**Why it helps.** The plating lead and the servers read one line and know exactly which rooms not to serve and what those rooms get, with no room on the banner that the meal isn't held from.

### DOOR's auto-send tile shows its real state (B20a)

👀 ✓ · [DOOR #388](https://github.com/kennedyjasondavid-eng/conc-kitchen-door/pull/388)

**Before.** In Settings → Kitchen connection, the "Send changes to the kitchen automatically" tile always showed a tick. The first click changed nothing. Clearing the Enter Changes form made the next click dead again. Sending always followed the hidden setting, but the tile misled anyone setting up a computer.

![Before: after one click, the tile still shows its tick](images/b20a_before.png)

**Now.** The tick shows the real setting, and the first click works. When it is off, the tile says what that means: changes stay on the computer, and a reload turns it back on. The strip at the top of every screen also says this computer isn't set to send. What is sent is unchanged.

![After: one click turns it off, the tick goes, and a line says what that means](images/b20a_after.png)

**Why it helps.** A control that means what it shows makes people trust the controls beside it. Whether the choice should survive a reload is Jason's call (Decisions 32).

---

## HUB

### HUB's printouts carry the anaphylactic warning (H10f)

👀 ⚖ · [HUB #104](https://github.com/kennedyjasondavid-eng/conc-kitchen-hub/pull/104) · approved by Jason as food-safety owner

**Before.** HUB showed EXPO's anaphylactic warning on the day card and in the day panel only. Print Day, the task sheet and the driver manifest carried nothing.

![Before: the printed task sheet header for a day with an anaphylactic dinner says nothing about it](images/h10f_before.png)

**Now.** Each of the three prints carries the board's full sentence under the meals. On paper it is black on white with a heavy rule, so it reads without colour. A day with no conflict prints nothing new, and no resident is ever named.

![After: the same header now carries the warning in a black-ruled box](images/h10f_after.png)

**Why it helps.** Cooks, supervisors and drivers who work from paper see the warning on the sheet they actually hold.

### A failed HUB note keeps its words (H10g)

👀 ✓ · [HUB #103](https://github.com/kennedyjasondavid-eng/conc-kitchen-hub/pull/103)

**Before.** Post cleared and closed the note box straight away. If the save then failed (no key on that tablet, poor signal, another device saved first), the note vanished. The words had to be typed again from memory.

![Before: after a failed save the note box is closed and empty](images/h10g_before.png)

**Now.** The box opens again with the words in it, ready to post once the cause is fixed. The words don't come back if that same note already reached the list, so a save that landed but lost its answer can't be posted twice.

![After: after a failed save the words are back in the open box](images/h10g_after.png)

**Why it helps.** A supervisor leaving a note for the next shift never loses what they wrote.

---

## The finished-product assessment

HOUSE was assessed twice, apart, as a finished product: once by the implementation session and once independently, as Jason commissioned. Each looked at whole tasks across the apps, not only known defects. Their findings, each checked against the code, are in [the assessment record](../../service-workplan/FINISHED_PRODUCT_ASSESSMENT_2026-12-15.md).

**Where they agreed:**
- Paper loses what the screen knows.
- HUB and CODEX give different answers to "how many do I cook".
- Interrupted work is lost unevenly across the apps.
- Use-by dates and core temperatures don't reach the line.

**What both want kept:** HUB's van sheet, CODEX's Cook mode on a phone, DOOR's queue surviving a reload, EXPO's "What the board needs", and plain words when something fails.

Two of this edition's changes, B30c and H10f, came straight from it.

The independent assessment also found that DOOR's repository should not stay public. Jason ruled that DOOR keeps publishing and can go private at any time. What has to move with that switch is listed under A11a, and DOOR's tests can now run on Jason's own machine once it is private ([DOOR #389](https://github.com/kennedyjasondavid-eng/conc-kitchen-door/pull/389)).

---

## Still open at the time (2026-12-15)

- **B30b:** plating sheets don't say how old their resident list is. Waits on Decisions 31.
- **C10e:** a scaled recipe shows two portion numbers, and Cook mode cooks only the written batch. This is the cooks' biggest gap, and both assessments found it.
- **E10a:** EXPO's Publish doesn't say when it couldn't check DOOR's menu.
- **Waiting on Jason:** Decisions 30 (the Notifications card), 32 (auto-send across a reload) and 34 (a vegan plate's copied allergens), with the earlier ones.
- **Not checked from this session:** the live pages' hashes against `main`, because this session cannot reach github.io.
