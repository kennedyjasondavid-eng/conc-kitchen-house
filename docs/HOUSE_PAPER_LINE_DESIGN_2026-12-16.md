# The paper line: one design for B30b, B30d and H10h

**Date:** 2026-12-16. **Status:** design for the overnight slices. The three slices are built and reviewed separately. B30b and B30d are safety outputs and stay unmerged until Jason approves them. The calls at the end wait for Jason; each has a lean, and the slices are built on the leans.

**Rulings:** Decisions 31 (resident-list currency on paper, B30b) and Decisions 10 (revision numbers, B30d and H10h), both 2026-12-16, in `HOUSE_RULINGS_INDEX.md`. The consultant recommended designing the three together because they share a print line.

**Review:** independent design review, 2026-12-16: SHIP WITH FIXES; its twelve findings are folded below (marked *review fold*).

**Facts:** an inventory of DOOR's and HUB's paper outputs was read on DOOR `ae86301` and HUB `main` on 2026-12-16. Line numbers below are from those heads.

## 1. What every sheet says, and where

Every plating sheet page and every driver manifest page carries one **paper line**. Each part has its own word and its own time, so no time can be read as another:

| Part | Words on paper (example) | What it means | Slice |
|---|---|---|---|
| Service | `For Wed Dec 16 dinner (Wk 4 Wed)` | the service these instructions are for | B30b (sheets), H10h (manifest) |
| Revision | `Sheet rev 3 · ref 7f2a9c · first printed here Dec 15 14:05` | the instructions' revision on this computer; the ref is the same wherever the instructions are the same | B30d, H10h |
| List check | `List matches the kitchen copy · checked Dec 16 14:02` | the resident list used agrees with the kitchen copy, and nothing waits to send | B30b |
| Print time | `Printed Dec 16 14:06` (or `Downloaded …`) | when this copy was made | B30b (sheets), H10h (manifest) |

Three rules hold for all four parts:
- **Words, not colour.** A failure reads in capitals and words, so a black-and-white printer keeps it: `LIST NOT CONFIRMED: <reason>. Last confirmed match: <time, or "none on this computer">. Confirm rooms with the shift lead before serving.` (*review fold 11*: not "check against the kitchen list", which is the list that could not be read; the station pack names the approved fallback, O10.)
- **Every date is written out.** Today's date alone never stands as a list date. Existing file names and titles that carry today's date keep it, and each part above names what its own time is.
- **No midnight expiry.** A confirmation keeps its date and time; it does not lapse at midnight (Decisions 31: advance labelling is normal).

## 2. The list check (B30b)

**When:** before each print or download made from the Print Sheet button, a workbook download, Download All or a special file. These are click handlers that can wait for a read.

Ctrl+P cannot wait: `beforeprint` is synchronous (DOOR 37175). A Ctrl+P print carries the last confirmation, with its time and the words `not checked at print: use Print Sheet to check first` (call P4).

**How the check decides "matches"** (*review folds 1, 2, 10*):
1. Read the kitchen list fresh through the one reader, `doorReadKitchenFile('door_state.json')`, and keep how it was read (`via`: key or raw).
2. Compare a **plating projection** of both copies: only the fields that drive a sheet (room, section, tags, anaphylactic status and the anaphylactic list, restrictions, and the notes a sheet prints), with records sorted by room and keys sorted (`houseFlowCanonical`, called, never edited). Bookkeeping such as `lastImported`, `_history` and migration fields is left out, because it changes locally every morning and is never sent by itself. `doorPublishAcknowledge`'s whole-record comparison is not reused: it compares this computer before and after a send, not this computer with the kitchen.
3. Look for anything waiting to send: the outbox (`concPublishOutbox`), a send in flight (`_doorSendsActive` / `_doorPublishInFlight`), Enter Changes not yet generated (`concIntakeQueue`), and allergen and routing rules not yet sent (`doorRulesUnsent()`).
4. **Matches** only when the projections are equal, nothing waits and the read came through the key. A keyless (raw) read can be a stale public copy, so it never claims a match: it prints `LIST NOT CONFIRMED: this computer reads the public copy, which can lag`. `registryModifiedAt` is shown, never used as proof: it is a device clock.

**What it records:** a new key, `concKitchenListConfirmed`, holding `{at, via, residents, anaph}`. It is written only on a real match, so "last confirmed match" never reuses `concKitchenListReadAt`. That key records any successful read, including an empty kitchen list that kept local residents (inventory hazard 7).

**Taking the kitchen list** (*review fold 2*): a dedicated function adopts the copy the check already read; it does not call `pullStateFromGitHub`, which reads again, can skip its freshness guard and starts other reads. It refuses, and says so, when a send is in flight, when anything waits to send, or when this computer's `registryModifiedAt` is newer than the kitchen's. It reports whether the list was taken. After taking it the sheet is rebuilt and left on screen; the operator prints again, and the check runs again (a gate shows that taking the list and checking again gives a match).

