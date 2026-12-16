# The paper line: one design for B30b, B30d and H10h

**Date:** 2026-12-16. **Status:** design for the overnight slices. The three slices are built and reviewed separately. B30b and B30d are safety outputs and stay unmerged until Jason approves them. The calls at the end wait for Jason; each has a lean, and the slices are built on the leans.

**Rulings:** Decisions 31 (resident-list currency on paper, B30b) and Decisions 10 (revision numbers, B30d and H10h), both 2026-12-16, in `HOUSE_RULINGS_INDEX.md`. The consultant recommended designing the three together because they share a print line.

**Facts:** an inventory of DOOR's and HUB's paper outputs was read on DOOR `ae86301` and HUB `main` on 2026-12-16. Line numbers below are from those heads.

## 1. What every sheet says, and where

Every plating sheet page and every driver manifest page carries one **paper line**. Each part has its own word and its own time, so no time can be read as another:

| Part | Words on paper (example) | What it means | Slice |
|---|---|---|---|
| Service | `For Wed Dec 16 dinner (Wk 4 Wed)` | the service these instructions are for | B30b (sheets), H10h (manifest) |
| Revision | `Sheet rev 3 · ref 7f2a · changed Dec 15 14:05` | the instructions' revision on this computer; the ref is the same wherever the instructions are the same | B30d, H10h |
| List check | `List matches the kitchen copy · checked Dec 16 14:02` | the resident list used agrees with the kitchen copy, and nothing waits to send | B30b |
| Print time | `Printed Dec 16 14:06` (or `Downloaded …`) | when this copy was made | B30b (sheets), H10h (manifest) |

Three rules hold for all four parts:
- **Words, not colour.** A failure reads in capitals and words, so a black-and-white printer keeps it: `LIST NOT CONFIRMED: <reason>. Last confirmed match: <time, or "none on this computer">. Check rooms against the kitchen list before serving.`
- **Every date is written out.** Today's date alone never stands as a list date. Existing file names and titles that carry today's date keep it, and each part above names what its own time is.
- **No midnight expiry.** A confirmation keeps its date and time; it does not lapse at midnight (Decisions 31: advance labelling is normal).

## 2. The list check (B30b)

**When:** before each print or download made from the Print Sheet button, a workbook download, Download All or a special file. These are click handlers that can wait for a read.

Ctrl+P cannot wait: `beforeprint` is synchronous (DOOR 37175). A Ctrl+P print carries the last confirmation, with its time and the words `not checked at print: use Print Sheet to check first` (call P4).

**How the check decides "matches":**
1. Read the kitchen list fresh through the one reader, `doorReadKitchenFile('door_state.json')`.
2. Compare the kitchen copy's `{residents, anaphRooms}` with this computer's list, the same canonical comparison `doorPublishAcknowledge` already uses.
3. Look for anything waiting to send: the outbox (`concPublishOutbox`), Enter Changes not yet generated (`concIntakeQueue`), and allergen and routing rules not yet sent (`doorRulesUnsent()`).
4. **Matches** only when the copies are equal and nothing waits. `registryModifiedAt` is shown, never used as proof: it is a device clock.

**What it records:** a new key, `concKitchenListConfirmed`, holding `{at, residents, anaph}`. It is written only on a real match, so "last confirmed match" never reuses `concKitchenListReadAt`. That key records any successful read, including an empty kitchen list that kept local residents (inventory hazard 7).

**What each outcome does:**

| Outcome | Before printing | On paper |
|---|---|---|
| Matches, nothing waiting | prints | `List matches the kitchen copy · checked <time>` |
| The kitchen copy differs, nothing waiting here | asks: **Get the kitchen list and review** (adopts it through `pullStateFromGitHub`, rebuilds the sheet and leaves it on screen to look over before printing again) or **Print this unconfirmed copy** | after a review: matches. Printed anyway: `LIST NOT CONFIRMED: the kitchen list has changed …` |
| Changes on this computer wait to send | never overwrites them; asks: **Send first** (the manual send) or **Print this unconfirmed copy** | `LIST NOT CONFIRMED: changes on this computer have not reached the kitchen …` |
| The read failed (offline, no key, error) | asks: **Print this unconfirmed copy** or Cancel | `LIST NOT CONFIRMED: couldn't read the kitchen list (<reason>) …` |
| No list in the kitchen | asks as above | `LIST NOT CONFIRMED: there is no resident list in the kitchen yet …` |
| The kitchen list is checked and has no residents | asks as above | `LIST NOT CONFIRMED: the kitchen list has no residents …` (verified empty, kept apart from missing) |

Every ask goes through `doorAsk`. Printing an unconfirmed copy is always possible, because paper must never be blocked (Decisions 18). The words on the copy carry the fallback: check rooms against the kitchen list before serving (call P3).

