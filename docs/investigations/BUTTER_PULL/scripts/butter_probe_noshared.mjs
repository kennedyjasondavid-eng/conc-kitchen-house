// Read-only probe (scratch): boot EXPO as a fresh computer with only the shared plan (rel_000065), on today's
// DOOR (local clone main) and CODEX feeds (local clone main + live library_public), and report the Butter rows.
// Then, on the same page, write the proposed in-app change(s) with EXPO's own SET writer and rebuild.
// Nothing is saved anywhere but this throwaway browser context. No network.
import { chromium } from '/home/user/conc-kitchen-expo/tests/_pw.mjs';
import { readFileSync, existsSync, writeFileSync } from 'fs';
import { join } from 'path';
import { pathToFileURL } from 'url';

const EXPO = process.env.EXPO_DIR || '/home/user/conc-kitchen-expo';
const INDEX = process.env.EXPO_INDEX || join(EXPO, 'index.html');
const DOOR = '/home/user/conc-kitchen-door';
const CODEX_FEED = '/home/user/conc-recipe-hub/recipe_production.json';
const LIBRARY = '/tmp/claude-0/s/295782973024/scratchpad/live/library_public.json';
const NOW = '2026-12-19';
const PAGES = 'https://kennedyjasondavid-eng.github.io/';
const VARIANT = process.argv[2] || 'all';
const OUT = process.argv[3] || '/tmp/claude-0/s/295782973024/scratchpad/expo/probe_out.json';

