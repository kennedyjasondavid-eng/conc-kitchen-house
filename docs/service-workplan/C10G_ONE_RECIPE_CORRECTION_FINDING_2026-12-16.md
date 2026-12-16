# Finding: a routine recipe correction took twelve steps across four systems (C10g)

**Date:** 2026-12-16. **Raised by:** Jason, on ruling Decisions 42(a) and 43: "From a user's perspective, this is a routine recipe correction. HOUSE should make it possible to maintain a recipe in one place and have the relevant information follow through the system reliably. Preserve deliberate local overrides where appropriate, but make conflicts apparent and straightforward to resolve."

**What a cook or recipe lead wanted.** Beef Stew is made with a butter roux, so it must say milk. That is one fact about one recipe.

## What it took (C10f, 2026-12-15 to 12-16)

1. **The recipe.** Change CODEX's seed (`CONC_Recipe_Data.js`): the allergen, a 1 lb butter row, the roux step, a note. Bump `PRODUCTION_SEED_VERSION`.
2. **The feeds.** Rebuild every feed from the seed (`scripts/regenerate-feeds.mjs`).
3. **Six approval hashes, by hand.** The identity approval block in `index.html`, then rebuild the feeds again.
4. **The seal.** `scripts/reseal.mjs`.
5. **Eleven unrelated gates re-pinned.** One recipe's new row moved frozen fixtures for cost (five gates), the HACCP card fingerprint (three), method drafts (two), a guides line and a release-count scenario. Each was checked to absorb only Beef Stew.
6. **The CONC Library copy.** DOOR shows the shared Library copy, not the feed. That copy had its own yield (160 portions, kept by Jason on Dec 6), so it differed from the recipe in six fields. Each was settled one at a time. The settlement rules then refused to add the butter row without reopening the yield, because ingredients, portions and serving size settle as one block.
7. **A tool change.** To add one row while keeping the yield (Decisions 42(a)), the settlement tool itself was changed, and reviewed twice.
8. **A live write.** A separate script makes the Library save, only on Jason's go.
9. **A Pages rebuild** carries the Library copy to every device.
10. **DOOR's menu.** The Week 4 Wednesday stew was typed by hand ("Beef and Vegetable Stew") and never linked to a recipe, so none of the above reached the plating sheet. DOOR's "Answer the dishes" did not even suggest Beef Stew for those words. Linking it is a menu data publication through DOOR's own publisher, which also rewrites the resident files.
11. **EXPO** republishes for HUB's board to follow.
12. **Five independent reviews and rechecks** along the way, each of which found something real.

End to end, from the ruling to a plating sheet that says DAIRY, took most of two days of an implementation session. A recipe lead could not have done it.

## Why it is hard (what the system makes people carry)

- **A recipe lives in up to three places that can disagree silently.** The seed, the shared Library copy, and a menu slot's own typed ticks. A correction must be made, or settled, in each. Nothing says which one a given plating sheet is reading.
- **An unlinked menu dish never hears about a recipe change.** Its ticks were copied once, by hand, and stay.
- **Deliberate local choices are not separated from incidental drift.** The Library's yield (a kitchen decision) and its missing butter row (an omission) looked the same to the tool, so protecting the first blocked the second.
- **Release machinery sized for big editions applies to small corrections.** Approval hashes, a seal and frozen fixtures across unrelated gates, for one row.

## What "maintained in one place" would mean

- **One owner per fact, per recipe.** Allergens, ingredients and method follow one recipe record. A site's deliberate choices (its yield, its serving size, its own words) are kept as named overrides on that record, not as a second copy.
- **A correction follows through.** Every menu slot, Library copy and printed sheet that shows the recipe takes an allergen addition at once. A removal still travels only with its confirmation (Option C).
- **Conflicts are shown, once, in kitchen words.** "Bloor keeps 160 portions; the update adds 1 lb butter: add the butter and keep 160?" A person answers in the app, never in a settlements file.
- **Unlinked dishes are found.** A typed dish whose words match a recipe is offered for linking, with its allergen effect shown first (C12b, Decisions 24).
- **A small correction takes a small path.** A one-recipe change does not re-pin unrelated gates. Frozen fixtures cover what changed, not the whole library.

## What is already in hand

- **C12b** (Decisions 24): menu-first or recipe-first linking with its effects shown.
- **Quiet Library Q2 and Q3:** the Library copy is the one every device shows, and update differences are settled once.
- **Tonight's tool change:** rows an update only adds now travel without reopening the yield.

This finding is the case for going further. It is recorded as **C10g** on the register, for the refinement pass. It needs a design before any build: no change is made to an established kitchen decision.
