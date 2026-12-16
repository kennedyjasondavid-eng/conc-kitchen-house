# HOUSE: Main session handoff, 2026-12-16 (late evening)

Prepared by the outgoing Main for a fresh session. The register on HOUSE main is the source of truth for each slice; this note points to it. Verify every line against current main before acting. The D30c register row holds the full record.

**Start by reading:** this note; the D30c row of `docs/service-workplan/Register.csv`; Decisions 73–74; the rulings index lines of 2026-12-16; README "Read the output as the person who acts on it"; `docs/service-workplan/D30C_2A_SHARED_SCENARIOS_2026-12-16.json`; the archive edition 2026-12-16 (3).

**Governing question:** Can we make the experience of running a kitchen fundamentally better for the people who work in it? **Principles:** make things as simple as possible, but no simpler; increased capability with reduced machinery; explicit established facts over inference; DOOR owns what is served, EXPO consumes it; HUB presents.

## 1. Done this session
| Slice | What changed for staff | Merge |
|---|---|---|
| D30c 2a (DOOR, safety) | A cleared halal dish stays cleared; the halal words follow the saved dish boxes; read-in dishes are never saved as choices; "Keep the vegan and halal dishes?" asked on any real change of main, each plate answered on its own; certified duplicate halal main saved once | DOOR #396 → ac04106 |
| Records | Shared scenarios for F (14 entries, S1–S18), rulings A/B, Decisions 73/74, design-assessment commission | HOUSE #239 → ffd9f7e, #240 → 6df7664 |
| D30c 2c (DOOR, safety) | On a certified meal, a halal plate with dishes of its own reaches the sheet; only halal residents it suits move; anaphylactic never; pork never; unanswered dishes unknown; Decisions 73 (a stored halal answer beats a "Halal …" name) | DOOR #397 — **returned to Jason for approval at 994150b**; if approved, Main squash-merges and verifies (patch-id, tree) |
| Records | Register, F reconciliation, review lesson, refinement archive 2026-12-16 (3) | HOUSE closeout record PR |

## 2. In flight
- **Session F → fresh F (Jason, 2026-12-16 late evening): EXPO #745 continues.** Draft at 0254a9e5. It has 11 outstanding gate failures to investigate. Its shared-scenario gate (all 14 scenarios from HOUSE main ffd9f7e, DOOR 922f577) and an isolated HUB render passed. EXPO #744 (7bbf31b) and #746 (a2724ab, Jason, identical to 356f773) are merged.
  - **Coordination requirement (keep):** DOOR determines what is served; EXPO consumes it; Main and F agree the behaviour through Jason and verify on shared invented scenarios across the DOOR save, EXPO production and HUB before #745 leaves draft.
  - **Pending:** #745's production-versus-plating verification depends on #397's final outcome. #397 changes which halal residents eat a certified meal's own halal plate, the routing counts (`routing_by_meal.json` Halal and `_components`) EXPO reads, and the halal words DOOR saves for that plate. Extend the shared scenarios with #397's cases (S19 onward: a swap, an extra, a side left off, an unanswered extra, a pork extra or swap, R302, R303) from DOOR's actual saved output after #397 merges, and send them to fresh F through Jason.
- **DOOR #397 first:** check its state. It is still a draft: mark it ready (CCR route) before merging. If Jason approved and it is not merged, squash-merge at the approved head and verify (patch-id equals the approved diff, tree identical); record in the register. If it is merged, verify and record.
- D30c 2b: "Change this meal" / "Serve a different meal" (approved design: register D30c; mockup docs/refinement-archive/2026-12-16-2/images/d30c_change_or_replace.png, "Change this meal" the default).
- Separate small slice: F's S5b wording — keep the supervisor's chosen halal wording in DOOR's existing `displayText` on the halal main box, never converting inherited text into a choice; coordinate the shared scenario with F (Jason, 2026-12-16).
- Christmas DOOR findings still queued: one plant-milk/dairy name reader (declaration wins); an inline question when an incompatible shared side lands on an alternative plate (R303 case); a meal holds the dishes the kitchen serves (with F).