## 3. The revision (B30d, H10h)

**What makes a revision:** a fingerprint of the instructions on the sheet, taken with `houseKeptCopyFingerprint`. It is synchronous and FNV-1a; the pinned row-11 `houseFlowDigest` is not used, because it is async and needs `crypto.subtle`, which `file://` may lack.
- **DOOR, per service** (`week|day|period`): a canonical projection of `computePlatingData`'s result. Sets become sorted arrays and `ctx` is dropped. The dated meal is part of it, because it is part of the instructions. Counts, sections, rooms, allergen lines, plate items and notes all count.
- **HUB, per manifest day** (`dateNum`): the send-am and send-pm items (item, qty, route, site, van load, serves, staff note, needs-plan), the moves beyond the runs, and that day's anaphylactic conflicts. The projected display date is left out, so rolling the calendar is not a change.

**The number:**
- A per-computer counter per service: DOOR `concSheetRevisions`, HUB `hub_manifest_revisions`, both written through the app's quota-safe writer.
- An identical reprint keeps the number. A different fingerprint advances it and records when (`changed <time>`).
- The DOOR store holds at most 84 services (4 weeks × 7 days × 3 meals) and HUB's at most 28 days, so neither grows.

**The ref:** the first four characters of the fingerprint. Numbers can differ between computers, and are lost when a browser's storage is cleared. The ref is the same on every computer for the same instructions, so two sheets can be compared at the pass (call P1).

**Distinct from the list check and the print time:** the revision changes only when the instructions change. Re-checking the list or printing again does neither.

## 4. Where the line goes, output by output

| Output (DOOR unless named) | Where the line goes | Pages |
|---|---|---|
| Plating screen print, Print Sheet and Ctrl+P (`renderPlatingPreview`, `#ps-print-header`) | the header, plus a running footer (`position: fixed` under `@media print`) | every page |
| Lunch, dinner and breakfast workbooks (`buildDaySheet`) | a row under the title rows, plus an OOXML `<headerFooter>` injected per sheet, the way `buildLabelsXlsxBlob` already injects print settings | row: page 1; footer: every printed page |
| Download All (the zip) | each workbook as above; each tab is one service with its own revision | every page |
| Special files (restriction, diabetic, anaphylactic) | the list-check and print-time parts (no meal, so no service or revision) | row and footer |
| Labels workbook | the list-check and print-time parts in its injected footer | every page |
| HTML label print (Avery 5160) | the list-check and print-time parts in the top margin; a label carries no extra text (call P5) | every page |
| Compliance print | out of scope: not plating, and it has its own dated header | none |
| HUB driver manifest, one day (`doPrMode('driver')`, with its continuation page) | the header and the continuation header: service, revision and print time | every page |
| HUB driver manifest, whole week (`doPrWeekDriver`) | each day's header, plus a running footer for overflow | every page |

New HUB text is escaped with `_frzEsc`. `tests/home_site_slice.mjs:78` pins the manifest sub-line, so the paper line goes on a line of its own.

## 5. Slices

1. **B30b (DOOR, safety output):** the list check, `concKitchenListConfirmed`, the asks, and the service, list-check and print-time parts on every DOOR output above. The revision part comes in B30d. Gates written red on main: the outcomes in §2 on invented residents, Ctrl+P, every output including a multi-day workbook (Decisions 31), and monochrome words.
2. **B30d (DOOR, safety output):** the revision on every plating sheet output; identical reprints keep it; a changed count or line advances it.
3. **H10h (HUB):** the revision, service and print time on every manifest page. HUB has no list check (it does not read residents), and the manifest shows none.

B30d builds on B30b's line, so it waits for B30b's merge or is built on its branch. H10h does not depend on either.

## 6. Calls for Jason (each with a lean; the slices are built on the leans)

- **P1. Per-computer revision numbers.** A counter cannot agree between computers without a shared store. *Lean:* a per-computer number plus a four-character ref that is the same everywhere for the same instructions; a shared revision waits for the station pack.
- **P2. What "preparation time" means** in Decisions 31. *Lean:* when this copy was printed or downloaded (`Printed …` / `Downloaded …`). DOOR knows no cooking time; the service it is for is printed separately.
- **P3. An unconfirmed copy.** *Lean:* it can always be printed after one ask, and it says on paper, in words, that it is unconfirmed and to check rooms against the kitchen list before serving. Which list counts as the approved fallback is the station pack's to name (O10).
- **P4. Ctrl+P.** *Lean:* it prints the last confirmation with its time and `not checked at print: use Print Sheet to check first`. No change to the keyboard.
- **P5. HTML label sheets.** *Lean:* the list check and print time go in the top margin of each label page, not on the labels.
