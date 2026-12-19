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

The Milk is **not** shown to be safe to remove by the software alone. The evidence that it is false: no ingredient row of either recipe, in any shared version since 2026-11-12, names dairy. Butter Chicken has never listed Milk. Curry House Mix lists no Milk. The record's own `sourceAllergens` has no Milk. The current one reader finds no Milk. What the software cannot know is kitchen practice, for example butter or cream added at the stove. Jason answered it on 2026-12-19: no dairy, coconut milk only (§4).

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

## 4. Jason's answers (2026-12-19) and the revised correction (dry run, for review; not applied)

**The answers** (rulings index, 2026-12-19):
1. **Dairy.** "Neither Butter Chicken nor Butter Chickpeas contains dairy. Coconut milk only. I confirm removal of the erroneous Milk designation from the recipe."
2. **Pull.** "Reserve 8 lbs of base for Butter Chickpeas. Reconcile both recipes accordingly."
3. **Rinse.** "Drain and rinse the chickpeas before cooking."
4. **Naan.** "The naan probably contains dairy. Label verification is outstanding. Keep this separate from the recipe correction and ensure the vegan plate isn't inadvertently represented as dairy-free or suitable for vegans without verification."
5. **Kitchen note.** "Retire the old minimum-batch note. The actual production requirement is 12–15 lbs of finished vegan Butter Chickpeas."

**The revised two-record diff** (`output/proposed_answered/library.diff`; records and checks beside it). Everything else in the Library is byte-identical.

*Butter Chicken*
- Step 9: "FOR VEGAN: with a clean ladle, move **8 lbs (about 3.7 L)** of the sauce into a clean pot or hotel pan before any Chicken goes in. That is the base for Butter Chickpeas (see that recipe). **Rexdale needs 12 to 15 lbs of finished Butter Chickpeas.**"
  - The per-count line ("If the vegan count changes, pull about 2½ lbs per 5 portions") is removed, because the requirement is now stated by weight.
  - The litres come from the recipe's own 7½ lbs ≈ 3.5 L.
- Note: "pulled from this pot at **the FOR VEGAN step**" instead of "at step 8".

*Butter Chickpeas*
- **Milk (Dairy) is removed** with the Option C stamp `{family: Milk, by: "Jason (2026-12-19: no dairy, coconut milk only)"}`. The DOOR block reads no Milk, `veganFriendly: true`, `removedAllergens: ["Milk"]`.
- **Ingredient rows:** "Butter Chicken base (see recipe)" **8 lbs**; "**Chickpeas, drained and rinsed**", 1 can (2.84 L).
- **Steps:**
  - 1: "… up to its **FOR VEGAN step** …"
  - 2: "Drain and rinse the Chickpeas." (unchanged)
  - 3: "Take the **8 lbs** of sauce … (its **FOR VEGAN step**) … bring to **165 °F (74 °C)** …"
  - 4: "… Makes **about 12 to 13 lbs**. Rexdale needs 12 to 15 lbs of finished Butter Chickpeas." The per-count line is removed.
- **Notes:** temperatures written °F first.
- **Kitchen note replaced:** "Rexdale needs 12 to 15 lbs of finished Butter Chickpeas. This batch makes about 12 to 13 lbs (Jason, 2026-12-19)."
  - It is **replaced rather than emptied**, because an emptied or deleted kitchen note does not reach devices that already hold the old one (A5 below; `scripts/kn_check.mjs`).

**Checks** (`scripts/build_correction.mjs`, then `scripts/device_check.mjs`):
- vegan-friendly yes;
- Allergens to check empty;
- the pull is 8 lbs in the row and in both methods;
- no numbered step reference remains;
- no per-count line remains;
- no °C-first temperature remains;
- other records byte-identical.

A device that installed the live Library takes both records: Milk goes, the pull reads vegan-friendly, and the new kitchen note arrives. Without the stamp, a device keeps its Milk.

Correction to the first round: its device check ran on a file whose `savedAt` had not moved. The script had lost its full-file write. The conclusion is unchanged: the update is taken on the fingerprint either way. `savedAt` now moves, as in `0f69785`.

### Yield against the 12–15 lb requirement: met, at the low end