## 3. The design assessment (Decisions 74; Jason's commission, after 2b; investigation and design only)
Bring findings and direction to Jason before implementation. Inputs already established (each verified in code or live menu):
- Meat and halal facts live in three places (meal `_flags`, each box's `flags`, the words), filled by four separate meat-word readers (Edit Menu `DOOR_EDITOR_MEAT_DETECT`; Rex import `REX_MEAT_FAMILIES`/`REX_MEAT_RE`; `doorMealWordFlags`; each with its own sausage rule; plurals missed: "Beef Sausage" pork, "Beef Sausages" not; meatballs, tenders, wings).
- No lamb, goat or veal: halal decision knows four meats; Rex import marks lamb/goat meals halal-certified by convention; live menu serves none.
- `emptyMealFlags` stores halalCertifiedMeat false: "not certified" and "never answered" are indistinguishable (Decisions 73 made the stored answer win; absent vs explicit negative is for the assessment). DOOR treats absent as certified, EXPO #745 as not.
- On pork days the meal ticks carry the halal plate's meat (Save adds meat from the halal and no-pork boxes; 9 live meals).
- Box-level marks contradicting the meal (frozen Wk1 THU "Fully Loaded Sausage", live Wk1 TUE "Pork Carnitas" pork + halal-certified): Edit Menu can't save them since A3a (2026-11-28); copy paths (Rex import for unchanged dishes, Make Permanent, dated copies) carry them forward.
- The anaphylactic check reads only the meal ticks, never a plate's own dishes (vegan, halal) — 2c keeps anaphylactic residents off the certified-meal halal plate for that reason.
- **Compound restrictions** (keep both as cases): R302 Halal + GF on a halal plate whose only side is wheat couscous; R303 Halal + No Dairy on a vegan plate carrying the shared dairy side. A correct restriction note ("No gluten") says what to avoid, not what to serve — not a workable plating instruction (Jason).
- Halal residents who keep another plate get the side the halal plate replaced, unnoted; a meatless meal makes no halal plate.
- Commission asks: facts per ingredient / dish / plate / meal and where each is established or inferred; certification and suitability of the completed preparation (unnecessary, confirmed, declined, unknown); words as suggestions and discrepancy detection; one plate-composition foundation for allergens, dietary requirements, compound restrictions, routing and production; conservative protections kept until a replacement is demonstrably as safe; machinery to retire; no parallel representations; backwards compatibility; supervisor workload; before-and-after examples; a sequence of independently reviewable changes; what is needed before staff trials.

## 4. Sequence
1. #397 (above). 2. Extend the shared scenarios with #397's cases from DOOR's saved output; send to fresh F through Jason. 3. D30c 2b. 4. The S5b wording slice (displayText), separate. 5. The design assessment (Decisions 74), with fresh context. 6. Then the queued Christmas DOOR findings and Jason's open decisions (71, 72, 57–62; C10k; the 13 recipe contradictions; whether B30d proceeds).

## 5. Ways of working (unchanged)
One independent review per slice and a recheck of every fold; Jason approves safety and data changes before merge; Main may merge green, reviewed record PRs; never open DOOR resident/routing/registry files or tests/fixtures/published_*; run DOOR browser gates one at a time and never edit code while a gate run is in progress; a new helper called from a lifted function is typeof-guarded; use Jason's context figure.

## 6. Environment
gh REST only; CCR routes for draft/ready; app PRs squash-merge, record PRs merge commit; verify by patch-id and tree. DOOR node lane 1,494 pass; browser gate list in `.github/workflows/door-tests.yml` (106), `menu_flow_f6_delivery` fails 3 on main. `/home/user/node_modules` symlinks: playwright (global), xlsx-js-style@1.2.0, jszip@3.10.1 (npm install into a scratch folder). GitHub deletes a merged branch: push a restarted branch plainly.

**Review lesson (Jason, 2026-12-16):** read the final output as the person who acts on it — can they carry it out, does it make sense read together, does it resolve or only describe, has one requirement compromised another, is anything unresolved apparent to the person who must resolve it — with realistic populated invented examples. Part of existing review, not a new stage.
