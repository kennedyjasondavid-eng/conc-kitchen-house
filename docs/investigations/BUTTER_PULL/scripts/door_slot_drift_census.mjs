// Census over the live menu (scratch copy): linked slots whose CODEX list (feed + Library) names families the saved
// ticks lack, and existing vegan/halal-line links the box would now refuse. Read-only.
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
  const res = await b.page.evaluate(({ feed, lib }) => {
    const census = (withLib) => {
      _doorRecipeBase = feed; _recipeDataSource = 'live'; _doorSharedLibrary = withLib ? lib : null; _doorApplySharedRecipes();
      const md = getMenuData(), rows = [], refused = [], typed = [];
      for (const w of [1, 2, 3, 4]) for (const d of Object.keys(md[w] || {})) for (const p of ['breakfast', 'lunch', 'dinner']) {
        const slots = md[w][d][p + '_slots']; if (!slots) continue;
        for (const [id, s] of Object.entries(slots)) {
          if (s && !s.recipeName && s.manual) { const def0 = doorSlotDef(id); const rr = def0 ? DOOR_RECIPE_DATA.filter(x => x.recipeName && x.recipeName.trim().toLowerCase() === s.manual.trim().toLowerCase()) : [];
            if (rr.length === 1) { const now = hubAllergenToFlags(rr[0].allergens); const miss = Object.keys(now).filter(k => now[k] && !(s.flags || {})[k] && DOOR_RECIPE_CHANGE_SKIP.indexOf(k) < 0); if (miss.length) typed.push(`W${w} ${d.slice(0,3)} ${p} ${id} typed "${s.manual}": recipe lists ${miss.join(',')} not ticked; missing from meal ticks too: ${miss.filter(k => !(md[w][d][p + '_flags'] || {})[k]).join(',') || 'none'}`); } }
          if (!s || !s.recipeName) continue;
          const bnd = doorSlotBinding(s); if (bnd && bnd.changed) rows.push(`W${w} ${d.slice(0,3)} ${p} ${id} ${s.recipeName}: ${bnd.changed.join(',')}`);
          const def = doorSlotDef(id); const r = doorSlotRecipeToday(s);
          const why = def && r ? doorSlotRefusal(def, r) : ''; if (why) refused.push(`W${w} ${d.slice(0,3)} ${p} ${id} ${s.recipeName}: ${why}`);
        }
      }
      return { codexListsNotTicked: rows, existingLinkWouldBeRefused: refused, typedNamesRecipeWithUntickedFamilies: typed };
    };
    return { withLibrary: census(true), feedOnly: census(false) };
  }, { feed, lib });
  console.log(JSON.stringify(res, null, 1));
} finally { await h.close(); }