const browser = await chromium.launch({ headless: true });
const ctx = await browser.newContext();
await ctx.route('**', r => { const u = r.request().url(); return (u.startsWith('file:') || u.startsWith('data:')) ? r.continue() : r.abort(); });
await ctx.route(PAGES + '**', r => {
  const p = decodeURIComponent(new URL(r.request().url()).pathname.replace(/^\//, ''));
  const json = f => (f && existsSync(f)) ? r.fulfill({ status: 200, contentType: 'application/json', body: readFileSync(f) }) : r.fulfill({ status: 404, body: 'nf' });
  if (p === 'conc-recipe-hub/recipe_production.json') return json(CODEX_FEED);
  if (p === 'conc-recipe-hub/library_public.json') return json(LIBRARY);
  if (p.startsWith('conc-kitchen-door/')) return json(join(DOOR, p.slice('conc-kitchen-door/'.length)));
  if (p.startsWith('conc-kitchen-expo/shared/')) return json(join(EXPO, 'shared', p.slice('conc-kitchen-expo/shared/'.length)));
  return r.fulfill({ status: 404, body: 'nf' });
});
const page = await ctx.newPage();
const errors = [];
page.on('pageerror', e => errors.push(String(e).slice(0, 300)));
await page.addInitScript(({ now, ds }) => { window.__EXPO_NOW__ = now; if (sessionStorage.getItem('__seeded')) return; sessionStorage.setItem('__seeded', '1'); localStorage.setItem('pp_data_sources', ds); },
  { now: NOW, ds: JSON.stringify({ sharedBase: PAGES + 'conc-kitchen-expo/', sharedEnabled: false }) });
await page.goto(pathToFileURL(INDEX).toString());
await page.waitForFunction(() => typeof schedule !== 'undefined' && window.__BOARD_BLOCKERS__, null, { timeout: 180000 });
await page.waitForFunction(() => typeof _recipeVersionReady !== 'undefined' && _recipeVersionReady, null, { timeout: 300000 });
await page.waitForFunction(() => !_scheduleBuildRunning, null, { timeout: 120000 });
await page.waitForTimeout(800);

const snap = async label => page.evaluate(async (label) => {
  await runScheduler({ skipBarrier: true, suppressAutoPublish: true, suppressUndo: true });
  const rx = /butter ch/i;
  const rows = [];
  for (const wk of ['1','2','3','4']) for (const d of DAYS) for (const it of ((schedule[wk] || {})[d] || [])) {
    if (!it || !rx.test(it.name || '')) continue;
    rows.push({ wk, day: d, id: it.id, type: it.type, name: it.name, qty: it.qty, hotelEquiv: it.hotelEquiv, vanUnits: it.vanUnits,
      notes: it.notes, serves: [it.servesWeek, it.servesDay, it.servesMeal].join(' '), lifecycleOf: it.lifecycleOf || null,
      sharedBaseOf: it.sharedBaseOf || '', sharedBaseItems: it.sharedBaseItems || null, portions: it.portions, servingOz: it.servingOz,
      _qtyFrom: it._qtyFrom, _qtyGen: it._qtyGen, _qtyFollow: it._qtyFollow, ovenMin: it.ovenMin, stoveMin: it.stoveMin, site: it.site });
  }
  const hub = _buildHubSchedulePayload();
  const hubRows = [];
  for (const [wk, W] of Object.entries(hub.WEEKS || {})) for (const day of (W.days || [])) for (const s of (day.sections || [])) {
    for (const it of (s.items || [])) if (rx.test(JSON.stringify(it.item || ''))) hubRows.push({ wk, day: day.dayName, sec: s.id, type: it.type, item: it.item, qty: it.qty, notes: it.notes || '', staffDetail: it.staffDetail && it.staffDetail.instruction || '' });
    if (s.vanLoad && rx.test(JSON.stringify(s.vanLoad))) hubRows.push({ wk, day: day.dayName, sec: s.id, vanLoad: JSON.stringify(s.vanLoad).slice(0, 600) });
  }
  const moves = [];
  for (const [wk, list] of Object.entries(hub.MOVES || {})) for (const m of (list || [])) if (rx.test(m.item || '')) moves.push(Object.assign({ wk }, m));
  const db = k => { const e = RECIPE_DB[k]; return e ? { qty: e.qty, portions: e.portions, servingOz: e.servingOz, hotelEquivOverride: e.hotelEquivOverride, notes: e.notes, _curated: !!e._curated, _libraryFacts: e._libraryFacts, _codexSynced: e._codexSynced } : null; };
  const decs = (_ledger || []).filter(d => d && d.active !== false && rx.test(JSON.stringify([d.target, d.fingerprint, d.assertion && d.assertion.item && d.assertion.item.name])))
    .map(d => ({ id: d.id, kind: d.kind, scope: d.scope, target: typeof d.target === 'string' ? d.target.slice(0, 160) : d.target, assertion: JSON.stringify(d.assertion || {}).slice(0, 240), shared: !!d._shared, eventId: d.eventId }));
  let audit = []; try { audit = auditDecisions().filter(a => rx.test(JSON.stringify(a.decision ? [a.decision.target, a.decision.assertion && a.decision.assertion.item && a.decision.assertion.item.name] : a))).map(a => ({ status: a.status, kind: a.decision && a.decision.kind, target: a.decision && String(a.decision.target).slice(0, 120) })); } catch (e) { audit = ['ERR ' + e]; }
  let needs = []; try { needs = buildBoardBlockersModel().rows.filter(r => rx.test(r.sentence || '')).map(r => r.sentence); } catch (e) {}
  const rel = (typeof _acceptedSharedRelease !== 'undefined' && _acceptedSharedRelease && _acceptedSharedRelease.manifest) ? _acceptedSharedRelease.manifest.releaseId : null;
  return { label, release: rel, rows, hubRows, moves, db: { 'Butter Chicken': db('Butter Chicken'), 'Butter Chickpeas': db('Butter Chickpeas') }, decs, audit, needs,
    hubVersion: (typeof _currentHubScheduleVersion === 'function') ? _currentHubScheduleVersion() : null, hubKeys: Object.keys(hub).sort() };
}, label);

const out = { before: await snap('before') };

// The in-app change, as Job Edit writes "the dish everywhere, every time" (writeSet → _upsertSetDecision('global', …)).
const write = async (name, fields) => page.evaluate(({ name, fields }) => {
  let cook = null;
  for (const wk of ['1','2','3','4']) for (const d of DAYS) for (const it of ((schedule[wk] || {})[d] || [])) if (it && it.name === name && it.type === 'COOK' && !it.lifecycleOf) cook = cook || it;
  if (!cook) return { error: 'no cook card for ' + name };
  const rk = _recipeKeyForItem(cook);
  const f = Object.assign({}, fields);
  if (Object.prototype.hasOwnProperty.call(f, 'qty')) { const from = _qtyChainBase(cook, f.qty); if (from != null) f.qtyFrom = from; }
  const errs = _sharedSetValueErrorsV2(f);
  if (errs.length) return { error: 'refused fields ' + errs.join(',') };
  const dec = _upsertSetDecision('global', rk.key, rk.dbSide, f, 'probe: ' + name, undefined, undefined);
  return { key: rk.key, dbSide: rk.dbSide, ok: rk.ok, fields: f, decision: dec ? { id: dec.id, kind: dec.kind, scope: dec.scope, target: dec.target, dbSide: dec.dbSide, assertion: dec.assertion } : null };
}, { name, fields });

if (VARIANT === 'all' || VARIANT === 'qty') {
  out.writeQty = await write('Butter Chickpeas', { qty: '12–15 lbs' });
  out.afterQty = await snap('after qty');
}
if (VARIANT === 'all') {
  out.writeNotes = await write('Butter Chickpeas', { notes: 'Finished batch 12–15 lbs: 8 lbs of Butter Chicken sauce reserved before any chicken goes in, plus 1 can of chickpeas, drained and rinsed. Weigh the first batch.' });
  out.afterNotes = await snap('after qty + chickpeas note');
  out.writeParentNotes = await write('Butter Chicken', { notes: 'Before any chicken goes in, move 8 lbs of the sauce for Butter Chickpeas.' });
  out.afterParent = await snap('after parent note');
}
out.errors = errors;
writeFileSync(OUT, JSON.stringify(out, null, 1));
await browser.close();
console.log('wrote', OUT, 'errors', errors.length);
