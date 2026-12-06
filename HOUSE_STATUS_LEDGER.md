# HOUSE status ledger

> **What this is.** The single owner of _cross-app_ status for HOUSE: versions, phases, schema
> seams, open cross-app lines. Every app's `CLAUDE.md` points here instead of restating these facts,
> so they are written once and can't drift apart across six repos. Where this file and a repo's own
> `CLAUDE.md` disagree, the repo file is newer: reconcile the difference up into here.
>
> **Moved here 2026-10-29** from `~/.claude/CLAUDE.md` on Jason's work computer, so cloud sessions
> (which can't see `~/.claude`) can read it. **Refreshed 2026-10-31** (Jason's ruling, call 12 of the
> CODEX Oct 31 walkthrough: this file is the one owner; every computer's `~/.claude/CLAUDE.md` only
> points here). Each app row was checked against its repo's `origin/main` and live Pages stamps on
> 2026-10-31; each section keeps its own date — re-verify before trusting a version number.
> **Re-checked 2026-11-11** (the ledger audit; Jason: "follow leans"): the DOOR, EXPO, HUB, CODEX and HOUSE
> rows, the reader lists below, and the open lines. PROOF and the DOOR privacy phases 3–4 were not re-checked.

---

## What HOUSE is

**HOUSE** = Hospitality Operations Unified System Engine — CONC's (Christie Ossington Neighbourhood
Centre) unified shelter-catering ops system. Six repos, five apps + one umbrella. The telos: a tool
that **recedes into the work** — fewer staff errors, allergen/anaphylaxis safety checked before
service, the schedule computed once and rendered everywhere.

**Pipeline:** `MISE/CODEX → DOOR / EXPO → HUB`, with **PROOF** reading the feeds for reporting.
- DOOR is **upstream of everything** (resident registry + the menu source).
- EXPO consumes DOOR and produces the schedule.
- HUB is **downstream of EXPO** (renders; never computes).
- MISE/CODEX feeds recipe + allergen + cost data **into** DOOR and EXPO.
- PROOF reads the published feeds (board/funder reporting) and never writes back.

| App | Repo | Names | Role |
|---|---|---|---|
| **DOOR** | `conc-kitchen-door` | KitchenDOOR | Resident registry, routing, plating sheets, compliance. The menu source. |
| **EXPO** | `conc-kitchen-expo` | — | Production scheduler. Menu → multi-site cook/prep/send schedule. |
| **HUB** | `conc-kitchen-hub` | Production Hub | Staff-facing daily board (phone/tablet/print). Renders EXPO's schedule. |
| **MISE** | `conc-recipe-hub` | MISE / Recipe Hub / CODEX | Recipe library + the recipe/allergen feed. |
| **PROOF** | `conc-kitchen-proof` | — | Board/funder reporting (plant-forward %, GHG, etc.). |
| **HOUSE** | `conc-kitchen-house` | umbrella | Landing page + owner of cross-HOUSE governance/knowledge docs. |

All GitHub repos: `github.com/kennedyjasondavid-eng/<repo>`.

---

## Current cross-app state (confirmed 2026-10-31; app rows re-checked 2026-11-11; DOOR, HUB and CODEX updated 2026-11-12; EXPO updated 2026-11-15; every app row re-checked 2026-11-28)

### The standard cutover (the load-bearing cross-app fact)
The kitchen cut over **reno → standard** on **2026-06-26** (DOOR → EXPO → HUB).
- **Standard is the ONLY live operating mode.** Stale `reno` / `reno_rex` requests normalize to Standard.
- **Cycle anchor: `_cycleStart = 2026-06-07`** (Sunday, Week 1). This makes **Jun 28–Jul 4 = Week 4**,
  and Jul 5 wraps to Week 1. In EXPO this is `HUB_CYCLE_START = new Date(2026, 5, 7)`; HUB's payload
  carries `_cycleStart 2026-06-07`.
  ⚠️ A June-2026 hot-fix corrected a wrong anchor (`2026-06-28`) to `2026-06-07`; **do not "re-fix"
  it back.** EXPO owns the anchor and emits the correct one.
  CODEX reads it from HUB's `hub_schedule.json` (`_cycleStart`, LB4, 2026-11-02) and holds no copy of its own.
- The 28-day menu rotation did **not** reset at go-live — only the operating model changed.

### App registry (every row re-checked against `origin/main` on 2026-11-28; each "Latest" cell leads with what is new since the last check, and the older detail follows)