- **The arithmetic:** 8 lbs of sauce plus one CONC 2.84 L can of chickpeas, drained.
  - CODEX's kitchen convention counts the can at **2268 g ≈ 5.0 lbs** drained (`index.html` ~26383; audit slice H, 2026-11-16).
  - That gives **about 13 lbs** finished.
  - A can that drains lighter (about 4 lbs) gives about 12 lbs.
  - Heating to 165 °F loses a little more.
  - So the recipe meets 12–15 lbs on the convention, but **sits at the bottom of the range and could finish just under 12 lbs**. It is not reliably inside the range until one batch is weighed.
- **My first-round estimate of 3.9 lbs per can was below CODEX's convention.** On the convention, the old 7½ lbs gave about 12½ lbs, not 11.
- **Discrepancies to flag:**
  - (a) The record still says **15 portions at 12 oz (≈ 11¼ lbs)**, below the batch. HUB's portion-aware links scale CODEX by portions, so a cook opening it for a smaller vegan count sees the batch scaled below 12 lbs. The old note warned against exactly that. The portions field is left at 15 for your call.
  - (b) **CODEX cannot weigh the chickpea row.** "Chickpeas, drained and rinsed | 1 can (2.84L)" reads as an unknown weight (0); a bare "can" reads 5 lbs (`scripts/weight_check.mjs`). So CODEX's own batch weight and scale-by-weight under-read this recipe as 8 lbs. The row is not reworded to get round it.

## 5. The naan: keep separate, and sequence before the Library write

**If the Library correction is applied alone, the vegan plate reads dairy-free** (`scripts/naan_options_probe.mjs`, invented rooms):
- Wk1 SAT lunch's vegan CONTAINS line becomes `NIGHTSHADES, TREE NUTS, BEANS, COCONUT, WHEAT`.
- The vegan No Dairy resident gets no note.
- An invented vegan resident anaphylactic to dairy is **seated on the vegan plate with no stop**. Today the false Milk holds them.
- The naan says nothing because it is a typed shared side ticked Gluten only. DOOR counts a typed side with any tick as answered (`doorTypedDishUnanswered`, DOOR `index.html` ~20989), so no "not verified" line prints.
- Live today: 2 vegan No Dairy residents, 2 regular No Dairy residents, 0 anaphylactic to dairy.

**So the Library write should wait until a DOOR naan measure is approved and published, or go out together with it.** Each DOOR option is a menu publication of its own, for separate approval:

| Option | How | Vegan CONTAINS shows dairy | "Not verified" shown | Effects |
|---|---|---|---|---|
| **Vb: tick Dairy on the Naan** | Edit Menu pill, save, publish (add-only) | yes, both plates | no (states dairy as fact, which is the safe side of "probably contains") | No Dairy residents get "No dairy"; regular No Dairy residents move to the vegan plate by the standing rule; anaphylactic-dairy residents move to the anaphylactic meal |
| **Vc: label not checked on the Naan box** | Scripted editor state, then `saveMenuEdit`, then publish (A5 precedent, publication 64) | no | only on the rows of allergen-restricted residents ("check label: Naan") | routing unchanged; no hold; plain vegans see nothing |
| **Vbc: both** | as above | yes | on restricted rows | as Vb, plus the notes |
| Va: clear the Naan's ticks | Edit Menu, publish | no | yes, plate-level | removes a tick (breaks add-only) |
| Vd: naan off the vegan plate | Edit Menu (`lines.vegan none`) | n/a | n/a | culinary change to the plate |

- **Vb or Vbc** is the smallest data-only change that keeps the vegan plate from reading dairy-free.
- **No data-only option** marks the vegan plate as unsuitable for plain vegans, or shows a plate-level "label not verified" line while keeping the Gluten tick. Both need DOOR code (A6, A7).
- **The fully safe options for plain vegans** are culinary: Vd, or a verified vegan bread.

**An existing DOOR defect that Vb would expose:** a vegan resident anaphylactic to an allergen on the day's meal is assigned the anaphylactic alternative "Plain Chicken Leg with Rice and Vegetables". `doorAssessAnaphAlternative` and `doorAnaphAlternativeLine` (DOOR ~37280–37322) never read the resident's diet. No such resident lives today. Recorded as A8.

