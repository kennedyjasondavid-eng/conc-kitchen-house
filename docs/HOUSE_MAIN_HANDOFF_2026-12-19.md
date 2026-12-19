# HOUSE: Main handoff, 2026-12-19

From Main 7 to a fresh Main session, at Jason's request: "Please prepare a complete continuity handoff for a fresh Main session … No new implementation."

This note says where everything stands and what to do next. The detailed record is in [the 2026-12-19 checkpoint](HOUSE_MAIN_CHECKPOINT_2026-12-19.md), the [rulings index](../HOUSE_RULINGS_INDEX.md) (all 2026-12-19 lines), [Decisions](service-workplan/Decisions.md) 74 and 77, the [register](service-workplan/Register.csv) (D30f, A29a) and [the hold-limit conflict list](HOUSE_HOLD_LIMIT_CONFLICTS_2026-12-19.md). The earlier picture is in `HOUSE_MAIN_CHECKPOINT_2026-12-17_late.md`.

**Verify against current main before acting.** Revisions at handoff:

| Repo | main | Main 7 branch `claude/cool-ptolemy-4xhffm` |
|---|---|---|
| DOOR | `5078ee8` (O24 merged) | `2cab2ad`, fully merged |
| CODEX | `436cbeb` | `b8eebc5`, **work in progress**, PR #505 |
| HOUSE | `a0cbfe6` | this record PR #254 |
| EXPO | `e1b1e7f` | none (read only) |
| HUB | `470b072` | none (read only) |

## 1. Completed (approved, merged, verified)

**O24, DOOR: an anaphylactic resident's own plate.** [DOOR #399](https://github.com/kennedyjasondavid-eng/conc-kitchen-door/pull/399).
- **The ruling** (Jason, 2026-12-19): a resident with a recorded anaphylactic conflict on the plate they are actually seated on is held off that plate AND has a red stop on their row. Naming an alternative or acknowledging a warning does not establish suitability. Nobody disappears from the count.
- **The scope** (Decisions 76 (a)–(f), ruled 2026-12-19):
  - (a) no download block for a hold caused by the plate alone;
  - (b) a roommate is held only when the plate they sit on records the other resident's allergen;
  - (c) a kitchen-named plate that records the allergen holds the resident, superseding slice B's "seats unchanged" for a recorded conflict;
  - (d) regular-meal holds keep today's row and separate meal;
  - (e) verification stays a site procedure, with no acknowledgement button;
  - (f) the new wording is approved.
- **What prints:**
  - the row reads "ANAPHYLACTIC · Held off the <plate> plate · UNRESOLVED — Do not serve the <dish> (<allergen>). Supervisor to confirm an alternative before service.";
  - the banner names the plate;
  - the section line never offers the named separate meal as their meal;
  - in a mixed meal, NOT READY lists only the rooms the regular meal holds.
- **Approval and merge:** Jason approved it as food-safety owner at `2cab2ade`. It was squash-merged as `5078ee8`, and the tree is identical to the approved commit.
- **Verified:**
  - the Pages deploy is green, and the served `index.html` sha256 matches `5078ee8`;
  - DOOR tests passed on main;
  - gate `tests/browser/o24_plate_hold.mjs`: 37 checks, 22 red on `fc4f846`;
  - node lane 1494/0;
  - browser lane 108/109, where the one failure is A29a below;
  - four independent review rounds, each folded and rechecked.
- **Records:**
  - register D30f (Done, SHIP);
  - refinement archive edition `docs/refinement-archive/2026-12-19/`;
  - evidence `docs/investigations/O24/`.

