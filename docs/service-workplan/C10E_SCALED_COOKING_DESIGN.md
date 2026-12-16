# C10e · Cooking the right amount: proposed design

**Status: proposed design. Nothing here is built, ruled or approved.** It is supplementary session B's design for register row C10e (finished-product assessment 2026-12-15, findings H4 and H5; primary F3.1 and F3.9). No app, data, register, Decisions or shared record changes with it. Main owns the register and recording. Every example is invented. No resident, routing, registry or plating-sheet data was opened.

Read at: HOUSE `36de62d` · CODEX `e5c7842` (`index.html`, `docs/plans/CODEX_METHOD_ENGINE_PLAN_2026-11-18.md`, `docs/plans/CODEX_SCALE_BY_PERCENT_AND_WEIGHT_PLAN_2026-12-11.md`, the scaling and Cook mode gates) · HUB `2bdc76e` (`CONC_Production_Hub.html`, the recipe link only). Function names below are at those commits.

**Not a duplicate.** The scale plan (S1–S5, finished 2026-12-12) scales *ingredient amounts* through one factor core and says, in its §2.6, that it touches no method text. The method engine plan owns how steps are *written*, not how a written step reads at another count. No document covers cooking a scaled batch. Session D's C10g design covers what survives a recipe edit. This design depends on none of D's draft.

## 1. The problem in one sentence, and whose day changes

A cook asked for 60 gets ingredients for 60, steps written for the full batch and a Cook mode that will only cook the full batch. So they do the arithmetic in their head at the stove, or cook the whole batch.

| Role | Today | With this design |
|---|---|---|
| **Cook** | Halves or scales every step amount mentally. Counts pans unaided. Cook mode refuses any count but the written one. | One number on every surface. Step amounts CODEX can prove are shown for today's count. Everything it cannot prove says so in words at that step. |
| **Supervisor** | Cannot see at a glance whether a sheet or phone is at today's count. | The phone and the printed card say "Cooking 60" and which rows and steps stay as written. |
| **Recipe lead** | Nothing changes. | Nothing is required. Optional later: a step that fails the proof can be reworded to name its ingredient. That is improvement, never a precondition. |
| **Driver, planner** | Not affected. | Not affected. No work moves to them. |

Work pushed elsewhere: none in the first implementation. A later pan-capacity fact (§7, stage 3) would ask the recipe lead to record capacity once per recipe, through a data edition.

## 2. Working terms

Shared with session D, defined here for cooking only.

