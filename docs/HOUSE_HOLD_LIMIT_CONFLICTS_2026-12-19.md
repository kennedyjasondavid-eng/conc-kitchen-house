# Staff instructions that conflict with the seven-day practice (for Jason's review)

A frozen snapshot, 2026-12-19. Jason, same day (rulings index): "We don't go past seven days in practice. Ten was intended for edge-case flexibility. Neither this clarification nor the software ceiling approves a limit or an extension." No formal HACCP plan is in force.

This lists what HOUSE tells kitchen staff today that allows keeping chilled food past seven days. **Nothing has been changed.** CODEX implementation is held (Decisions 77), and each line waits on his review. Revisions read: CODEX `436cbeb`, Library `shared-library` `638c469` (118 recipes), EXPO `e1b1e7f`, HUB `470b072`, DOOR `fc4f846`. Census scripts and outputs: `docs/investigations/O25/hold-census-2026-12-19.zip` (the private Library file is not included).

**Root:** one number in each of two apps.
- CODEX: `CX_HOLD_LIMITS.vacBagCookChillDays: 10` (`CONC_Recipe_Data.js:13133`).
- EXPO: the site profile's `holdLimits.vacBagged` and `vacOverride`, 10 (`site_profiles/conc_site_profile.json:217-218`).

## Ranked, most staff-visible first

1. **CODEX HACCP card, screen and print. Generated from the table.**
   - Wording: "ROP vac-bag: ≤10 d @ 40 °F (4 °C), dated from the cook day". CCP-3: "vac-bag use-by 10 days from the cook day … never past 10 days" (`index.html:25494-25498`, `:25528`).
   - Verified with the real card model:
     - 72 of 268 seed recipes, 33 of 118 Library recipes (79 distinct);
     - 70 of 334 templates.
   - Examples: Beef Stew, Butter Chicken, Beef Lasagna Sauce, Pork Griot, Vegan Chili, Beef Chili, Bolognese Sauce.
   - Most of these methods say only "Label and date", so the card is where staff read the 10.
2. **CODEX Guides (screen). Generated from the table.**
   - "Vac-bagged cook-chill: one use-by, 10 days … keeps 10 days from the cook day, and no longer". "Vac-bags: label with … the use-by, 10 days from the cook day" (`index.html:72855`, `:72888`, `:72417`).
   - Read in code, not rendered.
3. **Author-typed methods, printed as written on the Cook's Card. Two recipes.**
   - **Vegan Baked Pasta**, step 6, seed and Library: "'Use by' date (10 days from the cook day)".
   - **Halal Glazed Chicken (for Glazed Ham)**, step 3, seed: "the use-by date (10 days from the cook day)".
   - None says 14 days, weeks or months. One Library storage note correctly says "Use-by 7 days".
4. **CODEX templates (Start a recipe). From the table.**
   - 26 lines in 24 templates render "'Use by' date (10 days from the cook day)". Examples: meatloaf_main, nihari_beef, filipino_pork_adobo, feijoada_regular.
   - Seven other templates use the 7-day chilled value.
5. **CODEX method snippets and the method generator. From the table.**
   - "Cool + vac bag", "Blast chill + vac bag" and "HACCP — bag + label" insert "10 days from the cook day" (`index.html:12745`, `:12746`, `:12771`; `CONC_Recipe_Data.js:13281`, `:13282`, `:13341`).
6. **EXPO supervisor screens. From the profile.**
   - Settings: "Use-by 10 days (vac-bagged) · usual 7".
   - The job panel's "Keeps up to (days)" dial goes to 10.
   - Board card note: "N days ahead — past the usual 7; keeps up to 10 days" (`index.html:26327`). **The scheduler can place a cook 8 to 10 days ahead.**
   - Read in code, not rendered.
7. **EXPO dish data allowing more than 7 days.**
   - `maxHoldDays: 10` on 30 dishes. Vegan Chili is 10; Seasonal Soup and Refried Beans are 8.
   - A cold-advance dish with no value defaults to 8.
   - `nonBaggedCeiling: 14` for chilled food that is not bagged, which the code itself calls "not a ruled use-by".
   - These reach staff through item 6.

## What is not in conflict
- **HUB's published board** (`hub_schedule.json`, 2026-12-17): the longest hold is 7 days, and there is no use-by wording or day count over 7. Verified.
- **DOOR**: no hold wording.
- **Reheat and hot-hold temperatures**: no instruction below 165 °F (74 °C) reheat or 140 °F (60 °C) hot hold in any table, seed or Library method, app, or the published schedule.
- **CODEX's "chilled, not bagged" value**: 7 days.
- **Frozen holds** (30 days) are a separate question.

## For Jason
This list is for review only; he decides what changes. The O25 recommendation (Decisions 77) stays open. The strategy inquiry owns the limit itself.