**The same exposure elsewhere on the menu** (`scripts/vegan_bread_census.mjs`): typed breads and starches on vegan plates ticked Gluten only, which count as answered.
- W1 SUN dinner Noodles.
- W2 WED lunch "Sweet Potato Biscuit". The CODEX recipe "Sweet Potato Biscuits" lists Milk; the typed name does not match it.
- W3 SUN dinner Pasta; W3 WED lunch Tortilla chips; W3 FRI dinner Spring Roll.
- W4 MON lunch Sub Bun.
- **W4 THU dinner "Vegetable Egg Noodles"**: egg in the name, no Egg tick.
- Typed naans with no tick already print "allergens not verified": W2 MON lunch, W3 TUE dinner, W4 SUN lunch.
- 13 breakfast vegan lines name a roll or bagel, some with cream cheese.
- These are for awareness, not part of this correction.

**Remaining decisions (yours):**
- **Q6.** Which naan measure: Vb, Vbc, Vc or Vd? Before or with the Library write?
- **Q7.** Butter Chickpeas' portions field: keep 15, or set it to match the batch (about 17 at 12 oz)?
- **Q8.** Should the first 8 lb batch be weighed, to confirm the 12–15 lb yield?

**Proposed sequence:**
1. Your review of this diff.
2. The DOOR naan measure, approved and published (separate).
3. Re-fetch `shared-library` and rebuild the correction.
4. Show you the diff once more, and on your go write it (one Contents API write, file sha).
5. Verify Pages `library_public.json` and run `device_check.mjs` on the live file.
6. Separately, if you want it: link the typed "Butter Chicken" main to its recipe in DOOR, so the regular plate carries the lentils (a menu publication).

## 5a. Jason's second answers (2026-12-19), the DOOR naan dry run, and the scaling question

**Answers** (rulings index):
- "Vd pending label verification. Please also ensure the unverified naan is appropriately handled for dairy-restricted residents on the other plates. Bring the DOOR change back for review before publication."
- "I approve the culinary content of the two-record correction, subject to resolving the naan protection before the Library write."
- "We'll weigh the first batch. Keep the 15 portions provisionally, but investigate the implications of HUB scaling below our 12–15 lb finished production requirement. That requirement applies regardless of the immediate vegan routing count."
- The can weight and A8 are recorded separately as register **C10s** and **B30g**.

### The DOOR change, dry run (not published)

**How it was run** (`scripts/naan_vd_dryrun.mjs`):
- It used DOOR's own writers, as the A5 receipt did: `openMenuEdit`, then `slotLineMode('starch','vegan','none')`, then the Dairy pill and/or the label-not-checked mark, then `saveMenuEdit`, then one publish.
- The publish went into the test harness's in-memory repository. Nothing left the machine.
- The CODEX Library correction was assumed applied.
- Invented rooms only.
- On this meal the halal and no-pork residents eat the regular plate. The chicken is halal-certified and there is no pork.

**What each sheet prints** (`output/naan_door_dryrun/`; menu paths in `naan_vd_menu_diff.json`):

| | Vd + C: naan off the vegan plate, label not checked | Vd + BC: also Dairy ticked |
|---|---|---|
| Vegan line words (`lunch_veg`) | "Butter Chickpeas, Green Beans" | same |
| Vegan plate | `CONTAINS: NIGHTSHADES, TREE NUTS, BEANS, COCONUT` and `CHECK BEFORE SERVING: WHEAT, DAIRY — not confirmed` (the DAIRY comes from DOOR reading the word "Butter", an over-warning) | same |
| Regular plate CONTAINS | no DAIRY | **DAIRY** |
| Regular / halal / no-pork resident with No Dairy | stays on the regular plate, row "Check label: Naan" | moves to the vegan plate (no naan), "No dairy" |
| Regular / halal resident anaphylactic to dairy | stays on the regular plate, red "ANAPHYLACTIC: check label: Naan", **no hold** | **held**: the anaphylactic alternative, prepared separately |
| Vegan resident anaphylactic to dairy | vegan plate, "No dairy" | held and sent the chicken alternative (**A8**, register B30g; 0 such residents live) |
| Plain vegan | no note | no note |
| No Egg resident | "Check label: Naan" | "Check label: Naan" |
| Routing | unchanged (the naan count only) | No Dairy residents move to the vegan plate; anaphylactic dairy residents move to the alternative |

