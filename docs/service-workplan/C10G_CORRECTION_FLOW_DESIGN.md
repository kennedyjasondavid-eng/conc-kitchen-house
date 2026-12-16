# Design: correct a recipe once (C10g, with C12b)

**Status: PROPOSED DESIGN. Not built, not ruled.** Written 2026-12-16 by a supplementary session (work stream D). Every recipe, dish, kitchen and number below is invented. Nothing here changes an app, a data file, a printed sheet or an established kitchen decision. The calls in §8 wait for Jason. Main owns the register, decisions and status.

**Reads:** [the C10g finding](C10G_ONE_RECIPE_CORRECTION_FINDING_2026-12-16.md) (the twelve steps; not repeated here). CODEX `index.html` and `docs/plans/CODEX_QUIET_LIBRARY_PLAN_2026-12-06.md` at e5c7842. DOOR `index.html` at current main 0225e2c, which is byte-identical in `index.html` to the comparison point ae86301. HOUSE governance at 36de62d. Line numbers below are at those commits.

**Rulings this keeps:**
- **Save is publish.** The CONC Library copy is canon for DOOR.
- **Quiet Library Q2 and Q3.**
  - Q2: one owner per recipe.
  - Q3: an update settles its overlap with the Library before it ships, and safety lines and allergen additions always go in.
- **RF1b.** The data edition and identity approvals.
- **Option C.** An allergen removal travels only with its confirmation.
- **Decisions 24 (C12b).** Menu-first or recipe-first; a link is offered with its allergen and diet effects and is never made silently.
- **Decisions 42(a) and 43.**

**Working terms (shared with C10e).**
- **Recipe yield** is what the recipe as written makes.
- **Kitchen yield** is a deliberate local choice to make a different amount.
- **Cooking today** is what today's cook needs.

C10e (work stream B) owns how to cook *Cooking today*. This design owns only **what survives a recipe edit**.

---

## 1. The C10f outcome this design assumes

As supplied by Main and Jason on 2026-12-16:
- CODEX #500 merged (e5c7842).
- The CONC Library save landed (shared-library 3cba8e4b).
- Jason linked DOOR's Week 4 Wednesday stew (the slot Decisions 43 names) to Beef Stew in DOOR, and found the linking "easy and clear".
- **Dairy did not come across automatically.** Jason ticked it by hand.
- **Main is investigating why.**

**Main's recorded finding** (HOUSE #213, C10f row; open at the time of writing; not repeated here):
- It was not the recipe, the Library or the link logic.
- DOOR still held the CODEX recipe files from before the correction when it published the link. That was either a page opened earlier and not reloaded, or that computer's kept copies; the repositories cannot tell which.
- The link also cleared the box's own beef, carb and halal ticks (the meal's ticks kept them). Call 4 covers that kind of loss.

This design **does not depend on that finding**. It aims to make a missing allergen addition visible at more than one point. Each check states which causes it can and cannot see (§9). EXPO's republish and the checked plating sheet are **assumed not yet confirmed**. Nothing here infers Library or DOOR publication from CODEX #500 alone.

## 2. What already works, and stays

These controls are good. The design builds on them rather than replacing them.

| Control | Where | Keep because |
|---|---|---|
| Linking is easy and clear (Jason, 2026-12-16) | DOOR Edit Menu search (`doorSlotSearchGroups` 31915, ranked; plate-rule refusals greyed) | The first-hand verdict on the flow |
| "CODEX lists Milk, not ticked here", with **Add them** | DOOR `doorSlotRecipeChanged` 29386, `slotAddCodexTicks` 29406 (U2) | The drift signal and its one-press answer already exist. Nothing is added by itself. |
| Option C overlay | DOOR `doorOverlaySharedRecipes` 1877; CODEX `_cxSeedMergeAllergens` 52830 | A removal never travels without its stamp |
| "Label not checked" shown, never read as safe | DOOR `doorPlatesLabelUnchecked` (defined 20759, used on the sheet at 35632), `doorSlotLabelState` 26838 | Uncertainty stays visible |
| Vegan and halal plates take slot ticks **plus the live recipe's allergens** | DOOR `getVegAltSlotAllergenStr` 28191 | A precedent for a reader that does not rely on a copy (see §8, call 1) |
| "Changes on this computer have NOT reached the kitchen" | DOOR outbox, `doorDeviceCapability` 9818 (banner text 9935) | Interrupted DOOR publishes are already loud |
| Where a recipe lives: *shared / not sent — try again / this version not sent* | CODEX `_cxSharedReachState` 60421, status line under the title | Interrupted Library saves are already loud on the saving device |
| Labelled menu-name suggestions with reasons and diet rails | CODEX `_cxResolveMenuName` 47696, `_cxMenuDietFit` 47411 | The right shape for offering a link without making it |
| Rows an update only adds travel and the Library yield is kept | CODEX #500 (Decisions 42(a)) | The first half of "a kept choice survives an edit" |
| One question per field, on its recipe (Keep mine / Use theirs) | Quiet Library Q4, `_cxRecipeQuestionHtml` | The right place and shape for a real conflict |

