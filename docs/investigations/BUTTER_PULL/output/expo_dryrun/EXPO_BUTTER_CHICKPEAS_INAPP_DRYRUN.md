# EXPO Butter Chickpeas 12–15 lb batch: in-app dry run (2026-12-19)

This is a dry run only. Nothing has been saved, shared or published. EXPO main is `e1b1e7f`; shared plan `rel_000065`.

The evidence came from probes run in a throwaway browser with no network:
- `butter_probe.mjs` → `probe_out.json`: before, after the quantity change, after the notes;
- `butter_probe_noshared.mjs` → `probe_noshared.json`: the same board with no shared plan;
- `full_probe.mjs` → `full_out.json`: a diff of the whole HUB payload.

The probes write each change with EXPO's own writer, `_upsertSetDecision('global', …)`, as Job Edit's `writeSet` does.

## Change A: the quantity (Jason's ruling)
1. Open EXPO with a sending key. Wk4 SAT → the **Butter Chickpeas** COOK card (Bloor) → Job Edit.
2. Quantity: type `12–15 lbs`.
3. Choose **Every time** and **the dish everywhere**.
   - The quantity control starts on "just this time" (C1/F5), so this has to be switched.
4. Review:
   - expect the cook and its van at "12–15 lbs";
   - the van load stays 0.5u. The ratio is 12/20 and the result is rounded to half units.
5. Save.

Resulting change:

```
{ kind:'set', scope:'global', target:'Butter Chickpeas', dbSide:'MAIN',
  assertion:{ qty:'12–15 lbs', qtyFrom:'20 lbs' } }
```

## Change B: the reserve wording on the vegan card (Jason: keep "reserve 8 lbs … before the chicken goes in")
Make it in the same Job Edit, or straight after, using the Notes field with **Every time** and **the dish everywhere**:

`Shared base with Butter Chicken — reserve 8 lbs of Butter Chicken sauce before the chicken goes in. Finished batch 12–15 lbs; weigh the first batch.`

The same change then becomes `assertion:{ qty, qtyFrom, notes }`. One Undo removes it.

A saved note replaces the automatic text "Shared base with Butter Chicken — reserve this before adding the main protein", so the wording above carries the reserve itself.

## Change C, proposed and needing Jason's yes: the Butter Chicken cook card
**Today:** the card tells the cook nothing about the reserve. A shared change accepted 2026-09-12 sets the dish's notes to the bookkeeping text "Chain: COOK FRIDAY → FRIDAY":
- event `evt_0mtytui4q_ayr0nvbr`;
- in `shared/segments/seg_0mtytui4r_jnkqw52s.json`, events[40].

That text replaces the automatic "Shared base → reserve Butter Chickpeas before adding the main protein". HUB then drops the bookkeeping, so the card's notes are empty.

**Choose one:**
- **C1 (recommended).** Job Edit on the Wk4 SAT Butter Chicken COOK → Notes → Every time, the dish everywhere: `Shared base → reserve 8 lbs of the sauce for Butter Chickpeas before the chicken goes in.` This gives `{kind:'set', scope:'global', target:'Butter Chicken', dbSide:'MAIN', assertion:{ notes: … }}`.
- **C2.** Undo the 2026-09-12 notes change in My Changes. The automatic text returns, without the 8 lb figure.

## Publish (Jason-gated)
⇪ Publish shares the change(s) in a new shared release and writes `hub_schedule.json`. HUB changes only after that.

## What it does to the published board, measured
The payload shape is unchanged: the same top-level keys and no new fields. These values change:

| Card | Before | After |
|---|---|---|
| Wk4 SAT COOK Butter Chickpeas qty | 20 lbs | 12–15 lbs |
| Wk4 SAT COOK Butter Chickpeas notes | Shared base with Butter Chicken — reserve this before adding the main protein | (Change B text) |
| Wk1 FRI SEND AM COLD Butter Chickpeas → Rex fridge qty | 20 lbs | 12–15 lbs |
| MOVES van load, Butter Chickpeas | 0.5u | 0.5u (unchanged) |
| Wk4 SAT COOK Butter Chicken qty | 80 lbs | 80 lbs (unchanged) |
| Wk4 SAT COOK Butter Chicken notes | (empty) | (Change C1 text) |

Other changes:
- `recipeRef.revision` (the facts hash) changes on the two dishes' cards. HUB does not read it.
- `staffDetail.noteHash` follows the note.

Nothing else on the board moves: days, the bag, the reheat, other dishes and "What the board needs" are all unchanged.
