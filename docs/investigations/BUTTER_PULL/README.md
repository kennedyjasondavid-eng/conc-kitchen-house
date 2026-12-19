# Butter Chicken and Butter Chickpeas: findings and a prepared correction (2026-12-19)

**Raised by:** Jason, 2026-12-19, from a read-only D74 investigation: "Please investigate and prepare a correction independently of the broader D74 architectural work … No live Library writes, publication, deployment or merge without my approval."
**Read at:** CODEX `main` `436cbeb`, CODEX `shared-library` `638c469`, DOOR `main` `5078ee8`. Every run used scratch copies, a blocked network and invented residents (rooms R901–R909). Nothing was written to the CONC Library, DOOR or any app.
**Kept separate from D74:** no change here alters how a recipe, a preparation or a dish is identified. The correction fixes two records' words and one allergen, inside the rules already in force (Save is publish, Option C, Quiet Library Q3).

## 1. What is wrong, and why

| # | Discrepancy | Cause | Kind |
|---|---|---|---|
| 1 | Butter Chickpeas carries **Milk (Dairy)** and `veganFriendly: false` in the CONC Library; the static DOOR feed says no Milk, vegan-friendly | **Stale data, from a reader defect since fixed.** Milk entered on 2026-11-18 16:30 (shared-library `f7f2626`), when the pull's new row "Butter Chicken base (see recipe)" was read by its words: "Butter" read as Milk. CODEX #380 and #382 fixed the readers the same day. Under Option C a saved allergen stays until a person confirms its removal. The plan for #382 (§6) said "After merge: Jason opens Library check → Allergens to check, and answers Butter Chickpeas' Milk with It's gone." That step never happened. DOOR's rule doc (C4, 2026-11-19) deliberately left the Milk off the menu's saved ticks, "which waits on its CODEX 'It's gone'". | Data (an obsolete saved answer) |
| 2 | The pull amount: Butter Chicken step 9 says 7½ lbs, Butter Chickpeas step 3 says 7½ lbs, its ingredient row says **9 lbs** | The row was changed 7.5 → 9 on 2026-11-19 15:50 (`f167f71`, by JK). Neither method was changed with it. | Data, **needs Jason** |
| 3 | Butter Chickpeas says "through its step 7" and "(its step 8)"; the pull is Butter Chicken's **step 9**. Butter Chicken's own note says "at step 8" | The references were right on 2026-11-18 (the pull was step 8). On 2026-11-19 15:46 (`cb8cb38`) a "Blend to a smooth consistency" step was added to Butter Chicken. That moved the pull to step 9, and the child's references and the parent's note did not follow. | Data |
| 4 | The row says "Chickpeas, drained but not rinsed."; step 2 says "Drain and rinse the Chickpeas." | The row was changed on 2026-11-19 15:49 (`aecb4a3`, JK); the step was not. | Data, **needs Jason** |
| 5 | Even with Milk removed, the pull would read vegan-friendly **unknown**, not yes | The words "but not rinsed." make CODEX's preparation reader (`_cxPreparationFacts`) treat the chickpeas as an unknown food ("CODEX doesn't know what it is"). This fails safe: unknown, never yes. No other row in the Library or the seed has this wording. | App limitation; the data wording avoids it |

The Milk is **not** shown to be safe to remove by the software alone. The evidence that it is false: no ingredient row of either recipe, in any shared version since 2026-11-12, names dairy. Butter Chicken has never listed Milk. Curry House Mix lists no Milk. The record's own `sourceAllergens` has no Milk. The current one reader finds no Milk. What the software cannot know is kitchen practice, for example butter or cream added at the stove. That is question Q1.

## 2. What each place shows today

**CODEX (the app, current main):**
- The one allergen reader reads Butter Chickpeas as Beans, Nightshades and Tree Nuts. It takes the base row through to Butter Chicken and reads no Milk.
- Library check → Allergens to check lists **Butter Chickpeas: Milk**: "A row names it by its words, but the recipe that row links to does not list it." It offers **It's gone**, because the built-in (seed) recipe does not list Milk.
- The DOOR block it publishes says `veganFriendly: false`, because a saved animal family wins.