## 3. What a correction cannot yet carry

These are facts from the code, not a diagnosis of today's Dairy.

1. **A slot keeps a copy of the recipe's allergens.**
   - The copy is made when the slot is linked (`doorLinkFlags` 26781).
   - Linking the same recipe again keeps the old ticks (32367, `doorKeepCapturedFlags` 26862).
   - Linking a typed dish takes fresh ticks from DOOR's recipe list. It keeps only Mushroom, Beans and ticks found in the dish's words (`DOOR_NON_CODEX_TICKS` 26780). Any other tick made by hand is dropped.
   - The "not ticked here" signal below compares the slot with that same DOOR recipe list (`doorSlotRecipeToday` 26829). If the list itself lacks a family, the link and the signal miss it together.
   - The regular plating sheet reads the meal's stored ticks (`doorPlateFacts` 35546, line 35578), not the recipe. Those ticks gain a family when someone opens and saves that meal, or answers it in the walk-through.
2. **The "not ticked here" signal is easy to miss.**
   - It appears only inside an open meal.
   - It appears only for a slot linked with a recipe id; a name-only link says "confirm recipe" instead (29094).
   - Nothing lists such slots across the menu.
3. **A typed dish with a similar name is offered as a link only on a near-exact match** (`doorRecipeSuggestionFor` 31932: case, punctuation, "&"/"and" and plurals). CODEX's lookup already offers wider labelled suggestions.
4. **A deliberate local choice has no name.**
   - Nothing on the record tells a kept Kitchen yield apart from a missing row. `_cxSeedLibraryOwns` 46114 is computed, not recorded.
   - The settlement lives in the release script's files.
   - After #500, an added row travels. A *changed* or *removed* row still reopens the yield as one block.
5. **Nothing says what a correction still owes downstream:**
   - DOOR's republish
   - EXPO's republish
   - sheets printed before the change

   Each is loud only in its own app, if at all.

## 4. The invented example

This is the same base as C10e: a base recipe makes 100 portions, a kitchen deliberately keeps 120, and today's cook needs 60.

- **Recipe "Garden Chowder"** (id `garden-chowder`).
  - Recipe yield: 100 portions.
  - **The correction** is made to the recipe itself: the CODEX recipe, through a data edition within RF1b, as C10f was. It adds a 2 lb butter row, a roux step in step 3 and **Milk**. Nothing else changes.
  - Under Q3 the correction is settled against the Library copy before it ships (Quiet Library plan Q3: Pages reports an owed shared save).
  - If a lead edits the Library copy directly instead, nothing has to be settled. The "Where this correction goes" receipt and DOOR's list (§5) still apply.
- **The CONC Library copy (Kitchen yield, a deliberate choice).**
  - A lead keeps 120 portions.
  - It was independently edited last week: step 5 now says "finish with chopped chives" in place of "parsley", and the corn row reads 9 lb.
- **Menu slot A: linked.** Week 2 Tuesday lunch main, linked to `garden-chowder`. Ticks were copied at link time with no Dairy. *Cooking today* is 60.
- **Menu slot B: typed, unlinked, with a similar name.** Week 3 Thursday dinner, typed as "Garden Corn Chowder". Its ticks were typed by hand: Mustard, and no Dairy.
- **Paper.** A plating sheet for Week 2 Tuesday was printed this morning, before the correction.
- **Interruption.** The lead's tablet loses its connection after the Library save. DOOR's republish is not done.

## 5. Before and after

### Before (today's mechanics, on the invented example)

