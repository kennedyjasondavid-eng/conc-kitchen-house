// Follow-up probe: Wk1 SAT lunch after the CODEX Milk correction (S4: Library Butter Chickpeas without Milk, stamped),
// and the DOOR data options for the typed "Naan" starch box. Read-only: the meal is changed in the page's memory only.
// Run: cd /tmp/claude-0/s/295782973024/scratchpad/door_copy && node ../scripts/naan_options_probe.mjs
import fs from 'node:fs';
import path from 'node:path';
const S = '/tmp/claude-0/s/295782973024/scratchpad';
const root = path.join(S, 'door_copy');
process.env.HOUSE_FLOW_HTML = path.join(root, 'index.html');
const { harness, clone } = await import(path.join(root, 'tests/browser/menu_flow_f6_harness.mjs'));
const read = n => JSON.parse(fs.readFileSync(path.join(root, n), 'utf8'));
const files = Object.fromEntries(fs.readdirSync(root).filter(n => n.endsWith('.json') && !n.startsWith('package')).map(n => [n, read(n)]));
const base = { confirm: 'Provisional', confirmBy: '—', isModerate: false, moderateNote: '', complianceDeadline: '', pendingReversion: false,
  accommodations: [], preferences: [], avoidances: [], allergenFlags: [], _tierMigrated: true, lastImported: '2026-12-18' };
