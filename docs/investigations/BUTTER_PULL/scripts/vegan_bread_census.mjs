// Census over the live menu (scratch copy): typed bread-type pieces on each vegan plate (doorLinePieces 'vegan') with no
// Dairy or Egg tick, and vegan-line words naming bread on meals without slots. Read-only.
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
const h = await harness();
try {
  const b = await h.boot(clone(files), { storage: { 'conc-door-anaph': '[]' } });
  console.log(JSON.stringify(await b.page.evaluate(({ feed, lib }) => {
    _doorRecipeBase = feed; _recipeDataSource = 'live'; _doorSharedLibrary = lib; _doorApplySharedRecipes();
    const BREAD = /\b(naan|roti|chapati|paratha|pita|bread|buns?|rolls?|bagels?|toast|tortillas?|wraps?|baguette|biscuits?|croutons?|crackers?|english muffins?|muffins?|dumplings?|pasta|noodles?)\b/i;
    const md = getMenuData(), typed = [], linked = [], textOnly = [];
    for (const w of [1, 2, 3, 4]) for (const d of Object.keys(md[w] || {})) for (const p of ['breakfast', 'lunch', 'dinner']) {
      const day = md[w][d]; const slots = day[p + '_slots'];
      const tag = `W${w} ${d.slice(0, 3)} ${p}`;
      if (!slots || typeof slots !== 'object') { if (BREAD.test(day[p + '_veg'] || '')) textOnly.push(`${tag}: "${day[p + '_veg']}"`); continue; }
      doorLinePieces(slots, 'vegan').forEach(s => {
        const t = s.displayText || s.manual || s.recipeName || ''; if (!BREAD.test(t)) return;
        const f = s.flags || {};
        const ticks = Object.keys(f).filter(k => f[k] === true).join(',') || 'none';
        if (s.manual && !s.recipeName) { if (!f.hasDairy && !f.hasEgg) typed.push(`${tag}: typed "${t}" ticks [${ticks}]${s.declared ? ' declared' : ''}${s.labelUnchecked ? ' labelUnchecked' : ''}`); }
        else { const r = doorSlotRecipeToday(s); linked.push(`${tag}: linked "${t}" -> ${r ? r.recipeName + ' [' + (r.allergens || 'null') + '] vf=' + r.veganFriendly : 'not on list'}`); }
      });
    }
    return { typedBreadNoDairyEggOnVeganPlate: typed, linkedBreadOnVeganPlate: linked, vegLineWordsNamingBread_noSlots: textOnly };
  }, { feed, lib }), null, 1));
} finally { await h.close(); }