**Files a publish would change:**
- `menu_current.json` and `menu_overlay.json` (Wk1 SAT only): `lunch_veg`, `lunch_slots.starch.lines.vegan = none` and `starch.labelUnchecked = true`. For BC also `starch.flags.hasDairy`, `starch.declared`, `lunch_flags.hasDairy` and `allergens_lunch`.
- `routing_by_meal.json`, `door_flow_publication.json` and `recent_log.json`.
- One F4 publication, with the activation constants unchanged.
- After merge: EXPO Review DOOR menu → Apply, or HUB keeps the old vegan line and shows its drift banner.
- A gate (described in the report, not written) and a receipt go with it.

**Pressing the Dairy pill alone (B)** also records the naan as answered ("declared"). In BC the label mark keeps it unverified.

### The 12–15 lb requirement against the vegan count (`scripts/codex_scale_probe.mjs`, `output/scaling/`)

- **HUB does not scale it.** HUB's portion-aware link is no longer used: `_componentPortions` is never called, and the link is `?recipe=` only. HUB shows EXPO's typed amounts.
- **EXPO's board says 20 lbs.** Butter Chickpeas has its own COOK and SEND cards at **20 lbs**, from EXPO's typed `RECIPE_DB` amount (20 portions at 6 oz, not sized by DOOR counts). That is not below the requirement, but **it disagrees with the corrected 8 lbs base → 12–13 lbs**. A cook working to 20 lbs would pull about 12.8 lbs of base from the chicken pot.
- **CODEX can offer to scale it down.** This is the one live path below 12 lbs. With the live vegan count of 10, the recipe shows **"Cook for 10 (Rexdale) · Scale to 10"** (`_cxBatchTarget`).
  - At 10 portions the rows read 5¼ lbs base and ⅔ can, about 8–8.7 lbs finished.
  - The method keeps its full-batch amounts, marked "(for 15)".
  - Cook mode refuses a scaled count.
  - The printed card at 10 portions carries the scaled rows.
  - Any count of 10 or fewer gives a target at or below 10.
- **The kitchen note does not reach the cook.** It shows in cook mode only, not on the read view's face or the printed card. Method step 4's "Rexdale needs 12 to 15 lbs" shows everywhere.
- **Numbers that disagree:**
  - The Library has 15 portions × 12 oz = 11¼ lbs.
  - The CODEX feed has 20 portions at 12 oz.
  - EXPO has 20 portions at 6 oz, "20 lbs".
- **Without new code:** setting both Butter Chickpeas rows to "Stays the same" (`scalingPolicy: hold`) keeps 8 lbs and 1 can at any scaled count, marked "kept as written when scaled". "Scale to 10" is still offered and the header still says 10 portions. This is a change to the record, so it would join the Library write.
- **Needs code (not proposed now):** a minimum batch, or a floor that stops "Scale to N" below it. The batch target has no such concept.

## 5b. Three packages for review (Jason's third answers, 2026-12-19). Each has its own approval; nothing is published or written

The order is DOOR, then the CODEX Library, then EXPO. Each step needs Jason's word.

### 1. DOOR: naan off the vegan plate, Dairy ticked, label not checked (Vd+BC)

- **For review:** draft PR conc-kitchen-door#400. It holds the gate `tests/naan_vegan_off_bc_gate.mjs` (red 3/3 on main `5078ee8` by design, green on the dry-run menu files) and the DRAFT receipt `docs/receipts/door_naan_vegan_off_2026-12-19.md`.
- **The publication:** one run through DOOR's own editor and publisher, on Jason's approval:
  - `openMenuEdit`;
  - `slotLineMode('starch','vegan','none')`;
  - the Dairy pill;
  - the label-not-checked mark (scripted, as A5 publication 64 did);
  - `saveMenuEdit`;
  - one publish.
- **Merge the PR together with or after the publication,** never before it.
- **Unverified stays explicit.** The Dairy pill sets `declared: true`, but DOOR counts the naan as answered only once the mark is gone (`doorPlateDishAnswered`). Edit Menu keeps the amber "label not checked" tag and a Label read button that asks "Does the label list only this?".
- **A8 before service.** Live counts (2026-12-18): 0 residents anaphylactic to dairy. Under Vd+BC anyone anaphylactic to dairy goes to "Plain Chicken Leg with Rice and Vegetables", with no vegan or halal check. Re-check the counts before publishing and before Wk1 SAT lunch. If such a resident is vegan or halal, the supervisor confirms a suitable alternative before service.
- **Interim, because DOOR goes first.** Until the Library correction lands, No Dairy residents moved to the vegan plate see MILK on its CONTAINS line (the erroneous Milk). Each gets a "No dairy" note. The Library write should follow promptly.
- **After it:** EXPO Review DOOR menu → Apply, so HUB's vegan line follows. That is a separate approval.

