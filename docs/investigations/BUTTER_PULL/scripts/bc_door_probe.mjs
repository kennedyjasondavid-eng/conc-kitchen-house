// Read-only probe: Butter Chicken / Butter Chickpeas in DOOR (scratch copy, invented residents R901-R909).
// Run: node /tmp/claude-0/s/295782973024/scratchpad/scripts/bc_door_probe.mjs
import fs from 'node:fs';
import path from 'node:path';
const S = '/tmp/claude-0/s/295782973024/scratchpad';
const root = path.join(S, 'door_copy');
process.env.HOUSE_FLOW_HTML = path.join(root, 'index.html');
const { harness, clone } = await import(path.join(root, 'tests/browser/menu_flow_f6_harness.mjs'));
const read = n => JSON.parse(fs.readFileSync(path.join(root, n), 'utf8'));
// DOOR's own live root files (main 5078ee8), resident file replaced with invented residents.
const files = Object.fromEntries(fs.readdirSync(root).filter(n => n.endsWith('.json') && !n.startsWith('package')).map(n => [n, read(n)]));
const base = { confirm: 'Provisional', confirmBy: '—', isModerate: false, moderateNote: '', complianceDeadline: '', pendingReversion: false,
  accommodations: [], preferences: [], avoidances: [], allergenFlags: [], _tierMigrated: true, lastImported: '2026-12-18' };
const R = (room, section, tags, extra = {}) => ({ ...base, room, section, tags, rawRestriction: tags.join(', '), restrictions: tags, isAnaph: false, ...extra });
const residents = [
  R('R901', 'Vegan', ['Vegan']),
  R('R902', 'Vegan', ['Vegan', 'No Dairy'], { restrictions: ['Vegan'], allergenFlags: ['No Dairy'], avoidances: ['No Dairy'] }),
  R('R903', 'Regular', ['No Dairy'], { isAnaph: true, anaphTags: ['noDairy'], restrictions: [], allergenFlags: ['No Dairy'], avoidances: ['No Dairy'] }),
  R('R904', 'Vegan', ['Vegan', 'No Dairy'], { isAnaph: true, anaphTags: ['noDairy'], restrictions: ['Vegan'], allergenFlags: ['No Dairy'], avoidances: ['No Dairy'] }),
  R('R905', 'Regular', ['No Beans'], { restrictions: [], accommodations: ['No Beans'], avoidances: ['No Beans'] }),
  R('R906', 'Vegan', ['Vegan', 'No Beans'], { restrictions: ['Vegan'], accommodations: ['No Beans'], avoidances: ['No Beans'] }),
  R('R907', 'Regular', ['No Dairy'], { restrictions: [], allergenFlags: ['No Dairy'], avoidances: ['No Dairy'] }),
  R('R908', 'Regular', ['Regular']),
  R('R909', 'Regular', ['No Beans'], { isAnaph: true, anaphTags: ['noBeans'], restrictions: [], allergenFlags: ['No Beans'], avoidances: ['No Beans'] }),
];
const anaph = ['R903', 'R904', 'R909'];
files['door_state.json'] = { ...files['door_state.json'], residents, anaphRooms: anaph };
const codexFeed = JSON.parse(fs.readFileSync(path.join(S, 'live/DOOR_RECIPE_DATA.json'), 'utf8'));
const libLive = JSON.parse(fs.readFileSync(path.join(S, 'live/library_public.json'), 'utf8'));
const libVariant = (stamp) => { const l = clone(libLive); const r = l.recipes.find(x => x.recipeName === 'Butter Chickpeas');
  r.door.allergens = r.door.allergens.filter(a => !/^Milk/.test(a)); r.allergens = r.door.allergens.slice(); r.door.veganFriendly = true;
  if (stamp) { r.door.removedAllergens = ['Milk']; r.allergenRemovalsConfirmed = [{ family: 'Milk', at: '2026-12-19T00:00:00Z' }]; }
  return l; };
