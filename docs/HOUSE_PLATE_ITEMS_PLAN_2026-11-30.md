# What's on the plate: plan of action, 2026-11-30

Jason, 2026-11-30: **"What's on the plate is the simple, best framing."** A meal is two things kept side by side: its **name** (Rex's words, kept as written) and **what's on the plate** (a short list of served items, each linking one record that says what is in it: a CODEX recipe, or a bought item with its label read). Mockups: a private page Jason holds; this text is the source.

This plan owns the line's status (§0). Each slice is one PR in its own repo, with a gate authored to fail on `main`. Each app's own rules apply (single file, the full suite locally before an app PR, an independent review for a safety or data PR).

## 0. Status

| Slice | What | Repo | State |
| --- | --- | --- | --- |
| H0 | This plan, the rulings index line | HOUSE | Done (#146) |
| P1 | "Also on the plate" (`platextras`): an item on the plate but not in the name; Save, open, Rex's import and the plating sheet keep it | DOOR | Done (DOOR #315, v31-standard.167) |
| P2a + P2b | A9 and needs-a-plan read DOOR's `platextras`; EXPO plans each such item by recipe ID (one PR if small) | EXPO | Done (EXPO #701, v9.49.179; with a curated `rexFreshCook` RECIPE_DB entry for the strips, since EXPO imports a new CODEX record with no archetype) |
| P3 | Fajita Chicken Strips record put right: halal, bought, label `null`, chain `purchased` (no thaw, bag or Bloor step) | CODEX | Done (CODEX #442, edition 2026-11-30-fajita-strips-p3; shared-library copy `571b144`) |
| P4 | Wk3 SAT lunch's data: the strips in "Also on the plate"; the loose Chicken tick moves onto them; EXPO's hand-added job goes | DOOR, then EXPO | DOOR done (DOOR #316, publication 74); then Jason removes EXPO's hand-added job when EXPO offers it, and republishes EXPO |
| P5 | Retire EXPO's "Made of parts" for DOOR's plate | EXPO | **Moved:** `docs/HOUSE_PLATE_FINAL_STATE_PLAN_2026-11-30.md` owns this from here (F0 to F7) |

**Independent review (FIX FIRST), folded 2026-11-30** (rulings by the coordinator, on Jason's "follow leans"):
- P1 asks whenever the new item is not already a whole piece of the name. The share-a-word test never asked on the trigger case.
- The stale-slots guard (`doorSlotsMatchText`, `openMenuEdit`) and Rex's week import skip or carry hidden items. The P1 gate opens and saves the meal with P4's data.
- Hidden items get their own list box, `platextras` ("Also on the plate"); C3 is reversed.
- P3 names the chain: `purchased`, not `bonelessChicken` (an advance stew with a bag and a hold).
- P4's gate pins the meal's flags, the halal plate and "check label". The strips carry Chicken and Halal as typed facts.
- P2b plans only `platextras` items.
- Back-compat states that older EXPO is loud, not blind, and an order rule is added.
- CODEX writes no new `servedWith` records until P5. C1 asks for the label to be read at the next delivery.
- The plating sheet prints the "Also on the plate" line.

## 1. The problem

Wk3 SAT lunch reads "Chicken a la King, Sweet Potato Biscuit". The kitchen makes it from two things: a vegetarian sauce cooked at Bloor (CODEX's Garden a la King), and bought frozen halal Fajita Chicken Strips that Rex cooks on the day and folds into the sauce. Rex's words name one dish; the plate holds two items.

Today nothing can say "the strips are on this plate but not in its name":

- DOOR's main box links Garden a la King under the words "Chicken a la King". The only home for the chicken is the loose "On the plate but no dish names it" box, where Jason ticked Chicken. That tick has no item, so no recipe, no label and nothing for EXPO to plan.
- If someone types the strips into a DOOR box, Save adds "Fajita Chicken Strips" to the menu words (S4a: a new dish goes at the end), and Rex's name is lost.
- In EXPO someone hand-added a Fajita Chicken Strips job. A9 says "Not on DOOR's menu", because A9 matches menu words, and the words don't say it.

The chili cheese dogs (EXPO dish-parts plan), bought sauces and toppings have the same shape.

## 2. The model and who owns what

| Fact | Owner | Note |
| --- | --- | --- |
| The meal's name (Rex's words) | DOOR | Kept as written |
| What's on the plate: the list of items, per plate (regular, vegan, halal) | DOOR | Today's dish boxes |
| What each item contains | CODEX | A recipe, or a bought item (allergens `null` until its label is read) |
| How and when each item is made | EXPO | Starts from CODEX's production defaults; plans from DOOR's plate by recipe ID; reads the words only for an older meal with no plate list |

**Rule of thumb:** an item is its own plate item if it is served as its own item, or made at a different time or place. Otherwise it is an ingredient inside its recipe. The strips are made at Rex on the day while the sauce is made at Bloor days ahead, so they are a plate item. The sauce's flour is an ingredient.

**The UX:** two questions only, "What is it called?" and "What is on the plate?". Picking a known item brings its allergens and its usual way of being made. A new item asks once what is in it (DOOR's existing question) and how it is made (EXPO's existing needs-a-plan setup). Adding an item whose words are not in the name asks one inline question: **"It's part of the dish (keep Rex's words)"** (the default) or **"Add it to the name"**.

## 3. What exists today

Line numbers are a guide only: DOOR `index.html` at `main` `5f19171` (v31-standard.166), EXPO `142a8b7`, CODEX `71a5065`, HUB `5654c9b`.

**DOOR already has plate items; they are the dish boxes.**
- `<period>_slots`: regular plate `main`, `starch`, `vegside`, `xtra` (and `extras`, the event name); vegan `veganalt`, `vegextras`; halal `mainalt`, `halalextras`, `noporkalt` (`DOOR_PLATE_CARDS`, line 23046). A box holds `recipeName` + `recipeId` (linked) or `manual` (typed), `displayText` (the words it shows), `flags`, `declared` / `labelUnchecked`, and on a shared side `lines.vegan` / `lines.halal` (W3b).
- Save builds the menu words from the boxes: `doorEditedMealName` (23138) keeps the words the meal opened with and places changed dishes with `doorKeepMenuWords` (23096; D4/S4a). A new dish goes at the end; a box it cannot place rebuilds the line. The vegan, halal and sides lines do the same (`DOOR_LINE_WORD_IDS`).
- A3a's plate box `_slots.plate` (`doorPlateBoxFor`, 23452) holds an allergen no dish names. Wk3 SAT lunch's holds `hasChicken` (Jason's tick).
- A typed dish asks what it contains (`doorTypedDishUnanswered`, 17581; S3). A bought item whose label is not read reads "check label" on the plating sheet (C2).
- DOOR #314 (v31-standard.166, merged): a shared side that is not vegan leaves the vegan plate by default. P1 builds on it: the strips go off the vegan plate with no extra step.

Wk3 SAT lunch in `menu_current.json` now: `main` Garden a la King (`garden-a-la-king`, shows "Chicken a la King"); `veganalt` Vegan Garden a la King; `starch` Sweet Potato Biscuits; `plate {hasChicken}`; meal flags include Chicken and Halal-certified meat.

**EXPO reads the words, then binds DOOR's links onto them.**
- `collectMenuOccurrences` (21603) and `buildMenuObligationEvidence` (21778) split the menu words into components.
- `decomposeMenu` (22635) binds a DOOR box's `recipeId` onto a component the words already gave (`bindDoorComponent`, 22830; canonicalization `door-id`). Mains by slot (S11 N3, `_MENU_STRUCTURE_MAIN_SLOTS`, 21989); sides by position (`_MENU_STRUCTURE_SIDE_SLOTS`, 22098). F3a carries the ID onto HUB cards as `recipeRef`. **A box whose dish is not in the words makes no component, so no job.**
- K6 (22537): parts CODEX records as `servedWith` are planned as items of the dish's meal, `_partOf` (22618), "Part of X (served with it)". The comment there names Garden a la King → Fajita Chicken Strips; the shared Library's Garden a la King carries no `servedWith` today.
- "Made of parts…" (`_madeOfPartsStart`, 70288; dish-parts plan P2): an A3 composition in EXPO, per menu words.
- EX-4: a menu dish EXPO doesn't know gets a needs-a-plan card (`_isUnknownMenuDish` 25218, `_makeNeedsPlanCard` 25240). A hand-added job (`_addedBy`) is exempt.
- A9 (`_a9OnDoorMenu`, 50720): an added food is "on DOOR's menu" when a word occurrence for that meal has its name, or an exact or `door-id` recipe key. Occurrences come from the words only, so a hidden item can never pass.
- The hand-added strips job: in the latest snapshot; HUB's board shows it (Wk3 Saturday, Rex, 🔥20, `recipeRef` `fajita-chicken-strips`, resolved). U1 (29262) already treats it as a same-day cook at Rex.

**CODEX already has the record.** Fajita Chicken Strips is in the seed (`CONC_PRODUCTION_SEED`), the feeds (`recipe_production.json`, `DOOR_RECIPE_DATA.json`, recipe ID `fajita-chicken-strips`) and the shared Library: protein, regular stream, cook site Rex, oven 20 min, prep 10, chain `bonelessChicken`, `plannerDBKey` null, **allergens `["None"]`**, no halal tag. "None" claims a label was read. By C2 a bought item nobody has read is `allergens: null` ("not checked"). Changes go through a data edition (CODEX CLAUDE.md, "A data edition": seed, bump `PRODUCTION_SEED_VERSION`, `regenerate-feeds.mjs`, `reseal.mjs`, the edition's gate).

**HUB** shows no `_partOf` or "Part of" (0 hits in `CONC_Production_Hub.html`). Card fields today: `item, qty, site, type, time, serves, notes, route, recipeRef, serviceRefs, staffDetail, cardPolicy, oneOffFor`. A plate item is an ordinary card, so HUB needs no change.

## 4. What changes, per app

- **DOOR:** one new list box, `platextras`, named **"Also on the plate"** (`list: true`, like `vegextras` and `halalextras`), on the regular plate card. An item in it is on the plate (its allergens, the plating CONTAINS line, `_components`, its recipe link) but its words are never written into any menu words: the name, `_mainItem`, `_sides`, the vegan and halal lines. The inline question puts an item there. The printed plating sheet names these items in one line under the meal: "Also on the plate: Fajita Chicken Strips".
- **EXPO:** reads `platextras`. A9 matches its items; planning makes a job for each by its recipe ID; an unknown one gets the needs-a-plan card.
- **CODEX:** the strips record put right (P3). No contract change.
- **HUB:** none.

## 5. Slices

**Order rule.** P1 ships and is deployed first. P4's data is published only after P1 is deployed **and** P2 is on EXPO's main. A DOOR tab still on v31-standard.166 reloads itself onto the new build (W3d's stale-tab reload) before it can save over the new box.

### P1, DOOR: "Also on the plate"
- **When it asks.** Adding an item whose words are not already a whole piece of the meal's name (`doorWordPieces` / `doorFindDishRun`) shows the inline question under the box: "It's part of the dish (keep Rex's words)" (default) or "Add it to the name". Not the share-a-word test (`doorDishesShareWord`, :24836): "Fajita Chicken Strips" shares "chicken" with "Chicken a la King", so that test would never ask on the trigger case, and `doorKeepMenuWords` would add the strips to the name. "Part of the dish" moves the item to `platextras`.
- **Words.** `doorKeepMenuWords`, `doorEditedMealName`, every `DOOR_LINE_WORD_IDS` line and a full rebuild skip `platextras` by id.
- **The stale-slots guard.** `doorSlotsMatchText` (:25951) and `openMenuEdit` (:25961) skip `platextras`. Without that, a hidden item makes the slots disagree with the words, so `openMenuEdit` rebuilds the meal from its words and drops the strips, and the label-repair writer (`doorRepairMealTicks`, :25420) stops.
- **Rex's week import.** `doorRexBuildMeal` (:19906; boxes rebuilt about :19970–19993) carries `platextras` over when it rebuilds the boxes, and never puts a side in it.
- **Plates.** The item still has its vegan and halal choices; #314 takes a non-vegan item off the vegan plate. What changes says "Also on the plate: Fajita Chicken Strips"; the meal card lists it under the words, small; the plating sheet prints the "Also on the plate" line.
- **Gate** (red on `main`), on a frozen Wk3 SAT lunch carrying P4's data:
  - adding the strips as part of the dish leaves every word field unchanged and puts Chicken in CONTAINS from the item;
  - the vegan plate goes without the strips;
  - opening and saving the meal keeps the strips and changes nothing else;
  - the label repair still runs;
  - Rex's week sheet for Wk3 keeps the strips and puts no side in their box;
  - the plating sheet prints "Also on the plate: Fajita Chicken Strips";
  - "Add it to the name" adds the words as today;
  - on all 84 published meals, an open and Save with no change writes nothing (H2 holds).
- **Back-compat.** The box is additive in `_slots`. **Older EXPO does not ignore it:** its DOOR-menu review lists an unknown slot id (`unknownSlotId`, EXPO :22446), and its menu check may show a disagreement. That is loud and harmless, and it is only safe because no meal carries the box until P4, which waits for P2. HUB reads only `recipeId`. CODEX's DOOR-menu read keeps only linked boxes.

### P2a + P2b, EXPO: read the plate (one PR if small)
- **P2a.** A9 builds its list from the words **and** from DOOR's `platextras` items for that meal and line (recipe ID first, else the shown name). A `platextras` item EXPO has no recipe or plan for gets the EX-4 needs-a-plan card, whose setup sets its chain, as today.
- **P2b.** `decomposeMenu` makes one job for each `platextras` item, by its recipe ID, routed by its own recipe as K6 parts are. It plans only these items, not every linked box the words don't name, so today's board cannot move. An item with no recipe ID gets the needs-a-plan card, never a guess from its words. When a hand-added job matches a planned plate item, EXPO reports it and does not plan it twice. EXPO's DOOR-menu review knows the new box id.
- **Gate** (red on `main`), on a frozen board with the strips in `platextras` and the hand-added strips job:
  - A9 reads the strips as on DOOR's menu, while a hand-added food not on the plate still warns;
  - exactly one strips job is planned, at Rex, on the day, with no thaw, bag, van or Bloor step;
  - an unknown recipe ID gets one needs-a-plan card;
  - no `unknownSlotId` row appears;
  - `ux_diff` reads 0/0/0 on today's data, by design, since no meal has the box yet.
- **Order:** after P1.

### P3, CODEX: the strips record
- Fajita Chicken Strips is tagged halal and marked bought. Its allergens stay `null` ("check label") until someone reads the box (call C1).
- **The chain moves.** Today it is `bonelessChicken`, which is EXPO's `advance_stew` (EXPO :7268): season, blast chill, bag, hold 2–4 days. It moves to `purchased` (EXPO :7399): no prep, no bag, a cook-day-of shape (`ARCHETYPE_SHAPE_MAP`). The cook site stays Rex, and Rex cooks it on the day, from frozen if need be, with no thaw job (Jason). Not `purchasedFrozenProtein` (`frozen_cook`, a freezer-bank shape that plans pulls).
- `plannerDBKey` stays null: EXPO already resolves the record by recipe ID (the HUB card's `recipeRef` is resolved).
- The change goes in through a data edition, with the shared Library copy saved to match. By Option C, `null` over "None" removes no allergen.
- **Gate** (red on `main`): the edition's gate checks the halal tag, the label state and the chain. EXPO's cross-repo check plans the strips with no thaw, bag or Bloor step.
- **Order:** any time; before P4.

### P4, the trigger case's data
- **DOOR, Wk3 SAT lunch.** A strips item in `platextras`, linked to `fajita-chicken-strips`, and not on the vegan plate.
  - It carries Chicken and Halal-certified meat as typed facts until CODEX's label is read, so the chicken never rests only on DOOR reading the box's words.
  - Jason's loose Chicken tick leaves `_slots.plate`.
  - Rex's words do not change.
- **The main stays linked to Garden a la King** (call C2). It is the sauce Bloor cooks and bags, its allergens are the sauce's, and the words "Chicken a la King" stay as shown.
- **EXPO.** The hand-added strips job goes, only once P2 is on main, so the board never loses the strips.
- **Gate** (red on `main`).
  - The DOOR data gate checks:
    - the item and where the tick went;
    - the meal's flags, including `hasChicken` and `halalCertifiedMeat`, and the halal plate are unchanged;
    - no word field changed;
    - routing counts are unchanged;
    - allergic residents' plating rows read "check label: Fajita Chicken Strips".
  - On EXPO, the board plans one strips job from DOOR and no hand-added job is left; `ux_diff` shows only that swap.
- Republish EXPO once after the DOOR publish.

### P5, later, needs Jason
Retire EXPO's "Made of parts" (A3 composition) in favour of DOOR's plate, and point anyone adding menu food in EXPO to DOOR. Decide K6 `servedWith` at the same time (call C6).

## 6. Calls for Jason

| Call | Question | Lean |
| --- | --- | --- |
| C1 | Has anyone read the strips' package label? | Not yet. The allergens stay `null` ("check label") until someone reads the box, which over-warns and never under-warns. **Please read the package at the next delivery**; then one CODEX save records it. |
| C2 | The main: keep Garden a la King, or a new "a la King sauce" record? | Keep it. It is the sauce Bloor cooks, with the sauce's allergens; a second record would copy it. |
| C3 | Where does a hidden item sit? | In its own list box, "Also on the plate" (`platextras`), not "Also served" (`xtra`). The chili cheese dogs need several hidden items (bun, cheese, toppings), and a list box holds them all. (Review fold: reversed from `xtra`.) |
| C4 | Fix the strips record by data edition or by a CODEX save? | A data edition: it is a seed record, and the feeds EXPO reads come from the seed. Save the shared copy to match. |
| C5 | When does the hand-added EXPO job go? | Only after P2 is on main, in P4. |
| C6 | CODEX `servedWith` (K6) and EXPO's Made of parts in the meantime? | Both stay until P5, and **CODEX writes no new `servedWith` records until P5**. Where both name a part, DOOR's plate wins (K6 already skips a part the meal has). |
| C7 | The halal plate for this meal | No halal version needed: the strips are halal and the meal is marked halal-certified, so halal residents eat the regular plate. |

## 7. Risks

- **The planning change in EXPO must not move today's board.** P2 plans only `platextras` items, so `ux_diff` reads 0/0/0 on today's data by design. Only P4 moves the board, and only by the strips swap.
- **Older builds see the new box.** An older EXPO raises an unknown slot or a disagreement (loud, harmless). An old DOOR tab could save over the box until it reloads. The order rule in §5 covers both.
- **A hidden item is easy to miss.** The meal card, What changes and the printed plating sheet all name it (P1).

## 8. The chili cheese dogs

Name: "Chili Cheese Dogs" (Rex's words). On the plate: the chili (beef; Vegan Chili on the vegan plate), the dogs (pork; the halal dog on the halal plate), the bun, the cheese, the toppings, each a plate item; the ones the words don't say (bun, cheese, toppings) sit together in "Also on the plate", which is why that box is a list. Each links its record; each is planned from its own facts (the vegan chili bagged on the AM van stays EXPO's). That replaces the A3 composition EXPO's dish-parts plan built for this meal, which is P5.

## 9. Rulings index

One line in `HOUSE_RULINGS_INDEX.md` (Recipes, flow and food facts): "Plate items", 2026-11-30.
