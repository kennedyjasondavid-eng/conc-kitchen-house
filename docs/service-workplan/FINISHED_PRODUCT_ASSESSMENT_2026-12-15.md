# Finished-product assessment · 2026-12-15

Two assessments of the same apps, made apart (README, "The finished-product assessment"). The primary one is by the implementation session. The independent one was commissioned by Jason on 2026-12-15 and returned the same day; it did not see the primary one. Both used invented data only and opened no resident, routing or registry file.

Versions: HOUSE 3d50ce0 (independent) and 584ee6c (primary), DOOR a10a296 (independent) and 065e72a (primary; B20a only), EXPO 4386df0, HUB 3b53c96, CODEX 8b716e7.

Each finding below is marked **verified** (checked by the implementation session against the code or by reproduction), **plausible** (reported, not yet reproduced) or **ruling** (a question for Jason). Its disposition says where it now lives: a register child, a Decisions line or an Improvements line. Nothing here is a second list: once a line is placed, the place it names owns it.

## Where the two agree

- **Paper loses what the screen knows.** Plating sheets carry no date, list age or confirmation (both; B30b, Decisions 10 and 31). Van and day prints miss amounts and which items ride without a cooler (both; Decisions 20 and 25). HUB's prints miss the anaphylactic line (independent H3, verified).
- **Two answers to "how many do I cook".** HUB's card, CODEX's "Cook for N" and the scaled method disagree. Cook mode cooks only the written batch (both; primary F3.1, independent H4).
- **Half-done work.** CODEX Cook mode loses its place on a reload (primary F3.8); a HUB note is lost when its save fails (independent H7, verified); EXPO job edits and DOOR's half-entered change are lost on close (independent). One rule across apps.
- **Food-safety numbers stay off the line.** Use-by and core temperatures are missing from the Cook's Card, Cook mode and HUB's reheat and bag cards (both; C10a, Decisions 22).
- **Strengths to protect.** HUB's van sheet and its "opens on today"; CODEX's Cook mode on a phone and its honest "(for 165)" scaling words; DOOR's queue surviving a reload and the plain device strip; EXPO's "What the board needs" and its food-safety hold on Publish; failures said plainly, with a next step, in every app.

## Found by one only