### 2. CODEX Library: the two-record correction, with both rows held

- **Files:** `output/codex_final/` (records, checks, `library.diff`, `final_scale.log`).
- **Change from the approved content:** both Butter Chickpeas rows carry `scalingPolicy: hold` ("Stays the same").
- **Checks:** all pass. Vegan-friendly yes, Milk off with its stamp, 8 lbs everywhere, other records identical.

**What the hold does, measured at 10 and 20 portions:**
- The rows stay at 8 lbs and 1 can, marked "kept as written when scaled", on screen and on the printed card.
- The method keeps its full-batch words, with "(for 15)".

**Limitations of this interim solution** (recorded as Jason asked):
- **Upward scaling is held too.** At 20 portions the rows still read 8 lbs and 1 can. A deliberate larger batch would have to be written by hand.
- **The scaled header misleads.** It reads "Service copy · 10 portions" or "20 portions" and "Scaled to 10 portions of 12 oz — the recipe makes 15". At 20 the card says "The amounts on this card are for 20 portions". In fact the amounts are the established batch.
- **The offer to scale down remains.** "Cook for 10 (Rexdale) · Scale to 10" is still offered from DOOR's vegan count. The batch target has no minimum-batch concept; that would need code.
- **The kitchen note is out of sight.** It shows only in cook mode, not on the read view's face or the card. Method step 4's "Rexdale needs 12 to 15 lbs" is what carries the requirement everywhere.
- **The weight still under-reads.** CODEX's raw weight still reads 8 lbs (register C10s).
- **The portions stay contradictory.** 15 portions × 12 oz is 11¼ lbs, kept provisionally until the first batch is weighed.

**The base row reads "(missing)" on the read view.** The view's link resolver (`resolveRecipeLink`, CODEX `index.html` ~63878) does not know the "… base" form, which #380 taught only to the sub-recipe lookup. So the row shows "Butter Chicken base" struck through, marked missing, at every count. The allergen and vegan readers are right, but it misleads a cook. This is an open remainder of the earlier base-reference fix (A11); not built.

### 3. EXPO: an in-app change through the shared plan, not code

- **File:** `output/expo_dryrun/EXPO_BUTTER_CHICKPEAS_INAPP_DRYRUN.md`; probes in `scripts/`.
- **Why in-app:** EXPO's rule is "A kitchen change never needs a PR" (in-app plan). `qty` and `notes` are shared change fields.
- **Not sized by DOOR's count.** Neither dish is in `DOOR_SIZED_RECIPES`, so the batch already ignores routing swings, as ruled.

**The proposed change (dry run, measured):**
- **A.** Butter Chickpeas, every time: quantity `12–15 lbs`. It reaches HUB word for word.
- **B.** Same change, note: "Shared base with Butter Chicken — reserve 8 lbs of Butter Chicken sauce before the chicken goes in. Finished batch 12–15 lbs; weigh the first batch."
- **C1.** Butter Chicken note: "Shared base → reserve 8 lbs of the sauce for Butter Chickpeas before the chicken goes in."
- All three take effect only through Publish, on Jason's approval.

**Found while preparing it: the live Butter Chicken cook card gives no reserve instruction.** An accepted September shared change set its note to the bookkeeping text "Chain: COOK FRIDAY → FRIDAY" (`seg_0mtytui4r_jnkqw52s`, `evt_0mtytui4q_ayr0nvbr`). That replaced EXPO's automatic "Shared base → reserve Butter Chickpeas …" note, and HUB drops the bookkeeping. The live card reads "Butter Chicken, 80 lbs" with no note (verified in `hub_schedule.json`).
- **C1** fixes it with the 8 lb figure.
- **C2** would instead undo the September change, which brings back the automatic note without the amount.
- Three more such bookkeeping notes changes are accepted but dormant: Chicken Ranch Salad, Potato Wedges (reno text), Pulled Pork.

**Board before and after:**

