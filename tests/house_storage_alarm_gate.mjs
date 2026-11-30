#!/usr/bin/env node
// tests/house_storage_alarm_gate.mjs — the A1 storage reading and alarm block (blocks/house_storage_alarm.js) in a
// real Chromium, on a real localStorage filled to fixed levels. Plan: docs/HOUSE_SHARED_STORAGE_PLAN_2026-11-30.md §8
// (ruled 2026-11-30, Q-H).
//
// Kitchen failure it prevents: the cupboard fills with no warning and a cook's Save is the first sign (2026-11-30,
// CODEX "storage is full"). Also: the four apps telling a supervisor four different numbers, or HUB's copies of DOOR's
// files blamed on DOOR (the 2026-11-19 mislabel), so the wrong app gets cleaned up.
import { startServer, launch, tally } from './_house_blocks_browser.mjs';

const { ok, finish } = tally();
const srv = await startServer(['kept-copies', 'storage-alarm']);
const browser = await launch();
const LIMIT = 5242880;

async function freshPage() { const p = await (await browser.newContext()).newPage(); await p.goto(srv.url); return p; }

// Fill the cupboard to a share of the limit with a realistic mix of items (sizes in characters, key plus value).
async function seed(p, pct) {
  await p.evaluate(({ pct, LIMIT }) => {
    localStorage.clear();
    const total = Math.ceil(LIMIT * pct / 100);
    const plan = [['concRecipeLibrary', 0.30], ['pp_canonical_save', 0.22], ['concMenuBase', 0.18], ['hub_schedule_cache', 0.12],
      ['door_routing_cache', 0.08], ['door_shared_library_cache', 0.06]];
    let used = 0;
    plan.forEach(([k, share], i) => {
      const size = i === plan.length - 1 ? total - used : Math.floor(total * share);
      localStorage.setItem(k, 'x'.repeat(size - k.length)); used += size;
    });
  }, { pct, LIMIT });
}

// ── A. The limit is the real one ────────────────────────────────────────────────────────────────────────────────
{
  const p = await freshPage();
  const r = await p.evaluate((LIMIT) => { const out = { constant: HOUSE_STORAGE_LIMIT_CHARS };
    try { localStorage.setItem('k', 'x'.repeat(LIMIT - 1)); out.fits = true; } catch (e) { out.fits = e.name; }
    out.reading = houseStorageReading().percent;
    try { localStorage.setItem('j', ''); out.over = 'ok'; } catch (e) { out.over = e.name; }
    localStorage.clear(); return out; }, LIMIT);
  ok('A1 the block\'s limit is 5,242,880 characters', r.constant === LIMIT, r.constant);
  ok('A2 Chromium takes exactly that many characters (key plus value)…', r.fits === true, r);
  ok('A3 …and refuses one more, so 100% in the reading is a full cupboard', r.over === 'QuotaExceededError' && Math.abs(r.reading - 100) < 1e-9, r);
  await p.context().close();
}

// ── B. Who owns what (one table for all four apps) ──────────────────────────────────────────────────────────────
{
  const p = await freshPage();
  const owners = await p.evaluate(() => Object.fromEntries([
    'door_routing_cache', 'door_routing_cache_at', 'door_registry_cache', 'door_recipe_prod_cache', 'door_recipe_prod_records_cache',
    'door_menu_rexdale_current_cache', 'door_menu_lansdowne_current_cache', 'hub_schedule_cache', 'hub_home_site', 'conc-theme', 'conc-hub-note-author',
    'conc-hub-notes', 'concRecipeScheduleLinks', 'concSiteProfile', 'door_shared_library_cache', 'door_recipe_data_cache', 'door_house_sites_cache', 'concMenuBase', 'concUploadedMenu', 'concMenuChangeLog',
    'concRegistryState', 'concNRApplied', 'conc-door-settings', 'conc_selected_site', 'kdo-dark',
    'pp_ledger', 'pp_autosave', 'pp-theme', 'expo.orderSheet.onhand.1', 'expo-graph-groups', 'sec_x', 'dsec_x', 'conc-schedule-mode', 'concGroupList',
    'concRecipeLibrary', 'concHouseSites', 'conc-rb-theme', 'codexSomething', 'conc_gh_token', 'proof_cache_x', 'house_storage_alarm_shown', 'mystery',
  ].map((k) => [k, houseStorageOwner(k)])));
  const want = { HUB: ['door_routing_cache', 'door_routing_cache_at', 'door_registry_cache', 'door_recipe_prod_cache', 'door_recipe_prod_records_cache',
      'door_menu_rexdale_current_cache', 'door_menu_lansdowne_current_cache', 'hub_schedule_cache', 'hub_home_site', 'conc-theme', 'conc-hub-note-author',
      'conc-hub-notes', 'concRecipeScheduleLinks', 'concSiteProfile'],
    DOOR: ['door_shared_library_cache', 'door_recipe_data_cache', 'door_house_sites_cache', 'concMenuBase', 'concUploadedMenu', 'concMenuChangeLog',
      'concRegistryState', 'concNRApplied', 'conc-door-settings', 'conc_selected_site', 'kdo-dark'],
    EXPO: ['pp_ledger', 'pp_autosave', 'pp-theme', 'expo.orderSheet.onhand.1', 'expo-graph-groups', 'sec_x', 'dsec_x', 'conc-schedule-mode', 'concGroupList'],
    CODEX: ['concRecipeLibrary', 'concHouseSites', 'conc-rb-theme', 'codexSomething'],
    shared: ['conc_gh_token'], PROOF: ['proof_cache_x'], HOUSE: ['house_storage_alarm_shown'], other: ['mystery'] };
  for (const [app, keys] of Object.entries(want)) {
    const wrong = keys.filter((k) => owners[k] !== app).map((k) => `${k} → ${owners[k]}`);
    ok(`B ${app} owns its items` + (app === 'HUB' ? ' (HUB\'s door_* copies are HUB\'s, not DOOR\'s)' : ''), wrong.length === 0, wrong);
  }
  await p.context().close();
}