**Records written** (all in [HOUSE #254](https://github.com/kennedyjasondavid-eng/conc-kitchen-house/pull/254), draft, checks green at `41f788b`; this handoff adds a commit):
- the checkpoint;
- rulings index lines;
- Decisions 76 ruled and removed from the list, with named-alternative suitability carried into 74;
- Decisions 77 partly answered;
- register D30f and A29a;
- the archive edition;
- the hold-limit conflict list;
- the O24 and O25 evidence, including the hold census;
- this handoff.

HOUSE #254 is a record PR. Main may merge a green, reviewed record PR. It has not been merged: Jason has not yet seen this handoff.

## 2. In progress: the CODEX interim 7-day correction ([CODEX #505](https://github.com/kennedyjasondavid-eng/conc-recipe-hub/pull/505), draft, NOT approved)

**Rulings** (Jason, 2026-12-19, rulings index), quoted:
- "Seven days is the maximum we currently use in practice. Ten was intended to provide exceptional planning flexibility, not general authorization for staff to hold food that long. Remove general authorization for ten-day storage from staff-facing instructions, including recipe methods, cards and Guides. Treat seven days as an interim operational ceiling, subject to any shorter applicable limits. Do not represent it as a validated HACCP limit … Keep permanent limits and Decision 77's broader implementation open pending the HACCP inquiry. No merge or deployment without my approval."
- On CCP-3: "Please revise CCP-3 to make clear that no extension beyond seven days is currently authorized. Any future extension would require process-specific validation and explicit approval by the food-safety owner. A validated barrier alone does not constitute authorization. Retain shorter applicable limits and the distinction between an interim operational ceiling and a validated HACCP limit. Recheck the affected outputs and return the final head for approval. Include the shared Library correction for Vegan Baked Pasta in the proposed closeout sequence, with its separate authorization. Keep the older device copies and typed-method discrepancy on the follow-up list."

**What the change does:**
- `CX_HOLD_LIMITS` (in `CONC_Recipe_Data.js`):
  - keeps `vacBagCookChillDays: 10` as recorded and open;
  - adds `interimCeilingDays: 7`;
  - adds `ceilingWords: 'CONC interim operational ceiling, not a validated HACCP limit'`;
  - adds one reader, `staffDays(key)`, which returns min(limit, ceiling) and keeps shorter limits.
- Every staff-facing reader uses `staffDays`:
  - HACCP card CCP-3 and the Hold line;
  - Guides;
  - manual snippets;
  - `STEP_TEXT`;
  - the template `{{days:}}`;
  - the method engine's `{days:}` in `_cxEngineFill`, which also falls back to the ceiling.
- **Data edition `2026-12-19-interim-hold-ceiling`:**
  - two seed methods changed, Vegan Baked Pasta step 6 and Halal Glazed Chicken step 3, from "10 days" to "7 days";
  - feeds rebuilt; `recipe_production.json` and `DOOR_RECIPE_DATA.json` are byte-identical, so EXPO and DOOR do not move;
  - resealed;
  - the approval constants are pre-filled under the repo convention, and the reason says "not approved until he approves the merge";
  - the Vegan Baked Pasta Library settlement now points at the new text.
- **CCP-3 now ends** (the latest commit): "never past 7 days. No longer hold is authorized. A future extension would need the explicit approval of the food-safety owner and process-specific validation, for example a barrier against C. botulinum: a 194 °F (90 °C) cook held 10 min, or a tested pH or water activity. A validated barrier alone does not authorize it; cold chain unbroken on the van". There is no bracket inside a bracket.

**State of the commits:**
- **`7293c5b`, the last reviewed and fully tested head:**
  - full suite with Chromium 593/593;
  - GitHub `tests` green;
  - independent review clean after folds. The review found five browser gates, the Library copy, an engine fallback that failed open, and wording problems; all were folded and rechecked.
  - Before review, a gate-updating subagent found that the method engine still said 10 days in 108 templates and 53 drafts. That is fixed.
- **`b8eebc5`, the head now, WORK IN PROGRESS:** it adds the CCP-3 ruling.
  - Main made the app change and gate checks 5e, 5f and 5g (23/23).
  - A subagent re-pinned the gates to the new sentence and tightened `food_safety_rulings` B6, which had been unable to see a bracket inside a bracket since Fahrenheit-first. It was then stopped for this handoff.
  - Node lane: 455/455.
  - **Owed:**
    - the browser lane and full suite (`node tests/all.mjs --full`);
    - an independent recheck of the CCP-3 change and its re-pins;
    - updating the PR body and the before/after table to the CCP-3 sentence.
  - The subagent's last full run, on the previous CCP-3 wording, was 592/593. The one failure, `save_as_new_n4` T1 (the batch-target lookup), passed on two reruns; it looks like a timing flake and is unrelated.
  - **Note for the recheck:** the subagent reported that the full clone now holds older commits (`cf452cd`, `03ef1ca`). That makes p6a, p7a, p7b and p7c compare against them, so those gates read old "10 days" as today's 7 (`asNow`). CI's one-commit checkout skips those comparisons.

**Proposed closeout sequence** (each step needs Jason as stated):
1. Finish the owed checks above and return the final head to Jason.
2. **Jason's approval of #505, as food-safety owner, at the final head.** Merge it squashed and pinned to that SHA. Verify the merged tree is identical, CI on main, the Pages deploy and the served `index.html`. Record the approval in the rulings index. Do not re-stamp `approvedAt` after approval: that would change the approved commit, and merging is the sign-off under CODEX's convention.
3. **A separate authorization from Jason: the shared CONC Library correction.** The Library copy of Vegan Baked Pasta still says "(10 days from the cook day)". The Library owns that record, so until it is fixed devices show a 10-day method beside a 7-day card. Run `node scripts/edition-library-check.mjs --apply`, show Jason the one owed save, then on his go run `--apply --yes`. This writes `library_shared.json` on the `shared-library` branch. Verify Pages rebuilds `library_public.json` with 7 days. **The correction is not complete until this is done.**
4. Record the closeout: a register row, as a child of a card in `docs/service-workplan/HOUSE.md`; `register_check.py` refuses any other kind of row. Also update the rulings index and an archive edition if it is a natural stopping point.

**Follow-up list** (Jason, 2026-12-19: kept as follow-ups, not built):
- Recipes already saved on a device from older generated methods may still say 10 days, and nothing surfaces them.
- Check & save has no check for a typed use-by past the ceiling. The method and the card can disagree without anyone being told.

## 3. Proposed, not built: EXPO's 7-day planning ceiling (read-only design, waiting on Jason)

This is in the checkpoint under "Interim hold ceiling".
- **EXPO today:** 10 is EXPO's hard stop (placement loop, scoring, default keep, move refusal, board error, Publish hold). 7 is only a soft penalty. The scheduler can place a cook 8–10 days ahead.
- **Proposal:** one profile value, `holdLimits.interimCeiling: 7`, read as min(ceiling, use-by), with the same words as CODEX.
  - Shorter keeps and frozen holds are untouched.
  - New moves past 7 are refused.
  - Saved plans are never moved silently: a "What the board needs" stop holds Publish until a supervisor acts.
  - Raw seasoning and marinade preps are not counted.
  - About eight gates need re-pinning (listed in the checkpoint).
- **Open question for Jason:** do cooked sauces and companions come under the ceiling? Today they are exempt, and `cycle_wrap_lead_gate` pins a Carnitas Sauce 10 days ahead. Not asked yet in a form he has answered.
- **The 14-day `nonBaggedCeiling`** is an EXPO board check only. It was never ruled as a use-by, never reached a published board, and contradicts CODEX's 7. The interim ceiling would cover it; its permanent value belongs to the HACCP inquiry.
- **Current commitments** (published board 2026-12-17, `rel_000065`):
  - nothing past 7 days;
  - 7 vac-bagged cooks sit at exactly 7;
  - one shared-plan SET raises Beef Stew's keep to 8 but does not use it;
  - raw preps run 8 days before their meal, which is not a cooked hold.
  - Device-local Settings were not checked.

## 4. Open decisions and inquiries

- **Decisions 77** (O25, the authority of HACCP instructions).
  - Answered 2026-12-19:
    - Jason establishes and approves CONC's internal food-safety procedures;
    - no formal HACCP plan is in force;
    - practice does not exceed 7 days;
    - 10 was edge-case flexibility;
    - neither his clarification nor the software ceiling approves a limit;
    - **a separate HACCP strategy inquiry is commissioned** (not Main's).
  - **Still open, waiting on that inquiry:**
    - (3) stop or warn when a method is less safe than the table;
    - (4) what the papers say on a contradiction;
    - (5) inside C10a or its own slice.
  - CODEX's broader O25 implementation is held. The O25 evidence is in `docs/investigations/O25/` (the investigators' bundle, Main's reproduction, the hold census).
- **Decisions 74** (the first-principles plate and meal assessment), a separate inquiry being handled elsewhere. Main 7 carried into it:
  - the suitability of a named separate anaphylactic meal for vegan, halal and other residents (Jason, on 76 (d));
  - no app sizes or schedules the separate anaphylactic meal itself;
  - a halal frozen item is sized from the Regular count when Halal is 0 (EXPO `index.html` around 29436/77482, HUB `frozenServeCount`). It over-orders if every halal resident is held.
- **Not Main 7's, seen in memory:** a note records Jason's O28 capacity rulings of 2026-12-19 (oven minutes, labour) from another session. Read it before capacity work.

## 5. Unresolved findings and follow-through

| Item | Where it stands | Next |
|---|---|---|
| A29a: `menu_flow_f6_delivery` fails 3–4 timing checks (V4, V11b, sometimes V15) in the cloud container, on DOOR main too; GitHub CI passes | Register A29a, Proposed, Jason: "separate follow-up" | Investigate on invented data; never loosen the checks. Related: `menu_flow_f6_served_order` H8, also unexplained (checkpoint 2026-12-17 late) |
| EXPO's "plated" premise (Anaphylactic Alternative > 0 proves the lockout ran) is weaker after O24 | Recorded in the checkpoint | Note in EXPO's comment near `_anaphConflictPlatedByDoor`; no behaviour change found |
| DOOR's editor previews: `doorSeatsForFacts` cannot see no-pork boxes, halal sides under an unanswered main, or kitchen-named answered plates. `routeResident` and the editor's anaphylactic count read the regular meal only | Display only; the sheet and workbook hold correctly | Small DOOR slice if Jason wants the previews exact |
| DOOR's start-up "DRAFT — could not be assessed" | It is the plating preview, rendered once while the Plating screen is hidden and before data is ready. Every show or print re-renders it. Not a service risk; the exact start-up error was not pinned | Untidy only |
| O24 untested surfaces | A real print dialog or PDF, the labels workbook, Compliance Review, breakfast and lunch services, linked CODEX recipes on vegan or halal plates | Cover when touching those |
| O24 review notes, kept | The section header lists a held resident's whole anaphylactic list; the no-pork reader reads the no-pork box only; an unanswered halal main plus a pork-named dish skips the halal-side reading | Rare; recorded |
| CODEX `scripts/edition-safety3.mjs` line 55 reads `H.vacBagCookChillDays` | It replays the one-time 2026-11-23 edition only; it writes no current staff text | Leave |
| The 2026-12-17 checkpoint's queue | S5b (DOOR halal wording slice, outstanding, not commissioned); Christmas DOOR findings; Decisions 71, 72, 57–62; C10k; the 13 recipe contradictions; B30d | As listed there |

**Other open PRs (not Main 7's; not touched):**
- HOUSE #173, "Report a problem in every HOUSE app" (draft plan);
- EXPO #737 (staff guide);
- HUB #96 (driver sheet).

## 6. How Main 7 worked (keep)

**Review and approval:**
- One independent review per slice, with a recheck of every fold. Delegated reviewers work read-only on a scratch copy and are given the ruling, not Main's conclusion.
- Every safety change gets a gate written to fail on main first, and the before-and-after is shown to Jason in kitchen words.
- Jason approves safety and data PRs as food-safety owner before merge. Merge squashed, pinned with the API's `sha` parameter, then verify the tree, CI, the Pages deploy and the served file's sha256 against the merge.

**Data and boundaries:**
- Invented data only.
- No operational data change, Library write, publication, merge or deployment without Jason's explicit word.
- Decision 74 stays separate.

**Records:**
- Record rulings in his words in the rulings index the same day.
- Register rows must be cards or lettered children (`python3 docs/service-workplan/register_check.py`). A Done row needs a SHIP or SHIP WITH FIXES verdict.

**Cloud-clone setup:**
- **DOOR:**
  - `git fetch --unshallow`;
  - link `node_modules/playwright`, `xlsx-js-style` and `jszip`, and add `node_modules` to `.git/info/exclude`;
  - browser gates run one at a time, with no code edits mid-run;
  - the full CI list is the `for gate in …` line in `.github/workflows/door-tests.yml`.
- **CODEX:**
  - `npm ci` (pinned Playwright 1.56.1 expects Chromium build 1194);
  - the machine has 1243 at `/opt/pw-browsers`. Point Playwright at it through a scratch folder of symlinks named `chromium-1194` and `chromium_headless_shell-1194` (with the inner `chrome-linux/headless_shell` path), via `PLAYWRIGHT_BROWSERS_PATH`. Do not install browsers;
  - the full suite (`node tests/all.mjs --full`, about 593) takes around an hour;
  - `feed_seal_gate` E2 forbids the edition string in any gate;
  - `reseal` and `edition-library-check` need `git fetch origin shared-library`.
- **Lessons:**
  - A test that lifts one table or function into a sandbox will not see a new helper. Keep new safety logic inside the owner table (CODEX `CX_HOLD_LIMITS.staffDays`) or `typeof`-guard it (DOOR).
  - A plate's CONTAINS line includes allergens carried forward as a precaution. "Recorded" means confirmed, so read `doorSectionContainsShown`.
  - Identity gates (`plain_plate_options`, `library_recipe_lookup_boundary`) byte-compare the 84 frozen real-menu sheets. They are a quick real-data impact check before switching anything off.

## 7. First steps for the next Main

1. Read this note, the 2026-12-19 checkpoint, and the 2026-12-19 rulings lines.
2. Check that HOUSE #254 and CODEX #505 are still open at `41f788b` (plus this handoff commit) and `b8eebc5`, and that DOOR main is still `5078ee8`.
3. Finish CODEX #505's owed checks (§2), with an independent recheck, and return the final head to Jason together with the closeout sequence.
4. Bring Jason the EXPO ceiling proposal and its sauces question when he asks for the EXPO side, then the follow-ups in §5 as he directs.
