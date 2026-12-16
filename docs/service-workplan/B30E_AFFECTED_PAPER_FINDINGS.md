# B30e: what needs reprinting when a change arrives after paper is out

**Date:** 2026-12-16. **Status:** PROPOSED. This is an investigation with design proposals. Nothing here is approved, built or a rule. Any output it leads to is a safety output and comes to Jason first (Decisions 31). The categories in §4 are proposals. D's correction-flow design (C10g) may use them, but that use does not make them approved.

**Card:** B30e in the [register](Register.csv): "Investigated: whether a later change can identify the meals, sheets and labels it affects, including meals to add, review or withdraw." Ruling: Decisions 31 in `HOUSE_RULINGS_INDEX.md`. This investigation is kept separate from B30b, the immediate safeguard at print time.

**Read on:** DOOR `ae86301`, current main. Its later commits on main (`8763076`, `0225e2c`) are data only, so `index.html` is byte-identical at those heads. DOOR #392 (B30b, head `4ae84ad`, **pending and not merged**) was read for its source diff only. The design for the paper line is [`docs/HOUSE_PAPER_LINE_DESIGN_2026-12-16.md`](../HOUSE_PAPER_LINE_DESIGN_2026-12-16.md). The line numbers below are DOOR `index.html` at `ae86301`. No resident, routing or registry file, published fixture or manual sheet was opened. All rooms and dishes in the examples are invented.

## 1. The short answer

- **The system can work out which services a change affects.** It recomputes each future service before and after the change and compares the two. DOOR already does this for one meal when the menu is saved: `doorWhatChanges` (35729) compares seats room by room, and `doorSeatsForFacts` (35717) does the seating. For a resident change, the change is entered before Generate, so the state before it is known at that moment. A changed record also keeps its earlier snapshot in `_history`, which the history views compare with `diffResidentStates` (6661). That function is not part of Generate. This part is reliable and needs no new storage.
- **The system cannot know what was physically printed.** `window.print()` reports nothing back: not whether the dialog was cancelled, not which printer, not how many copies. A download may never be printed, or may be printed elsewhere. Another computer may have printed the same service. Manual sheets govern until handover (HOUSE.md, Authority). On main, no print or download is recorded at all. The only related record, `concLastGenerated`, is the time of the last Generate.
- **The reliable bridge is the paper itself, not a log.** Once B30d is built (proposed, not built), each plating sheet carries a six-character ref of its instructions. That ref is the same on every computer. A person at the pass can compare the ref on the sheet with the ref on screen, and the system never needs to know where the copies went. Until then, the paper line from B30b (pending) gives the service and the print time, which is enough to say "a sheet printed before 15:20 may be out of date".
- **Labels are a separate problem.** A DOOR label gives the room, the resident's standing section, their restriction text and one flag: ANAPHYLACTIC, Moderate allergy or Less starch / more veg. It names **no meal and no date** (`printLabels` 37179, `buildLabelsXlsx` 36503). A menu change never changes a label's text. Only a change to a resident does. Once a label is on a container, nothing links it to a print run, so for labels a person reading them is always the check. Labels typed by hand in the extra-names box (37216) belong to no resident, and no system can track them.

## 2. What can be known, by state of the code

| Fact | Current main (`ae86301`) | With #392 (B30b, pending) | With B30d (proposed design, not built) |
|---|---|---|---|
| Which future services a change touches | Computable now. Not shown, except Review's preview for the one meal being edited (`doorWhatChanges`) | Same | Same |
| What a sheet would say now, for a service | Computable (`computePlatingData` 35861, `buildDaySheet` 36151) | Same, plus the paper line | Same, plus a fingerprint of the instructions |
| That this computer printed or downloaded something | **No record.** The download list (`populateRecentGenerated` 36792) is the file list from the last save (its own banner says "not a plating clearance"), not a print record | The print time is written **on the paper**. Nothing is stored. `concKitchenListConfirmed` records a confirmed list match, not a print | `concSheetRevisions`: per computer and per service, the revision and when **that fingerprint was first** printed or downloaded **here** |
| That paper exists at the pass, and which version | No | Partly: the service and print time are on the sheet | Yes, by the ref on the sheet, read by a person |
| Which version a container's label came from | No | No: the label page's top margin is not on the label (call P5) | No |
| That food was put in a container | No. "A screen correction cannot recall a tray" (HOUSE.md R-card) | No | No |

## 3. The walk: a change today, with tomorrow's containers already labelled

Each row assumes tomorrow's lunch or dinner sheet was printed today and the containers are labelled. "Seat" means the plate a room is served at that meal: the per-meal section `doorSeatsForFacts` gives, which can differ from the resident's standing section printed on the label.

