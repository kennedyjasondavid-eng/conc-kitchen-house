# How HOUSE changed: Tuesday, December 15, 2026

**The first refinement batch.** This edition covers 19 changes across four apps: DOOR (9), EXPO (2), HUB (5) and CODEX (3). It describes what changed for the supervisor, cook, driver and planner who use HOUSE, in kitchen words. It is a record for looking back, not a plan and not an approval step.

The technical record of each change lives elsewhere: its row in the [service workplan register](../../service-workplan/Register.csv) and its pull request. Both are named in each entry.

**How to read it.** Each entry says what happened before, what happens now, why that helps and where to see it.

- 👀 **Worth seeing yourself.** A change you would notice in the app.
- ⚖ **Needed Jason's judgement.** A design or operational call that was his to make.
- ✓ **Handled.** A correction verified by tests and an independent reviewer. Nothing to look at.

Every change had its own independent review. Two of them (B31d, B30a) also needed Jason's approval as food-safety owner before they went live. All of them except C12a, which changed only tests, were live on the apps' websites by 2:19 p.m. Toronto time that day.

The screenshots were taken on isolated copies of the apps, with invented rooms (T201 to T210) and test dishes. No real resident appears in any of them.

---

## The five changes most worth seeing

1. **[DOOR names the allergy that is anaphylactic](#recording-which-allergy-is-anaphylactic-b31d)** (B31d). The red alert used to name every allergy a resident had. Now it names the dangerous one.
2. **[A plating sheet with no resident list can't pass for a quiet service](#no-list-versus-a-real-zero-on-every-plating-output-b30a)** (B30a). The sheet says in red that its counts are not real. (One gap remained: see B30b at the end.)
3. **[Each van send on HUB says which service it is for](#each-van-send-says-which-service-its-for-h10a)** (H10a). Tomorrow's raw chicken no longer sits under today's lunch heading.
4. **[The day's intake changes survive a reload](#the-days-changes-survive-a-reload-b31b)** (B31b). An interrupted supervisor doesn't lose the queue.
5. **[CODEX's menu shelf shows the dishes it has no recipe for](#the-menu-shelf-names-dishes-it-has-no-recipe-for-c10c)** (C10c). A missing main is visible, not silently left out.

## At a glance

| App | Changes | What changed for the people using it |
|---|---|---|
| DOOR | 9 | Intake work survives a reload. The anaphylactic allergy is named. Review and the sheets agree. No list is never mistaken for zero. Unknown rooms are refused. Unanswered dishes are never called safe. The menu week shows one-date changes on their date and works by keyboard. The restriction tiles work by keyboard. |
| EXPO | 2 | A move nobody confirmed is never kept. No guesses built from fragments of a dish name. |
| HUB | 5 | One van time everywhere. Each send names its service. An old-board warning where the cook is looking. Print on a phone. The days and Print menu by keyboard. |
| CODEX | 3 | The menu shelf names dishes without a recipe. Back from Guides to the recipe as you left it. A dependable test baseline (tests only, no visible change). |

---

## DOOR: intake, menu and plating

### The day's changes survive a reload (B31b)
👀 Worth seeing · DOOR #381

- **Before:** a supervisor entered intakes and discharges, then the page reloaded (a crash, a closed tab, a misclick). Today's Queue came back empty, with no warning.
- **Now:** the queue is kept on the computer. After a reload it comes back, with a note: "Today's Queue kept 1 change (saved Tue 6:12 p.m.)". A change entered on an earlier day is marked "before today", and Generate asks about it.
- **Why it helps:** a relief supervisor interrupted mid-intake doesn't lose the work or have to rebuild it from memory.
- **Where:** Enter Changes. Add a change, then reload the page.

![DOOR's Enter Changes screen after a reload, before the change: Today's Queue reads 0 changes and No changes added yet.](images/door_b31b_before.png)

*Before: after a reload, the queue is empty and nothing says a change was lost.*

![DOOR's Enter Changes screen after a reload, after the change: the queue still shows one intake for room T201, with a note that the queue kept 1 change and when it was saved.](images/door_b31b_after.png)

*Now: the queue is kept, with a note saying so.*

### Recording which allergy is anaphylactic (B31d)
👀 Worth seeing · ⚖ approved by Jason as food-safety owner · DOOR #382

- **Before:** the anaphylactic switch applied to the whole resident. A resident with a peanut epi-pen and an ordinary dairy restriction printed "ANAPHYLACTIC ALERT (No Dairy)", and a cook could read dairy as the dangerous one.
- **Now:** switching Anaphylactic on asks which of the ticked allergies is the anaphylactic one, and the alert names only that one. If none is chosen, DOOR treats every allergy ticked above as anaphylactic, and says so on the form. It never narrows protection silently. (One route still lacks the question: the Intake Portal, which keeps that safe fallback.)
- **Why it helps:** the red alert names the allergy that matters.
- **Where:** Enter Changes. Tick two allergies, then switch "Confirmed Anaphylactic" on.

![The anaphylactic part of DOOR's intake form before the change, for a resident with No Peanuts and No Dairy ticked: the Confirmed Anaphylactic switch is on, and nothing asks which allergy it applies to.](images/door_b31d_before.png)

*Before: one switch for the whole resident, so DOOR can't tell which allergy is anaphylactic.*

![The anaphylactic part of DOOR's intake form after the change: under the Confirmed Anaphylactic switch, a box asks to tick each allergy that is anaphylactic, offering No Peanuts and No Dairy, and explains what happens if none is chosen.](images/door_b31d_after.png)

*Now: tick each allergy that is anaphylactic. An allergy left unticked stays an ordinary allergy.*

### Review's preview matches the plating sheet (B31e)
👀 Worth seeing · DOOR #383

- **Before:** Review's Routing Preview counted only intakes and discharges. An update or a switch moved nobody, and a newly needed plate (a Halal or anaphylactic plate) didn't appear. The table could say "Anaphylactic Alternative" while the preview said "Regular".
- **Now:** the preview, the table and the resident count all read the queue the way Generate will apply it.
- **Why it helps:** what the supervisor checks on Review is what the plating sheet will say.
- **Where:** Review & Generate, with a few changes queued.

![DOOR's Review screen before the change: the table routes T201 to Halal and T203 to the Anaphylactic Alternative, but the Routing Preview shows only 2 Regular plates.](images/door_b31e_before.png)

*Before: the preview ignores the queued changes, so it disagrees with the table above it.*

![DOOR's Review screen after the change: the Routing Preview shows 1 Anaphylactic Alternative, 1 Halal and 1 Regular, each with its change from today.](images/door_b31e_after.png)

*Now: the preview matches the table and the sheet.*

### No list versus a real zero, on every plating output (B30a)
👀 Worth seeing · ⚖ approved by Jason as food-safety owner · DOOR #385

- **Before:**
  - A computer with no resident list downloaded sheets reading "Total Meals 0", with nothing saying the list was missing.
  - A saved list with nobody on it was described on screen as "no resident list".
  - Download All could stop on a raw "Bad range (0): A1:H0" message.
- **Now:**
  - The downloaded plating sheets, lists and labels carry one red line. With no list: "NO RESIDENT LIST ON THIS COMPUTER: these counts are not real. Do not plate from this sheet." With an empty saved list: "The resident list saved (date) has no residents."
  - Two gaps remained. A computer that holds an old list but can't reach the kitchen's (no viewing key) still prints sheets with no such line: that is open as B30b, at the end. The HTML label print has no such line either, noted in B30a's review.
  - The screen tells the two cases apart.
  - Download All works, and its errors are in kitchen words.
- **Why it helps:** a sheet from a computer with no list at all can't pass for a quiet service.
- **Where:** Plating Sheets.

![DOOR's Plating Sheets screen before the change: a computer whose saved resident list is empty is told it has no resident list, above a sheet of zeros.](images/door_b30a_before.png)

*Before: an empty saved list is described as "no resident list".*

![DOOR's Plating Sheets screen after the change: an amber notice says the resident list saved on Dec 15, 2026 at 1:05 p.m. has no residents, so the sheets show none.](images/door_b30a_after.png)

*Now: the screen says the saved list has no residents, and when it was saved.*

### A one-date menu change shows on its own date (D10a)
👀 Worth seeing · DOOR #386

- **Before:**
  - Edit Menu's week grid showed any upcoming one-date change as "Swapped", with no date.
  - It put that change under whatever date the column was headed with. A change for January 18 appeared as Monday December 21's lunch.
  - After saving, DOOR said it was "showing the every-week meal", while the grid showed the change.
- **Now:**
  - A change shows in the column of its own date, marked "This date only, Dec 21", with the every-week meal named under it.
  - A change for another date is a note: "Changed for Jan 18: …".
- **Why it helps:** the grid shows what the plating sheet will serve on each date, and the rotation never looks changed when it isn't.
- **Where:** Menu Config. Make a one-date change, then look at the week grid.

![DOOR's Menu Config week grid before the change: Monday December 21's lunch shows Test Swap Dish marked Swapped, although the change was made for January 18.](images/door_d10a_before.png)

*Before: a January 18 change sits under December 21, marked only "Swapped".*

![DOOR's Menu Config week grid after the change: Monday December 21 keeps its every-week lunch, with a note reading Changed for Jan 18: Test Swap Dish.](images/door_d10a_after_other_date.png)

*Now: December 21 keeps its every-week meal and notes the January 18 change.*

![DOOR's Menu Config week grid after the change: a change made for December 21 shows on that date as Test Swap Dish, marked This date only, Dec 21, with the every-week meal named under it.](images/door_d10a_after_this_date.png)

*Now: a change for December 21 shows on December 21, marked "This date only".*

### The menu week grid works by keyboard (D10b)
👀 Worth seeing · DOOR #387

- **Before:** the meals in Edit Menu's week grid answered only a mouse click. Tab skipped over them, so without a mouse a supervisor couldn't open a meal at all, and a screen reader read them as plain text. Choosing a week tab threw focus back to the top of the page.
- **Now:** Tab reaches each meal, and Enter or Space opens it. Focus moves into the meal, and closing it returns to the same card. Each card announces its day, date, meal and dish, for example "Tue Dec 22, Breakfast: Cereal and milk". The week tabs and Swap Slots work by keyboard too, and the screen redrawing itself no longer moves the person's place.
- **Why it helps:** a supervisor on a laptop without a mouse, or working by keyboard, can check and change the week. A focus ring shows where they are.
- **Where:** Menu Config. Click a week tab, then press Tab.

![DOOR's Menu Config week grid after the change: the Tuesday December 22 breakfast card, Cereal and milk, has a dark green focus ring around it.](images/door_d10b_after_focus.png)

*Now: the focused meal card has a ring around it. (No before picture: nothing could be focused.)*

### An update for a room that isn't on the list is refused (B31a)
✓ Handled · DOOR #378

- **Before:** an update, discharge or switch for an unknown room was dropped at Generate, yet the supervisor got a receipt as if it had applied.
- **Now:** DOOR refuses it when it is entered, saying the room isn't on the list. Generate lists anything it couldn't apply under "Not applied".

### The change preview never calls an unanswered dish safe (D30a)
✓ Handled · DOOR #380

- **Before:** in the menu change preview, a dish whose allergens nobody had answered read as "not affected", for anaphylactic residents too.
- **Now:** the preview says "Allergens not answered". Whether Save should be held for such a dish was left to Jason (see below, Decisions 27).

### Keyboard and screen reader for the restriction tiles (B31c)
✓ Handled · DOOR #384

- **Before:** the restriction, allergen and accommodation tiles couldn't be reached by keyboard and said nothing to a screen reader. At 200% zoom the floating menu button covered the start of the warning line.
- **Now:** Tab reaches every tile, Space or Enter ticks it, and a screen reader hears its name and whether it is ticked. The warning line leaves room for the button.

---

## EXPO: planning the week

### A move nobody confirmed is never kept (E20a)
✓ Handled · EXPO #739

- **Before:** if a planner moved a prep and closed the browser while the Save or Cancel question was open, the move came back saved, repeating every 4 weeks.
- **Now:** nothing is kept until the planner says Save.

### No "make it like" guesses built from fragments (A20a)
✓ Handled · EXPO #740

- **Before:** for a dish EXPO didn't know, the row's leading button could offer a fragment of its name as the recipe to copy. "Zucchini & Carrot" offered "Make it like '& Carrot'", and "Kimchi Fried Rice" offered "Make it like 'Rice'".
- **Now:** fragments and plain sides are never offered. Real matches, like "BBQ Beef Meatloaf" to Beef Meatloaf, still are.
- **Why it helps:** one tap can no longer give a main dish a side's recipe steps.

---

## HUB: the cook's and driver's board

### One van time, the same everywhere (H10e)
👀 Worth seeing · HUB #99

- **Before:** the same screen said "AM DELIVERY (~10:00)" in one place and "AM van (~9:00)" in another. The 10:00 arrival was made up: no app publishes one.
- **Now:** every HUB heading and sheet says "AM van, leaves Bloor ~9:00 a.m." (PM: "~2:00 p.m."). If a run also brings food back from Rex, it says so. The note under each send, written by EXPO, gives the same ~9:00.
- **Where:** the day panel. Choose the Rex or Driver view.

![HUB's Rex view before the change: the van band reads AM DELIVERY (~10:00) while the send below it reads AM van (~9:00).](images/hub_h10e_rex_before.png)

*Before: two different times for one van.*

![HUB's Rex view after the change: the van band reads AM VAN, LEAVES BLOOR ~9:00 A.M.](images/hub_h10e_rex_after.png)

*Now: one time, saying what it is.*

### Each van send says which service it's for (H10a)
👀 Worth seeing · HUB #102

- **Before:** the AM van band was headed with today's lunch. Under it sat raw BBQ chicken for Wednesday's lunch, reading only "→ Lunch". A cook could hold or use it against the wrong service. This was seen on the live board on Tuesday, December 15.
- **Now:** each send says "for Wed lunch", "for today's dinner" and so on, in the van sheet's own words. The band keeps today's meal as its heading only when everything in it really is for that meal.
- **Where:** open any day and look at Send AM and Send PM.

![HUB's day panel for Tuesday before the change: the SEND AM band is headed with today's lunch, Japanese Beef Donburi, and lists raw BBQ chicken and raw broccoli marked only Lunch.](images/hub_h10a_before.png)

*Before: Wednesday's raw chicken sits under today's lunch heading.*

![HUB's day panel for Tuesday after the change: the SEND AM band has no meal heading, and each send carries a tag, for Wed lunch or for Wed dinner.](images/hub_h10a_after.png)

*Now: each send says the service it is for.*

### An old or broken board warns where the cook is looking (H10c)
👀 Worth seeing · HUB #101

- **Before:** the "board is 25 days old" warning sat only in the top status line. On a phone, HUB scrolls itself to today, so the warning was off screen. It also offered "Click to retry", which can't fix an old board.
- **Now:** the warning is also at the top of today's card and of the day panel, and says to ask the supervisor to publish from EXPO. With no board at all, it says to work from the last printed sheets.
- **Where:** a phone, when the board is old.

![HUB on a phone before the change: today's card for Tuesday shows the day's meals with no warning that the board is old.](images/hub_h10c_before.png)

*Before: today's card gives no sign the board is out of date.*

![HUB on a phone after the change: today's card opens with an amber warning that the board was last published 25 days ago and to ask the supervisor to publish from EXPO.](images/hub_h10c_after.png)

*Now: the warning is on today's card.*

### Print Day Driver on a phone (H10d)
✓ Handled · HUB #98

- **Before:** the Print menu was hidden on phones and at 200% zoom, so a driver couldn't print the driver sheet.
- **Now:** it shows.

### The days and the Print menu by keyboard (H10b)
✓ Handled · HUB #100

- **Now:** Tab reaches a day card and Enter opens it. Focus moves into the day and returns to the card when it closes. The Print menu works with the arrow keys and Escape.

---

## CODEX: recipes

### The menu shelf names dishes it has no recipe for (C10c)
👀 Worth seeing · CODEX #498

- **Before:** "On the menu at Rexdale: the next 7 days" silently left out any menu dish CODEX couldn't match. On the live copy, that day's Tandoori Pork was simply missing.
- **Now:** such a dish shows in its place in the day, marked "No CODEX recipe yet" (naming a draft if one has been started), and the shelf counts it.
- **Why it helps:** a cook no longer reads the shelf as complete when a main is missing, and the recipe lead can see which dishes still need a recipe.
- **Where:** Library, then On the menu.

![CODEX's menu shelf before the change: the first six of its 18 dishes for the next 7 days, with nothing to say other menu dishes were left out.](images/codex_c10c_before.png)

*Before: dishes CODEX can't match are silently missing.*

![CODEX's menu shelf after the change: the list includes dishes marked No CODEX recipe yet, and its heading says 12 dishes have no CODEX recipe yet.](images/codex_c10c_after.png)

*Now: "No CODEX recipe yet" in their place, and counted.*

### Back from Guides to the recipe as it was left (C10d)
✓ Handled · CODEX #497

- **Before:** opening Guides from a recipe scaled to 120 portions, then coming back, reset it to the full batch, at the top of the page.
- **Now:** it returns at 120, in the same place.

### A test suite that can be trusted (C12a)
✓ Handled · tests only, no visible change · CODEX #499

Three of CODEX's tests had been failing for reasons unrelated to the app, one of them at random. That made a real failure easy to mistake for noise. The causes were found and fixed: two count checks were out of date after a recipe update, one check read only part of the record a recipe update leaves behind, and one test reloaded old data. They now pass reliably. Nothing in the app changed.

---

## Open at the time (as of December 15, 2026)

These were waiting on Jason's judgement, or still being investigated, when this edition was written. Their current state is in the [Decisions list](../../service-workplan/Decisions.md) and the [register](../../service-workplan/Register.csv).

- **DOOR's auto-send setting (B20a).** Its tick is always drawn, and the first click changes nothing. While tracing it on December 15 (not yet recorded on the register), two more things were found: the setting is not remembered, so it is back on after every reload, and the Notifications card ("can notify client care staff automatically") sends nothing. Whether to keep that card is a question for Jason.
- **Outdated plating sheets (B30b).** A computer whose resident list is days old, or can't be refreshed (for example without a viewing key), prints sheets with no warning that the list may be out of date. (B30a's review also noted that the HTML label print carries no list warning at all.) It was being treated as a possible blocker for service readiness.
- **Unanswered dishes at Save and on the sheets (Decisions 27 and 28).** Should a menu Save be held when an anaphylactic resident eats a dish nobody has answered? Should the printed sheets treat such a dish as unknown?
- **Coolers in the van (Decisions 25).** Which items may ride without a cooler, and must the van line say which?
- **One date or every 4 weeks (Decisions 21).** Should an EXPO drag ask "just this date or every time" first, instead of saving every 4 weeks?
- **Van times (Decisions 29).** Should EXPO publish its van times so HUB reads them, and does Rex want an arrival time?
- **CODEX recipes.** The Cook's Card's safety temperatures (C10a, waiting on Decisions 22), °C in recipe methods (C10b), vegan copies (F10a, waiting on Decisions 19), and the method not yet following a scaled quantity (C10).