```
CODEX data edition · Garden Chowder        [butter row, roux step, + Milk]
  Library check (release script, settlements file):
    butter row         → added, Kitchen yield 120 kept   (#500)
    step 5 wording     → Library keeps its own (Q2), silently
    (had the edition changed the corn row: the yield block reopens whole)
  Library save (a script, on approval)  →  shared ✓
  (no word about where the chowder is on the menu, or what is still owed)

DOOR · Week 2 Tue lunch (opened by chance)
  Garden Chowder   ⚠ CODEX lists Dairy, not ticked here   [Add them]
DOOR · Week 3 Thu dinner
  Garden Corn Chowder   (typed; no suggestion: words differ)   ticks: none
Plating sheet · Week 2 Tue   (printed 07:40)   Allergens: —      ← no prompt
```

The lead has to remember to open DOOR, find each meal and reprint, and decide what to do about a dish that only *sounds* related.

### After (proposed)

**CODEX, on the Library recipe, when the correction is settled. One question, only if a kept choice is touched:**

```
┌ Garden Chowder · a recipe correction to settle with the CONC Library ┐
│ What changed:  + Butter 2 lb · step 3 makes a roux · + Milk          │
│ Kept here (not changed by this correction):                          │
│   Kitchen yield 120 (Recipe yield 100) · step 5 "chives" · corn 9 lb │
│                                     [Save to the CONC Library]       │
└──────────────────────────────────────────────────────────────────────┘
```

No question appears, because nothing in the correction touches a kept choice. If the correction had also changed the corn row, it would ask once: *"The recipe now says corn 8 lb at Recipe yield 100. This kitchen keeps corn 9 lb. Keep 9 lb / Use 8 lb."* The yield is never reopened (call 3). How 2 lb reads at 120 or at 60 is C10e's.

**CODEX, after Save. "Where this correction goes" (a receipt kept on the recipe):**

```
Garden Chowder · correction 16 Dec 10:52 · + Milk
  ✓ CONC Library           saved 10:52
  ◷ DOOR menu              1 linked dish to confirm (Wk 2 Tue lunch)
  ?  Not linked             "Garden Corn Chowder" (Wk 3 Thu dinner) may be this recipe
  ◷ Printed before this    Wk 2 Tue plating sheet, 07:40  → affected paper (B30e)
  –  EXPO / HUB            follows DOOR's republish
  Nothing here is marked done until DOOR's own files say so.
```

**DOOR. "Recipe changes to confirm" (one list for the whole menu, opened from the meal list):**

```
Recipe changes to confirm                                         2
─────────────────────────────────────────────────────────────────────
Wk 2 Tue lunch · Garden Chowder (linked)
  Recipe now lists MILK → not ticked here            [Add Dairy]
Wk 3 Thu dinner · "Garden Corn Chowder" (typed, not linked)
  Could be: Garden Chowder — shares "garden", "chowder"
  Linking would ADD: Dairy.   Would DROP: Mustard (ticked by hand; call 4)
  [Link to Garden Chowder]   [Not now]   (never linked by itself)
DOOR's recipe list vs the CONC Library: agree for Garden Chowder ✓
─────────────────────────────────────────────────────────────────────
Until Dairy is added, the Wk 2 Tue sheet reads:
  "Milk — recipe changed 16 Dec, not yet confirmed"    (§8, call 1)
```

**After the interrupted save (the lead returns the next morning):**

```
Garden Chowder · correction 16 Dec · + Milk
  ✓ CONC Library    ✓ DOOR menu (Dairy added 17 Dec 08:05, published)
  ◷ Printed before this: Wk 2 Tue plating sheet → affected paper (B30e)
  –  EXPO / HUB      follows DOOR's republish; not confirmed here
  ?  Wk 3 Thu "Garden Corn Chowder": not linked, kept as typed
     (a remembered "Not this recipe" is call 5)
```

## 6. Conflict table

Who answers, and where. "Kept" means it survives the edit without a question.

