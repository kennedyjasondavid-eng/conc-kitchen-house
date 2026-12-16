# Finding: a routine recipe correction takes twelve steps across four systems (C10g)

**Date:** 2026-12-16. **Class:** design shortcoming. **Raised by:** Jason, ruling Decisions 42(a) and 43 (rulings index, 2026-12-16): "From a user's perspective, this is a routine recipe correction. HOUSE should make it possible to maintain a recipe in one place and have the relevant information follow through the system reliably. Preserve deliberate local overrides where appropriate, but make conflicts apparent and straightforward to resolve. … Avoid reopening established kitchen decisions unnecessarily."

**What a cook or recipe lead wanted.** Beef Stew is made with a butter roux, so it must say milk. That is one fact about one recipe.

## What it takes (C10f, as of 2026-12-16)

1. **The recipe.** Change CODEX's seed (`CONC_Recipe_Data.js`): the allergen, a 1 lb butter row, the roux step and a note. Bump `PRODUCTION_SEED_VERSION`.
2. **The feeds.** Rebuild every feed from the seed (`scripts/regenerate-feeds.mjs`).
3. **Six approval hashes, by hand.** Write them into the identity approval block in `index.html`, then rebuild the feeds again.
4. **The seal.** `scripts/reseal.mjs`.
5. **Unrelated gates re-pinned.** One recipe's new row moved frozen fixtures: cost (five gates), the HACCP card (three), a seed-row count, a guides line and a release-decision scenario; plus the two method-draft review lists that two gates read. Each was checked to absorb only Beef Stew.
6. **The CONC Library copy.** DOOR shows the shared Library copy, not the feed. That copy had its own yield (160 portions and 13 oz, kept by Jason on Dec 6), so it differed from the recipe in six fields, each settled one at a time. The settlement rules then refused to add the butter row without reopening the yield, because ingredients, portions and serving size settle as one block.
7. **A tool change.** The settlement tool itself was changed so one row could be added while the yield was kept (Decisions 42(a); CODEX #500, two reviews). At the time of writing it is not merged.
8. **A live write (still to do).** A separate script makes the Library save, only on Jason's go.
9. **A Pages rebuild (still to do)** carries the Library copy to every device.
10. **DOOR's menu (still to do).** The Week 4 Wednesday stew was typed by hand ("Beef and Vegetable Stew") and never linked to a recipe, so none of the above reaches its plating sheet. DOOR's "Answer the dishes" does not suggest Beef Stew for those words, because it offers only an exact name match. Linking it is a menu publication, which DOOR sends together with its other published files. Jason chose to make the link himself in DOOR.
11. **EXPO (still to do)** republishes so HUB's board follows.
12. **Independent reviews and rechecks along the way.** The first review of each part found something real.

So far this has taken about nine hours of an implementation session, and the plating sheet does not yet say DAIRY. A recipe lead could not have done it.

## Why it is hard (what the system makes people carry)

- **A recipe lives in up to three places that can disagree silently:** the seed, the shared Library copy, and a menu slot's own typed ticks. A correction must be made, or settled, in each, and nothing says which one a given plating sheet is reading.
- **An unlinked menu dish never hears about a recipe change.** Its ticks were copied once, by hand, and stay as they are.
- **The tool cannot tell a deliberate local choice from incidental drift.** The Library's yield (a kitchen decision) and its missing butter row (an omission) looked the same to it, so protecting the first blocked the second.
- **Release machinery sized for big editions applies to small corrections:** approval hashes, a seal, and frozen fixtures across unrelated gates, all for one row.

## Directions for the design to test

Each direction works within the rulings already in force: Save is publish (the CONC Library copy is canon, Jason 2026-10-14), Quiet Library Q2 and Q3, the data edition and identity approvals (RF1b, call 4), and Option C for allergen removals.

- **One recipe, its facts in one place.** Can a site's or the Library's deliberate choices (its yield, its serving size, its own words) be kept and shown as named choices, so that a correction to the recipe's other facts reaches them without a field-by-field settlement?
- **A correction follows through.** Every menu slot, Library copy and printed sheet that shows the recipe takes an allergen addition at once. A removal still travels only with its confirmation (Option C).
- **Conflicts shown once, in kitchen words.** For example: "The CONC Library keeps 160 portions; the update adds 1 lb butter: add the butter and keep 160?" A person answers that in the app, never in a settlements file.
- **Unlinked dishes are found.** A typed dish whose words match a recipe is offered for linking, with its allergen effect shown first (C12b, Decisions 24).
- **A small correction takes a small path.** Within RF1b's approvals, a one-recipe change should not need fixtures re-pinned across the whole library.

## What is already in hand

- **C12b** (Decisions 24): menu-first or recipe-first linking, with its effects shown.
- **Quiet Library Q2 and Q3:** the Library copy is the one every device shows, and update differences are settled once.
- **The CONC Library check change** in CODEX #500 (Decisions 42(a); unmerged at the time of writing): rows an update only adds can travel without reopening the yield.

This finding is recorded as **C10g** on the register, for the refinement pass. It needs a design before any build, and no established kitchen decision changes.
