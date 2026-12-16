# Improvements

[Workplan](HOUSE.md) · [Decisions](Decisions.md)

This is the one list of ideas the readiness work turns up. Add an idea here when it comes up, with the card or walk it came from. Listing an idea keeps it. It does not postpone it: an idea can be picked up the same week, through its app's own plan and review. Take a line off when its owning plan carries it or Jason drops it.

Judge each idea against the Standard page of the workplan.

## Known improvements

Refinements we already know are worth making.

| Idea | From | Owner plan |
|---|---|---|
| One dish-name reader. DOOR reads dairy from a dish's words in more than one place, each with its own exceptions: "Parsnip & Potato Mash (olive oil and oat milk)" reads Dairy (nameDetectFlags has no plant-milk exception; the resident-note reader has one), and "butter" matches inside other words. One shared reader; genuine dairy kept, plant milk with dairy included; an explicit declaration always wins (Jason, 2026-12-16). | Christmas dinner walk (Session F), verified by the main session | D30c family, a slice of its own |
| A shared side marked with an allergen its alternative plate cannot take (Garlic Buttered Green Beans, Dairy ticked) still goes to the vegan plate unless someone sets "doesn't get it". A contextual inline question using the existing side-replacement controls; never silent removal or a needless save restriction (Jason, 2026-12-16). The same pattern: DOOR seats No Dairy residents on the vegan plate on the assumption that it is dairy-free, and nothing checks the plate's dishes against that (a plate holding what its own definition rules out: dairy or meat on the vegan plate, pork or non-halal meat on the halal plate); today only the row note protects them. | Christmas dinner walk (Session F) | D30c family, a slice of its own |
| EXPO, from the Christmas dinner walk (Session F investigating and correcting, 2026-12-16): distinct alternative preparations can be combined silently; production coverage feedback is inconsistent; halal production requirements are read in conflicting ways; a vegan-only side assigned to Bloor leaves production without warning. Confirmed since: vegan-only and halal-only sides configured for Bloor can be lost silently; compound dish names can override DOOR's dish boundaries; the dated-meal setup dialog reads the rotation's alternatives instead of the effective meal; distinct preparations can become one batch through name normalisation and alias matching; coverage can report missing work while setup reports success; a plan made for a one-off meal persists against that dish name. Shared decisions come through the main session. | Christmas dinner walk (Session F) | EXPO (Session F) |
| A meal holds the dishes the kitchen serves: gravy and dessert entered under "Also on the plate" make EXPO jobs but leave the menu line staff read. Examine the fixed number of visible dishes as an inherited limit (Jason, 2026-12-16). | Christmas dinner walk (Session F) | DOOR (main session) with Session F (EXPO, HUB) |
| A familiar alternative offered as a suggestion: on entering Pork Adobo, DOOR suggests Halal Chicken Adobo with "Use this dish" or "Choose another", accepted in one click. HOUSE anticipates generously and assumes cautiously: a suggestion is never a confirmed operational decision, and nothing is produced or printed until someone accepts it. Not part of D30c (Jason, 2026-12-16). | Coordination update on EXPO #745 and D30c (Jason) | DOOR (main session) |
| The Christmas send, in the everyday usability pass: the Thursday PM cold send for Friday dinner already works through EXPO's exception workflow (saved, undone, surrounding jobs unaffected, Bloor's printed production sheet and HUB correct on invented data; Session F, 2026-12-16). Remaining friction: choosing the send day and van run together; temporary scheduling conflicts that ask for "Save anyway"; recurrence wording; moving related sends together where it fits; dates repeated in HUB. Capacity modelling stays separate. The Thursday send is confirmed kitchen practice for this Christmas dinner; the PM cold run, quantities and equipment are invented test assumptions. | Christmas dinner walk (Session F; Jason, 2026-12-16) | The usability pass (held for Jason's go) |
| CODEX's method engine drafts put the roux butter into the onion step ("Heat the butter in a large pot; cook the onions until soft"); a row marked "(for the roux)" should not be read as aromatic-base fat. Drafts only; the Cook's Card shows the written method. | C10f review | to assign |
| DOOR plating workbooks lose their print fit (xlsx-js-style drops `pageSetup`, also on main), so a tab can run onto a second page; inject it with the B30b footer. | B30b review | to assign |
| Install `poppler-utils` in DOOR's CI so the B30b check that a long sheet repeats its line on every page runs there, not only by hand. | B30b review | to assign |
| The method warning sits beside the planned quantity in CODEX, not farther down the page. | C10 | to assign |
| EXPO's draft footer does not say "No changes yet" after a move that took effect at once. | E20 | to assign |
| One true save message on a computer without a key, in every app (CODEX's three messages disagree; DOOR gives the wrong reason). | G00 | to assign |
| Warn before a reload loses work: DOOR's change queue, CODEX and EXPO drafts. | G00 | to assign |
| EXPO: the anaphylactic check unavailable said in words, in the header and in Today / Tomorrow. | G00 | to assign |
| DOOR Settings: the auto-send and send-at-once tiles always draw their tick, and the first click changes nothing (the tick is drawn by inline style, the class starts unset, and the form helpers strip the class from every tile). | B31c review | auto-send: B20a; send-at-once: B20b (Decisions 30 ruled) |
| CODEX: Escape to leave Guides, opened from a recipe, also closes the Library page, so the cook does not get back to the recipe (on main too). | C10d review | to assign |
| HUB: search results open a day on mouse-down only; `/` focuses search behind an open day panel; the arrows do not change day from a van box. | H10b review | to assign |
| CODEX: `house_kept_copies_k4_gate` (B7–B9) fails about one run in three on main as well as on branches (offline kept copies); find the race. | C10c full suite | done: C12a (CODEX #499; it re-seeded old data on reload) |
| DOOR: plating sheets downloaded on a computer without a viewing key carry no sentence that the list may be out of date; the HTML label print has no no-list sentence. | B30a review | to assign |
| CODEX: `raw_send_card_gate` B1 and `v27_routes_gate` C8 and M4 fail on main (the 2026-11-08 Library card counts have moved on); re-pin with a dated note or read the counts from the data. | C10d full suite | done: C12a (CODEX #499; re-pinned with a dated note) |
| EXPO: collapse duplicate Needs rows; "production facts aren't compiling" in kitchen words; keep the panel on the job just edited. | G00 | to assign |
| Mark a count that fell back as an estimate on EXPO and HUB cards. | G00 | to assign |
| HUB: one AM and PM time across panel, van sheet and prints; no "Click to retry" on the stale-age line; say why a card has no Recipe button. | G00 | to assign |
| CODEX: no raw ISO date on the Cook's Card; a weight beside "1 case"; the 390 px "(for 135)" wrap; a note when a draft is restored. | G00 | to assign |
| DOOR: Skip works without a name; one resident total across Review, the confirmation and the sidebar; the "Donuri" menu typo. | G00 | to assign |
| Follow-ups the walkthrough fix plan deferred: EXPO #697 P3-5, #698 P3-4/5/6/8; CODEX #439 per-line skip; HUB #84 P3-6/7/8; CODEX friction items 76, 77, 83. | G00 (friction log) | to assign |
| DOOR gate comment `tests/plate_list_guard_f1a_gate.mjs` line 10 points to CLAUDE.md for open questions now in the archive. | G00 | DOOR, next change |
| EXPO: a skip link to today's cards (73 Tabs to reach one in the walk); job names not cut off at 200% zoom; a refusal message never hidden behind the side panel. | Relief walk | to assign |
| DOOR: the confirm screen's green tick when some changes were not applied; the "none applied" headline when auto-discharges did apply. (B31a's receipt already names what was not applied; this is the polish its reviewer left.) | B31a review | to assign |
| EXPO: the Rex-only view still heads each day with Bloor's fridge numbers. | Relief walk | to assign |
| HUB: the pin star in the day panel's Print menu does nothing visible on a phone (pinned prints are hidden under 700 px); the H10d gate could also run Day Driver with a stubbed print. | H10d review | to assign |
| EXPO: a "Vegan X" or "Halal X" dish could take a "Make it like X" guess naming the general recipe, so a diet line would follow the general dish's steps (nothing on the menu hits it today). | A20a review | to assign |
| CODEX: `rf2b_fail_loud`, `rf5a_menu_names` and `rf5b_batch_targets` seed through the same sessionStorage guard k4 had; none reloads today, so none flakes, but a reload added later would re-seed. | C12a review | to assign |
| DOOR: in the Edit Menu week grid the current week's past days show this week's dates, not the next date that meal is served (as before D10a); a change for their next turn shows as a note. | D10a review | to assign |
| DOOR: a week-grid card's spoken name gives day, date, meal and dish but not its badges (allergens, edited, changed today); Escape does not close an open meal. | D10b review | to assign |
| DOOR: the auto-send off note is revealed by `hidden`, so some screen readers may not announce it (the tile's own state is announced); keep the status element present and change its text instead. | B20a recheck | to assign |
| DOOR: the Settings read line and the no-key notice end "p.m.." (the date format's full stop and the sentence's). | B30b review | to assign |
| One rule for half-done work in every app: CODEX Cook mode keeps its step and ticks across a reload and Leave asks first; EXPO job edits and DOOR's half-entered change survive a close; each says so on return. | Finished-product assessment (both) | to assign |
| DOOR: say why Halal residents eat the standard plate on a halal meal (Review "Regular — this meal is halal"; the sheet's Halal row names them). Review previews every meal today a change affects. After a save, today's and tomorrow's sheets come first and the headline says where the save is. | Finished-product assessment (primary) | to assign |
| DOOR: mark anaphylactic on Registry rows; day and meal tabs on Plating Sheets reachable by keyboard; one "Print today's sheets"; the Add button within reach on a long form; the screen-only "not reached the kitchen" bar not printed. | Finished-product assessment (independent) | to assign |
| One driver sheet: HUB's, with amount, diet mark, serving day, use-by, tick box and a load-temperature line; EXPO's "planning preview" sheet retired or pointed to it ("12u+6u no cooler" reads as 18). | Finished-product assessment (independent) | to assign |
| The key-holder bottleneck: DOOR says when the staff board is not yet updated after a menu change and who can publish; EXPO groups Your changes by person and warns about unpublished changes on this computer. | Finished-product assessment (independent) | to assign |
| EXPO: send cards show their destination in full; passed days collapse; header warnings in words at desktop widths; at 200% zoom it no longer opens on a "use HUB instead" screen. Check the fridge figures (21 to 28 of 22 units on days graded light). | Finished-product assessment (both) | to assign |
| Plain words across apps ("u", "cs", "hotels", the chips, "Menu: Embedded", "Re-derive", "Rex" and "REXDALE"); recipe links named "Recipe: <dish>"; section names as headings. | Finished-product assessment (independent) | to assign |
| One visual family for kitchen stations (CODEX defaults to dark; HUB and DOOR are light). | Finished-product assessment (primary) | to assign |
| HUB's CLAUDE.md still describes portion-aware recipe links and role buttons that the page no longer has. | Finished-product assessment (independent) | HUB, next change |
| HUB: day-popup notes (addDayNote) and swaps lose their words on a failed save as general notes did before H10g; a delete re-inserts at its old place after a conflict; the conflict alert says "make your change again" though the words may now be in the box. Gate ideas: a 409 and a network error keeping the words; Ctrl+Enter. | H10g review | to assign |
| DOOR: the anaphylactic banner (B30c) is not yet run in a browser on a dated swap or special meal; no gate asserts that counts and routing are unchanged; the shared anaphylactic alternative is not checked against a roommate's own allergens (pre-existing). | B30c review | to assign |
| HUB: the Week overview print and Print Menu carry no anaphylactic line (nor does the screen overview); a driver manifest that runs onto a second page has none on that page. | H10f review | to assign |
| EXPO's docs/CI_SELF_HOSTED_RUNNER.md names DOOR as public and lists only the expo and recipe-hub runners; update it, and add DOOR to the CI Switch applet, when DOOR goes private. | DOOR #389 review | with A11a |
| DOOR: the Intake Portal route (direct save, commitIntakeQueue) gets the same "which allergy is anaphylactic" picker as Enter Changes. Until then its intakes keep the every-allergy fallback (safe direction). | B31d review | to assign |
| EXPO: "Check DOOR for menu changes" and "Review DOOR menu" run the same function under two names; and "Menu is up to date" can be read as saying HUB is current, when it speaks only of EXPO's copy of DOOR's menu. One name for the action, and words that say what is current and what is still to publish. | Jason, 2026-12-16 (first finding of the everyday usability pass, README) | to assign |
| DOOR: the Compliance audit workbook carries "Generated [date and time]", following the HOUSE-wide Dates on paper convention; no revision number, and no list check (outside B30b's verification scope). | Decisions 44 (Jason, 2026-12-16) | to assign |
| DOOR: the HTML label print header shows today's date with the meal, not the date the meal is served, and does not lead with the service (the HOUSE Dates on paper convention). | B30b rulings-fold review, 2026-12-16 | to assign |
| HOUSE: one staff-facing time format, 12-hour with explicit am/pm, in DOOR, EXPO, HUB and CODEX (Jason confirmed, 2026-12-16; rulings index). Internal timestamps and machine-readable formats stay as they are. 24-hour came in as review folds on 16 Dec, DOOR B30b (8e92156, `doorPaperTime` `hourCycle: 'h23'`) and HUB H10h (8fcde03, `hubPaperTime`), replacing the browser's en-CA default "02:05 p.m."; no operational requirement depends on it (main session, 2026-12-16). Other 24-hour staff-facing times: DOOR's queue time (`hour12: false`); HUB order and generated times and the build stamp. Change them together, one owner per app, gates re-pinned in the same change. | Jason, 2026-12-16 (for the everyday usability pass; not in the current PRs) | to assign |

## To learn from staff

Ideas we think will help. Real use decides.

| Idea | From | What would settle it |
|---|---|---|
| Task-first wording on the HOUSE page ("What are you here to do?"); the finished-product assessment (primary) found the page names engines, not tasks, for a relief supervisor. | F20 | Relief staff pick the wrong app first. |
| Short help beside the task, without leaving a draft. | R21 | Staff leave a task to look something up. |
| A read-only "today's plates" view for a shift supervisor in DOOR. | G00 (D4) | Supervisors open the editor only to read. |
| "I have X kg of this ingredient" on CODEX's cook view. | G00 (C2) | Cooks scale from what is on hand. |
| A reheat temperature on every HUB reheat card; widened by the finished-product assessment (both): core temperature and use-by on reheat and bag cards, read from CODEX's owner tables. | G00 (H5) | Cooks ask what temperature to reheat to. |

## Larger work

New capability, other sites and links to other systems.

| Idea | From | Owner |
|---|---|---|
| An end-of-shift view of what is still outstanding, for the next person. | INSIGHTS, the governing question | to assign |
| A simple way for staff to pass on a correction and see that it was dealt with. HOUSE #173 is a first step. | INSIGHTS, the governing question | to assign |
| Another site and its own menu. | F31 | `docs/HOUSE_MULTI_SITE_MENUS_PLAN_2026-11-18.md` |
| The CONC account, Entra sign-in and SharePoint data. | F31 | `HOUSE_STATUS_LEDGER.md`, Direction |