**What each outcome does:**

| Outcome | Before printing | On paper |
|---|---|---|
| Matches, nothing waiting | prints | `List matches the kitchen copy · checked <time>` |
| The kitchen copy differs, nothing waiting here | asks: **Take the kitchen list and review** (as above) or **Print this unconfirmed copy** | after a review and a second check: matches. Printed anyway: `LIST NOT CONFIRMED: the kitchen list has changed …` |
| Changes on this computer wait to send, or a send is in flight | never overwrites them; asks: **Send first** or **Print this unconfirmed copy**. After a send the sheet is rebuilt and checked again, never printed straight away (*review fold 4*: a send can adopt a newer kitchen list) | `LIST NOT CONFIRMED: changes on this computer have not reached the kitchen …` |
| The read failed (offline, error), or there is no key | asks: **Print this unconfirmed copy** or Cancel | `LIST NOT CONFIRMED: couldn't read the kitchen list (<reason>) …`, or the public-copy words above |
| No list in the kitchen | asks as above | `LIST NOT CONFIRMED: there is no resident list in the kitchen yet …` |
| The kitchen list is checked and has no residents | asks as above | `LIST NOT CONFIRMED: the kitchen list has no residents …` (verified empty, kept apart from missing) |

**One print, one header** (*review fold 4*): Print Sheet calls `window.print()`, which fires `beforeprint`, which renders the header again. The checked path sets a one-print token that the `beforeprint` render reads, so a checked print keeps its checked words; only a print that did not come through the check (Ctrl+P) gets the Ctrl+P words.

Every ask goes through `doorAsk`. Printing an unconfirmed copy is always possible, because paper must never be blocked (Decisions 18). The words on the copy carry the fallback: confirm rooms with the shift lead before serving (call P3).

## 3. The revision (B30d, H10h)