// ── C. The three levels, the words, the same numbers in all four apps ──────────────────────────────────────────
{
  const p = await freshPage();
  await seed(p, 60);
  const r60 = await p.evaluate(() => houseStorageCheck({ app: 'DOOR' }));
  ok('C1 at 60% nothing is shown', r60.ok && r60.level === 'none' && r60.line === '' && r60.onScreen === false, r60.level);

  await seed(p, 78);
  const r78 = await p.evaluate(() => ['DOOR', 'EXPO', 'HUB', 'CODEX'].map((app) => { const c = houseStorageCheck({ app }); delete c.reading; return c; }));
  ok('C2 at 78% the quiet line, not on screen', r78.every((c) => c.level === 'quiet' && c.onScreen === false), r78[0]);
  ok('C3 the quiet line\'s words', /^Browser storage on this computer is 78% full \(.+\)\. Nothing is lost yet; tell Jason\.$/.test(r78[0].line), r78[0].line);
  ok('C4 the exact line, with HUB\'s door_routing_cache under HUB (as DOOR\'s it would read DOOR 28%, HUB 9%)',
    r78[0].line === 'Browser storage on this computer is 78% full (CODEX 23%, DOOR 21%, EXPO 17%, HUB 15%). Nothing is lost yet; tell Jason.', r78[0].line);
  ok('C5 all four apps say exactly the same thing', new Set(r78.map((c) => c.line)).size === 1, r78.map((c) => c.line));
  ok('C6 the apps are named largest first', (() => { const m = [...r78[0].line.matchAll(/(\w+) (\d+)%/g)].slice(1).map((x) => +x[2]); return m.every((v, i) => !i || m[i - 1] >= v); })(), r78[0].line);

  await seed(p, 90);
  const r90 = await p.evaluate(() => ['CODEX', 'DOOR', 'EXPO', 'HUB'].map((app) => { const c = houseStorageCheck({ app, now: new Date(2026, 10, 30, 9) }); delete c.reading; return c; }));
  ok('C7 at 90% the level is on screen', r90.every((c) => c.level === 'screen'), r90.map((c) => c.level));
  ok('C8 the first app to look shows it on screen; the other three don\'t repeat it the same day', r90.map((c) => c.onScreen).join() === 'true,false,false,false', r90.map((c) => c.onScreen));
  ok('C9 every app still shows the same line in its status place', new Set(r90.map((c) => c.line)).size === 1);
  ok('C10 the on-screen line names the three largest items and their apps, in characters',
    /^Browser storage on this computer is 90% full \(.+\)\. Nothing is lost yet; tell Jason\. Largest: concRecipeLibrary \(CODEX, 1,415,577 characters\), pp_canonical_save \(EXPO, 1,038,090 characters\), concMenuBase \(DOOR, 849,346 characters\)\.$/.test(r90[0].line), r90[0].line);
  const next = await p.evaluate(() => [houseStorageCheck({ app: 'HUB', now: new Date(2026, 10, 30, 22) }).onScreen, houseStorageCheck({ app: 'HUB', now: new Date(2026, 11, 1, 7) }).onScreen]);
  ok('C11 once a day per computer: not again that evening, again the next morning', next.join() === 'false,true', next);
  await p.context().close();
}