| Change today | The sheet for the affected service | The labels | What the system can identify reliably | What it cannot |
|---|---|---|---|---|
| **A resident is added** (intake through Enter Changes, then Generate) | Total and section counts change. A new row in the room's seat section. Possibly a new section, or a new anaphylactic banner and roommate rows | A new label, **only if** the room has a restriction or is anaphylactic (Regular residents get no label) | Every remaining service's seat for that room, the count change, and whether a label is due | Whether a container was set aside for that room |
| **A resident is removed** (discharge) | Counts fall. The row leaves. An anaphylactic banner or roommate rows may go | That room's label, if it had one, is now on a container that should not go | The services and the label to withdraw | Where that container is |
| **A changed alternative** (for example, the halal, soft, no-pork or anaphylactic alternative edited in Edit Menu) | That alternative's line changes. Seats can move if the new dish carries a flag the old one did not | **No change**: labels carry no dish | The rooms seated on that alternative at each affected service. `doorWhatChanges` already counts the rooms that move | What is already in those containers |
| **A restriction changed** for one resident | That room's row moves section, or its note changes | The label is replaced: its restriction text, section or flag changes | Old and new seat per service. Old and new label text | Whether the old label was peeled off |
| **An unchanged meal** (the change is to another meal, or edits that cancel out) | Nothing to do: before and after recompute the same | Nothing to do | Reliably "no change", by comparing before with after (with B30d, by fingerprint) | Whether an **earlier** change, made before this one, was ever reprinted. Only a stored print record (B30d) or the ref on paper answers that |
| **A one-day swap** (Active Swaps, Swap Slots, or a one-date save, keyed `YYYY-MM-DD-period`) | Only the slot's **next date** changes (`doorDatedMealFor` 20148). The meal line, CONTAINS, a "Swap for …" line, and seats can move. The rotation meal's halal, soft, no-pork and gluten-free alternatives do not carry over unless the whole meal moved (`doorApplyDatedMeal` 20170). Later dates of the slot are unchanged | No change to text | The date, service and room moves | — |
| **A one-day swap reverted** | The rotation meal returns for that date. The sheet printed with the swap is now wrong | No change | Only a recent-log line (`logMenuEvent`) and the revert time in `concRevertedSwapKeys` (6794). **No change-log entry** | — |
| **A special meal** (Upcoming Special Meals, or a named save in Edit Menu) | As for a swap. A special meal wins over a swap on the same date. A special meal beyond the slot's next date is on no sheet yet | No change | The date, service and seats. A change-log entry (`type: 'special_meal'`) | — |
| **A special meal removed** | The rotation meal, or the swap, returns for that date | No change | The removal time in `concRemovedSpecialKeys` (6795). **No change-log entry** | — |

Two traps found on the walk:
- **The date on a rotation sheet depends on the day it is printed.** `doorDatedMealFor` and B30b's `doorPaperServiceWords` both take the slot's next date counted from today. "Wk 4 Wed" printed on Tuesday is for tomorrow. Printed on Thursday, it is for four weeks out. An impact list has to work on a service's date, not its rotation slot. B30b's paper line prints the date, so the paper can be matched.
- **Download All covers 28 days.** Dated meals appear only on each slot's next date. A change to a dated meal therefore affects one tab, and a change to the every-week meal affects every tab of that slot. The question is which **date** each copy was meant for, and B30b's line answers it per tab.

## 4. Proposed categories: add, review, replace, withdraw

These are proposals only. Decisions 31 names add, review and withdraw; Replace and Lead check are this document's additions. "Paper" means a plating sheet, special file or label already printed for a service that has not been served.

| Category | When (proposed) | Sheet example | Label example | Human check that stays essential |
|---|---|---|---|---|
| **Add** | The change needs paper that does not exist yet | A section that appears for the first time. The anaphylactic list when the first anaphylactic resident arrives | A newly admitted room with a restriction | Is the container made up for that room, and is the right food in it? |
| **Review** | The service is touched but only a count changes. A row that leaves or arrives is Replace | A Regular resident with no note admitted or discharged: such a room has no row (`buildDaySheet` lists the other sections and the Regular notes), so only the totals change | — | A lead decides whether a pen correction will do or a reprint is needed (call B1) |
| **Lead check** | The system cannot tell: the kitchen list could not be read, or an allergen is unchecked or unanswered | A dish whose label is not checked on tomorrow's halal plate | — | Protective handling and a lead's check before service (Decisions 28). An anaphylactic room always gets a person's read-back |
| **Replace** | The instructions for a room or plate change: the meal, CONTAINS, an alternative, a room's seat or note, the anaphylactic banner | Tomorrow's dinner after its halal alternative changed | A room's restriction text, section or flag changed | Pull the old copy. Check the food already in affected containers. Read back anything anaphylactic |
| **Withdraw** | Paper or a container should not be used at all: a discharged room, a service that is no longer served. (A reverted swap or removed special meal is Replace: the service still runs, with another meal) | A sheet for a service that has been cancelled | A discharged room's label | Find the container and take it out of the run. The system cannot |

Rules the categories would follow (proposed):
- **Compare with what was printed, not with the change log.** A change and its undo cancel out. By fingerprint (B30d), the paper is then still right. Reading the change log would wrongly ask for a reprint.
- **"Paper that may be out", never "paper that is out".** The system can say "printed here at 14:06, now differs". It cannot say that nothing else was printed. Wording keeps that uncertainty visible (theme 3 in the README).
- **Anaphylactic changes are always Replace or Withdraw, with a person's read-back.** They are never only Review.