- **Independent:** H1 (privacy, below); H2 (the anaphylactic banner names every anaphylactic room); H5 (unscaled rows unmarked on the printed card); H8 (vegan plate "CONTAINS DAIRY" from the copy-from-main floor); H9 (EXPO Publish when DOOR can't be reached); the key-holder bottleneck; EXPO's second driver sheet; DOOR's Registry rows not marking anaphylactic; keyboard on DOOR's day and meal tabs; EXPO's fridge figures (21 to 28 of 22 on days graded "light"); HUB's CLAUDE.md describing links and role buttons no longer in the page; and smaller items, all now on Improvements.
- **Primary:** DOOR says nothing about why Halal residents eat the standard plate on a halal meal ("Halal 0" on the sheet, "→ Regular" on Review; by design, DOOR_ROUTING_RULES §2); Review previews only the next meal; the after-save screen's 14 downloads; EXPO send cards cut off at their destination; passed days taking full columns; three visual families across the apps (CODEX dark by default); the HOUSE landing page naming engines, not tasks.

## The independent HIGH findings, checked

| # | Finding | Check | Disposition |
|---|---|---|---|
| H1 | DOOR's repository is public and `door_state.json` in it carries the resident list (`buildStateJSON` writes `REGISTRY_LIST`: room, tags, anaphylactic tags, service, moderate-allergy and breakfast notes, and `_history` snapshots with the operator names who made each change; also `anaphRooms` and the last import's file name). DOOR itself is its only reader, so stripping it would break the shared list. Other kitchen files on the same keyless path were not opened. The keyless read is on until the repository is private, while screens say a viewing key is needed. | **Verified** in code and repository settings; the file was not opened. | **Ruled** (Jason, 2026-12-15; rulings index): DOOR keeps publishing as it does; the repository can go private at any time once the moves that come with it are known. **Child A11a** inventories them (readers, Pages, keyless reads, CI on Jason's VM). |
| H2 | When a meal conflicts, the plating banner lists every anaphylactic room (`REGISTRY_LIST.filter(doorIsAnaphResident)`), not the rooms in conflict, under "Do not deliver to these rooms"; the workbook does the same. | **Verified** in code (`buildPlatingHtml`, `buildDaySheet`). The allergens are filtered to the meal; the rooms are not. | **Child B30c** (the rooms in conflict and their roommates). A safety output change: Jason's approval before merge. |
| H3 | HUB's printed day, task and driver sheets carry no anaphylactic conflict line; `hubConflictLinesHTML` is called only for the screen. | **Verified** in code (`buildPr`, `buildTaskSheet`). | **Child H10f.** A safety output change: Jason's approval before merge. |
| H4 | Different "cook this many" numbers between HUB and CODEX; Cook mode cooks only the written batch. | **Verified** (primary walk, F3.1). | **Child C10e** (the scaled method and Cook mode at the scaled batch). Carrying the card's count in HUB's link is part of C12 (one fact across apps). |
| H5 | Rows CODEX can't scale stay at the written amounts on the printed card, unmarked. | **Plausible**: the screen marks them; the print path was not reproduced (Plain Rice has no such row). | **Child C10e** checks the print. |
| H6 | Use-by and cold-hold missing from 71 of 72 vac-bagged methods; HUB reheat and bag cards show no core temperature or use-by. | **Verified** for the Cook's Card (C10a, G00); HUB half not separately counted. | **C10a** (waits on Decisions 22) and an Improvements line for HUB's cards. |
| H7 | A HUB note whose save fails is cleared from the box and then removed. | **Verified** in code (`noteSaveBtn`: `ta.value=''` before `saveOverrides()`, the note spliced out on failure). | **Child H10g.** Authorized; no ruling needed. |
| H8 | A vegan plate reads "CONTAINS DAIRY" from the copy-from-main floor. | **Plausible** on built-in data; deliberate in code. | **Ruling: Decisions 34** (what a vegan plate says when its allergens were copied, not checked). |
| H9 | If DOOR can't be reached at Publish, EXPO publishes without saying so. | **Partly verified**: `_mirrorDoorMenuBeforePublish` keeps the menu the board was built from (it does not restore an older one) and returns 'unreachable'; nothing at Publish uses that result. HUB's drift banner catches a later difference in the rotation menu, not in dated swaps or special meals, and only when HUB can reach DOOR. | **Child E10a**: Publish says DOOR's menu could not be checked, and from when the board's menu is. |

## Ranked changes, combined

1. Make resident data private (H1): ruled, the repository can go private at any time; A11a lists what moves with it, and the viewing-key words are corrected with the switch.
2. One anaphylactic sentence on every surface that leaves the screen, naming only the rooms in conflict and what they get instead (B30c, H10f; anaphylactic on DOOR's Registry rows to Improvements).
3. One "cook this many today" number from HUB's card into CODEX; the method and Cook mode at that number (C10e, C12).
4. Use-by, core temperature and label instructions on the Cook's Card, in Cook mode and on HUB cards (C10a, Decisions 22, Improvements).
5. Paper says when and from what it was made: plating sheets (B30b, Decisions 31), driver and day prints (Decisions 10, 20, 25), one driver sheet rather than two (Improvements).
6. Keep half-done work in every app, and say so on return (H10g now; Improvements for Cook mode, EXPO job edits, DOOR's form).
7. Say why on the plate: Halal on a halal meal, a vegan plate's copied allergens (Improvements; Decisions 34).
8. Fewer steps from DOOR to paper: today's sheets first after a save, every affected meal in Review's preview, one "Print today's sheets" (Improvements).
9. The key-holder bottleneck: DOOR says when the staff board is not yet updated and who can publish; EXPO groups changes by person and warns about unpublished ones (Improvements; the people question is G10).
10. Words, keyboard and coherence: plain words for "u", "cs", "hotels" and the chips; DOOR's day and meal tabs by keyboard; EXPO's cut-off destinations, passed days and icon-only warnings; one visual family; a task-first HOUSE page (Improvements).

## Not checked by either

Anything live (publishing with keys, two computers, real counts, Library saves, note saves); real printers, phones and screen readers; DOOR's workbooks (their library comes from a CDN); EXPO's shared-plan path (both local copies refused it); real fridge capacity.

**Parallel capacity:** the independent finished-product assessment was commissioned by Jason, returned and resolved on 2026-12-15. Each of its findings was checked and placed above.