- **Recipe yield**: the portions the base recipe's amounts make (example: 100).
- **Kitchen yield**: the portions a kitchen's own copy is written for (example: 120). A kitchen copy's amounts are for its own yield (✎ Edit's portions rule, 2026-11-12: changing written portions never rescales, because it corrects the label to match the amounts).
- **Cooking today**: the count this cook is making now (example: 60).

**The one rule for the factor:** factor = Cooking today ÷ the yield written on *the same record whose amounts are on screen*. From the kitchen copy that is 60 ÷ 120 = 0.5. Taking 60 ÷ 100 against the kitchen copy's amounts would cook 72 portions' worth. CODEX already does this: `buildExactWorkingProjection` takes `entry.portions` from the record it scales, unless a caller passes `options.basePortions`, which wins. The design keeps that and adds a test (T1), covering both paths, so no later change can mix one record's yield with another's amounts.

**Working instruction vs reference amount.** A *working instruction* is something the cook does now, at today's count: "add 9 L stock". A *reference amount* is kept for understanding or planning and is not done as written today: "(for 120: 4 pans)". Every number on a cooking surface is one or the other, and the screen must say which. Planning-only means everything on screen is reference, which is today's state for any count other than the written one.

## 3. The trace today, verified

One intended yield (Cooking today 60, kitchen copy at 120), followed from HUB to paper.

| Step | What happens | Where (verified) |
|---|---|---|
| HUB card | The card amount comes from DOOR's plating counts for the serving meal. "Count not available" when unreadable, never 0. | HUB CLAUDE.md, `HUB CARD QTY CONTRACT` |
| HUB → CODEX | The Recipe button opens `?recipe=<name>` **with no count**. HUB stopped sending `&portions=N` (F3a: "a legacy component count does not establish service-date, input or portion-basis compatibility"). HUB's CLAUDE.md "Portion-aware links" rule is stale (already on Improvements). | `rcpUrlWithFallback`, `CONC_Production_Hub.html` |
| CODEX opens | At the written batch (120). The cook types 60 into the planning portions. | `browseViewScaleSet` |
| CODEX read view | Ingredients scale (proportional rows ×0.5). Held and to-taste rows stay, and the read view marks them on their rows: "kept as written when scaled", "as needed", "check this amount" (`REVIEW_WORDS` in the read-view row renderer). The method gets a banner: "Ingredient planning only for 60 portions. Amounts in the steps are for the full batch of 120…" and steps whose text matches a weight or volume pattern get "(for 120)". | `_cxMethodBatchNote`, `_cxMethodAmountNote` |
| Cook mode | The button becomes "Cook original batch (120)". Choosing Cook mode at 60 is refused with a toast. This is deliberate (A2: "a freeform method is never certified adapted by absence of numbers"). | `_cxCookThisRefreshLabel`, `_cxSetRecipeCookingMode` |
| CODEX deep link | CODEX can still take `?recipe=…&portions=N` ("Cook this at N", a link count beats an older session), but Cook mode then refuses at N for the same reason. | `_cxCookLinkPortionsFor`, `_cxLinkAsksText` |
| Paper (Cook's Card) | Sub-line "Scaled: 120 → 60 portions". Rows print scaled. Only rows CODEX could not read are counted ("N items not rescaled — check quantities"). **Held and to-taste rows print their written amount with no mark**: `acceptedCookProjectionRecipe` drops each row's `scalingPolicy` before the card is built. This confirms H5 in code. H5 is a paper gap: the screen already marks these rows. Steps print as written with the batch note. | `_cxPrintTitleModel`, `acceptedCookProjectionRecipe` |
| Reload mid-cook | Cook mode keeps ticks, step and count per dish for 24 hours (`concCookSession:`), cleared on Leave. A reload lands on the read view, not back in Cook mode (F3.8, already on Improvements). | `_cxCookSessionSave` / `Load` |

Two gaps in today's step marking, found in the code:

1. `_cxMethodAmountNote` recognises weights, volumes and a few counted foods. It does **not** mark pans, pieces, portions, or shares in words ("half the stock"). A step saying "divide between 4 deep hotel pans" sits unmarked under a scaled ingredient list. The general line "Batch count, pan count, and equipment capacity require review" (`CX_SCALING_RULES.review`) is the only warning.
2. A step amount with no ingredient row ("stir in 2 L water") is marked "(for 120)" like any other, though the cook cannot look its scaled amount up anywhere.

## 4. Which quantities follow the count

This is the core of the design. Each kind is a rule CODEX applies itself. Nothing is asked of the cook, except where the last column says so.

| Kind | Example (invented) | Follows Cooking today? | Why |
|---|---|---|---|
| Ingredient row, proportional | Lentils 9.6 kg → 4.8 kg | **Yes**, already | `CX_SCALING_RULES`, `_cxScaledExactQuantity` |
| Ingredient row, counted pieces | Chicken legs 120 → 60 | **Yes**, exact. **Not** re-rounded. | Decisions 20: the production target is rounded once, upstream. "Never count an allowance twice." |
| Package row | 6 cans → 3 cans (exact amount beside a whole-pack round-up) | **Yes**, already | B2 package display |
| Held row | Oil for the pan, water for boiling, a spice-mix "part" | **No**: as written, marked "kept as written when scaled" | `CX_SCALING_RULES.hold` |
| To taste / as needed | Salt to taste | **No**: marked "as needed" | `CX_SCALING_RULES.asNeeded` |
| Range | 2–3 bay leaves | **Yes**, as today: both ends follow the count on screen and paper (`_cxAmountDisplay`), and the range is never collapsed to its middle. A range saved for review (manual review) stays as written, marked "check this amount". | A range left at 120's amount beside halved rows is the H5 harm again. Scale plan call C8 is about the Scale panel rewriting a recipe, not the display. |
| Unreadable amount | "a handful" | **No**: marked "check this amount" | `_cxCookUnresolvedRule` |
| Step amount that *is* a row's whole amount | "Add the 9.6 kg lentils" | **Yes**, a derived line "From the ingredient list, for 60: lentils 4.8 kg", **only when proven** (§5) | Same fact as the row |
| Step amounts that split a row | "half the stock (18 L)", later "the remaining stock (18 L)" | **Yes**, each share, **only when the proven shares add up to the whole row** | Split additions are common |
| Step amount with no row | "Stir in 2 L water if too thick" | **No**: reference, marked "for 120" | Nothing to derive it from |
| Per-pan or per-portion figure | "12 legs to a pan", "no more than 4 kg rice a pan", "8 oz a portion" | **Never** | A capacity or serving size, not a batch amount |
| Pan or batch count | "10 pans", "4 deep hotel pans" | **Not in the first version**: reference, marked "count your pans for 60". Later only from a saved capacity (§7). | Text gives no capacity CODEX can trust |
| Cooking time | "Roast about 45 minutes" | **Never** | Same pan, same oven, same time. Fewer pans don't cook faster. More pans than the oven holds means a second round, never a longer time. |
| Temperature (cooking, holding, core) | 375 °F, 165 °F | **Never** | Safety values come from `CX_SAFE_TEMPS` / tokens (Decisions 22, C10a) |
| Cooling stages, use-by, hold limits | 2-stage cooling, 10 days vac-bagged | **Never** | `CX_HOLD_LIMITS`, `CX_SAFE_TEMPS` |
| Seasoning judgement | Salt, strong spice | Scales, with the existing advice | `CX_SCALING_SENSE`: add most, taste, finish |

**Planning-only must stay** (Cook mode at today's count is refused, as now) when any of these hold:

- The yield is unknown (`_cxYieldUnknown`).
- The recipe is held back on food safety by the method engine, or carries an open safety question.
- Any amount-bearing step cannot be proven *and* the cook has not acknowledged the steps that still say the written batch (§6, call B1).
- Cooking today is below the dish's minimum batch, where one is recorded (call B3). There is none yet, so this applies only once a minimum exists.

## 5. Proving a step amount

CODEX shows a derived amount at a step only when it can prove the step's number belongs to one ingredient row. A wrong match is worse than none (CODEX rule: "a lookup that cannot be sure offers a labelled suggestion, never an answer"). The proof is deliberately narrow:

1. **Only proportional rows.** A held, as-needed or manual-review row is never the basis of a proof.
2. The step text names the row's ingredient. The match is on the row's own name (or its head noun), within this recipe's rows only.
3. The step gives a number and unit for it. Reading a number out of free step text is new code: today's amount reader `_cxMeasure` reads a row's `(quantity, unit, name)`, not a sentence. The new reader hands each number and unit it finds to `_cxMeasure`, so units are read one way.
4. **The whole row, accounted for.** Across the method, the proven mentions of that row add up to exactly the row's written amount: one mention of the whole amount, or shares (½, ⅓, ¼, ⅔, ¾) that together make the whole. A number smaller than the whole row counts as a share only when the same step says the share in words ("half", "a third", "the remaining", "the rest"). Anything else (a share with no partner, a smaller number with no share word, shares adding to more or less than the row) proves nothing for that row, and all its mentions get amber lines.
5. **No per-unit wording.** A number followed by "each", "a pan", "per", "a portion", "to a pan" or "in each" is a capacity or a serving, never a share of the batch. It is never proven.
6. Exactly one row matches. Two rows matching ("4 cups" of stock and of water) means no proof.

Rule 4 is what guards against **a stale method**. A recipe rescaled with the Scale panel and saved gets new row amounts while its step text keeps the old ones (scale plan §2.4: the sheet "rewrites amounts but no method text"). With a stock row now 18 L and a step still saying "Add 12 L stock", a share-only rule would read 12 as ⅔ of 18 and tell the cook a wrong amount. Under rule 4 a lone ⅔ with no partner proves nothing, so the step goes amber. The same holds for "4 kg rice in each pan" beside an 8 kg row (rule 5).

A proven step shows the written text unchanged, with one green line under it, labelled as derived: "From the ingredient list, for 60: stock 9 L (half of 18 L)". That keeps worked-out numbers distinguishable from approved instructions (the C10 card's exit). **The written step text is never rewritten.** That keeps the method engine's step model, the method baseline and every authored word untouched, and the cook can always see what was written.

Anything not proven gets one amber line in words, never a bare "(for 120)": "2 L is for 120 and is not on the ingredient list. Add a little at a time." or "Pans: 4 is for 120. Count your pans for 60."

![Harvest Lentil Stew, today and proposed](C10E_SCALED_COOKING_DESIGN/1_stew_cook_mode.png)

## 6. The walkthrough: three invented dishes

**A stew with split additions** (image above). From the kitchen copy at 120, Cooking today 60, factor 0.5. Steps 2 and 3 prove against the lentil and stock rows: the lentils once whole, the stock as two halves that add up to the row. Step 3 names the tomatoes but gives no number for them, so it shows nothing for them: the ingredient list already says 3 cans. Step 5's pan count and step 6's water have no row, so they stay reference with words. The 25-minute simmer stays: a half batch in a smaller pot cooks to texture.

**A counted protein.** Lemon Herb Chicken Legs, one leg a portion. *Cooking today* is a portion count. HUB's card shows EXPO's amount in EXPO's own unit (pieces here, or kg for a dish planned by size), with DOOR's count on a separate line. Turning the card's amount into a portion count is C12's work, after HUB's F3b. It is not CODEX's guess and not the cook's: for drumsticks (two a portion, Decisions 20), typing the card's pieces as portions would double the batch. Once a rounded portion count arrives, CODEX cooks exactly that and never rounds again. "12 to a pan" is a capacity and stays. The pan count (10 for 120) is reference in the first version. With a saved capacity it becomes 60 ÷ 12 = 5 pans. Oven temperature, time and the 165 °F core never move.

![Lemon Herb Chicken Legs](C10E_SCALED_COOKING_DESIGN/2_counted_protein.png)

**The partial last pan.** Baked rice with a written limit of 4 kg dry rice a pan. At 60: 5.4 kg rice, 2 pans. Filling in order leaves a 1.4 kg pan that dries or catches at the written time. Dividing evenly gives 2 × 2.7 kg, each with its share of water, at the written time, checked by texture. Many seed methods already say "divide evenly". This is a kitchen ruling (call B2), not a calculation CODEX should choose alone.

![Baked rice, partial last pan](C10E_SCALED_COOKING_DESIGN/3_partial_last_pan.png)

## 7. Interruptions, reopening and a changed count

| Situation | Proposed behaviour | Today |
|---|---|---|
| Phone locks or the tab reloads mid-cook | Cook mode reopens at the same count, step and ticks. "Back where you were: Cooking 60, step 3." | Session kept, but the reload lands on the read view (Improvements: one rule for half-done work). |
| Cook leaves and comes back the same shift | Same as above, within the existing 24-hour session. | Leave clears the session. Keep that: Leave means done. The one-rule Improvements line covers asking first. |
| Recipe changed since the session started (an edit, a Library update, a seed merge) | The session stores the record's version and yield with the count. On a mismatch, the ticks are **not** reapplied by position. Say "This recipe changed since you started. Check your ticks." D's C10g owns what changed. | Ticks are stored by row position and keyed by recipe name only, so an edited ingredient list can misplace them. |
| The count changes mid-cook (HUB now says 55; the cook already gathered for 60) | Never rescale silently. Show both: "You started at 60. HUB now asks 55." The cook chooses. Ticks stay. | A link count wins over a session, and says so (`scaleNote`). Keep that wording pattern. |
| Some pans are already in the oven | Nothing is recomputed for steps already passed. A changed count applies to steps not yet reached, with that said. | Not handled. |
| Printed card from before a change | The card states "Cooking 60 · from the kitchen copy for 120 · printed hh:mm", so a stale card is recognisable. The paper line design (Decisions 35–41) owns revision wording. | "Scaled: 120 → 60" only. |

## 8. Smallest useful first implementation

Three CODEX children, each one PR, one gate authored red on `main`, one independent review. Main session registers them. No data edition, no feed change, no HUB change.

**C10e-1 · Marks on scaled paper** (display only, smallest). At a scaled count, every row that keeps its written amount says why on its own row, on the printed Cook's Card and the XLSX, in the read view's own words: "kept as written when scaled", "as needed", "check this amount". `acceptedCookProjectionRecipe` carries the row's review state through to the card renderer. The words move out of the read view's local `REVIEW_WORDS` to one owner (beside `CX_SCALE_WORDS`), read by the screen and paper alike. Fixes H5. Cook mode can't show a scaled count until C10e-2, so its marks come with C10e-2. *Who gains:* the cook reading paper. *Risk:* low. Printed output changes, so Jason's approval before merge (paper output rule).

**C10e-2 · Cook mode at today's count** (the one that changes the cook's day). It needs C10e-1.
- A pure prover beside `CX_SCALING_RULES`: `cxProveStepAmounts(steps, rows, factor)` → per step `{ proven: [{row, share, today}], reference: [{text, why}] }`. No DOM, no `state`, reused by the read view, Cook mode and the card.
- Cook mode opens at the working count when §4's planning-only list does not apply. The bar reads "Cooking 60 · kitchen copy 120 · ×0.5".
- Proven steps get the derived line "From the ingredient list, for 60: …". Ingredient rows carry C10e-1's marks. Unproven amounts, pan counts and amounts with no row get one amber line in words. Times and temperatures get nothing new. `_cxMethodAmountNote`'s pattern is widened to pans, pieces and portions only for *marking* (it never derives a number from them).
- The read view and the printed card use the same lines, so the three surfaces agree.
- "Cook original batch (120)" stays offered beside it. Experts keep it.
- The session stores the count with the record's version and yield (§7, row 3).

**C10e-3 · A census before C10e-2 merges** (test file only). Run the prover over every seed and Library recipe at 0.5 and 1.5. Report how many methods are fully proven, partly proven, or have no amount-bearing steps. This tells Jason how often the cook will still see amber, and sets call B1 on evidence. It mirrors the method engine census gate.

**Later, not first:**
- Stage 3, pan capacity as a saved fact (`production.panCapacity: {amount, unit, pan}`). It needs a data edition, the method engine plan's agreement, and Jason's ruling on B2. Only then can a pan count follow the count.
- Stage 4, HUB sends the card's count (C12, after HUB's F3b certifies the portion basis). HUB stays a renderer: it passes the number it shows and never computes one.

## 9. Test cases

Invented data only, in each gate's own fixture. Live reads and writes disabled (`page.route('https://**/*', abort)`), as the existing Cook mode gates do.

| # | Case | Expect |
|---|---|---|
| T1 | Kitchen copy for 120 (amounts ×1.2 of a base for 100), Cooking today 60 | Factor 0.5 from the kitchen copy. Lentils 4.8 kg, not 5.76 kg. Also through a caller that passes `options.basePortions`. |
| T2 | Step "Add the 9.6 kg lentils" (the whole row) | Proven, "From the ingredient list, for 60: lentils 4.8 kg". Step text byte-identical. |
| T3 | "half the stock (18 L)", then "the remaining stock (18 L)" | Both proven, 9 L each, and they total the row. |
| T4 | Shares adding to more or less than the row (half + half + quarter; one half alone) | No step proven for that row. Amber lines. |
| T4b | Stale method: row rescaled to 18 L and saved, step still "Add 12 L stock" | Not proven (⅔ with no partner). Amber line. Red on any share-only prover. |
| T4c | "4 kg rice in each pan" beside an 8 kg rice row | Not proven (per-unit wording), though 4 is half of 8. |
| T4d | A held or manual-review row named in a step | Never proven. |
| T4e | Stale method adding up by coincidence: row now 18 L, steps "Bring the 12 L stock to a simmer" and "add half the stock (6 L)" | Not proven: 12 is smaller than the row and its step names no share. Amber lines on both. |
| T5 | "4 cups" with a stock row and a water row both 4 cups | Not proven (ambiguous). |
| T6 | "Stir in 2 L water" with no water row | Reference: "is for 120 and is not on the ingredient list". |
| T7 | "Divide between 4 deep hotel pans" | Amber "Pans: 4 is for 120". No number derived. |
| T8 | "12 to a full hotel pan", "no more than 4 kg a pan" | Never changed, never marked as an amount to scale. |
| T9 | Every time and temperature in the fixture, and every `{{safe:…}}` / `{{limit:…}}` token | Byte-identical at ×0.5, ×1.5 and ×2. |
| T10 | Chicken legs at 60 from 120 | 60 each. No second round-up. |
| T10b | Drumsticks, two a portion, Cooking today 30 | 60 pieces. CODEX never treats a pieces figure as a portion count. |
| T11 | Oil for the pan, salt to taste, a 2–3 range (default), a range saved for review, an unreadable row | "kept as written when scaled", "as needed", both ends scaled, "check this amount", "check this amount". The same words, read from one owner, on the read view, the card, the XLSX and (C10e-2) Cook mode. |
| T12 | Yield unknown; safety-held recipe; at the written count | Cook mode at N refused (first two). Third is unchanged from today: no marks, no derived lines. |
| T13 | Start at 60, tick 3, reload | Back in Cook mode at 60, step and ticks restored. |
| T14 | Start, then the recipe's version changes | Ticks not reapplied by position. Says the recipe changed. |
| T15 | Session at 60, link asks 55 | Both shown, nothing silently rescaled. |
| T16 | Method baseline | `node tests/method_snapshot.mjs` unchanged: no method text moves. |
| T17 | Existing gates | `cook_mode_gate`, `w6_scaling_paper_gate` (its A2 lines move on purpose, with a dated note), `scale_*` S1–S5, `accessible_scaling_gate`, `recipe_scaling_rounding`, full local suite. |
| T18 | Keyboard and 390 px phone, light and dark | Today lines and amber lines readable. They are text, not colour alone. |

## 10. Calls for Jason (held, not decided here)

| # | Call | Lean |
|---|---|---|
| B1 | Cook mode at today's count when some step amounts can't be proven: allow with amber lines and one "2 steps still say amounts for 120" on entry, or refuse until every amount is proven? | Decide after the C10e-3 census. If most methods prove fully, refuse otherwise (keeps A2). If few do, allow with the entry line, since the amber words are clearer than today's mental arithmetic. |
| B2 | The partial last pan: divide evenly, or fill pans and put the remainder last? Is there a smallest pan worth cooking? | Divide evenly, as written methods already say. A kitchen lead names any minimum. |
| B3 | A minimum batch below which a dish should not be scaled down (roux, braise, a kettle's minimum fill) | No blanket minimum. Record one per dish only where a cook names it. Until then the existing scaling advice covers it. |
| B4 | The printed card's row marks at a scaled count (C10e-1) are a paper output change. | Approve with C10e-1's review. |
| B5 | Pan capacity as a saved recipe fact (stage 3) is a data change and a new field. | Not now. Revisit after C10e-2 is used and the census shows how many methods name pans. |

Kitchen judgement to gather alongside (no staff trial is proposed here): does a half-size stew in a smaller pot need the written simmer time? This design says cook to texture and keeps the time as written. Is "From the ingredient list, for 60" the line a cook reads first at the stove, or is it too long?

## 11. Where this touches other work

- **Scale plan (CODEX, finished):** reuse its factor core, `CX_SCALING_RULES` and `_cxMeasure`. Never a second copy of the arithmetic.
- **Method engine plan (CODEX):** owns the step model. This design never rewrites a step. A structured step-to-row link, if wanted later, is the engine's change.
- **C10a and Decisions 22:** safety numbers come from the owner tables and never follow the count.
- **C10g (session D):** owns what survives a recipe edit. This design needs only the session's version check (§7).
- **C12 and HUB F3b:** HUB carrying the card's count. Until then the cook types it once.
- **Decisions 20:** rounding happens once, upstream, at the production target.
- **Improvements, "one rule for half-done work":** §7's reload row is that line applied to Cook mode. It is not a second list.

## 12. What can continue without a ruling

C10e-1 can be built and reviewed now. Its merge waits on B4. C10e-3, the census (test files only), can be built now. C10e-2 can be built behind its census, and its entry rule waits on B1. Stages 3 and 4 wait.

## 13. Review

Independent HOUSE review of `e1f3a9b` (fresh reviewer session in its own scratch folder, 2026-12-16): **SHIP WITH FIXES**. Its blocker was that a share-only proof could prove a wrong amount from a method left stale by an earlier saved rescale, or from a per-pan figure. That is now folded into §5 rules 1, 4 and 5 and tests T4b–T4d. The rest was also folded:
- the stew image no longer derives the tomatoes, which have no number;
- the "today" panel shows the read view's existing row marks, and one set of words serves screen and paper;
- ranges keep following the count, as they do today;
- the counted-protein unit is stated, the conversion is left to C12, and T10b covers it;
- derived lines are labelled as derived;
- the new step-text reader is named as new code;
- T1 covers `options.basePortions`;
- Cook mode marks move to C10e-2;
- T11 checks that screen and paper use the same words.

Recheck of `132feac` by the same reviewer: **SHIP**, with one minor finding: a stale method could still add up by coincidence (12 L + "half (6 L)" against an 18 L row). Folded: in rule 4 a smaller number counts as a share only when its own step says the share in words, and T4e tests it.