## 5. What existing data supports before any new storage

| Need | Already there | Gap |
|---|---|---|
| Before and after for a menu edit | `doorWhatChanges`, `doorSeatsForFacts`, the change log's `before` copy on the newest entries | Only the meal being edited. Other services and dated meals are not walked |
| Before and after for a resident change | The state before the change, at the moment it is entered. Each record's `_history` snapshot, compared by `diffResidentStates` (which does not compare `room`, `rawRestriction` or `isModerate`, all printed on the label) | No per-service walk. No label projection |
| Swaps and special meals added or removed | The stores and their revert and removal lists, with times | Removals and reverts write no change-log entry |
| What a sheet says now | `computePlatingData`, `buildDaySheet` | — |
| What was printed here | **Nothing on main.** B30d's proposed `concSheetRevisions` would hold the first-printed time per service and fingerprint | Labels: no record of any kind |

**Lean on storage:** propose **no new store** for this card. The affected-service list can be computed at the moment of change from data DOOR already holds. "Printed here" should come from B30d's store once it merges, with the ref on paper as the cross-computer check. A label record (a fingerprint of each room's label text and when it was printed) is the only new storage this would need, and it waits on call B2.

## 6. Whose working day improves, and what could be pushed elsewhere

- **The shift or plating lead** stops working out in their head which containers a 15:20 discharge touches. They get one list in kitchen words, with the services and rooms named.
- **The person making the change** (the menu lead, or whoever enters changes) sees the paper consequence when they make it, which is the "consequences before commitment" theme in HOUSE.md.
- **Risks to watch:** (1) Cooks mid-service must not become the people reconciling paper. The list goes to the lead, and the controlled reprint route is the station pack's (O10). (2) Every intake turning every sheet into "Review" would be alarm fatigue. Counts-only changes get one line. (3) Drivers and HUB's manifest are out of scope here. H10h owns the manifest's revision, and nothing here adds a driver step.

## 7. Two example messages (proposed wording, invented data)

> **Tomorrow's dinner changed after a sheet was printed here.** Thu Dec 17 dinner (Wk 4 Thu): the halal alternative is now Chickpea Curry, not Beef Stew. Printed here at 14:06 with ref 7f2a9c. **Replace** any dinner sheet at the pass without ref 3b81e0. (The ref exists only once B30d is built.) Halal containers for 6 rooms: check what is in them before they go. Labels don't change.

> **R027 discharged at 15:20.** **Withdraw** R027's label (a no-pork label) and container from tomorrow's lunch and dinner. Lunch and dinner sheets: R027's row leaves and the counts are one lower. **Replace** them, or the lead writes the change on the sheet (call B1). No other room's plate changes.

## 8. Overlap and boundaries

- **B30b (#392, pending):** puts the service, list check and print time on paper. B30e reads it and does not change it. Its line is what makes a printed copy datable.
- **B30d (proposed):** the revision and ref. B30e would build on its store, so any build waits on B30d's merge. Nothing here changes B30b or B30d.
- **D30c (proposed):** at save time it names the affected plates or residents **for an allergen question**. B30e names the **paper already out** for any change. They can share the per-service walk, but they are different outputs.
- **C10g (D's design):** may use §4's categories as proposals.
- **HOUSE.md R-card (late restriction after a tray leaves):** a rehearsal scenario. Nothing here prepares or runs it.
- **Improvements, from the finished-product assessment ("every affected meal in Review's preview"):** that is the save-time preview. §3's walk is the wider version it would need.

## 9. Held for Jason (each with a lean; nothing here is built on them)

- **B1. A change to counts only.** *Lean:* Review, one line. The lead chooses a pen correction or a reprint. Replace when any room's food, seat or note changes, or a row leaves or arrives. A pen correction by the lead is one accepted way to Replace. Under B30d a changed count advances the revision, so a pen-corrected sheet keeps the old ref. The lead's correction then stands in for the reprint, and the pass check has to accept it.
- **B2. Labels.** *Lean:* no ref on the label (it carries no meal). Hand-typed extra-name labels stay outside any list. Each change lists the rooms whose labels to add, replace or withdraw, and a person reads the labels against the list. A label print record waits on this call.
- **B3. A print record beyond B30d.** *Lean:* none. "Printed here" comes from B30d's store, and the ref on paper is the check across computers.
- **B4. Who acts, and where the list shows.** *Lean:* DOOR shows it to whoever makes the change, at the moment they make it, and on Plating Sheets as "paper that may be out". The lead acts. The reprint route is O10's. This is an operational ruling.
- **B5. Late changes close to service.** A cut-off time, or a rule that holds the affected service, is an operational and safety ruling. No lean is offered here.

**Next step, if Jason agrees:** a child of B30 after B30d merges: an affected-paper list computed at Generate and at menu or dated-meal saves, shown in DOOR, with categories, gates on invented data and Jason's approval as a safety output. Main records it. This document does not.