const R = (room, section, tags, extra = {}) => ({ ...base, room, section, tags, rawRestriction: tags.join(', '), restrictions: tags, isAnaph: false, ...extra });
const residents = [
  R('R901', 'Vegan', ['Vegan']),
  R('R902', 'Vegan', ['Vegan', 'No Dairy'], { restrictions: ['Vegan'], allergenFlags: ['No Dairy'], avoidances: ['No Dairy'] }),
  R('R903', 'Regular', ['No Dairy'], { isAnaph: true, anaphTags: ['noDairy'], restrictions: [], allergenFlags: ['No Dairy'], avoidances: ['No Dairy'] }),
  R('R904', 'Vegan', ['Vegan', 'No Dairy'], { isAnaph: true, anaphTags: ['noDairy'], restrictions: ['Vegan'], allergenFlags: ['No Dairy'], avoidances: ['No Dairy'] }),
  R('R907', 'Regular', ['No Dairy'], { restrictions: [], allergenFlags: ['No Dairy'], avoidances: ['No Dairy'] }),
  R('R908', 'Regular', ['Regular']),
  R('R911', 'Halal', ['Halal', 'No Dairy'], { restrictions: ['Halal'], allergenFlags: ['No Dairy'], avoidances: ['No Dairy'] }),
  R('R912', 'Halal', ['Halal', 'No Dairy'], { isAnaph: true, anaphTags: ['noDairy'], restrictions: ['Halal'], allergenFlags: ['No Dairy'], avoidances: ['No Dairy'] }),
  R('R913', 'Regular', ['No Pork', 'No Dairy'], { restrictions: ['No Pork'], allergenFlags: ['No Dairy'], avoidances: ['No Dairy'] }),
  R('R914', 'Regular', ['No Eggs'], { restrictions: [], allergenFlags: ['No Eggs'], avoidances: ['No Eggs'] }),
];
files['door_state.json'] = { ...files['door_state.json'], residents, anaphRooms: ['R903', 'R904', 'R912'] };
const feed = JSON.parse(fs.readFileSync(path.join(S, 'live/DOOR_RECIPE_DATA.json'), 'utf8'));
const lib = JSON.parse(fs.readFileSync(path.join(S, 'live/library_public.json'), 'utf8'));
const r = lib.recipes.find(x => x.recipeName === 'Butter Chickpeas');
r.door.allergens = r.door.allergens.filter(a => !/^Milk/.test(a)); r.door.veganFriendly = true; r.door.removedAllergens = ['Milk'];
r.allergens = r.door.allergens.slice(); r.allergenRemovalsConfirmed = [{ family: 'Milk', at: '2026-12-19T00:00:00Z' }];
const variants = [
  ['Vd only (Naan off vegan plate)', 'offvegan'],
  ['Vd+B (Dairy tick)', 'offvegan+dairy'],
  ['Vd+C (label not checked)', 'offvegan+label'],
  ['Vd+BC (Dairy tick + label not checked)', 'offvegan+dairy+label'],
];
const storage = { concOperatorName: 'probe', 'conc-door-anaph': JSON.stringify(['R903', 'R904', 'R912']), concAltFlagSweepV1: 'done' };
const h = await harness();
const out = [];
try {
  const b = await h.boot(clone(files), { storage });
  for (const [name, mode] of variants) {
    out.push({ variant: name, ...(await b.page.evaluate(({ feed, lib, mode }) => {
      _doorRecipeBase = feed; _recipeDataSource = 'live'; _doorSharedLibrary = lib; _doorApplySharedRecipes();
      if (!window.__ov) window.__ov = localStorage.getItem('concMenuBase'); localStorage.setItem('concMenuBase', window.__ov); const md = getMenuData(); const day = md[1].SATURDAY;
      if (!window.__orig) window.__orig = JSON.stringify(day);
      Object.keys(day).forEach(k => delete day[k]); Object.assign(day, JSON.parse(window.__orig));
      const st = day.lunch_slots.starch;
      if (mode === 'clear') st.flags = {};
      if (mode === 'moved') st.moved = ['hasGluten'];
      if (mode.includes('dairy')) st.flags = { ...st.flags, hasDairy: true };
      if (mode.includes('label')) st.labelUnchecked = true;
      if (mode.includes('offvegan')) st.lines = { vegan: { mode: 'none' } };
      // An Edit Menu save writes the meal ticks as the union of the regular boxes (buildUnionFlags) over the meal marks.
      const u = {}; FLAG_DEFS.forEach(x => { if (!x.mealLevel && !['isCarb', 'halalCertifiedMeat'].includes(x.key)) u[x.key] = false; });
      doorSlotsAt(day.lunch_slots, ['main', 'starch', 'vegside', 'xtra', 'platextras', 'extras']).forEach(s => { if (s && s.flags) Object.keys(u).forEach(k => { if (s.flags[k]) u[k] = true; }); });
      day.lunch_flags = { ...day.lunch_flags, ...u };
      { const ov = JSON.parse(window.__ov); ov[1] = ov[1] || {}; ov[1].SATURDAY = { ...(ov[1].SATURDAY || {}), lunch_slots: day.lunch_slots, lunch_flags: day.lunch_flags }; localStorage.setItem('concMenuBase', JSON.stringify(ov)); } const check = getMenuData()[1].SATURDAY.lunch_slots.starch;
      const pd = computePlatingData('lunch', 1, 'SATURDAY');
      const div = document.createElement('div'); div.innerHTML = buildPlatingHtml(pd, true); document.body.appendChild(div);
      const text = div.innerText.split('\n').map(x => x.replace(/\s+/g, ' ').trim()).filter(Boolean); div.remove();
      const facts = doorPlateFacts(day, 'lunch', {});
      const sections = pd.sections.filter(s => s.residents.length).map(s => ({ label: s.rule.label, rooms: s.residents.map(x => x.room).join(' '), contains: doorSectionAllergenStr(s, pd) }));
      return { applied: JSON.stringify(check), mealHasDairy: day.lunch_flags.hasDairy, vegAltSafe: pd.mealFlags._vegAltSafe,
        regularContains: pd.allergenStr, vegAllergenStr: pd.vegAllergenStr, plateLabels: pd.mealFlags._labelUnchecked ? JSON.stringify({ regular: pd.mealFlags._labelUnchecked.regular, vegan: pd.mealFlags._labelUnchecked.vegan }) : null,
        checks: JSON.stringify({ regular: doorPlateCheckWords(facts.plateChecks && facts.plateChecks.regular), vegan: doorPlateCheckWords(facts.plateChecks && facts.plateChecks.vegan) }),
        sections, regularNotes: pd.regularNotes.map(x => x.room + ': ' + (x.cell ? x.cell.diet + (x.cell.other ? ' / ' + x.cell.other : '') : x.conflictNote)), halalStr: pd.ctx && pd.ctx.halalAllergenStr, anaphLine: (typeof doorAnaphAlternativeLine === 'function' ? doorAnaphAlternativeLine(pd) : ''), anaph: pd.anaphSect.map(x => x.room + (x._plateHold ? ' HOLD ' + x._plateHold.text : '')), routing: JSON.stringify(buildRoutingByMealJSON().routing[1].SATURDAY.lunch), sheet: text };
    }, { feed, lib, mode })) });
  }
} finally { await h.close(); }
fs.writeFileSync(path.join(S, 'scripts/naan_vd_eval_out.json'), JSON.stringify(out, null, 1));
for (const o of out) {
  console.log('\n=== ' + o.variant);
  const { sheet, ...rest } = o; console.log(JSON.stringify(rest, null, 0));
  console.log(sheet.filter(l => !/^(Restriction|Room|Plating instructions)$/.test(l)).join(' | '));
}
