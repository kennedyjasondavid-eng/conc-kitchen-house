// DRY RUN (scratch only): Wk1 SAT lunch, Naan off the vegan plate (Vd) + B / C / BC, through DOOR's own writers
// (openMenuEdit -> slotLineMode / slotToggleFlag -> saveMenuEdit) and one publish through DOOR's publisher against the
// harness's in-memory GitHub (RecoveryRemote). Every other request is fulfilled locally (404) and any non-GET to a real
// host is refused (403) by the harness route, so nothing leaves this machine. Invented residents only.
// Run: cd /tmp/claude-0/s/295782973024/scratchpad/door_copy && node ../scripts/naan_vd_dryrun.mjs
import fs from 'node:fs';
import path from 'node:path';
const S = '/tmp/claude-0/s/295782973024/scratchpad';
const root = path.join(S, 'door_copy');
const OUT = path.join(S, 'scripts', 'naan_vd_dryrun_out');
fs.mkdirSync(OUT, { recursive: true });
process.env.HOUSE_FLOW_HTML = path.join(root, 'index.html');
const { harness, clone } = await import(path.join(root, 'tests/browser/menu_flow_f6_harness.mjs'));
const read = n => JSON.parse(fs.readFileSync(path.join(root, n), 'utf8'));
const live = Object.fromEntries(fs.readdirSync(root).filter(n => n.endsWith('.json') && !n.startsWith('package')).map(n => [n, read(n)]));
const base = { confirm: 'Provisional', confirmBy: '—', isModerate: false, moderateNote: '', complianceDeadline: '', pendingReversion: false,
  accommodations: [], preferences: [], avoidances: [], allergenFlags: [], _tierMigrated: true, lastImported: '2026-12-18' };
const R = (room, section, tags, extra = {}) => ({ ...base, room, section, tags, rawRestriction: tags.join(', '), restrictions: tags, isAnaph: false, ...extra });
const nd = { allergenFlags: ['No Dairy'], avoidances: ['No Dairy'] };
const residents = [
  R('R901', 'Vegan', ['Vegan']), R('R902', 'Vegan', ['Vegan', 'No Dairy'], { restrictions: ['Vegan'], ...nd }),
  R('R904', 'Vegan', ['Vegan', 'No Dairy'], { isAnaph: true, anaphTags: ['noDairy'], restrictions: ['Vegan'], ...nd }),
  R('R903', 'Regular', ['No Dairy'], { isAnaph: true, anaphTags: ['noDairy'], restrictions: [], ...nd }),
  R('R907', 'Regular', ['No Dairy'], { restrictions: [], ...nd }), R('R908', 'Regular', ['Regular']),
  R('R911', 'Halal', ['Halal', 'No Dairy'], { restrictions: ['Halal'], ...nd }),
  R('R912', 'Halal', ['Halal', 'No Dairy'], { isAnaph: true, anaphTags: ['noDairy'], restrictions: ['Halal'], ...nd }),
  R('R913', 'Regular', ['No Pork', 'No Dairy'], { restrictions: ['No Pork'], ...nd }),
  R('R914', 'Regular', ['No Eggs'], { restrictions: [], allergenFlags: ['No Eggs'], avoidances: ['No Eggs'] }),
];
const anaph = ['R903', 'R904', 'R912'];
const files = clone(live); files['door_state.json'] = { ...files['door_state.json'], residents, anaphRooms: anaph };
const feed = JSON.parse(fs.readFileSync(path.join(S, 'live/DOOR_RECIPE_DATA.json'), 'utf8'));
const lib = JSON.parse(fs.readFileSync(path.join(S, 'live/library_public.json'), 'utf8'));
{ const r = lib.recipes.find(x => x.recipeName === 'Butter Chickpeas');   // S4: Milk removed WITH its confirmation stamp
  r.door.allergens = r.door.allergens.filter(a => !/^Milk/.test(a)); r.door.veganFriendly = true; r.door.removedAllergens = ['Milk']; }
const storage = { concOperatorName: 'Dry run (invented residents)', 'conc-door-anaph': JSON.stringify(anaph), concAltFlagSweepV1: 'done',
  concRegistryState: JSON.stringify(files['door_state.json']) };
