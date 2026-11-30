# What's on the plate: plan of action, 2026-11-30

Jason, 2026-11-30: **"What's on the plate is the simple, best framing."** A meal is two things kept side by side: its **name** (Rex's words, kept as written) and **what's on the plate** (a short list of served items, each linking one record that says what is in it: a CODEX recipe, or a bought item with its label read). Mockups: a private page Jason holds; this text is the source.

This plan owns the line's status (§0). Each slice is one PR in its own repo, with a gate authored to fail on `main`. Each app's own rules apply (single file, the full suite locally before an app PR, an independent review for a safety or data PR).

## 0. Status

| Slice | What | Repo | State |
| --- | --- | --- | --- |
| H0 | This plan, the rulings index line | HOUSE | This PR |
| P1 | A plate item can sit outside the name (`inName:false`); Save leaves Rex's words alone for it | DOOR | Not started |
| P2a | A9 compares by DOOR's plate items (recipe ID, else name), hidden items included; an unknown plate item gets the needs-a-plan card | EXPO | Not started (after P1) |
| P2b | EXPO plans a plate item that is not in the words, by its recipe ID | EXPO | Not started (after P2a) |
| P3 | Fajita Chicken Strips record put right: halal, bought, label state, no thaw | CODEX | Not started (any time; before P4) |
| P4 | Wk3 SAT lunch's data: the strips as a hidden plate item; the loose Chicken tick moves onto it; EXPO's hand-added job goes | DOOR, then EXPO | Not started (after P1, P2b, P3) |
| P5 | Retire EXPO's "Made of parts" for DOOR's plate; adding menu food in EXPO points to DOOR | EXPO | **Later, needs Jason** |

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

- **DOOR:** one additive box field, `inName: false`. Such a box is on the plate (allergens, plating CONTAINS, `_components`, recipe link) but its words are never written into any menu words (the name, `_mainItem`, `_sides`, the vegan and halal lines). The inline question sets it.
- **EXPO:** reads plate items. A9 matches them; planning makes a job for an `inName:false` box by its recipe ID; an unknown one gets the needs-a-plan card.
- **CODEX:** the strips record put right (P3). No contract change.
- **HUB:** none.

## 5. Slices

### P1, DOOR: a plate item can sit outside the name
- Adding an item whose words share no real word with the meal's words (`doorDishesShareWord`) shows the inline question under the box: "It's part of the dish (keep Rex's words)" (default) / "Add it to the name". Part of the dish writes `inName: false` on the box.
- `doorKeepMenuWords`, `doorEditedMealName` and every `DOOR_LINE_WORD_IDS` line skip an `inName:false` box. A rebuild skips it too.
- The box still carries its allergens, its vegan and halal choices (#314 takes it off the vegan plate when it isn't vegan), and its recipe link.
- What changes says "On the plate, not in the name: Fajita Chicken Strips". The meal card lists it under the words, small.
- **Gate** (red on `main`): on a frozen Wk3 SAT lunch, adding the strips as part of the dish leaves every word field byte-identical, puts Chicken in CONTAINS from the item, and leaves the vegan plate without it; "Add it to the name" appends as today; on all 84 published meals an open and Save with no change writes nothing (H2 holds).
- **Back-compat:** `inName` is additive in `_slots`. EXPO keeps slots only by known ids and ignores the field; HUB reads only `recipeId`; CODEX's DOOR-menu read keeps only linked boxes. Until P2b an `inName:false` item is on DOOR's plate but EXPO plans nothing for it, which is today's state for every hidden item.

### P2a, EXPO: A9 and needs-a-plan read the plate
- A9 builds its list from the words **and** from every DOOR box for that meal and line (recipe ID first, else the shown name), `inName:false` boxes included.
- A plate item EXPO has no recipe or plan for gets the EX-4 needs-a-plan card; its setup sets its chain, as today.
- **Gate** (red on `main`): a frozen board with the strips as a hidden DOOR plate item and the hand-added strips job: A9 reads it as on DOOR's menu; a hand-added food not on the plate still warns; a hidden item with an unknown recipe ID gets one needs-a-plan card. `ux_diff` 0/0/0 on today's data (no meal has `inName:false` yet).
- **Order:** after P1. Back-compat: with no `inName:false` box, every reading is as today.

### P2b, EXPO: planning reads plate items by recipe ID
- In `decomposeMenu`, a DOOR box whose dish no word component holds (`inName:false`, or a linked box the words don't name) emits a job for that meal and line by its recipe ID, routed by its own recipe as K6 parts are. A component the words already hold is not planned twice (K6's de-duplication). A box with no recipe ID makes the needs-a-plan card, never a guess from its words.
- Older meals with no plate list plan from the words, unchanged.
- **Gate** (red on `main`): the frozen Wk3 SAT lunch with the hidden strips item plans exactly one strips job, at Rex, on the day, with no thaw and no van; every other job identical. `ux_diff` 0/0/0 on today's data. A hand-added job matching a planned plate item is reported, not doubled.
- **Order:** after P2a.

### P3, CODEX: the strips record
- Fajita Chicken Strips: tagged halal; marked bought; allergens `null` (label not checked) unless Jason confirms the label (call C1); production as Rex makes them: cooked at Rex on the day, from frozen or thawed in the fridge, **no thaw job** (Jason). Check that chain `bonelessChicken` makes no thaw or Bloor step for a Rex cook site; if it does, use the chain EXPO plans a same-day Rex cook with.
- `plannerDBKey` stays null: EXPO already resolves it by recipe ID (the HUB card's `recipeRef` is resolved).
- Through a data edition; the shared Library copy saved to match (Option C: a removal travels only with its confirmation; `null` over "None" removes no allergen).
- **Gate** (red on `main`): the edition's gate checks the record's halal tag, label state and production; EXPO's cross-repo check plans it with no thaw step.
- **Order:** any time; before P4.

### P4, the trigger case's data
- DOOR Wk3 SAT lunch: a strips plate item (linked `fajita-chicken-strips`, `inName:false`, in the free `xtra` box; call C3); not on the vegan plate. Jason's loose Chicken tick leaves `_slots.plate` (the item carries it). Rex's words unchanged.
- The main stays linked to Garden a la King (call C2): it is the sauce Bloor actually cooks and bags, and its allergens are the sauce's. The words "Chicken a la King" stay as shown.
- EXPO's hand-added strips job goes, **only once P2b is on main**, so the board never loses the strips.
- **Gate** (red on `main`): DOOR data gate (the item, the tick moved, no word field changed, routing counts unchanged); EXPO: the board plans one strips job from DOOR with no hand-added job left, `ux_diff` showing only that swap.
- Republish EXPO once after the DOOR publish.

### P5, later, needs Jason
Retire EXPO's "Made of parts" (A3 composition) in favour of DOOR's plate, and point hand-adding menu food in EXPO to DOOR. Decide K6 `servedWith` at the same time (call C6).

## 6. Calls for Jason

| Call | Question | Lean |
| --- | --- | --- |
| C1 | Has anyone read the strips' package label? | Not yet: record `null` (check label). DOOR then shows "check label" for allergic residents, which over-warns, never under. Read it once and save it. |
| C2 | The main: keep Garden a la King, or a new "a la King sauce" record? | Keep it. It is the sauce Bloor cooks, with the sauce's allergens; a second record would copy it. |
| C3 | Where does a hidden item sit? | The free regular box (`xtra`) now; a list box ("Also on the plate") only when a meal needs more than one. |
| C4 | Fix the strips record by data edition or by a CODEX Save? | Data edition (it is a seed record; the feeds EXPO reads come from the seed), with the shared copy saved to match. |
| C5 | When does the hand-added EXPO job go? | Only after P2b is on main, in P4. |
| C6 | CODEX `servedWith` (K6) and EXPO's Made of parts meanwhile? | Both stay until P5. DOOR's plate wins where both name a part (K6 already skips a part the meal has). |
| C7 | The halal plate for this meal | No halal version needed: the strips are halal and the meal is marked halal-certified, so halal residents eat the regular plate. |

## 7. Risks

- **The planning change in EXPO must not move today's board.** P2a and P2b each run `ux_diff` on today's data and must read 0/0/0; only P4 moves the board, by exactly the strips swap.
- A hidden item is easy to miss on DOOR's screen: the meal card and What changes name it (P1).
- A linked box the words don't name exists on some meals today (a side named another way). P2b plans it only when no word component holds its recipe; the gate's census on today's 84 meals must show zero new jobs.

## 8. The chili cheese dogs

Name: "Chili Cheese Dogs" (Rex's words). On the plate: the chili (beef; Vegan Chili on the vegan plate), the dogs (pork; the halal dog on the halal plate), the bun, the cheese, the toppings, each a plate item with `inName:false` where the words don't say it. Each links its record; each is planned from its own facts (the vegan chili bagged on the AM van stays EXPO's). That replaces the A3 composition EXPO's dish-parts plan built for this meal, which is P5.

## 9. Rulings index

One line in `HOUSE_RULINGS_INDEX.md` (Recipes, flow and food facts): "Plate items", 2026-11-30.
