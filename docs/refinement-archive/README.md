# HOUSE refinement archive

How HOUSE has changed for the people who use it: the supervisor, cook, driver and planner. Each edition is a dated retrospective written at a natural stopping point in the refinement work. It explains, in kitchen words and with before-and-after screenshots, what people ran into before, what happens now, why it helps and where to see it.

An edition is a record of its period. Once written it is not rewritten as HOUSE moves on: a later change gets its own edition. Progress, decisions and ideas are kept elsewhere, each in one place: the [service workplan register](../service-workplan/Register.csv), the [Decisions list](../service-workplan/Decisions.md) and [Improvements](../service-workplan/Improvements.md). This archive adds no tracking and no approval step.

Each edition has a Markdown file, which is the source, and a PDF made from it for reading away from GitHub. Screenshots are taken on isolated copies of the apps with invented data, never real residents.

## Editions

| Date | Read | What it covers | DOOR | EXPO | HUB | CODEX | Total |
|---|---|---|---|---|---|---|---|
| 2026-12-15 | [Markdown](2026-12-15/SUMMARY.md) · [PDF](2026-12-15/SUMMARY.pdf) | The first refinement batch: intake work kept across a reload, the anaphylactic allergy named, plating sheets that can't hide a missing list, van sends filed under their service, and the menu shelf showing dishes without a recipe. | 9 | 2 | 5 | 3 | 19 |
| 2026-12-15 (2) | [Markdown](2026-12-15-2/SUMMARY.md) · [PDF](2026-12-15-2/SUMMARY.pdf) | The second batch and the first finished-product assessment: the anaphylactic banner names only the rooms held, the warning goes on HUB's paper, DOOR's auto-send tile tells the truth, a failed HUB note keeps its words. | 2 | 0 | 2 | 0 | 4 |
| 2026-12-16 | [Markdown](2026-12-16/SUMMARY.md) · [PDF](2026-12-16/SUMMARY.pdf) | Overnight and the morning after: Beef Stew declares the milk in its butter roux, and DOOR remembers auto-send off. Also the paper design for the next slices and the one-recipe correction finding. | 1 | 0 | 0 | 1 | 2 |
| 2026-12-16 (2) | [Markdown](2026-12-16-2/SUMMARY.md) · [PDF](2026-12-16-2/SUMMARY.pdf) | The rest of that day: plating prints check the kitchen list first, the sheet keeps confirmed allergens apart from a CHECK BEFORE SERVING box, rows say what to do at the pass, HUB's vegan and halal lines point to the plating sheet, and EXPO's Publish says whether DOOR was checked. Also Decision 52, Treatment C, Jason's standing directions and the Christmas dinner case study. | 3 | 2 | 2 | 2 | 9 |
| 2026-12-16 (3) | [Markdown](2026-12-16-3/SUMMARY.md) · [PDF](2026-12-16-3/SUMMARY.pdf) | The evening's halal-plate work from the Christmas case: a cleared halal dish stays cleared and the halal words follow the dishes; a certified main's halal plate gets its own sides, seating only residents it suits; reading the output as the person who acts on it; EXPO's invented halal dishes retired (DOOR: one merged, one awaiting approval). | 2 | 2 | 0 | 0 | 4 |
| 2026-12-17 | [Markdown](2026-12-17/SUMMARY.md) · [PDF](2026-12-17/SUMMARY.pdf) | Closing DOOR's halal-plate slice 2c: a resident the halal plate does not suit is told, in a red row, what to hold back and that the supervisor decides; warnings counted across a day; four plate-composition symptoms and a pork-on-the-halal-plate case kept together for the design assessment; EXPO's pork mismatch held and corrected in draft. | 1 | 0 | 0 | 0 | 1 |
| 2026-12-17 (2) | [Markdown](2026-12-17-2/SUMMARY.md) · [PDF](2026-12-17-2/SUMMARY.pdf) | A meal for one date and food nobody has checked: EXPO no longer turns stale words into a production chain (#745, F3); DOOR's Serve a different meal starts from nothing, a saved dated meal opens as itself, inherited allergen ticks come off, and anaphylactic residents and roommates get an UNRESOLVED row on unchecked food (#398). | 4 | 1 | 0 | 0 | 5 |
| 2026-12-19 | [Markdown](2026-12-19/SUMMARY.md) · [PDF](2026-12-19/SUMMARY.pdf) | O24: an anaphylactic resident whose own plate records their allergen is held off it with a red stop, and a truthful answer now strengthens the stop instead of weakening it (DOOR #399). | 1 | 0 | 0 | 0 | 1 |

## Historical design reference

[December 14, 2026 · Before and after](2026-12-14-gallery/README.md) collects 24 studies of everyday work and 12 of recovery when something goes wrong. These proposals are separate from the editions documenting shipped changes. Review the current workflow first, then consult the gallery for ideas.

## Adding an edition

At a natural stopping point (a batch of refinements finished, or a session handing over), the main session writes a new edition. It is a retrospective of that period, not a report for every slice.

1. Make a folder named for the date, `YYYY-MM-DD/` (a second edition that day: `YYYY-MM-DD-2/`), holding `SUMMARY.md`, `SUMMARY.pdf` and `images/`.
2. Lead with the three to five changes most worth seeing. Then group every change by app. For each, say what happened before, what happens now, why it helps and where to see it, with its workplan ID and pull request. Mark each one: worth seeing, needed Jason's judgement, or handled. End with what was still open at the time, dated.
3. Take screenshots on isolated copies with invented data. Check each picture and its text before committing: no resident, room, staff name, contact, credential or private record. Give each image a caption and alternative text.
4. Make the PDF from the Markdown with `node docs/refinement-archive/make_pdf.cjs YYYY-MM-DD`. It needs Pandoc, and Playwright with its Chromium where Node can find it: install Playwright outside this repository and point `NODE_PATH` at its `node_modules` (this repository has no package.json). It writes portrait US Letter with the images embedded. Look at the pages before committing.
5. Add a row to the table above, newest last.