const scenarios = [
  ['S1 feed + Library (as served 2026-12-17)', codexFeed, 'live', libLive],
  ['S2 feed only, Library unreachable, no kept copy', codexFeed, 'live', null],
  ['S3 built-in fallback only (offline, nothing kept)', null, 'fallback', null],
  ['S3b built-in fallback + kept Library copy', null, 'fallback', libLive],
  ['S4 Library: Milk removed WITH removedAllergens stamp', codexFeed, 'live', libVariant(true)],
  ['S5 Library: Milk removed WITHOUT stamp', codexFeed, 'live', libVariant(false)],
];
const storage = { concOperatorName: 'probe', 'conc-door-anaph': JSON.stringify(anaph), concAltFlagSweepV1: 'done' };
const h = await harness();
const out = [];
try {
  const b = await h.boot(clone(files), { storage });
  for (const [name, feed, src, lib] of scenarios) {
    const res = await b.page.evaluate(({ feed, src, lib }) => {
      _doorRecipeBase = feed || DOOR_RECIPE_DATA_FALLBACK; _recipeDataSource = src;
      _doorSharedLibrary = lib ? { _meta: lib._meta, recipes: lib.recipes } : null; _doorSharedLibrarySource = lib ? 'fixture' : null;
      _doorApplySharedRecipes();
      const pick = n => DOOR_RECIPE_DATA.filter(r => r.recipeName === n).map(r => ({ allergens: r.allergens, veganFriendly: r.veganFriendly, recipeId: r.recipeId }));
      const md = getMenuData();
      const day = md[1].SATURDAY; const slots = day.lunch_slots;
      const pd = computePlatingData('lunch', 1, 'SATURDAY');
      const sec = pd.sections.filter(s => s.residents.length).map(s => ({ key: s.rule.key, label: s.rule.label, altType: s.rule.altType,
        rooms: s.residents.map(r => r.room), contains: doorSectionAllergenStr(s, pd), cells: s.residents.map(r => { try { return r.room + ': ' + JSON.stringify(doorSectionPlatingCell(r, s, pd.mealFlags, doorSectionAllergenStr(s, pd), '')); } catch (e) { return r.room + ': ERR ' + e.message; } }) }));
      const anaph = pd.anaphSect.map(r => ({ room: r.room, role: r._role, hold: r._plateHold ? { plate: r._plateHold.plate, flags: r._plateHold.flags, text: r._plateHold.text } : null }));
      const div = document.createElement('div'); div.innerHTML = buildPlatingHtml(pd, true);
      const text = div.innerText.split('\n').map(x => x.trim()).filter(Boolean);
      const keep = text.filter(l => /CONTAINS|R90\d|Vegan|Butter|MILK|DAIRY|BEANS|UNRESOLVED|Do not serve|not confirmed|unverified/i.test(l)).slice(0, 60);
      const vdef = doorSlotDef('veganalt'), mdef = doorSlotDef('main');
      const bcp = DOOR_RECIPE_DATA.find(r => r.recipeId === 'butter-chickpeas'), bch = DOOR_RECIPE_DATA.find(r => r.recipeId === 'butter-chicken');
      const editor = {
        existingVeganSlotBinding: doorSlotBinding(slots.veganalt),
        existingVeganSlotRefusalNow: bcp ? doorSlotRefusal(vdef, bcp) : 'no record',
        newLinkChickpeas_offeredInVeganBox: bcp ? recipeMatchesSlotDef(vdef, bcp) : null,
        newLinkChickpeas_refusal: bcp ? doorSlotRefusal(vdef, bcp) : null,
        newLinkChickpeas_flags: bcp ? Object.keys(doorLinkFlags(bcp, null)).filter(k => doorLinkFlags(bcp, null)[k]) : null,
        newLinkChicken_mainRefusal: bch ? doorSlotRefusal(mdef, bch) : null,
        newLinkChicken_mainOffered: bch ? recipeMatchesSlotDef(mdef, bch) : null,
        newLinkChicken_flags: bch ? Object.keys(doorLinkFlags(bch, { manual: 'Butter Chicken', flags: slots.main.flags })).filter(k => doorLinkFlags(bch, { manual: 'Butter Chicken', flags: slots.main.flags })[k]) : null,
        mainManualSuggestion: (doorRecipeSuggestionFor(mdef, 'Butter Chicken') || {}).recipeName || null,
      };
      // New link simulated on a copy of the meal: veganalt freshly linked (flags from doorLinkFlags) and main linked to Butter Chicken.
      let newLinkPlate = null;
      if (bcp && bch) {
        const dd = JSON.parse(JSON.stringify(day));
        dd.lunch_slots.veganalt = { recipeName: bcp.recipeName, recipeId: bcp.recipeId, flags: doorLinkFlags(bcp, null) };
        dd.lunch_slots.main = { recipeName: bch.recipeName, recipeId: bch.recipeId, flags: doorLinkFlags(bch, dd.lunch_slots.main) };
        const f = doorPlateFacts(dd, 'lunch', {});
        newLinkPlate = { vegAllergenStr: f.vegAllergenStr, regularAllergenStr_fromMealTicks: f.allergenStr, mainSlotFlagsBeans: dd.lunch_slots.main.flags.hasBeans };
      }
      const routing = buildRoutingByMealJSON();
      const rt = routing && routing.routing ? routing.routing : routing;
      const wk = rt && (rt[1] || rt['1']); const sat = wk && wk.SATURDAY && wk.SATURDAY.lunch;
      return { recipes: { chickpeas: pick('Butter Chickpeas'), chicken: pick('Butter Chicken') }, receipt: { kept: _doorSharedLibraryReceipt.keptAllergens.filter(x => /Butter/.test(x.recipe)), notVF: _doorSharedLibraryReceipt.notVeganFriendly.filter(x => /Butter/.test(x)) },
        dated: pd.dated || null, mealVeg: pd.mealVeg, regularContains: pd.allergenStr, vegAllergenStr: pd.vegAllergenStr, vegAltSafe: pd.mealFlags._vegAltSafe,
        plateChecks: pd.plateChecks || null, conflictRooms: [...pd.conflictRooms], sections: sec, anaph, regularNotes: pd.regularNotes.map(r => ({ room: r.room, conflictNote: r.conflictNote, cell: r.cell })),
        editor, newLinkPlate, routingSatLunch: sat || null, sheetLines: keep };
    }, { feed, src, lib });
    out.push({ scenario: name, ...res });
  }
} finally { await h.close(); }
fs.writeFileSync(path.join(S, 'scripts/bc_door_probe_out.json'), JSON.stringify(out, null, 1));
for (const o of out) {
  console.log('\n=== ' + o.scenario);
  console.log(JSON.stringify({ recipes: o.recipes, receipt: o.receipt, dated: o.dated, regularContains: o.regularContains, vegAllergenStr: o.vegAllergenStr, vegAltSafe: o.vegAltSafe, plateChecks: o.plateChecks, conflictRooms: o.conflictRooms }));
  console.log('sections', JSON.stringify(o.sections));
  console.log('anaph', JSON.stringify(o.anaph));
  console.log('regularNotes', JSON.stringify(o.regularNotes));
  console.log('editor', JSON.stringify(o.editor));
  console.log('newLinkPlate', JSON.stringify(o.newLinkPlate));
  console.log('routing', JSON.stringify(o.routingSatLunch));
  if (/S1|S2/.test(o.scenario)) console.log('sheet', JSON.stringify(o.sheetLines));
}