| App | `main` | Version / state | Latest |
|---|---|---|---|
| **DOOR** | `9f5537d` (2026-12-06; last code PR #345) | `DOOR_APP_VERSION` **v31-standard.189** | **2026-12-06, the meal editor (Edit Menu's meal panel), re-checked against `origin/main` `9f5537d`; DOOR PRs #294–#332 (Nov 28 to Dec 4) are not summarized here yet, see DOOR's CLAUDE.md Recent:** **Rise to meet, slices h–l, line done (#341–#345, .185–.189):** Jason, 2026-12-06: "all the control and granularity in the older version, but with a simplified interface that is only present when needed" and "UI must make it clear to user how to access advanced editing" (guidance: `INSIGHTS.md`, "A surface rises to meet the need"). h: **Show every box** opens the full editor, remembered on the computer; i: an empty optional box is out of sight until added ("+ Side" and the like); j: a settled dish reads as one line with Change; k: the When row and the whole-meal grid are one line each; l: a typed main or vegan main box holding several dishes offers Split (the first part keeps every tick; a moved part starts with none and is asked what it contains, and reaches the vegan or halal plate only when that line names it; the spec had its own food-safety review). Every hidden input stays in the page, so Save, the draft signature and the warnings are unchanged (each slice gated on all 84 published meals). Line owner: `conc-kitchen-door/docs/DOOR_MEAL_PANEL_RISE_PLAN_2026-12-06.md`. **Calmer meal panel, slices a–g (#333–#340, .177–.184):** Close stays in view and a click off the side panel closes the meal (asking to save); one list of what the panel asks about; plate cards that open and close; answered dishes fold their allergen buttons; Other plates as one list; sentence case at readable sizes; one check view, and a footer naming every plate a change moves. On screen only: nothing saved, published or printed changes; no schema stamp moved. **Before 2026-11-28:** **2026-11-24 to 2026-11-26 (#290–#293):** Pages builds and deploys in two jobs and retries the deploy (#290); data: Wk1 THU lunch's halal plate names Halal Beef Hot Dog (#291), Wk2 FRI lunch's Vegetarian Chili carries Mushroom (#292); the anaph recipe-binding gate no longer crashes on a sample room that left the registry (#293). **DOOR tests red on main since the 2026-11-27 14:10 publish:** one resident's tags held No Spicy while the restriction text did not, because a word classified in review left `rawRestriction` behind; fixed and healed in DOOR #294 (.142), awaiting merge (found 2026-11-28). **2026-11-19 to 2026-11-22 (#261–#289, .120–.141):** **Compliance Review (2026-11-22, Fiona's screen; line done):** C1 (#282, .135) keeps documentation per restriction (`r.docs`; one writer `doorApplyDocTags`, one reader `doorDocState`; a new intake starts with no answers, an update keeps the answers for the restrictions it keeps; the Resolve dialog's "Revert to Regular" box is gone); **#283 (.136): "Load everyone" sets up the resident list again** (the resident-list import's button threw a ReferenceError on an undefined `tagLabels` and seeded nothing; labels now come from each entry's parsed tags, and each record goes through `doorApplyDocTags` as a new person); C2 + C3 (#284, .137) replace the compliance table with a grouped worklist (anaphylactic first) and one question per restriction, with Undo; C4 (#285, .138) adds a nudge that rises from grey to amber (a reminder past) to red (an anaphylactic room), a badge that counts only what needs the manager now, and an in-page email to Health & Wellness (rooms only, no names) with Mark as asked and a reminder a week out; **#287 (.139): an anaphylactic allergen always needs a note** (Jason: "Fix the anaphylactic auto-tier gap too"): for a resident on the anaphylactic list each allergen they are anaphylactic to needs a note whatever its `COMPLIANCE_TIERS` tier (a No Fish-only fish-anaphylactic resident read Confirmed before); a picked anaphylactic allergen none of the restrictions names reads "no allergen recorded"; no resident moves on today's list; **#288 (.140): No Pork needs no note** (Jason: "we don't usually request docs for no pork"): No Pork is self-declared, as Halal, so 16 rooms leave the worklist and "Usually a preference" is No Spicy only; an anaphylactic room whose restrictions name no allergen stays listed as "no allergen recorded"; **#289 (.141): every choice says what it does to meals** (Jason: "All choices should be clear about outcomes"): an answer is paperwork that no plate, label or warning reads, so Confirmed and It's a preference say meals don't change and Not needed any more says it does. Rulings (Jason, 2026-11-22): "It's a preference" can clear a restriction; No Spicy usually has no note; No Pork needs none. Nothing published changes shape: the answers travel in `door_state.json` (a kitchen file). Line owner: `conc-kitchen-door/docs/DOOR_COMPLIANCE_REVIEW_PLAN_2026-11-22.md` §6. Also: #279 (.132) Review & Generate leads with today's changes and what looks wrong; #280 (.133) the breakfast note box no longer fills in a saved login; #281 (.134) the sidebar keeps the resident count; #277 (.131) switching the theme redraws Menu Config; #276 (.130) No Turkey warns nowhere; #275 (.129) Wk2 SUN dinner's halal plate names its dish (publication 48); #274 (.128) the Wk2 SUN sausage labels, and a publish keeps other computers' Recent Activity (publication 46); #273 (.127) Recent Activity keeps a second same-day entry (publication 45); #272 (.126) the kitchen can name a No Processed Food plate (additive `<period>_noProcessedAlt`; EXPO's `_DATED_MEAL_DROPS` already drops it, since 2026-11-20); #271 (.125) a real edit keeps the vegan line, halal line and sides as written; #266/#268 (.124) a breakfast note on the resident (published only in `door_state.json`); #267 (.123) 110% on wide screens; #264/#265 (.121/.122) Rex's week review says what it keeps and picks no guessed recipe; #263 (.120) HOUSE storage S1-D (`doorSetItemSafe` frees DOOR's kept copies first); menu data #262, #269, #270 (publications 40–43). No published schema stamp changed. Earlier: **Edit Menu redesign (2026-11-19):** S0–S8 merged (#242–#258, .103–.118): the meal view saves only what changed and keeps the menu's words, shows each plate's allergens and the residents who move before Save, asks only what it must (allergens coming off kept by default, a new anaphylactic conflict in red), can change a meal just on its next date (a whole-meal one-date entry in `meal_swaps.json`, read as a swap by EXPO and HUB), and replaces the old meal panel, Test Meal and Edit mode with meal cards, a More menu, phone and wide-screen layouts and "Other plates the kitchen makes"; Jason's D1–D5 and D7–D9 rulings (plan §5). Also #248 site guard (multi-site plan G1, .108): with another site picked DOOR refuses to change or send Rexdale's data. **U1 menu data (#259, publication 39):** combined dish boxes split (Wk1 FRI dinner; Wk4 SUN, MON, SAT lunch), the Wk4 SUN vegan plate without tzatziki, Turmeric spelled; regular menu words, section counts and recipe facts unchanged; EXPO republished after it. #260 (.119): splitting a side box no longer asks the soft-plate question. Open: five new typed side boxes need allergen answers (Jason, in Edit Menu); four vegan slots relink once CODEX gives each shared pot its own vegan record (queued in CODEX). Line owner: `conc-kitchen-door/docs/DOOR_MENU_EDIT_REDESIGN_PLAN_2026-11-19.md` §8. Earlier: **Back on track (2026-11-18, Jason: roll back, no dead code):** the switched-off private data repository, six-app serving protocol and breakfast resolver (DOOR #205, #213, #214, #217, #218, #220–#224; HUB #78; CODEX #374) are removed from DOOR (#225), HUB (#80) and CODEX (#376). HUB and CODEX keep exact, unscaled recipe-ID links, and lose a defect where one bad `sites.json` read locked a device out of DOOR's menu and counts. Line owner: `conc-kitchen-door/docs/DOOR_BACK_ON_TRACK_PLAN_2026-11-18.md`. Earlier, between #207 and #224: #208–#212 (alternatives kept through edits, link badges and keyboard picker, unsaved-draft protection, vegan nachos without sour cream), #215 (a swapped pork meal is never halal-certified, .84), #219 (grouped plating-definition warnings). **#207 Library lookup safeguard (merged and deployed 2026-11-17):** new Library-only dishes enter unlinked vegetable hints only by a unique exact whole/component name; existing sealed identities and 44 explicit pre-addition Library identities retain their current hints. Current CODEX facts remain live. Reviewed source SHA-256 `37901e16ff044f80ce785be067cdebbc56530b231259ecb76b3b21255a2d27c4` verified served before adding recipes. Guard alone and guard plus nine additions preserve all 84 current services, real worksheet cells/styles and publication counts across live/cached/fallback; full GitHub safety suite passed. No meal, resident, schema or job changes. Owner: DOOR reconciliation plan and linked Library lookup receipt. Earlier **#206 opt-in plain plates (merged and deployed 2026-11-17):** lunch/dinner Edit Menu offers nine optional chicken/basa/tofu plates using six existing CODEX component recipes, with requirement-specific draft recipients, instructions and conflict feedback. Changed explicit choices cannot save over detected conflicts or unavailable facts. Exact new choices carry their own declarations and actual component allocations through sheets, legacy routing and F4; no current meals, resident assignments, schemas or EXPO jobs changed. All 84 saved services and normal publication match the prior baseline. Breakfast activation remains paused; #205's resolver stays inactive. Served app SHA-256 `8aed5afebecb71a0e2f047277d44cda3539bffe6d55f163a3092f32e1831af32` matches reviewed source; public menu/routing/registry-summary bytes match unchanged baseline `908f487f`. Workstream/QA owner: DOOR `docs/DOOR_PLATING_RECONCILIATION_ACTION_PLAN_2026-11-16.md` and its linked opt-in review receipt. Earlier **#203/#204 plating safeguards and recipe assignments (merged; main checked 2026-11-17):** refuse final sheets/print when a required separate anaphylactic meal or occupied GF breakfast alternative is unnamed; unresolved previews are visibly draft. Six missing dinner alternatives now name canonical CODEX plain chicken-leg/basa assemblies, preserving resident/anaphylactic scope and existing routing counts/components. This is naming/definition integrity, not individualized ingredient, product, preparation or texture approval. The 28-service manual-authority breakfast matrix is reviewed; full combined-requirement migration remains open. Workstream owner: DOOR `docs/DOOR_PLATING_RECONCILIATION_ACTION_PLAN_2026-11-16.md`. Earlier **#202 glyphs and explicit review tags (merged and deployed 2026-11-16):** font-dependent interface decoration replaced by embedded SVGs; the review empty-state square and escaped change-log label fixed; review tag selection starts blank so Add requires an explicit choice instead of defaulting to Halal. Existing resident data and learned answers unchanged. Full Node suite 933 passed / one skipped; browser theme/print gate 263 passed; explicit-choice browser checks and 130 smoke tests passed. Earlier **#200 (.74, 2026-11-16)** publishes the anaphylactic trigger flags EXPO reads.  **#195 readable-themes review fold (.73, merged 2026-11-13)** (an independent review of #194 said FIX; no broken function, no warning lost its red): resolved Needs Review room numbers and a pending chip's ✕ readable in dark; the week-ahead allergen conflict report's amber and red lines, and the resident editor's anaphylactic tags and allergen chips, read at AA in both themes; a dark-mode plating print keeps its paper grid lines; the browser gate grows to 129 (red 13/129 on #194). **#194 readable themes (.72, merged 2026-11-13)** (Jason: "please run a full review of dark mode colors. Align with other HOUSE apps", then "OK, please implement these changes"): DOOR takes CODEX's ruled dark palette (C7: K14 greys, K15 text green, white on forest fills, no mint in dark); fixed light-theme colours get dark partners through `var(--partner, original)`, so light is unchanged; one owner for allergen and section chip colours (`doorColourChip`); a plating sheet printed from a dark-mode computer prints the paper palette; the theme is applied in `<head>`. Every visible text piece on 12 screens and states, both themes, 1280 and 390 px: dark 903 and light 870 below WCAG AA on main, 0 now. Gates `readable_themes_static_gate` (7, node) and `tests/browser/readable_themes_gate.mjs` (112, CI browser step). **#193 week take-back (.71, merged 2026-11-13)** (Jason: "yes go ahead"): a menu upload stamps each week it replaces in the shared overlay (`_meta.weekReplacedAt`); the overlay merge keeps the newest stamp per week and drops that week's days edited before it, so another computer can't send old Edit Menu days back, while an edit made after the replacement counts. Gate `upload_week_takeback_gate` (6, red 5/6 on main). **#192 one-week upload (.70, merged 2026-11-13)** (Jason: "Can we have DOOR ask on a 1 week upload which week and then merge it thusly?"): a Menu Config upload with fewer than 4 weeks asks which rotation week each is (pre-picked to the week the banner read); Apply replaces only those weeks in the computer's base and clears only their overlay days, every other week byte for byte; a 4-week file behaves as before. Gate `one_week_upload_merge_gate` (6, red on main). **#191 upload banner (.69, merged 2026-11-13):** Rex's week-sheet review and Menu Config's Upload open with the week, its Sun–Sat dates (cycle anchor 2026-06-07) and the tab read, in large type; a red warning (never a block) when the file name names another week or date, or a rotation upload holds fewer than 4 weeks. Gate `upload_read_banner_gate` (6, red on main). **#189 W3d fix (.67, 2026-11-12):** the out-of-date check compares the page's content, not its ETag. Each DOOR publish redeploys Pages, which gives the same page a new ETag, so after its own publish a tab read as out of date and held its sends (twice on 2026-11-11). **#190 Week 4 setup fixes (.68, merged 2026-11-12)** (Jason, 2026-11-12: "Clean up any remaining DOOR: fix menu-import gaps"): in Rex's week review the "Take off" boxes start ticked only when every new dish is linked to a CODEX recipe, and dish names carry what they plainly hold (tacos, lasagna: Gluten; lasagna: Dairy; al pastor: Nightshades). The halal plate never inherits Pork from a name. The packaging row is not breakfast. "Curry and Rice" = "Curry, Rice". Both uploads read the tab the workbook was saved on. Edit Menu: an unticked Spicy stays off, and "No matches" unlinks. Gate `rex_import_safety_gate` (7, red on main). **Fixed 2026-11-12 14:42Z (publication 13):** Wk4 SUN dinner's main slot carries Gluten again. A 14:08Z relink to the White Chicken & Chickpea Chili recipe had left the pasta's Gluten only on the meal, and `main`'s "regular and vegan flags stay separated" test read it as a leak. **Week 4 menu (2026-11-11):** the new Week 4 went in in-app via Rex's week sheet plus four Edit Menu fixes (publications 6 to 10); see "Week 4 new menu" below. **#187** menu-flow plan (docs): F3a's EXPO side merged Nov 8, the re-check and HUB #61. **#186 D2b (.66):** leads add plate rules in Settings, protection-only (a mark opens a plate, a restriction joins one, an amber note; No Fish / Shellfish, GF, No Dairy, No Beef only; every add proved by the real engine to move residents only from the regular plate to an alternative; Jason's three Nov 10 rulings). **#185 D2a (.65):** leads add allergen words (Rex spellings, workbook and menu-name allergen words, restriction words), add-only, in Settings → Allergen and routing rules; who may edit = sending key + a leads list only Jason edits; shared in `door_rules.json` (a kitchen file, not on Pages, not F4-stamped, not read by EXPO or HUB). **#184 (.64):** the import reads a near spelling only when it is plainly the same word ("No meat" was read as Gluten Free). **#183 D1 (.63):** site names and the picker read `sites.json`; typed resident counts gone; `main` green again (the privacy check reads F4's recipe flags as recipe data). **#181 F4 switched on (.62):** counts carry a publication receipt (epoch `rexdale-f4-2026-11-09`, base `d6d4cab`); every stamped file carries its site; the bootstrap is proved by compare + counter history. #182 a bare side word on the vegan line names that side only (.61). #179 W3e a picked recipe stays picked (.60). Week 3 post-mortem items (owner: `conc-kitchen-door/docs/DOOR_MENU_FLOW_ACTION_PLAN_2026-11-06.md`): #167 W3a allergen ticks follow the dish (.55); #169 W3c Edit Menu and import fixes (.56); #170 W3d an out-of-date page says so loudly and reloads itself (.57); #172 CODEX's Mushroom and Beans labels set their ticks (C1-1) and #173 W3b the vegan and halal lines name their own sides, **both stamped .58**; #175 Edit Menu doesn't trust slots behind the menu text (.59); #168/#174 menu data; #176 F4 readers design pass and #177 the flow-validity block pinned (test only); #178 C1-1 gate. Before them: #161 a computer the update disconnected says so in red (.51); #163 the offline recipe list follows CODEX (.52); #164 no built-in resident count (.53); #165 Rex's week sheet reuses dish links (.54). Earlier (2026-11-01): #151 DOOR reads its own files through one reader (Contents API with a key), viewing keys, and says when it can't read the resident list (.49); #150 room fields kept out of saved-key autofill; #148 Pages serves only the app and the files other apps read, and the page carries no built-in resident list (.48); #147 Wk2 THU/FRI dinners trade days; #146 Mat's Rexdale menu changes. Published stamps: `menu_current` v32, `routing_by_meal` v31, `registry_summary` and `door_state` v30, `menu_reno` v2 (frozen since 2026-06-30; no longer on Pages). Line: "DOOR resident-data privacy" below. |
| **EXPO** | `186cfb06` (2026-11-28) | `APP_VERSION` **v9.49.167** (#686); Standard is the only mode | **2026-11-17 to 2026-11-28 (#649–#691, .140–.167):** the review round, Phases A–D6 (#649–#655); the walkthrough audit and fixes W1–W4 (#656–#661) and plain words (#662); edit and setup: Job panel common changes first, moves across weeks, one-screen new-dish setup (#663–#664); publish fixes (#665, #666, #670); staff details on the staff board, the #648 port (#667); storage S1-E (#671); My Changes streamline, What the board needs owns every action (#675–#677); Display size in Settings (#678); a dish made of parts, P0–P3 (#680–#682); novice walkthrough fixes (#684); How it's made PRs 1–2 (#689, #691), with PR 3 open as #692. #690 stops tracking the self-linked `node_modules`; CI runs on the home PC's conc-ci VM (#683, #685). **Job panel field test (2026-11-14 → 16):** every slice merged (#624–#632), X3 done on `fba98e4` (447/447 gates), and the ruled deferred calls merged together in #647 (DC4, 10, 12–15, 18, 21, 22, plus the anaphylactic badge: coverage #644 and the amber plate label); **#646** runs a PR's own gates first in `verb-gates` (CI minutes); status owner EXPO `EXPO_JOB_PANEL_FIELD_TEST_ACTION_PLAN_2026-11-14.md` §6. **#629 wordmark + logo refinement (2026-11-15):** CODEX-style heavier EXPO lettering; white-on-black CONC mark in light mode, black-on-white in dark mode. Decision/status owner: EXPO `EXPO_UX_RUNTHROUGH_ACTION_PLAN_2026-10-19.md`, Warm paper follow-up and §6. Concurrent **#627 field-test follow-ups** are retained; their status owner is EXPO `EXPO_JOB_PANEL_FIELD_TEST_ACTION_PLAN_2026-11-14.md` §6. **#625 Warm paper + Balanced HOUSE branding (2026-11-15):** light-theme readability and the official CONC Food Services mark beside a larger EXPO wordmark; dark colours and operational outputs preserved. Decision/status owner: EXPO `EXPO_UX_RUNTHROUGH_ACTION_PLAN_2026-10-19.md`, Warm paper follow-up and §6; validation receipt linked there. **#619 shown shape (v9.49.91, 2026-11-12):** picking the shape the Job Edit panel shows records it when the dish's timing reads something else (Kimchi Chicken Fried Rice: shown "Cook day-of → ship HOT", timed by the name guess "boneless chicken"); gate `job_edit_shown_shape_gate`. **#618 K2a same day (v9.49.90, 2026-11-12):** a part (a sauce, a marinade) can be made "Same day as the cook" of the dish it goes into (Jason: carnitas sauce "goes on at end of cooking and needs minimal prep"); a part's move the schedule keeps now says why and points to that option. Gate `component_lead_k2a2_gate` D. **#617 U2 fix (v9.49.89, 2026-11-12):** the out-of-date check compares the page's content, not its ETag (each Publish redeploys EXPO's Pages; U2's auto-reload threw away a Publish in flight twice on 2026-11-11), and ⇪ Publish holds the reload from its click. **In-app line** (owner: EXPO `EXPO_IN_APP_ACTION_PLAN_2026-11-08.md` §6), through #615. Nov 9: P1 speed #582; G3/G6/G4 #583–#585; R3 #586 (food facts from CODEX's `library_public.json` by recipe ID); R6 #587; K2a/K2b/K6 #588–#591. Nov 10: G5, R1, K1 and K3 families 1–6 (kitchen rules as kitchen data, #592–#600); T2/T3 #601; U2 #602 (an out-of-date tab reloads itself, v9.49.88); G2/K4/K5/R2 #603–#606; S1–S3 #607–#609; R4 #610. Nov 11: the ratchet #611, T3 trims #612/#613, T4/T5 #614, R4 Chicken Ranch Salad #615. Before them: G1 #576, R5 #578, U1 #579, F4 + D1 #580/#581, and F3a #565 (merged 2026-11-08, v9.49.87). **Staff rollout EX-0 to EX-16 complete**, EX-15's line endings included (#570, 2026-11-08; EXPO's plan §6 still says "Prepared, not opened") (owner: EXPO `EXPO_STAFF_ROLLOUT_ACTION_PLAN_2026-10-31.md` §6). Since 2026-11-02: #552 EX-11 Today / Tomorrow view; #554/#558 EX-10 wording and layout; #560 EX-12 hardening (holds 10 / 4 / 3, the 7-day warning kept for unbagged cooked food, shared changes follow renamed jobs with seven old shared moves kept inert); #561 EX-13 unused code removed and saves from before 2026-09-12 refused; #562 EX-14 routing logs only with `pp_debug_routing`; #563 EX-15 repo tidy (CI roster check, frozen gate inputs); #564 DOOR's whole dated meals carried into planning, and CI pinned to `ubuntu-24.04` + Playwright 1.56.1; #566 EXPO opens on Board with the 4-week Menu open; #567 chicken legs seasoned 2–3 days before the cook (never Monday for a Tuesday service) and Vindaloo Sauce the day before its proteins (six cards move); #568 locks in the stew rules (a stew and its vegan version cook the same day; raw-sent Rex dishes cook on their service day). HUB's board (2026-11-10, v9.49.87) carries these; a publish from a reloaded EXPO carries #602–#615 (whether they change the board was not checked). Detail owner: EXPO plan §6 and `CLAUDE.md` Recent. |
| **HUB** | `a302a59` (2026-11-27 publish; last PR #82, 2026-11-19) | no version stamp; **#63–#82 (2026-11-14 to 2026-11-19):** the menu opens on this week (#63); Warm paper light theme and the new wordmark (#64–#66); dated menus, prints and workbooks follow EXPO's published meals (#67, #68); mobile fixes (#69, #71–#73); Frozen Stock hidden while paused (#70); concise dish facts with complete Details (#74, #75); the EXPO walkthrough's HUB half (#77); exact CODEX recipe links, with #78's serving protocol removed by #80; storage S1-U (#82). Issue #79 (gates red at `aa78890`) predates later green runs. Earlier: **#61 H1 + H2** (F3a re-plan, Jason 2026-11-11): a card links by recipe ID alone and warns only when its recipe is gone (a retired or duplicated ID); no ID, no link and no warning; reads CODEX's `library_public.json` (version 1) beside the sealed feed; gate `tests/recipe_links_h1h2_contract.mjs`. Before it **#60 D1:** its site list and kitchen flag read `sites.json`; April's counts and the typed headcounts gone, Settings shows DOOR's counts or says they didn't load. F4 + D1 #58/#59 (2026-11-09: the shared flow-validity block; routing aged by DOOR's stamp; frozen-stock counts marked ‡ as estimates; routing re-read when the menu shows a newer DOOR publication). Before it, code PR #55 (2026-11-02, `c6bb187`: each cold send once on every `MOVES` view; in-house frozen stock on 🧊 Frozen stock; gates `tests/moves_run_contract.mjs`, `frozen_stock_contract` §8). Before it #54 (`8497b61`: a `needsPlan` card shows "⚠ Needs a plan", no time, no recipe link; gate `tests/needs_plan_contract.mjs`) | Live board `v=-2074899326` (`4780fb6`), published 2026-11-12T20:21Z from EXPO v9.49.91 on DOOR's publication 13 (exported 14:42:33Z) and shared release `rel_000031`; it carries Jason's CODEX cook minutes (a Beef Donburi trim/season prep card on Wk3 SAT), Kimchi Chicken Fried Rice recorded as a same-day hot send, and Moroccan Rice at the feed's 30 min oven. EXPO's "What the board needs" is empty and nothing is dismissed. It carries Jason's 2026-11-12 prep moves: al pastor (pork and halal chicken) marinated Wk4 SUN, cooked MON, cold van THU for FRI lunch; carnitas (pork, halal chicken, vegan mushroom) seasoned with its sauce Wk4 MON, cooked TUE, bagged WED, Wk1 MON van for Wk1 TUE dinner, its Carnitas Sauce made Wk4 TUE with the cook (EXPO #618); and Vegan Bolognese cooked the same day as Beef Bolognese (Wk2 TUE, for Wk3 SUN dinner), set as "Cooked with: same day" so they move together, and bagged WED like the beef. Vegan White Chilli Pasta Casserole is pulled from the chicken casserole's pot before the chicken goes in (Jason, 2026-11-12: "a pull from larger chicken batch"; EXPO "Cooked with: Pulled from its pot"), Wk3 TUE, bagged WED, for Wk4 SUN dinner. Served file `CONC_Production_Hub.html` (+ `index.html`). Recipe links: HUB `CLAUDE.md`, "Recipe links by recipe ID" (#61); `docs/RECIPE_LINK_CONTRACT.md` still describes the older name matching. |
| **CODEX / MISE** | `af57bb8` (2026-11-27) | edition **`2026-11-27-guides-cuisine-tags`**, **266** records in `tests/fixtures/feed_seal.json` (110 PRs merged 2026-11-13 to 2026-11-27: Library update choices that travel to every device and stick (#315, #391); safety-temperature, template-safety and bought-label editions (#384, #387, #397); vegan pots (#392); storage S1-C (#393); Beef Chili joins the Library (#418); Guides G1–G5 and the cuisine-tags edition (#419); CI can run on the home runner (#420–#423)). Was seed **`2026-11-12b-gardein-gluten`**; **256** production recipes (`tests/fixtures/feed_seal.json`); identity authority `fnv1a32-7a8fc38b` | **Manual alt Library entries, 2026-11-17:** nine outstanding manual-sheet recipes added at shared-library `08162c0`; all 89 predecessor records preserved, now 93 live entries plus five tombstones. Verified public projection SHA-256 `31fed5d886592b25d55098a3798a45b415a386b820f9980055ccc336d6b2c760`; all nine open in CODEX. Egg Salad remains explicitly source-check required (case size, Rational units, inconsistent yield). CODEX recipe status/assumptions owner: roadmap → `docs/receipts/CODEX_MANUAL_ALT_ENTRIES_2026-11-17.md`. Deployed DOOR lookup safeguard first; no current meals/assignments, sealed feeds or EXPO jobs changed; breakfast remains paused. Earlier **Portions pass, 2026-11-12** (Jason: portions only, ingredient amounts unchanged): 27 Library recipes now read portions = DOOR's Rexdale count and serving size = what the batch makes, with any extra yield in a kitchen note (e.g. White Chicken & Chickpea Chili 160×8, about 20 lb to the shelter; Beef Stew 160×13, all for Rex; the six vegan dishes at 15). #312 adds a serving-size box in Edit → Details (`281d884`). Chicken Carnitas' pending sync choice is resolved; the other 10 are ingredient choices. Table: the portions session's notes file `codex-portions-audit-2026-11-12.md`. Follow-ups: "CODEX portions follow-ups" below. Also 2026-11-11/12: #302–#309 (the vegan check knows every mushroom kind and "parboiled"; an unedited Save shares DOOR's block when only CODEX's reading changed), #311 Gardein edition. **Shared Library, 2026-11-11 (Week 4):** Beef Donburi (Gyudon-Style Beef Bowl), Mushroom Donburi (Vegan), Kimchi Chicken Fried Rice and Kimchi Fried Rice (Vegan) shared. Their cook minutes were added in-app from each card's own method (`shared-library` `79626c8`) so EXPO could plan them; Jason set the kitchen's times 2026-11-12 (`shared-library` `1050c3c`): Kimchi Chicken Fried Rice oven 120 (chicken 60 + rice 60), stove 15 (frozen veg); Kimchi Fried Rice (Vegan) oven 15 (vegan chick'n; shares the rice), stove 0; Beef Donburi oven 90, stove 60, hands-on 135 (+50% "to be safe"). Correction: the 13 Library writes at 18:47–18:49Z were the CODEX portions session's approved Batch A (Jason: "Yes, save Batch A"), saved from the same browser pane in the same minute, not leaked local edits. `1050c3c` undid them by mistake, and `694fc30` re-applied them (Jason: "Yes, re-apply it"). Batch A's save gave Pork Griot (cook 180, stove 180, both) and Chicken Carnitas (120 oven + 180 stove; its older record had no `sets`, so EXPO had ignored it) cook facts that EXPO reads; Jason ruled EXPO's times right, and the portions session set them in CODEX (Pork Griot 120 min oven `8071e02`, Chicken Carnitas 60 min oven `05821f0`). Every Library record whose cook facts EXPO reads now matches `recipe_production.json`. Two sessions sharing one browser pane should not save in CODEX at the same time. Mushroom Donburi and Kimchi Fried Rice (Vegan) read vegan-friendly since #302/#305 (`shared-library` `7140280`). **#297 data edition 2026-11-11:** Gluten off the three Ginger dishes; Chicken Ranch Salad no cook, 120 prep (EXPO #615 retired its overrides). Open: #298 (draft, data edition 2026-11-11b) and #299 (CI Chromium install). R3 Library block line (owner: `conc-recipe-hub/docs/plans/CODEX_R3_LIBRARY_BLOCK_PLAN_2026-11-08.md`): R3-a–d #286/#289 (a recipe ID given at Library save; IDs backfilled on `shared-library` `2b128d6`), R3-e #287 (no test counts recipes), C1-1 #291 (Mushroom and Beans allergen families; DOOR #172 reads them), C1-3 #292 (Served with: a dish records the parts made separately), C1-3a #294 (each allergen family once on a shared record), **C1-3b #295: a vegan portion pulled before the meat goes in reads vegan-friendly** (Jason, 2026-11-09: the recipe method's "pulled ... before ... <meat> ... went in" makes a "(see recipe)" row read as that recipe without that meat's rows; stock, broth, dairy, egg and other animal rows still count; no seed recipe has the words, so the feeds are unchanged; Vegan Bolognese's shared record carries `door.veganFriendly: true`, `shared-library` `0c03c78`), #296 (`door_consumer_smoke` loads DOOR's `doorLinkFlags`; test only). Earlier: refinement line RF1–RF8 merged (#227–#240): one seal file and a feed-regenerate gate (RF1b); the HOUSE site registry reader (RF4); one menu-name lookup with diet rails and batch targets from DOOR (RF5a/b, reading `menu_current.json` and `routing_by_meal.json`); one Administration page (RF7b); the craft guide, °C first, one 10-day use-by for vac-bagged cook-chill food (`CX_HOLD_LIMITS`) and the HACCP card’s safe temperatures (`CX_SAFE_TEMPS`) (RF8; Jason, 2026-11-01); docs cleanup (RF7c); Jason’s 2026-11-01 rulings (RF7d, #241: Cooking styles shelf, “Not yet in the Library”, rises apply at once, per-line diet rail, approvedEdition); data edition #242 (Vegan Meat Replacement 45 oven + 45 stove, 90 prep; Moroccan Chickpea Salad Sunday cut / Tuesday cook; Chicken Griot oven only). Save to the shared Library is publish (DOOR overlays it). Line owner: `conc-recipe-hub/docs/plans/CODEX_REFINEMENT_ACTION_PLAN_2026-10-31.md`. |
| **PROOF** | `5ef5031` (#15, 2026-11-03: plant-forward, every plant-based dish and side as a share of all dish portions) | `APP_VERSION` **v1.0** (the static `v0.5-S5` span is overwritten at runtime); R1–R5 shipped and gated | `framework_map` v5; `ghg_factors` v1 (placeholder). Plant-forward 27.9% is the 2026-07-19 snapshot (PR #11). Remaining work is operational (Tier-2 SharePoint: LEDGER/CREW/LOG). `PROOF_STATE_OF_PLAY.md` still says v0.9-P5 (a PROOF-internal label drift). |
| **HOUSE** | `734ec4a` (#127, 2026-11-22) | portal v1.0 | Owns this ledger (since 2026-10-29), `INSIGHTS.md`, `HOUSE_PROVEN_SEAMS.md` and the governance docs. |

### Phase milestones
| Track | State | Confirmed |
|---|---|---|
| HOUSE build-path (1–9, vision V42) | 1–4 + 7a complete; 5/6/7b/7c/8/9 pending | 2026-06-13 |
| EXPO generic-scheduler refactor (0/1/2/3) | **0–3 complete on `main` and live**: URL/schema externalized, load-bearing wizard, `site_profiles/conc_site_profile.json`, authoritative `routeItem()`; the reno/`reno_rex` machinery is deleted (Track B, #133/#134). `expo-phase2-siteprofile` is a never-merge historical branch. | 2026-09-22 |
| EXPO Decision Ledger | **Complete and live** since v9.38.2; every supervisor verb flows through one dialog; "My Changes" is the trust surface. Lessons: EXPO `EXPO_DESIGN_PRINCIPLES.md`, HOUSE `INSIGHTS.md` #41. | 2026-06-23 |
| CODEX stages | 1/2/3a/4 live; app-wide XSS hardening live; 3b ruled advisory; its branch `codex-3b-advisory` is gone from origin and no commit on `main` names 3b, FE0 or FE1 (checked 2026-11-11): state unknown, ask Jason before treating it as pending. | 2026-06-14 |

**Two "Phase N" schemes — do not conflate:** HOUSE build-path phases 1–9 (product) vs EXPO's
generic-scheduler refactor phases 0–3 (engine). "Phase 2 (HOUSE routing)" ≠ "Phase 2 (EXPO site profile)".

---

## Schema seams (change the writer and the reader in the SAME change set)

| Feed | Writer | Reader(s) | Shape / version (2026-10-31) | Notes |
|---|---|---|---|---|
| `DOOR_RECIPE_DATA.json` | CODEX | DOOR | bare array, 256 records (2026-11-09), **no stamp** | Recipe + allergen data. **Allergen data owned by CODEX — fix it there, never fork into DOOR.** A `_meta` wrap is planned (CODEX RF10, paired with DOOR). |
| `recipe_production.json` | CODEX | EXPO, DOOR, PROOF, HUB (recipe links; by recipe ID since #61) | header v2.0 (`generated` stamp stale), 256 records (2026-11-09), no cost fields | PROOF reads top-level `stream`. Optional `veganBatchOf` (R9; EXPO `schemas/RECIPE_SCHEMA.md`). A `_meta` provenance stamp is planned (CODEX RF3). |
| `library_public.json` + `pages_provenance.json` | CODEX (built into Pages from the `shared-library` branch) | CODEX devices (anonymous reads), DOOR (overlay), EXPO (R3 #586: food facts by recipe ID; `_meta.version` 1 only; kept copy `pp_library_public_cache`), HUB (#61: recipe IDs and names for links; version 1 only) | public `_meta.version` 1; provenance `schemaVersion` 1 (main + shared-library SHAs, public sha256) | The small shared Library (33 recipes + 1 tombstone on 2026-11-11), not the 256 production recipes. **Since R3 / C1 (2026-11-08):** each record is keyed by top-level `recipeId` (= `door.recipeId`); its `production` block carries `recipeId`, `sets` (read a food fact only when its field is listed; no `sets` = pre-R3, "doesn't know"), `handsOnMin` and `servedWith` `[{name, recipeId?, role: sauce\|protein\|starch\|veg\|other, bought, madeAt?}]`. This is in the Library only, not the feeds; the parts are facts for EXPO K6, and `madeAt` is a hint (F1: EXPO owns how a dish travels). Allergen families gain **Mushroom** and **Beans** (DOOR maps them, #172). First Served-with records: Garden à la King (`garden-a-la-king`), Bolognese Sauce (`bolognese-sauce`), Vegan Bolognese (`vegan-bolognese`). Contracts: CODEX `docs/CODEX_PUBLIC_LIBRARY_CONTRACT.md`, `docs/CODEX_SHARED_LIBRARY_CONTRACT.md`. |
| `menu_current.json` `{_meta:{source,site,exported,version}, menu:{wk:{DAY:{…}}}}` | DOOR `buildMenuJSON` | EXPO `loadMenuFromDOOR`, HUB, CODEX `_cxDoorMenu` (RF5a, conc-recipe-hub#236: dish lines + `<period>_slots` for the menu-name lookup and the "Menu dishes with no recipe" worklist; versions 30/31/32 by membership, any other refused out loud) | `_meta.version` 32, `site: "rexdale"` | `<period>_slots` is live on 54 meals (bound `{recipeName}` or `{manual}`). Schema doc EXPO `schemas/MENU_SCHEMA.md` (its "version 30" note is stale). See the version contract below. |
| `menu_overlay.json` | DOOR | DOOR (self, on top of `menu_current`) | — | Post-import user deltas; cutover-stamped. Not on DOOR's Pages since 2026-11-01: DOOR reads it through the repository. |
| `routing_by_meal.json` `{_meta:{source,site,exported,version,builtFromMenu}, routing:{wk:{DAY:{meal:{Section:n,_components:{dish:n}}}}}}` | DOOR | EXPO (portion math), HUB (portion-aware CODEX links); CODEX `_cxBatchTarget` (RF5b, conc-recipe-hub#237: dish `_components` through the menu-name lookup and its diet rails, the cycle's highest meal, rounded and held a week; `_meta.version` 31 read, newer or missing refused with a notice; sites with `numbersFrom` in `sites.json`, Rexdale today) | `_meta.version` 31, `site: "rexdale"`; `componentErrors` only on degradation | `_components` is plating-engine truth; never "reconcile" it against section counts. `builtFromMenu` is a provenance stamp (no consumer reads it yet). |
| `registry_summary.json` | DOOR | EXPO (headcounts, tag distribution), HUB, PROOF | v30, same `_meta` + `builtFromMenu` | Headcounts and tag distribution, no names, no rooms. |
| `meal_swaps.json`, `meal_swaps_reverted.json`, `special_meals.json`, `special_meals_removed.json` | DOOR | EXPO (dated meals, #504); HUB shows `lunch_dated` / `dinner_dated` (#47/#48) | — | `meal_swaps.json` is `{}` on 2026-10-31. |

**DOOR's Pages serve a list (since 2026-11-01, `conc-kitchen-door/.github/workflows/pages.yml`):** `index.html`,
`favicon.ico`, `menu_current.json`, `routing_by_meal.json`, `registry_summary.json` and the four swap and special-meal
files above. Every reader in the table reads these from Pages: EXPO, HUB, PROOF, and CODEX's RF5 readers (checked
2026-11-01). Any other DOOR file is read through the repository with a key, as DOOR itself does. A new cross-app
reader of a DOOR file either reads one of these, or adds it to that list in a DOOR change (it becomes public), in the
same change set.
| `hub_schedule.json` (+ `hub_schedule_version.json` `{version, generated, source, mode}`) | EXPO `_buildHubSchedulePayload` | HUB `CONC_Production_Hub.html`; CODEX `_cxHubCycle` (Library browse LB4, ruling R11, Jason 2026-11-02: reads `_cycleStart` only, for the menu week; `_schemaVersion` 2 read, any other refused with a notice and no week guessed; keeps the date in `concHubCycleStart`) | `_schemaVersion` 2 | HUB re-projects dates at view time via `projectDates()`; dates in the feed are a snapshot. |
| `sites.json` | HOUSE (`conc-kitchen-house`, contract `SITES.md`) | CODEX (RF4); EXPO (EX-16 #550, Settings only, read-only); DOOR (D1, #183: names and the site picker) and HUB (D1, #60: its site list and kitchen flag), 2026-11-10 | `_meta.schemaVersion` 1 | The HOUSE site registry, ruled 2026-10-31 (S1–S4); validated by `tests/sites_registry_gate.mjs` (no key ever deleted). |
| `_meta.flow` on DOOR's `menu_current`, `routing_by_meal`, `registry_summary` (public) and `menu_overlay`, `door_state` (private) | DOOR (#156, 2026-11-06) | EXPO (#580, #581) and HUB (#58, #59), each carrying the shared flow-validity block (seams row 11) | `_meta.flow.schema` 1; **switched on 2026-11-09** (DOOR #181, `v31-standard.62`): stamped from the first publish on that version. Readers use DOOR's counts quietly within 7 days; past 7 days or once superseded they are marked "estimate: DOOR's counts are from <date>" (Jason, 2026-11-08) | The count stamp: one publication identity (epoch + sequence, `inputRevision`, per-input hashes) so EXPO and HUB can tell current counts from mixed or stale ones. Also adds exact-date routing inside `routing_by_meal.json`; the dated maps (`meal_swaps.json` etc.) get no `_meta`. Contract: `conc-kitchen-door/docs/F4_FLOW_CONTRACT_DRAFT_2026-11-06.md` (reviewed, with its counter and public-delivery amendments). Switched on by DOOR #181 after the readers shipped. |

**Payload keys** `hub_schedule.json` (2026-10-31): `WEEKS, FRIDGE, MOVES, MEALS, RESOURCES, CONFLICTS,
FROZEN_SERVES, _generated, _source, _mode, _menuSource, _doorMenu, _recipeData, _aliasTableHash, _codex,
_cycleStart, _sharedRelease, _version`. `WEEKS:{"1".."4":{number,range,note,days:[{dayName,date,
sections:[{id,label,items:[{type,item,qty,site,route?,time?,serves?,notes?,datedFor?,needsPlan?}],vanLoad?}]}]}}`.
`MOVES[dateNum]` (2026-11-02, EXPO #548 EX-8): every cold send to Rex, AM and PM, with `run` from its van (was SEND PM
only, all `run:'PM'`); HUB #55 shows each once (a send its AM/PM run lists isn't repeated). `FROZEN_SERVES` gains the
optional `inHouse:{items,thaws}` (Bloor's in-house frozen stock; `v` stays 1; Rex's order list unchanged). Shape:
EXPO `schemas/HUB_SCHEDULE_SCHEMA.md`.

### ⚠️ The version contract (D7) — `_meta.version` is NOT what it looks like
Proven on live data 2026-07-27, every consumer must know:
1. It is a **hand-maintained SCHEMA constant** (`DOOR_SCHEMA_VERSIONS.<artifact>`), **not a data
   revision** — 23 menu fields changed 07-15→07-27 (incl. an allergen flag flipping `hasPork`
   true→false) while it stayed `32`.
2. It is **NOT monotonic** (31 → 30 → 32 across 06-30 / 07-12 / 07-13). Only ever test **inequality**;
   never order-compare; never treat a lower number as older.
3. Each artifact keeps a **separate counter** (registry 30 / routing 31 / menu 32, still on 2026-10-31).
   Only `menu_current.json`'s counter is comparable to a consumer's `_doorMenu.version`.

This is why **HUB's freshness check compares menu _content_ slot-by-slot, never these numbers.**

---

## Open cross-app lines

- **Shared browser storage (2026-11-30, built 2026-12-01).** Owner: [`docs/HOUSE_SHARED_STORAGE_PLAN_2026-11-30.md`](docs/HOUSE_SHARED_STORAGE_PLAN_2026-11-30.md) §0
  (slice 2 of the 2026-11-19 storage plan). On 2026-11-30 Jason's Edge held 5,234,219 of about 5,242,880 characters in
  133 items and CODEX said storage is full; about 1.7M were copies of published files kept two or three times, and 539K
  an old EXPO item read by nothing. **Built:** kept copies moved to one shared IndexedDB store, one per repository and
  path (K0 HOUSE #155; K1 HUB #88, K2 EXPO #710 and #717, K3 DOOR #328, K4 CODEX #449; proven-seams row 12); HUB keeps
  only the routing it reads (#87); DOOR's change log keeps 90 days on the computer (#323); EXPO's old autosave is held in
  IndexedDB (#707); every app shows the cupboard's use at 70% and on screen at 85% (A1: HUB #89, DOOR #324, EXPO #708,
  CODEX #447). **Census 2026-12-01: 3,227,078 characters, about 62%, in 123 items.** Open: CODEX's merge-base marks
  held until Q-F's trigger (C1, Q-M); L1b skipped (about 82K; Jason, 2026-12-01: "Yes, skip it"; revisit with Q-F); EXPO's `pp_routing_cache` (227K) still
  in the cupboard, being checked. **Q-F's trigger** (move CODEX's whole Library to IndexedDB): the Library is at 1.22M
  of the 1.5M line. Every call ruled on its lean 2026-11-30 (C2 dropped).
- **HOUSE walkthrough fixes (2026-11-28).** Owner: [`docs/HOUSE_WALKTHROUGH_FIX_PLAN_2026-11-28.md`](docs/HOUSE_WALKTHROUGH_FIX_PLAN_2026-11-28.md) §0; 110 friction points frozen in `docs/HOUSE_WALKTHROUGH_FRICTION_LOG_2026-11-28.md` (90, then 20 from the same day's deep dives). Seven P1s: five in DOOR's menu editor or the DOOR → EXPO seam (allergens stored on the main dish, typed replacements keeping old ticks, text-only halal plates, replaced dishes keeping old words, a too-late one-date change published), and two from the deep dives (a Needs Review answer lost at Generate, slice A0, first; two computers saving one meal lose a save, A10). Rulings W1–W6 on the leans. A0, A1, A2, A10, B8a and A6 done, and A5's code (DOOR #295–#300, EXPO #695, 2026-11-28); A5's data part waits on a call (the five halal dishes' allergens).
- **Week 4 new menu (2026-11-11/12).** Rex's new Week 4 ("Week 4 Kitchen (Mod)": donburi, kimchi fried rice, tandoori moved to Tue, lasagna to Thu, tacos to Fri) is live in DOOR, CODEX, EXPO and HUB, done in-app. Notes: `Week4_Setup_Friction_Notes_2026-11-11.md` (OneDrive, a novice's view; about 35 items, the case study). DOOR's item 18 and EXPO's 26e were fixed by DOOR #189 and EXPO #617; the import items were fixed by DOOR #190 (merged, .68). Al pastor, carnitas and the bolognese pair re-timed in EXPO (Jason, 2026-11-12; HUB row above); the stray Wk4 TUE Carnitas Sauce job for Wk4 FRI lunch is gone. **Week 4 closed 2026-11-12** except: the kimchi is vegetarian (no Fish or Shellfish; Jason, 2026-11-12); the CODEX cook minutes are set (CODEX row). The kimchi shape gap is fixed (EXPO #619) and recorded in-app. **Week 4 is closed.** Follow-ups: DOOR, say which week, dates and tab an upload read (friction item 3), done by DOOR #191 (.69, 2026-11-13); HOUSE, design one guided path for a new menu week (item 28): plan `docs/HOUSE_NEW_WEEK_PATH_PLAN_2026-11-13.md` (merged #90; its 9 questions ruled on the leans by Jason 2026-11-13; slice 1, the read-only Week tracker `week.html` (linked from the HOUSE page footer), merged #92 2026-11-13; next slices are DOOR's and CODEX's "What's left" lists, plan §6).
- **CODEX portions follow-ups (2026-11-12).** From the portions pass (CODEX row); nothing started.
  - EXPO takes portions and `servingOz` from `recipe_production.json`, so the new Library portions don't reach EXPO
    until the feed is regenerated (a data-edition PR). The feed already drifts from the seed (Moroccan Chicken Legs
    50 vs 165; Chicken Carnitas 55).
  - BBQ, Jerk and Teriyaki Chicken Legs cards hold about 140 legs for 156–160 plates, one leg each: an ingredient fix.
  - DOOR's Wk2 FRI lunch "Vegetarian Chili" is matched to the retired Vegan Chili: Jason to name the recipe.
  - Teriyaki Tofu's card says 4 portions a block; Jason says 2.
  - CODEX's menu-name lookup can't match DOOR's names to the Week 4 Library recipes (Donburi, Kimchi, Bolognese,
    Fajita Strips, Piri Piri Chicken, Ginger Chicken), so they show no batch target; DOOR spells one
    "Japanese Mushroom Donuri".
  - 10 pending keep-mine / use-Library choices in CODEX on Jason's computer (Vindaloo oil, Chakalaka units, Garden à la
    King and Vegan GALK veg, Piri Piri Sauce; five differ only in the header flag, where Keep mine is safe).
  - Seed recipes now in the Library will meet later CODEX data editions as keep-mine / use-Library choices.
  - Two sessions sharing one browser pane must not save in CODEX at the same time (Batch A, CODEX row).
- **EXPO job panel field test (2026-11-14).** Owner: `conc-kitchen-expo/EXPO_JOB_PANEL_FIELD_TEST_ACTION_PLAN_2026-11-14.md` §6.
  Calls F1–F12 ruled 2026-11-14. All slices merged by #632 (2026-11-16, v9.49.127) except X3, the final regression round.
  Deferred calls ruled 2026-11-16: DC2, 3, 5, 6, 8, 9 kept as built; DC4, 10, 12, 13, 14, 15, 21, 22 built and merged in
  EXPO #647 (DC15: raw drumsticks 4 van pans, broccoli 6 but not insulated, a big send day flagged quietly, no question about
  a saved change for van space alone). Cross-app pieces, ruled 2026-11-16 "open both pairs now": **DC18** (DOOR publishes no
  `anaphylactic_trigger_flags` in `registry_summary.json`, so EXPO's resident check reads zero residents; paired DOOR
  change) and **DC19** (a just-this-time value on HUB carries no date): merged 2026-11-16, EXPO #633 with HUB #67; DC18's
  DOOR half is DOOR #200 (trigger flags + `anaphylactic_residents_mapped`), read by EXPO #644 and #647.
- **Change it in-app, not in code (ruled 2026-11-08).** Owner: `conc-kitchen-expo/EXPO_IN_APP_ACTION_PLAN_2026-11-08.md` §6.
  Jason ruled all 18 calls on the leans: kitchen changes (menus, recipes, production rules, shapes) are made in-app,
  and a kitchen change that needs a PR is a bug in the plan (call 16 counts them monthly). Who reads what: DOOR owns
  which recipe a dish is (the slot link), CODEX owns food facts, EXPO owns how a dish travels (F1); nothing relayed.
  Cross-app pieces, all done: R3 (EXPO reads CODEX's shared Library by recipe ID; 2026-11-09, CODEX #286/#287/#289,
  EXPO #586; HUB #61 reads the same file), D1 (DOOR and HUB read `sites.json`; 2026-11-10, DOOR #183, HUB #60) and D2
  (DOOR allergen, routing and spelling rules page; Jason and named leads only; 2026-11-10, DOOR #185 and #186). Each ships paired or fails loudly. Standing rulings: `HOUSE_RULINGS_INDEX.md`.
- **DOOR menu flow (Astra, 2026-11-06; picked up 2026-11-07).** Owner: `conc-kitchen-door/docs/DOOR_MENU_FLOW_ACTION_PLAN_2026-11-06.md` §Status.
  - Built: DOOR #153–#158, EXPO #564, HUB #56/#57. F1 (one-set publishing) is on.
  - EXPO #565 (F3a): **merged 2026-11-08** (`d0663f7`; the 'parked' note here was stale, found 2026-11-11). Its 19 once-failing gates pass on main. Follow-up: HUB #61, recipe links by recipe ID, a card warns only when its recipe is gone, HUB reads CODEX's Library (Jason's rulings 2026-11-11).
  - F4 done 2026-11-09: EXPO #580/#581 and HUB #58/#59 read the count stamp (independent review folded), DOOR #181 switched it on. Operational: the follow-up publish is done (stamped publishes since 11-09; sequence 5 on 2026-11-11); every DOOR data edition goes through DOOR's stamped publish.
  - F3b and F5 wait until F4 has run about a week (Jason, 2026-11-07).
- **CODEX refinement line (2026-10-31).** Owner: `conc-recipe-hub/docs/plans/CODEX_REFINEMENT_ACTION_PLAN_2026-10-31.md`
  §0 (Jason's 12 rulings, batches RF1–RF10, HOUSE-1, EXPO-1). Done: RF1, RF2, RF4–RF8, EXPO-1 (conc-kitchen-expo#527;
  EXPO #600 has since made its 7 days kitchen data). Cross-app piece still open: **RF3**, the v35 Coconut family
  (paired DOOR change, after a one-resident DOOR check); not started (checked 2026-11-11).
- **DOOR resident-data privacy (2026-10-31).** *2026-11-18: a separate private data repository with a new serving protocol was tried (Nov 17–18) and removed; this simpler plan stands. Nobody relies on DOOR yet, so phase 3's rehearsal can be short.* DOOR's repository moves to private, as CODEX, HUB and EXPO already
  are, with its Pages kept to the list above. Jason, 2026-11-01: he and his manager judge the records not identifying
  and of low sensitivity. Phases:
  1. **done:** Pages serves only the app and its feeds; no built-in resident list (#148, .48);
  2. **done:** one keyed reader for DOOR's own files, viewing keys, and the "can't read the list" state (#151, .49);
  3. **Jason:** make a viewing key, rehearse on one computer with DOOR's rehearsal switch (this confirms viewing-key
     detection), then give viewing keys to the computers that show plating sheets;
  4. **Jason:** make the DOOR repository private;
  5. **a session:** remove DOOR's temporary raw-read fallback and the rehearsal switch.

  No other app changes: every cross-app reader uses DOOR's Pages. EXPO's own Pages narrowing is EXPO's EX-9. The plan
  doc is on Jason's computer (DOOR branch `claude/door-resident-data-privacy-plan`, not pushed).
- **HOUSE site registry (ruled 2026-10-31, S1–S4).** One `conc-kitchen-house/sites.json` on Pages,
  read by every app with the 3-tier fallback; lowercase keys with every app's old codes as aliases;
  shared facts only (identity, kitchen/served flags, status, dated open windows, cooked-by, meals,
  where its numbers come from); counts stay live in DOOR, equipment and staff in EXPO. Sites:
  Bloor, Rexdale, Lansdowne (kitchen + ~40 residents), 1011 Lansdowne and Roncy (served, cooked by
  Lansdowne), the winter warming centre (Lansdowne, Nov 15 – Apr 15 for now), GCNC (baking, paused).
  Published 2026-10-31 as `sites.json` (contract `SITES.md`). Read by CODEX (RF4), EXPO (EX-16), DOOR (#183)
  and HUB (#60) (checked 2026-11-11); nothing open but new sites.
- **Silent-drift remediation (2026-07-27).** Owner: `conc-kitchen-hub/HOUSE_SILENT_DRIFT_ACTION_PLAN_2026-07-27.md`
  §10. The class: a clean-fetched but stale board (HUB served a 14-day-old board built from DOOR menu v30
  while DOOR had been on v32 for two weeks; nothing compared them). **Closed except E3** (deferred by Jason
  2026-08-18; it heals on the next EXPO boot): D1–D5 2026-08-17; X2–X4 2026-08-18; H2–H4 HUB #39; E1/E2/E4–E6
  EXPO #240/#241; O1 and D6 2026-10-16 (checked 2026-11-11). Nothing to build.
- **SharePoint / M365 integration.** Brief: `conc-kitchen-house/HOUSE_SHAREPOINT_IT_BRIEF_2026-07-07.md`
  (+ `SHAREPOINT_IT_BRIEF.html` printable handout). Staged plan (Stages 1–5, hosting last); the concrete
  Stage-1/2 ask to CONC IT = a governed library + one Entra SPA app registration. HOUSE Phase 5/6.
  CODEX's dormant SharePoint review queue stays hidden, code kept, until this is ruled.
- **HACCP capture.** Food-safety plan work in `conc-kitchen-house/haccp/` + the `HACCP_*.md` docs.
- **Food-safety follow-up `conc-kitchen-door#63`:** closed 2026-08-17 (DOOR's veg-alt allergen floor,
  `mergeVegAltAllergenFloor`). Harness `conc-recipe-hub/tests/door_vegalt_safety_gate.mjs` still runs on CODEX feed changes.

---

## Design + knowledge owners (single owner per fact — point, don't restate)
- **Standing rulings (an index, call 18 of the in-app plan):** `conc-kitchen-house/HOUSE_RULINGS_INDEX.md`.
  One line and a link per ruling; each ruling's owner stays its plan.
- **Cross-HOUSE design wisdom + lessons + telos:** `conc-kitchen-house/INSIGHTS.md`. **Read before any
  design pass.** App-specific grammar (EXPO's `EXPO_DESIGN_PRINCIPLES.md`, PROOF's `INSIGHTS.md`)
  points back to it.
- **Doc governance model** (single owner per fact; the `LEDGER:` / `WRAP:` convention):
  `conc-kitchen-house/HOUSE_Doc_Governance_Plan.md`.
- **Current HOUSE-wide planning snapshot:** `HOUSE_ASSESSMENT_2026-07-07.md` (state + ranked risks)
  and its execution sheet `HOUSE_PLAN_OF_ACTION_2026-07-07.md` (7 stages, forks F0–F5).
- **Product/ecosystem "why" (the vision):** `CONC_Kitchen_Operations_Vision_V42.html` — lives in
  Jason's OneDrive under `~CONC Project Management Tool~`, **not in any repo.**

---

## Staff-facing dish details (Jason, 2026-11-16)

Approved direction: **Facts → Do next → Details** for HUB dish subtexts, following
[the reviewed plan](https://github.com/kennedyjasondavid-eng/conc-kitchen-hub/pull/74).
Cooks need the quantity, labelled work durations and the relevant next action;
supervisors can open the complete source note and planning context. Essential
handling, dietary separation, sequence, and warnings remain visible. Custom or
unclassified text is preserved in full; do not shorten arbitrary notes with a
word cap, regex cleanup, or an automatic summary. Long printed instructions
continue at readable size rather than being shrunk or clipped to one page.

EXPO owns generated wording, duration/step meaning and service/dependency timing;
HUB owns its shared screen/print presenter. The exact additive contract and its
stamp belong to [EXPO's HUB schedule schema](https://github.com/kennedyjasondavid-eng/conc-kitchen-expo/blob/main/schemas/HUB_SCHEDULE_SCHEMA.md).
Correct misleading source templates before presenting concise text. New wording
must be audited across the whole generated board and checked against the legacy
feed, both themes, mobile, and print. This is an approved presentation decision,
not a statement that a new feed has been published.

## Operating rules that hold across every app
- **Single-file HTML is non-negotiable.** No build tools, no npm, no frameworks. Every app must
  degrade gracefully from `file://`.
- **Architect-controlled data** (RECIPE_DB, routing tables, seed recipes, menus) changes when **Jason**
  changes it — never automatically.
- **localStorage = the user's live state.** Repo JSON files are snapshots the push writes for the rest
  of HOUSE to consume. Never blow away a cache on deploy. All HOUSE apps share one github.io origin, so
  they share one origin's storage quota (about 62%, 3.23M of 5.24M, on Jason's Edge 2026-12-01, after the shared storage line):
  write through each app's quota-safe seam (`HOUSE_PROVEN_SEAMS.md` row 1).
- **Deploys / merges are Jason-gated.** Deterministic rendering: same data → same display.
- **LOCAL-machine rule (does NOT apply in a fresh cloud/work-account clone):** on Jason's own machine
  the repos live OneDrive-only — never a second clone. In a work-account or cloud session, the clone
  *is* the working copy; that rule is about avoiding two competing OneDrive copies on one PC.
- **Deprecated / do-not-regenerate:** HUB's component/Hub-Builder pipeline (`archive/`), EXPO's
  `reno`/`reno_rex` modes, DOOR's Alt-Menu / `menu_reno.json` edit path. The served single files are
  the source of truth and are edited directly.
- **Silent when it works, loud when it breaks** (Jason, 2026-11-07). The back end may be as capable as
  the job needs, as long as staff never see its workings. A break must reach someone who can act on it.
  Alarm levels (ruled by Jason, 2026-11-07):
  - **food safety** (an allergen or anaphylactic change didn't reach the plating sheet or EXPO): red, on
    the screen in use;
  - **operations** (stale counts, a computer that hasn't sent, a site offline): a quiet line for
    supervisors and a note to Jason;
  - **plumbing** (retries, skipped duplicates, slow deploys): a log only Jason reads.

  The 2026-11-06 DOOR publish stop showed nowhere, which is the case this rule exists to prevent. DOOR's
  red reconnect banner and its journey check (DOOR #161, `v31-standard.51`) are its first application.
- **Checks support, never obstruct** (Jason, 2026-11-07). Three kinds only:
  - kitchen-journey checks (an edit reaches EXPO and HUB);
  - contract checks at each seam between apps;
  - unit checks for genuinely tricky logic.

  Every new check names the kitchen failure it prevents. A check never reads live menu or roster data
  (DOOR C2a's lesson): use fixed examples. A flaky check is fixed or removed within a week, never
  retried quietly.
- **Keep the seams swappable** (direction 2026-11-07, below). Sign-in code lives only in each app's
  credential seam (`PublishAuth` in DOOR; `HOUSE_PROVEN_SEAMS.md` rows 3–4). File reads and writes go
  only through each app's reader and publisher. Add no new GitHub-specific machinery: no per-computer
  GitHub keys, no GitHub Enterprise, no server.

## Direction (Jason, 2026-11-07, long term; nothing built yet)
- **Hosting:** the apps' code on GitHub Pages under a **CONC organization account**, not Jason's
  personal one. The move changes every Pages address, so every cross-app feed address changes in the
  same sitting. Planned once, before more sites are wired in.
- **Sign-in:** **Entra / Microsoft 365** replaces the GitHub keys (PATs). Jason is talking with IT.
  Questions for IT:
  - an Entra app registration (single-page app) for the Pages addresses;
  - SharePoint/Graph access for it;
  - guest accounts for outside kitchens;
  - shared kitchen tablets.

  An Entra token can't write to GitHub, so the data moves too (next item). Sign-in needs the hosted
  `https://` page; `file://` stays read-only.
- **Data:** resident and menu data in **SharePoint through Microsoft Graph** (build-path phase 6), with
  permissions per site. Private resident data then never sits on GitHub.
- **Sites:** **kitchens that cook** (Bloor, Rex; contract kitchens later) and **sites where people eat**
  (each with its own residents and probably its own menu). DOOR is the eating side, EXPO the cooking
  side.
  - Shelter kitchens may join later as a site that cooks for itself; nothing is designed for them now.
  - Each site's data stays separate once outside kitchens join.
  - Bloor/Rex is the focus now.
  - F4's count stamp already carries the site (checked 2026-11-07):
    - required, and hashed into `inputRevision`;
    - carried in `_meta.site` and in each `serviceRef`;
    - matched by the consumer API (`houseFlowResolve({site,…})`);
    - DOOR's `rexdale` is a `sites.json` key.

    No change needed. One per-site gap remains: the private publication counter (`door_flow_publication.json`) is one file per repository. That is fine while each site has its own storage, which is the SharePoint direction.

---