**DOOR, the meal as published (Wk1 SAT lunch; Butter Chickpeas linked, Butter Chicken typed):**
- **Vegan plate:** prints `CONTAINS: NIGHTSHADES, TREE NUTS, BEANS, MILK, COCONUT, WHEAT`. The plate adds the linked recipe's current Library list to the slot's saved ticks, adding only.
- **Effect today:** 2 vegan residents with No Dairy get a "No dairy" row note. No vegan resident is anaphylactic to dairy, so no routing changes. With an invented one (R904), DOOR holds them off the vegan plate with the O24 red stop. That is fail-safe.
- **Plain vegan residents:** get no warning at all, even though the recipe says not vegan-friendly. DOOR's plating does not read `veganFriendly`.
- **A new link today:** the vegan box refuses Butter Chickpeas ("lists Milk"). The existing link stays, and the editor shows only "CODEX lists Dairy, not ticked here — Add them".
- **If the Library is unreachable on that computer and no copy is kept:** DOOR reads the static feed, the vegan plate has no MILK, and the invented R904 is seated on it. These are two answers for one meal (C10g's "three places").

**DOOR, the regular plate:**
- **Butter Chicken is typed, not linked,** so it carries none of the Library's lentils. The plate prints BEANS today only because Garlic Green Beans is ticked Beans. With another side the lentils would not show.
- **Linking the main** to the Butter Chicken recipe in Edit Menu adds Beans. DOOR already suggests that link.
- **This is C10g's "an unlinked menu dish never hears about a recipe change"** and C12b's linking. It is a menu publication, so it needs Jason's go.

## 3. Can saved records keep an obsolete answer after a reader is corrected? Yes, in five places

1. **The CONC Library record.** A saved allergen stays until "It's gone" (or a scripted correction) stamps its removal. This is by design (Option C), and it is the case here.
2. **Every device's copy.** It drops Milk only when the shared record carries the stamp. Checked: an older device copy updated from the proposed record drops Milk; the same record without the stamp leaves Milk on the device.
3. **A device with its own unsent edit of the recipe** keeps its version (Quiet Library Q4) until that edit is sent or settled.
4. **DOOR's menu slot ticks only ever gain ticks.** If anyone presses "Add them" on the Butter Chickpeas slot before the correction, DAIRY stays on that slot after it. Nothing prompts anyone to untick it. This is DOOR's rule 4 (refresh adds only). Today the slot has no Dairy tick, so the correction lands cleanly.
5. **The DOOR block in the Library file** is worked out when a record is saved. A later reader fix reaches DOOR only at the record's next Save. CODEX marks this (`_cxSharedDoorBehind`), and a Save sends it. A census found 14 records whose stored block differs from today's projection, mostly `veganFriendly` added since (`output/census.json`). None involves a removed allergen.

## 4. The prepared correction (dry run, not applied)

These are data only: two CONC Library records. There is **no app change**, no seed change and no data edition. The seed's settlements for both recipes already say the Library value stays (Q3, 2026-12-06).

**Butter Chickpeas:**
- Milk comes off with its Option C stamp (`allergenRemovalsConfirmed: Milk`). The DOOR block names it (`removedAllergens: ["Milk"]`) and reads vegan-friendly **true**.
- The pull row's amount follows Q2.
- The chickpea row follows Q3. Its wording is chosen so CODEX knows the food: "Chickpeas, drained and rinsed" or "Chickpeas, drained".
- Steps 1 and 3 name the step instead of numbering it: "up to its FOR VEGAN step" and "(its FOR VEGAN step)". A later step added to Butter Chicken cannot strand them.
- Step 2 follows Q3.
- Step 4's yield line follows Q2.
- Two temperatures in step 3 and the notes are written °F first (Jason, 2026-11-19, ruling 12; Butter Chicken was corrected the same way on 2026-11-29).

**Butter Chicken:**
- The note says "pulled from this pot at the FOR VEGAN step" instead of "step 8".
- Step 9 changes only if the answer to Q2 is 9 lbs.

**Unchanged:** every other record (checked byte-identical), and both records' portions, production, kitchen note and other allergens.

**How it was built:** `scripts/build_correction.mjs` runs the real CODEX app with its own writers (`_cxSharedLocalRecordFromShared`, then `_cxSharedLibraryRecordFromEntry`). It then keeps the live record and replaces only the corrected fields and what derives from them (door block, fingerprint, savedAt, publishedBy, the stamp), as the edition script's `owedRecord` does. `savedAt` moves forward, as in the 2026-11-29 correction (`0f69785`).

**All four answer combinations pass the same checks** (`output/proposed_<pull>_<rinse>/checks.json`, where `75` is 7½):
- vegan-friendly yes;
- the DOOR block has no Milk and `removedAllergens: ["Milk"]`;
- Allergens to check is empty;
- the pull amount is the same in the row, the child's step and the parent's step;
- no numbered step reference remains;
- no °C-first temperature remains;
- other records identical.

**Device check:** `scripts/device_check.mjs` installs the live Library on a fresh device, then the proposal. The device takes both records, Milk goes, and the pull reads vegan-friendly.

**What it changes in DOOR:**
- the vegan plate drops MILK;
- the 2 vegan No Dairy residents lose their "No dairy" note;
- the vegan box accepts Butter Chickpeas again for a new link;
- the existing slot needs no change.

That is the reason for Q1 and Q4.

**How it would be applied, only on Jason's word:**
1. Re-fetch `shared-library` and rebuild with the answers (the script refuses to guess).
2. Show Jason the two-record diff.
3. On his go, write `library_shared.json` on `shared-library` with the file sha (the same Contents API path as `scripts/edition-library-check.mjs --apply --yes`).
4. Verify that Pages rebuilds `library_public.json` with the new door blocks.
5. Run `device_check.mjs` against the live file.

An equivalent route in the app is Library check → Allergens to check → Butter Chickpeas → It's gone, then the text edits on the recipe page.

## 5. Questions for Jason (culinary)

- **Q1. Is anything dairy ever added to Butter Chicken or its vegan pull** (butter, ghee, cream, yoghurt, or a dairy finish at the stove or at Rexdale)? If no, Milk comes off Butter Chickpeas with your confirmation. If yes, Milk must be added to Butter Chicken too, and Butter Chickpeas is not vegan.
- **Q2. How much sauce is pulled: 7½ lbs or 9 lbs?**
  - 7½ lbs plus one drained can of chickpeas (about 3.9 lb) is about 11 lbs, 15 portions at 12 oz. That is what both methods say today.
  - 9 lbs is about 12½–13 lbs, about 17 portions at 12 oz (saucier at 15). Then Butter Chicken's step 9 reads "9 lbs (about 4.2 L)" and the per-5-portion line reads "about 3 lbs".
  - Your 11-19 edit set the row to 9.
- **Q3. Rinse the chickpeas or not?** Your 11-19 edit says not rinsed; the method says rinse. Either way the row's words will be "Chickpeas, drained [and rinsed]", with "do not rinse" in the method if that is the answer, so CODEX still knows the food.
- **Q4. The naan on the vegan plate.** Wk1 SAT lunch's vegan line is "Butter Chickpeas, Naan, Green Beans". The naan is a typed box ticked Gluten only. Many bought naans contain milk or yoghurt, some egg. Today MILK prints on that plate only because of the false Milk. After the correction it would not print at all. Please confirm the naan's label before the Milk comes off. This is not something the software can know.
- **Q5. The kitchen note** (2026-11-12) says "Batch makes about 15 lb (20 portions of 12 oz) … Don't scale the batch down to Rex's count." It was written for the old standalone recipe, before it became a pull. It disagrees with today's method (about 11 lbs, 15 portions, "if the vegan count changes, use about 2½ lbs per 5 portions"). Keep, rewrite or remove? The correction leaves it as it is until you say.

## 6. Application findings (not built; for a decision)

- **A1. DOOR's Option C protects only families on the static feed** (`doorOverlaySharedRecipes`, `index.html` ~1924). A family that exists only in the Library would drop silently if a later Library copy left it out, stamped or not. Examples are Milk here and the lentils' Beans on Butter Chicken. CODEX's one-confirm Save is the only guard. This is defence in depth, not a live fault: CODEX never writes an unstamped shorter list. A fix would need DOOR to remember the last Library copy it read. A decision, not a quick change.
- **A2. DOOR keeps an existing vegan-box link that its own rules would now refuse** ("lists Milk") and does not say so in the editor; only the "Add them" to-do shows. Mild; the plate still prints MILK. This correction removes the one live instance.
- **A3. DOOR's plating does not read `veganFriendly`.** A vegan plate whose recipe says not vegan-friendly gives plain vegan residents no note. A product decision (the culinary list above already covers this meal).
- **A4. CODEX's preparation reader** reads "drained but not rinsed" as an unknown food. Fails safe. Left alone: the data wording avoids it, and the reader is shared with nutrition.

## 7. Related instances (same mechanisms), for awareness

- **Numbered cross-recipe step references.** Vegan Bolognese (its steps 5 and 6) and Vegan White Chili (its steps 9, 10 and 13, and a note) are all correct today. They would strand the same way if their parents gained a step. They are fixed on the next edit, by naming the step as proposed here.
- **Base-row amount against method words.** Only Butter Chickpeas disagrees. Vegan Bolognese (3 L) and Vegan White Chili (10 lbs) agree.
- **A saved family that a row names only by its words:** only Butter Chickpeas' Milk.
- **DOOR slot drift (census `scripts/door_slot_drift_census.mjs`):**
  - W1 THU dinner, the Vegetable Cacciatore veg side: the Library lists Corn and the slot has no Corn tick (add-only; DOOR's "Add them" offers it).
  - W2 FRI lunch, typed main "Beef Chili": the Beef Chili recipe lists Sulphites and Mushroom, and the meal ticks have neither. It is not certain that the typed dish is that recipe. A C12b linking question.
- **Static feed and DOOR's built-in copy are behind the Library for both recipes** (no lentils on Butter Chicken). That is C10g's general case. A data edition or the C10g design closes it; not this correction.

## 8. Files

- `scripts/probe.mjs`: CODEX readers on the live records.
- `scripts/census.mjs`: the Library census.
- `scripts/build_correction.mjs`: the dry-run builder (`--pull 7.5|9 --rinse yes|no`).
- `scripts/device_check.mjs`: the device take-up check.
- Run all four from a CODEX checkout with the Library file as the first argument.
- `scripts/bc_*.mjs` and `scripts/door_slot_drift_census.mjs`: the DOOR probes. Run them from a scratch copy of DOOR; they expect `../live/` copies of the served `DOOR_RECIPE_DATA.json` and `library_public.json`.
- `output/`: the census, the DOOR probe output (invented rooms only), and the four proposed record pairs with their checks.
