// Counterfactual: is the regular plate's BEANS on Wk1 SAT lunch owed to Butter Chicken's lentils, or to Garlic Green Beans?
// Copies the meal in the page; never saves. Run: node /tmp/claude-0/s/295782973024/scratchpad/scripts/bc_regular_beans_probe.mjs
import fs from 'node:fs';
import path from 'node:path';
const S = '/tmp/claude-0/s/295782973024/scratchpad';
const root = path.join(S, 'door_copy');
process.env.HOUSE_FLOW_HTML = path.join(root, 'index.html');
const { harness, clone } = await import(path.join(root, 'tests/browser/menu_flow_f6_harness.mjs'));
const read = n => JSON.parse(fs.readFileSync(path.join(root, n), 'utf8'));
const files = Object.fromEntries(fs.readdirSync(root).filter(n => n.endsWith('.json') && !n.startsWith('package')).map(n => [n, read(n)]));
files['door_state.json'] = { ...files['door_state.json'], residents: [{ room: 'R905', section: 'Regular', tags: ['No Beans'], rawRestriction: 'No Beans', restrictions: [], accommodations: ['No Beans'], avoidances: ['No Beans'], preferences: [], allergenFlags: [], isAnaph: false, confirm: 'Provisional', confirmBy: '—', _tierMigrated: true }], anaphRooms: [] };
const feed = JSON.parse(fs.readFileSync(path.join(S, 'live/DOOR_RECIPE_DATA.json'), 'utf8'));
const lib = JSON.parse(fs.readFileSync(path.join(S, 'live/library_public.json'), 'utf8'));
const h = await harness();
try {
  const b = await h.boot(clone(files), { storage: { 'conc-door-anaph': '[]' } });
  const res = await b.page.evaluate(({ feed, lib }) => {
    _doorRecipeBase = feed; _recipeDataSource = 'live'; _doorSharedLibrary = lib; _doorApplySharedRecipes();
    const day = getMenuData()[1].SATURDAY;
    const run = (label, mut) => { const d = JSON.parse(JSON.stringify(day)); mut(d); const f = doorPlateFacts(d, 'lunch', {});
      return { label, regular: f.allergenStr, vegan: f.vegAllergenStr, r905: checkResidentMealConflicts(f.mealFlags, files0[0]).map(c => c.tag) }; };
    const files0 = REGISTRY_LIST;
    // What an Edit Menu save writes as the meal ticks: the union of the regular boxes (buildUnionFlags, main+starch+vegside+xtra+extras).
    const union = d => { const u = {}; FLAG_DEFS.forEach(x => { u[x.key] = false; }); doorSlotsAt(d.lunch_slots, ['main', 'starch', 'vegside', 'xtra', 'platextras', 'extras']).forEach(s => { if (s && s.flags) Object.keys(u).forEach(k => { if (s.flags[k]) u[k] = true; }); }); return u; };
    return [
      run('as published', () => {}),
      run('meal ticks recomputed from regular boxes (as published)', d => { d.lunch_flags = { ...d.lunch_flags, ...union(d) }; }),
      run('side swapped to typed Carrots, ticks recomputed; main still typed', d => { d.lunch_slots.vegside = { manual: 'Carrots', flags: {} }; d.lunch = 'Butter Chicken, Naan, Carrots'; d.lunch_veg = 'Butter Chickpeas, Naan, Carrots'; d.lunch_flags = { ...d.lunch_flags, ...union(d) }; }),
      run('side swapped to Carrots, main newly linked to Butter Chicken (Library)', d => { const r = DOOR_RECIPE_DATA.find(x => x.recipeId === 'butter-chicken'); d.lunch_slots.vegside = { manual: 'Carrots', flags: {} }; d.lunch = 'Butter Chicken, Naan, Carrots'; d.lunch_veg = 'Butter Chickpeas, Naan, Carrots'; d.lunch_slots.main = { recipeName: r.recipeName, recipeId: r.recipeId, flags: doorLinkFlags(r, d.lunch_slots.main) }; d.lunch_flags = { ...d.lunch_flags, ...union(d) }; }),
    ];
  }, { feed, lib });
  console.log(JSON.stringify(res, null, 1));
} finally { await h.close(); }
