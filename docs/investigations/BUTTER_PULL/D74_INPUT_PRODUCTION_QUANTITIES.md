# Input to Decisions 74: production quantities maintained in two places (CODEX and EXPO)

**Recorded at Jason's request, 2026-12-19:** "Record the duplication of maintained production quantities across CODEX and EXPO as an architectural concern for D74." This is investigation input only; nothing is built here. The line in Decisions 74 itself is to be added once HOUSE #254, which also edits that row, has merged.

## The case: Butter Chickpeas, the vegan pull of Butter Chicken

The same batch is described by four independently maintained sets of numbers. None of them is derived from another.

| Where | Portions | Serving | Batch amount | Maintained by |
|---|---|---|---|---|
| CODEX CONC Library record (canon for devices and DOOR) | 15 | 12 oz | rows 8 lbs base + 1 can; method "about 12 to 13 lbs" | a person saving the recipe |
| CODEX seed and `recipe_production.json` feed | 20 | 12 oz | (the older standalone recipe) | a data edition |
| EXPO `RECIPE_DB["Butter Chickpeas"]` | 20 | 6 oz | qty "20 lbs" (board COOK and SEND cards) | architect-controlled code |
| Jason's requirement (2026-12-19) | — | — | 12–15 lbs finished, regardless of the routing count | a ruling |

Concrete consequences:
- 15 × 12 oz = 11¼ lbs, below the requirement.
- EXPO's 20 lbs would have a cook pull about 12.8 lbs of base from the chicken pot. The recipe reserves 8.
- CODEX's batch target separately offers "Scale to 10" from DOOR's vegan count.
- The 8 lb reserve exists only as method words in two CODEX records. EXPO's sharedBase card says "reserve this before adding the main protein" without an amount.

## The general pattern

- **Two production owners.** CODEX holds the recipe's amounts and yield. EXPO holds its own typed quantities, serving sizes, portions and equipment loads in `RECIPE_DB`. A `_curated` flag protects EXPO's copy from CODEX sync. `CODEX_SYNC_FIELDS` treats portions and servingOz as EXPO-owned.
- **Nothing reconciles the two.** A correction in one does not reach the other, and nothing reports that they disagree. Each app's gates pin its own copy.
- **Count-driven sizing exists in parallel paths.** CODEX's batch target uses DOOR counts. EXPO's DOOR-count sizing applies to a listed set of "N pcs" dishes. HUB's old portion links are now unused. There is no shared concept of "an established batch with a finished requirement independent of the count", or of a minimum batch.
- **A pull (shared base) is two records joined only by words.** The amount reserved from the parent, the child's base row and EXPO's sharedBase card each carry their own copy.

- **The interim EXPO correction would itself add copies.** The quantity would then live in CODEX's method, in EXPO's quantity change, and in EXPO notes typed with "8 lbs" and "12–15 lbs". Those notes will not follow a CODEX edit.
- **A shared-plan notes change can silently replace a dish's automatic production note.** The live Butter Chicken card lost its reserve instruction to a September bookkeeping note.

## Questions for the assessment

- Which app owns a dish's production amount (batch, finished weight, portions, serving), and which only read it?
- How should an established batch with a finished-weight requirement, independent of routing counts, be expressed once and read everywhere?
- How should a pull from a shared base record its reserved amount once, so the parent, the child and the planner agree?
- Which of today's duplicate copies can be retired, and what protects real kitchen decisions in the meantime? Decisions 74 already covers "conservative protections kept until a replacement is demonstrably as safe".

Evidence: `README.md` §5a in this folder, and `output/scaling/` (CODEX at 10 and 20 portions, the parent at 151 and 80).