**What makes a revision:** a fingerprint of the instructions on the sheet, taken with `houseKeptCopyFingerprint`. It is synchronous and FNV-1a; the pinned row-11 `houseFlowDigest` is not used, because it is async and needs `crypto.subtle`, which `file://` may lack.
- **DOOR, per service** (`week|day|period`), *review fold 3*: a projection of exactly what the sheet prints, its row model (the rows `buildDaySheet` writes: the banners, meal and dated meal lines, plate items, CONTAINS, totals, each section's rows with room, counts and the alternative meal `getAltMeal` gives from `pd.ctx`, and the notes). Not `pd` itself: `pd.ctx` holds the alternatives (so dropping it would hide a changed alternative), and `pd.sections` holds whole resident records with `lastImported` and `_history` (so including them would advance the revision after every daily import). Gates: a changed alternative dish advances the revision; a `lastImported`-only change does not.
- **HUB, per manifest day** (`dateNum`), *review fold 7*: what the manifest renders: `visibleScheduleItems` of the runs (item, qty, route, site, van load, serves, staff note, needs-plan, served-with, the advance-send note, the run label), the moves beyond the runs, and that day's anaphylactic conflicts. The projected display date is left out, so rolling the calendar is not a change.

**The number:**
- A per-computer counter per service: DOOR `concSheetRevisions`, HUB `hub_manifest_revisions`, both written through the app's quota-safe writer.
- An identical reprint keeps the number. A different fingerprint advances it. The counter advances only when a copy is printed or downloaded, never on a screen render (*review fold 8*), so the time it records is when these instructions were first printed on this computer, and the words say exactly that: `first printed here <time>`.
- The DOOR store holds at most 84 services (4 weeks × 7 days × 3 meals) and HUB's at most 28 days, so neither grows.

**The ref:** six characters of the fingerprint (*review fold 9*: four is 16 bits, and a chance match would show two different sheets as the same; six keeps a collision unlikely across a menu cycle). Numbers can differ between computers, and are lost when a browser's storage is cleared. The ref is the same on every computer for the same instructions, so two sheets can be compared at the pass (call P1).

**Distinct from the list check and the print time:** the revision changes only when the instructions change. Re-checking the list or printing again does neither.

## 4. Where the line goes, output by output

| Output (DOOR unless named) | Where the line goes | Pages |
|---|---|---|
| Plating screen print, Print Sheet and Ctrl+P (`renderPlatingPreview`, `#ps-print-header`) | the header, plus a repeating table head (`thead`) carrying the line (*review fold 6*: a `position: fixed` footer reserves no space and can print over room rows) | every page |
| Lunch, dinner and breakfast workbooks (`buildDaySheet`) | a row under the title rows, plus an OOXML `<headerFooter>` injected into **every** sheet (*review fold 5*: today's injection patches only the first), placed after `pageSetup`, XML-escaped with `&` doubled, each section within 255 characters (the long failure sentence goes in the row; the footer carries a short form), margins widened so it prints, and the injection asserted, never a quiet regex miss. The plating downloads move from `XLSX.writeFile` to the async blob path | row: page 1; footer: every printed page |
| Download All (the zip) | each workbook as above; each tab is one service with its own revision | every page |
| Special files (restriction, diabetic, anaphylactic) | the list-check and print-time parts (no meal, so no service or revision) | row and footer |
| Labels workbook | the list-check and print-time parts in its injected footer | every page |
| HTML label print (Avery 5160) | the list-check and print-time parts in the top margin; a label carries no extra text (call P5) | every page |
| Compliance print | the list-check and print-time parts in its repeating `thead` (*review fold 9*: it prints residents' restrictions, and Decisions 31 says every output; call P6) | every page |
| HUB driver manifest, one day (`doPrMode('driver')`, with its continuation page) | the header and the continuation header: service, revision and print time | every page |
| HUB driver manifest, whole week (`doPrWeekDriver`) | each day paginated the way `doPrMode` does, with a continuation header carrying that day's line (*review fold 6*: one running footer cannot carry each day's revision) | every page |
| HUB driver workbooks (`generateDriverXlsx`, the DRIVER SCHEDULE tab of the combined workbook) | a row per day, plus an injected footer (*review fold 7*) | every page |

New HUB text is escaped with `_frzEsc`. `tests/home_site_slice.mjs:78` pins the manifest sub-line, so the paper line goes on a line of its own.

## 5. Slices

1. **B30b (DOOR, safety output):** the list check, `concKitchenListConfirmed`, the asks, and the service, list-check and print-time parts on every DOOR output above. The revision part comes in B30d. Gates written red on main: the outcomes in §2 on invented residents, Ctrl+P, every output including a multi-day workbook (Decisions 31), and monochrome words.
2. **B30d (DOOR, safety output):** the revision on every plating sheet output; identical reprints keep it; a changed count or line advances it.
3. **H10h (HUB):** the revision, service and print time on every manifest page and driver workbook. HUB has no list check of its own; the manifest's anaphylactic conflicts come from DOOR's list through EXPO, and whether the manifest should say how current they are is call P7.

B30d builds on B30b's line, so it waits for B30b's merge or is built on its branch. H10h does not depend on either.

## 6. Calls for Jason (each with a lean; the slices are built on the leans)

- **P1. Per-computer revision numbers.** A counter cannot agree between computers without a shared store. *Lean:* a per-computer number plus a six-character ref that is the same everywhere for the same instructions; a shared revision waits for the station pack.
- **P2. What "preparation time" means** in Decisions 31. *Lean:* when this copy was printed or downloaded (`Printed …` / `Downloaded …`). DOOR knows no cooking time; the service it is for is printed separately.
- **P3. An unconfirmed copy.** *Lean:* it can always be printed after one ask, and it says on paper, in words, that it is unconfirmed and to confirm rooms with the shift lead before serving. Which list counts as the approved fallback is the station pack's to name (O10). A computer without a key never claims a match.
- **P4. Ctrl+P.** *Lean:* it prints the last confirmation with its time and `not checked at print: use Print Sheet to check first`. No change to the keyboard.
- **P5. HTML label sheets.** *Lean:* the list check and print time go in the top margin of each label page, not on the labels.
- **P6. The compliance print** (Compliance Review): not a plating sheet, but it prints residents' restrictions. *Lean:* it carries the list-check and print-time parts (no revision); built in B30b.
- **P7. The manifest's anaphylactic conflicts.** HUB prints the day's conflicts (H10f), which come from DOOR's list through EXPO. *Lean:* H10h prints when the schedule was built (`_generated`) beside them, not a list check; a true list check on HUB waits for the station pack.

## 7. Build notes (from the recheck, 2026-12-16)

- **The compliance print opens a window.** A wait before `window.open` loses the click's permission and the popup blocker can stop it: open the window from the click, then fill it after the check. A browser gate shows the window still opens.
- **The repeating head wraps the whole sheet.** A `thead` repeats only while its own table runs on, so the line sits in the head of one outer table around the whole plating sheet, and the browser gate prints a sheet long enough for two pages.
- **Taking the kitchen list repeats what a pull does after it takes one:** `dedupeRegistryList`, `doorMigrateRegistryDocs`, rebuilding `REGISTRY_MAP`, `saveRegistryState`, `setRegistryProvenance` and the last-import fields.
- **Workbook margins:** the workbook gate checks that widening a margin for the footer does not push a one-page tab onto two pages.
- **For Jason at P3:** with the lean, a station without a key always prints LIST NOT CONFIRMED.
