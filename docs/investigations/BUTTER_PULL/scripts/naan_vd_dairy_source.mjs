// Where the vegan plate's "DAIRY — not confirmed" comes from after the Vd+C save (reads the dry run's remote files).
import fs from 'node:fs';
import path from 'node:path';
const S = '/tmp/claude-0/s/295782973024/scratchpad';
const root = path.join(S, 'door_copy');
process.env.HOUSE_FLOW_HTML = path.join(root, 'index.html');
const { harness, clone } = await import(path.join(root, 'tests/browser/menu_flow_f6_harness.mjs'));
const files = JSON.parse(fs.readFileSync(path.join(S, 'scripts/naan_vd_dryrun_out/Vd+C_remote_files.json'), 'utf8'));
const feed = JSON.parse(fs.readFileSync(path.join(S, 'live/DOOR_RECIPE_DATA.json'), 'utf8'));
const lib = JSON.parse(fs.readFileSync(path.join(S, 'live/library_public.json'), 'utf8'));
{ const r = lib.recipes.find(x => x.recipeName === 'Butter Chickpeas'); r.door.allergens = r.door.allergens.filter(a => !/^Milk/.test(a)); r.door.veganFriendly = true; r.door.removedAllergens = ['Milk']; }
const h = await harness();
try {
  const b = await h.boot(clone(files), { storage: { 'conc-door-anaph': '[]' } });
  await b.page.clock.pauseAt(new Date('2026-12-19T12:00:00Z'));
  console.log(JSON.stringify(await b.page.evaluate(({ feed, lib }) => {
    _doorRecipeBase = feed; _recipeDataSource = 'live'; _doorSharedLibrary = lib; _doorApplySharedRecipes();
    const d = getMenuData()[1].SATURDAY; const out = { veg: d.lunch_veg, starch: d.lunch_slots.starch };
    for (const words of [d.lunch_veg, 'Butter Chickpeas, Naan, Green Beans']) {
      const dd = JSON.parse(JSON.stringify(d)); dd.lunch_veg = words;
      const f = doorPlateFacts(dd, 'lunch', {});
      out[words] = { lookup: getVegAltAllergenStr(words, []), slots: getVegAltSlotAllergenStr(dd.lunch_slots), answered: doorPlateAnswered(dd, 'lunch', 'vegan'), veg: f.vegAllergenStr, check: doorPlateCheckWords(f.plateChecks.vegan) };
    }
    out.mealFlagsDairy = d.lunch_flags.hasDairy;
    return out;
  }, { feed, lib }), null, 1));
} finally { await h.close(); }
