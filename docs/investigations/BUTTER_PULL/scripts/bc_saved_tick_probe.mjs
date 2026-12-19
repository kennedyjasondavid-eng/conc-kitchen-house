// If someone presses "Add them" on the existing vegan slot now (hasDairy saved), what does the vegan plate say after
// CODEX later removes Milk WITH its confirmation stamp? Copy of the meal only. Run with node from anywhere.
import fs from 'node:fs';
import path from 'node:path';
const S = '/tmp/claude-0/s/295782973024/scratchpad';
const root = path.join(S, 'door_copy');
process.env.HOUSE_FLOW_HTML = path.join(root, 'index.html');
const { harness, clone } = await import(path.join(root, 'tests/browser/menu_flow_f6_harness.mjs'));
const read = n => JSON.parse(fs.readFileSync(path.join(root, n), 'utf8'));
const files = Object.fromEntries(fs.readdirSync(root).filter(n => n.endsWith('.json') && !n.startsWith('package')).map(n => [n, read(n)]));
files['door_state.json'] = { ...files['door_state.json'], residents: [], anaphRooms: [] };
const feed = JSON.parse(fs.readFileSync(path.join(S, 'live/DOOR_RECIPE_DATA.json'), 'utf8'));
const lib = JSON.parse(fs.readFileSync(path.join(S, 'live/library_public.json'), 'utf8'));
const fixed = clone(lib); const r = fixed.recipes.find(x => x.recipeName === 'Butter Chickpeas');
r.door.allergens = r.door.allergens.filter(a => !/^Milk/.test(a)); r.door.veganFriendly = true; r.door.removedAllergens = ['Milk'];
const h = await harness();
try {
  const b = await h.boot(clone(files), { storage: { 'conc-door-anaph': '[]' } });
  console.log(JSON.stringify(await b.page.evaluate(({ feed, lib, fixed }) => {
    const out = {};
    _doorRecipeBase = feed; _recipeDataSource = 'live'; _doorSharedLibrary = lib; _doorApplySharedRecipes();
    const d = JSON.parse(JSON.stringify(getMenuData()[1].SATURDAY));
    const st = { veganalt: d.lunch_slots.veganalt }; out.addThemAdds = doorAddCodexTicks(st, 'veganalt'); d.lunch_slots.veganalt = st.veganalt;
    _doorSharedLibrary = fixed; _doorApplySharedRecipes();
    out.afterStampedRemoval_veganPlate = doorPlateFacts(d, 'lunch', {}).vegAllergenStr;
    out.afterStampedRemoval_slotBinding = doorSlotBinding(d.lunch_slots.veganalt);
    return out;
  }, { feed, lib, fixed })));
} finally { await h.close(); }