| Card | Before | After |
|---|---|---|
| Butter Chickpeas COOK and SEND | 20 lbs | 12–15 lbs |
| Butter Chickpeas COOK note | automatic note | note B |
| Butter Chicken COOK | 80 lbs, no note | 80 lbs, note C1 |
| Van loads | 0.5u and 2u | unchanged (0.5u fits 12–15 lbs at about 40 lbs per hotel) |

Nothing else on the board moves, and HUB's contract shape is unchanged.

**Left open, not reconciled by invention:**
- EXPO's portions and serving size (20 × 6 oz) stay until the weigh.
- Butter Chicken has three portion figures (EXPO 165 × 6 oz against "80 lbs"; Library 160 × 10 oz; feed 130 × 12 oz). Whether its 80 lbs includes the 8 lb reserve is unknown.
- Two dormant September cycle "add" events carry a frozen "20 lbs".

**Correction to the EXPO report.** Its point 5 says HUB adds `&portions=` to recipe links. That comes from HUB's outdated CLAUDE.md. HUB no longer calls `_componentPortions` (A10), so HUB does not open the recipe scaled.

## 6. Application findings (not built; for a decision)

- **A1. DOOR's Option C protects only families on the static feed** (`doorOverlaySharedRecipes`, `index.html` ~1924). A family that exists only in the Library would drop silently if a later Library copy left it out, stamped or not. Examples are Milk here and the lentils' Beans on Butter Chicken. CODEX's one-confirm Save is the only guard. This is defence in depth, not a live fault: CODEX never writes an unstamped shorter list. A fix would need DOOR to remember the last Library copy it read. A decision, not a quick change.
- **A2. DOOR keeps an existing vegan-box link that its own rules would now refuse** ("lists Milk") and does not say so in the editor; only the "Add them" to-do shows. Mild; the plate still prints MILK. This correction removes the one live instance.
- **A3. DOOR's plating does not read `veganFriendly`.** A vegan plate whose recipe says not vegan-friendly gives plain vegan residents no note. A product decision (the culinary list above already covers this meal).
- **A5. CODEX does not carry a cleared kitchen note to other devices.** The shared writer leaves an empty kitchen note out (`_cxSharedLibraryRecordFromEntry`, unlike notes and times), and a device update takes a kitchen note only when one is present (`_cxSharedUpdateLocalFromShared`). Shown by `scripts/kn_check.mjs`. Worked around here by replacing the note. A small CODEX fix with a gate, if wanted.
- **A6. DOOR prints no plate-level "not verified" line for a typed side that carries any tick.** A label-not-checked mark reaches only restricted residents' rows.
- **A7. DOOR's "No Dairy gets the vegan plate" merge assumes the vegan plate is dairy-free**, and nothing warns a plain vegan about an animal-family item.
- **A8 (register B30g). DOOR's anaphylactic alternative ignores diet** (a vegan can be assigned a chicken plate).
- **A11. CODEX's read view marks the base row "(missing)"** (`resolveRecipeLink` lacks the "… base" form; §5b.2).
- **A12. EXPO: accepted shared notes changes holding bookkeeping text** ("Chain: …", reno override text) replace a dish's automatic notes, including Butter Chicken's reserve note on the live board (§5b.3).
- **A10. HUB's CLAUDE.md still describes portion-aware links** (`&portions=N`), which HUB no longer builds. A documentation fix.
- **A9 (register C10s). CODEX cannot weigh a drained can given with its size** ("1 can (2.84L)" reads as unknown weight; a bare "can" reads 5 lbs).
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
- `scripts/build_correction.mjs`: the dry-run builder with Jason's answers. `scripts/build_correction_v1_variants.mjs` is the first round's builder for the four combinations.
- `scripts/kn_check.mjs`: the kitchen-note carry check. `scripts/weight_check.mjs`: CODEX's weight reading of the chickpea row. `scripts/naan_options_probe.mjs` and `scripts/vegan_bread_census.mjs`: the DOOR naan options and census.
- `scripts/device_check.mjs`: the device take-up check.
- Run all four from a CODEX checkout with the Library file as the first argument.
- `scripts/bc_*.mjs` and `scripts/door_slot_drift_census.mjs`: the DOOR probes. Run them from a scratch copy of DOOR; they expect `../live/` copies of the served `DOOR_RECIPE_DATA.json` and `library_public.json`.
- `output/`: the census, the DOOR probe outputs (invented rooms only), and `proposed_answered/` (the records, checks and the two-record diff).