| # | Situation (invented example) | Outcome | Who answers, where | Rests on |
|---|---|---|---|---|
| 1 | The correction adds Milk; the Library copy lacks it | Goes in, no question | Nobody | Q3, Option C |
| 2 | An edit drops an allergen family with no stamp | Does not travel; the family stays everywhere | The lead confirms in CODEX, once | Option C |
| 3 | A butter row is added; the Library keeps Kitchen yield 120 | The row is added, 120 kept, and "Kept here" is shown | Nobody | #500; **named choice proposed (call 3)** |
| 4 | The correction changes a row the kitchen also changed (corn 8 vs 9) | One question on that row; the yield is not reopened | Recipe lead, on the recipe | Q4 shape; **changes Q3's "a yield settles whole": call 3** |
| 5 | The correction changes a row the kitchen did not touch | The row travels; Kitchen yield kept | Nobody | **Call 3** (needs a stored base version to tell "untouched") |
| 6 | Step wording changed on both sides (step 5) | One question per step: Keep mine / Use theirs | Recipe lead, on the recipe | Q4 |
| 7 | A safety line (temperature, hold, reheat) changes | Always goes in | Nobody; a safety owner reviews the edition | Quiet Library Q-B, C10a |
| 8 | Slot A is linked; the recipe now names Milk | Listed to confirm; the sheet shows Milk as unconfirmed | DOOR lead, in the menu-wide list | U2; **call 1** |
| 9 | A linked slot has an extra tick the recipe lacks | Kept when the same recipe is linked again; never removed by a recipe edit | Nobody | `doorKeepCapturedFlags` 26862 |
| 9a | Typed slot B has a hand tick (Mustard), then is linked | Today the tick is dropped (26780–26781). The proposal shows "Would DROP" before linking; whether to keep hand ticks on link is call 4 | DOOR lead | **Call 4** |
| 10 | Someone unticked a recipe-named family on slot A | Today this looks the same as row 8. Proposed: a reason is recorded, and it shows as "Unticked here: reason" | DOOR lead | **Call 2** |
| 11 | Slot B is typed, with a similar name | Never linked by itself; offered with "would ADD Dairy" first. Remembering "Not this recipe" against its words is call 5 | DOOR lead | C12b; *remember an answer against its facts* (INSIGHTS) |
| 12 | A slot linked by name only (no recipe id) | "Confirm recipe" first; it does not follow corrections until confirmed | DOOR lead | 29094 |
| 13 | The recipe's label is not checked (allergens unknown) | "Label not checked", never safe | Recipe lead checks the label | 35632 |
| 14 | The Library save is interrupted | "Not in the CONC Library: not sent — try again"; the receipt shows the Library step owed | Saving device | `_cxSharedReachState` |
| 15 | DOOR's publish is interrupted | "NOT reached the kitchen"; the receipt shows DOOR owed | DOOR device | DOOR outbox |
| 15a | DOOR holds a recipe list older than the CONC Library (a page not reloaded, or kept copies) | Before linking, show the list's age and source and offer a reload. Whether to block a link from a list known to be older is call 6 | DOOR lead | **Proposed**; Main's C10f finding (#213) |
| 16 | A sheet was printed before the correction | Listed as affected paper; *what to do with it* is B30e's | Plating lead | B30e §4 categories (Replace, Review, Lead check; proposals) |
| 17 | Kitchen yield 120 against Cooking today 60 | Untouched by a correction; scaling is C10e's | n/a | C10e (stream B) |

## 7. Whose day changes

- **Recipe lead.**
  - Makes the correction once, in CODEX.
  - Sees what was kept and where the correction still has to go.
  - Answers at most one question per field both sides changed.
  - No settlements file, no fixture work.
- **Menu or plating lead.**
  - One list replaces opening meals one by one, and finding a missed Dairy by luck.
  - This is new work. It replaces hidden work, and each line takes one press.
- **Cook.** No change, apart from correct paper sooner.
- **Jason.** No longer the integrator between apps for a one-fact correction.
- **No work moves** from CODEX to DOOR. The confirm step already exists in DOOR (U2), and the list gathers it in one place.

## 8. Calls for Jason (held, with leans)

1. **The plating sheet before a DOOR lead confirms** (safety output).
   - Should a family the linked recipe now names show on the regular plating sheet as "Milk: recipe changed, not yet confirmed", rather than not at all?
   - Vegan and halal plates already read the live recipe (28192).
   - *Lean: yes. An addition shows at once; a removal still needs Option C.*
2. **Unticking a recipe-named allergen on a slot** (safety input).
   - Should it need a short reason, so that it is a named choice and not drift?
   - *Lean: yes.*
3. **Kitchen yield as a named choice on the Library record** (data shape, and a change to Q3).
   - Should the Library record a deliberate yield or row value (by whom, when, why), so that a correction can tell a choice from an omission?
   - With it: a changed row asks one question rather than reopening the yield whole (rows 4 and 5), which needs a stored base version.
   - *Lean: yes, designed with C10e's terms; built only after the first slice.*
4. **Hand ticks when a typed dish is linked** (safety input).
   - Today, linking keeps only Mushroom, Beans and word-found ticks. Should linking keep every hand tick on the slot, in the way the walk-through already keeps meal ticks add-only (21419)?
   - *Lean: yes (add-only); the first slice only shows the drop.*
5. **Remembering "Not this recipe"** (new stored answer).
   - Should DOOR keep that answer against the dish's words, and ask again only when they change?
   - *Lean: yes, later; the first slice offers "Not now" only.*
6. **Linking from an older recipe list** (safety input).
   - When DOOR knows its recipe list is older than the CODEX files now served, should it refuse a link until the list is reloaded, rather than only showing the age and offering a reload?
   - *Lean: refuse, with Reload beside it; the first slice only shows the age and offers Reload.*

Each of these is a proposal. None is a new rule until Jason rules.

## 9. Proposed first slice

**DOOR: "Recipe changes to confirm", one read-only list for the menu.**

**What it lists.** Across every published week:
- Every linked slot where `doorSlotRecipeChanged` names a family.
- Every name-only link.
- Every typed lunch or dinner dish, with labelled suggestions of the CODEX kind (reason shown, diet rails kept). Each shows what linking would add and drop first.
- **One recipe-list line:** for each linked recipe, whether DOOR's built recipe list names every family in DOOR's own copy of the public Library file (`library_public.json`, fetched at 1710, kept copy at 2006). The line also says which copy was read: live, or kept from what time. DOOR builds its list by laying that copy over the CODEX list (`doorOverlaySharedRecipes`, used at 1936). So this line catches an overlay that did not apply, such as a name that did not match or a skipped record.

**What it can and cannot see.**
- It can see an addition that reached DOOR's recipe list but not a slot.
- It can see an overlay that did not apply.
- It shows, but cannot judge, a Library copy that is a kept, possibly stale, copy.
- It cannot see a public Library file not yet rebuilt after a Library save, a family missing from the Library copy itself, or a correction that never reached the CONC Library. Slice 2 reads the CONC Library from CODEX's side.
- Main's C10f finding (#213) points at exactly this blind spot: DOOR held older CODEX files. So the slice also does the following:
  - Its header names the age and source of DOOR's recipe list ("CODEX recipes: read 08:12 / kept copy from 15 Dec"), the way DOOR's CODEX badge already says Cached.
  - It offers **Reload recipes** when the list was read before CODEX's served files changed.
  - Its gate adds this case: a slot linked from a recipe list older than the Library copy is flagged.
  - Checking whether the served files are newer is one extra live read. If it cannot be made, the line says "could not check", never "current".

**Its actions.**
- The existing ones: **Add them**, and **Link** through the existing `slotSelect` refusals.
- One new action: **Reload recipes**, which reads DOOR's recipe files again, as a page reload does.
- "Not now" is session-only.
- The read time it shows is new (DOOR records none today).
- The CODEX feed and the Library copy each show their own state: live, kept or offline.

**What it does not change.** The plating sheet, how linking sets ticks, any stored data shape or any rule. It is not a safety output.

**Why first:**
- It reuses DOOR's own signal.
- It gathers work a lead already does into one place.
- It needs no ruling: it shows and offers. Blocking a link waits for call 6.

**Its gate**, written to fail on main first, on invented data with live reads and writes off:
- Link an invented recipe whose Library copy names Milk to a slot without Dairy. Dairy is either ticked, or the slot is listed.
- DOOR's recipe list without Milk, but the Library copy with it: the recipe-list line flags it.
- A similar typed name is offered, never linked, and its "Would DROP" shows a hand tick.
- An extra tick on a linked slot survives linking the same recipe again.
- A label that is not checked never reads as safe.

**Next slices, in order:**
- (2) CODEX's "Where this correction goes" receipt. It reads DOOR's published `menu_current.json` slot links, which CODEX already reads; it marks nothing done that DOOR's own files do not show.
- (3) Calls 1, 4 and 5 on Jason's rulings.
- (4) Call 3 with C10e.
- (5) A small-correction path through the data edition within RF1b. This is the finding's "release machinery" point, which needs its own investigation and is not designed here.

## 10. Not covered here

- The cause of today's Dairy (Main).
- How to cook 60 (C10e, stream B).
- Which sheets to withdraw or reprint (B30e, stream C).
- The data edition's approvals and fixtures.
- Multi-site menus.