// ── D. Edges: exactly at the lines, a full cupboard, storage that can't be read, the shared store in the census ─
{
  const p = await freshPage();
  const lv = await p.evaluate(() => [69.99, 70, 84.99, 85, 100].map((x) => houseStorageLevel(x)));
  ok('D1 the lines: under 70 none, 70 quiet, under 85 quiet, 85 on screen', lv.join() === 'none,quiet,quiet,screen,screen', lv);
  await p.evaluate((LIMIT) => { localStorage.clear(); localStorage.setItem('concRecipeLibrary', 'x'.repeat(LIMIT - 'concRecipeLibrary'.length)); }, LIMIT);
  const full = await p.evaluate(() => { const c = houseStorageCheck({ app: 'CODEX' }); return { onScreen: c.onScreen, pct: Math.floor(c.percent), mark: localStorage.getItem('house_storage_alarm_shown') }; });
  ok('D2 a full cupboard that refuses even the day mark still shows the line on screen', full.onScreen === true && full.pct === 100 && full.mark === null, full);
  const bad = await p.evaluate(() => { const fake = { get length() { throw new DOMException('denied', 'SecurityError'); } };
    try { return houseStorageCheck({ app: 'HUB', storage: fake }); } catch (e) { return { threw: String(e) }; } });
  ok('D3 storage that can\'t be read: no line, no throw', bad.ok === false && bad.line === '' && bad.onScreen === false, bad);
  await p.evaluate(async () => { localStorage.clear(); await houseKeptCopyPut('conc-kitchen-house/a.json', '{"a":1}'); await houseKeptCopyPut('conc-kitchen-house/b.json', '{"bb":22}'); });
  const census = await p.evaluate(() => houseStorageReadingWithKeptCopies());
  ok('D4 the census also lists the shared kept-copy store (K0), outside the cupboard', census.ok && census.keptCopies && census.keptCopies.count === 2 && census.keptCopies.chars === 16 && census.total === 0, census.keptCopies);
  await p.context().close();
}

// ── E. A tab nobody is looking at, site data blocked, a call from above the block ───────────────────────────────
{
  const ctx = await browser.newContext();
  await ctx.addInitScript(() => { Object.defineProperty(Document.prototype, 'visibilityState', { get: () => window.__vis || 'visible', configurable: true }); });
  const p = await ctx.newPage(); await p.goto(srv.url); await seed(p, 90);
  const r = await p.evaluate(() => { window.__vis = 'hidden'; const bg = houseStorageCheck({ app: 'DOOR', now: new Date(2026, 10, 30, 6) });
    window.__vis = 'visible'; const fg = houseStorageCheck({ app: 'EXPO', now: new Date(2026, 10, 30, 7) });
    return { bg: [bg.level, bg.onScreen, !!bg.line], fg: fg.onScreen }; });
  ok('E1 a background tab (one that reloaded itself) shows the quiet line but never uses up the day\'s on-screen showing', r.bg.join() === 'screen,false,true' && r.fg === true, r);
  await ctx.close();

  const blocked = await browser.newContext();
  await blocked.addInitScript(() => { Object.defineProperty(window, 'localStorage', { get() { throw new DOMException('blocked', 'SecurityError'); }, configurable: true }); });
  const q = await blocked.newPage(); await q.goto(srv.url);
  const b = await q.evaluate(() => { try { const c = houseStorageCheck({ app: 'HUB' }); return { ok: c.ok, line: c.line, onScreen: c.onScreen }; } catch (e) { return { threw: String(e) }; } });
  ok('E2 with site data blocked, the check answers "can\'t read" and never throws', b.ok === false && b.line === '' && b.onScreen === false, b);
  const k = await q.evaluate(async () => { try { return await houseKeptCopyAdopt('conc-kitchen-door/menu_current.json', 'x', { app: 'DOOR', accept: () => true }); } catch (e) { return 'threw ' + e; } });
  ok('E3 … and moving old copies in answers false, never throws', k === false, k);
  await blocked.close();

  const early = await browser.newContext();
  const { blockRegion } = await import('./_house_blocks_browser.mjs');
  await early.route(srv.origin + '/early.html', (route) => route.fulfill({ contentType: 'text/html', body:
    '<!doctype html><meta charset="utf-8"><script>localStorage.setItem("pp_big", "x".repeat(4500000)); window.early = houseStorageCheck({ app: "EXPO" });\n' + blockRegion('storage-alarm') + '\n</script>' }));
  const e = await early.newPage(); await e.goto(srv.origin + '/early.html');
  const er = await e.evaluate(() => ({ level: window.early.level, pct: Math.floor(window.early.percent), line: window.early.line }));
  ok('E4 a check made before the block\'s settings run still reads 85% as on screen (not NaN and silent)', er.level === 'screen' && er.pct === 85 && /85% full/.test(er.line), er);
  await early.close();
}

await browser.close();
await srv.close();
finish('house_storage_alarm_gate');