const runs = [['control', ''], ['Vd+B', 'B'], ['Vd+C', 'C'], ['Vd+BC', 'BC']];
const h = await harness();
const results = {};
try {
  for (const [name, mode] of runs) {
    const b = await h.boot(clone(files), { storage });
    await b.page.clock.pauseAt(new Date('2026-12-19T12:00:00Z'));
    const edit = await b.page.evaluate(async ({ feed, lib, mode }) => {
      _doorRecipeBase = feed; _recipeDataSource = 'live'; _doorSharedLibrary = lib; _doorSharedLibrarySource = 'fixture'; _doorApplySharedRecipes();
      if (!mode) return { asks: [] };
      const asks = [];
      window.doorAsk = async (q) => { asks.push({ title: q && q.title, go: q && q.goLabel, alt: q && q.altLabel }); return true; };
      window.publishAndSync = () => {}; window.showToast = () => {};
      new MutationObserver(() => { const y = document.getElementById('_halal-yes'); if (y) y.click(); }).observe(document.body, { childList: true, subtree: true });
      openMenuEdit(1, 'SATURDAY', 'lunch');
      const before = JSON.parse(JSON.stringify(MEAL_SLOT_STATE.starch));
      slotLineMode('starch', 'vegan', 'none');                                  // Vd, the editor own control
      if (mode.includes('B')) slotToggleFlag('starch', 'hasDairy');              // B, the editor own pill
      if (mode.includes('C')) MEAL_SLOT_STATE.starch.labelUnchecked = true;      // C, scripted as A5 (no control sets it)
      updateSlotSummary();
      const vegWouldBe = buildVegAlt();
      const warnings = typeof doorSlotWarnings === 'function' ? (() => { try { return JSON.stringify(doorSlotWarnings('starch')); } catch (e) { return 'n/a ' + e.message; } })() : 'n/a';
      const saved = await Promise.race([saveMenuEdit(), new Promise(res => setTimeout(() => res('timeout'), 6000))]);
      if (mcMenuEditKey) closeMenuEdit(true);
      const d = getMenuData()[1].SATURDAY;
      const pd = computePlatingData('lunch', 1, 'SATURDAY');
      const div = document.createElement('div'); div.innerHTML = buildPlatingHtml(pd, true); document.body.appendChild(div);
      const sheet = div.innerText.split('\n').map(x => x.replace(/\s+/g, ' ').trim()).filter(Boolean).filter(l => !/^(Restriction|Room|Plating instructions)$/.test(l)).join(' | '); div.remove();
      const mealLine = typeof doorPlateSummaryHTML === 'function' ? null : null;
      return { sheet, labelsUnchecked: pd.mealFlags._labelUnchecked ? Object.fromEntries(Object.entries(pd.mealFlags._labelUnchecked).map(([k, v]) => [k, v.map(x => x.dish)])) : null, vegAltSafe: pd.mealFlags._vegAltSafe, anaphLine: doorAnaphAlternativeLine(pd), asks, saved, before, vegWouldBe, warnings, after: { lunch_veg: d.lunch_veg, starch: d.lunch_slots.starch, hasDairy: d.lunch_flags.hasDairy } };
    }, { feed, lib, mode });
    const pub = await b.publish();
    const remote = clone(b.remote.files);
    results[name] = { edit, pub, writes: b.remote.visibleWrites.map(w => w.kind), illegal: b.illegal, errors: b.errors,
      realHostRequests: b.requests.filter(r => !/api\.github\.com\/repos\/fixture\/door\//.test(r.url)).map(r => r.method + ' ' + r.url).slice(0, 20), remote };
  }
} finally { await h.close(); }
// Diffs
const diff = (a, b, p = '', out = []) => {
  if (JSON.stringify(a) === JSON.stringify(b)) return out;
  if (a && b && typeof a === 'object' && typeof b === 'object' && !Array.isArray(a) && !Array.isArray(b)) {
    for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) diff(a[k], b[k], p + '.' + k, out);
  } else out.push({ path: p, before: a, after: b });
  return out;
};
const ctl = results.control.remote;
const summary = {};
for (const [name] of runs) {
  const r = results[name];
  const changedVsLive = Object.keys(r.remote).filter(f => JSON.stringify(r.remote[f]) !== JSON.stringify(live[f]));
  const changedVsControl = Object.keys(r.remote).filter(f => JSON.stringify(r.remote[f]) !== JSON.stringify(ctl[f]));
  const d = {};
  for (const f of ['menu_current.json', 'menu_overlay.json', 'routing_by_meal.json', 'change_log.json', 'recent_log.json', 'door_flow_publication.json'])
    d[f] = diff(name === 'control' ? live[f] : ctl[f], r.remote[f]).filter(x => !/\.(exported|generated|_meta\.flow|registryModifiedAt|savedAt|ts|at)\b/.test(x.path) || f === 'door_flow_publication.json');
  summary[name] = { edit: r.edit, pub: r.pub, writes: r.writes, illegal: r.illegal, errors: r.errors, realHostRequests: r.realHostRequests,
    changedVsLive, changedVsControl, diffs: d };
  fs.writeFileSync(path.join(OUT, name + '_remote_files.json'), JSON.stringify(r.remote, null, 1));
}
fs.writeFileSync(path.join(OUT, 'summary.json'), JSON.stringify(summary, null, 1));
for (const [name, s] of Object.entries(summary)) {
  console.log('\n=== ' + name, JSON.stringify({ pub: s.pub, writes: s.writes, illegal: s.illegal, errors: s.errors.slice(0, 3), realHostRequests: s.realHostRequests.length }));
  console.log('edit', JSON.stringify(s.edit).slice(0, 6000));
  console.log('changedVsLive', s.changedVsLive.join(', '));
  console.log('changedVsControl', s.changedVsControl.join(', '));
  for (const [f, d] of Object.entries(s.diffs)) {
    if (f === 'recent_log.json' || f === 'change_log.json') { const before = (name === 'control' ? live[f] : ctl[f]) || [], after = results[name].remote[f] || [];
      const arr = x => Array.isArray(x) ? x : (x && (x.entries || x.log)) || [];
      const bs = new Set(arr(before).map(e => JSON.stringify(e)));
      console.log(' ', f, 'new entries:', JSON.stringify(arr(after).filter(e => !bs.has(JSON.stringify(e))).map(e => ({ type: e.type, desc: e.desc, week: e.week, day: e.day, period: e.period, oldName: e.oldName, newName: e.newName, by: e.by ? '(set)' : undefined }))).slice(0, 1500)); continue; }
    console.log(' ', f, d.length, JSON.stringify(d.slice(0, 14)).slice(0, 3000)); }
}
