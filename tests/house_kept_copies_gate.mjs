#!/usr/bin/env node
// tests/house_kept_copies_gate.mjs — the K0 kept-copy block (blocks/house_kept_copies.js) in a real Chromium, where
// IndexedDB is the browser's own. Plan: docs/HOUSE_SHARED_STORAGE_PLAN_2026-11-30.md §4.2 (ruled 2026-11-30), with the
// second review's design changes (2026-11-30).
//
// Kitchen failures it prevents:
//   - a full cupboard leaves a kitchen computer offline with no menu, routing or board (the copy must land in the
//     shared store and come back, whichever way the file was read: Pages, raw, or DOOR's keyed repository read);
//   - the same file kept two or three times because each app reads it from a different address;
//   - an older publication (a late CDN answer, Pages' cache behind a raw read, another app's stale fetch) replaces a
//     newer menu or routing, so staff plate from old counts (F4's sequence, then the export time, never _meta.version);
//   - two apps fetching at once put the older file back (the compare and the write share one transaction);
//   - an app on newer code in another tab stores a version an older app refuses, and the older app is left offline
//     with nothing (each app keeps its own last-accepted copy);
//   - a GitHub key or token ends up stored in the browser beside the kept files;
//   - HUB's board and its version marker move apart (the pair is written or moved together, the marker last);
//   - a blocked, failed or missing IndexedDB hangs or breaks an app's boot instead of falling to its built-in copy;
//   - one app's open connection stops another from ever upgrading or clearing the store;
//   - Firefox shows the cook a "persistent storage" prompt.
import { startServer, launch, tally, pageHtml } from './_house_blocks_browser.mjs';
import { pathToFileURL } from 'node:url';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const { ok, finish } = tally();
const srv = await startServer(['kept-copies']);
const browser = await launch();
const PAGES = 'https://kennedyjasondavid-eng.github.io';
const MENU = PAGES + '/conc-kitchen-door/menu_current.json';
const MENU_RAW = 'https://raw.githubusercontent.com/kennedyjasondavid-eng/conc-kitchen-door/main/menu_current.json';
const MENU_API = 'https://api.github.com/repos/kennedyjasondavid-eng/conc-kitchen-door/contents/menu_current.json';
const TOKEN = 'ghp_' + 'A1b2C3d4E5f6G7h8I9j0K1l2M3n4O5p6Q7r8';

// A DOOR-like file with an F4 stamp, an export time and a (meaningless for order) schema version.
const door = (seq, { epoch = 'rexdale-f4-2026-11-09', exported = '2026-11-30T14:50:27.389Z', version = 32, body = 'x' } = {}) =>
  JSON.stringify({ _meta: { site: 'rexdale', exported, version, flow: { schema: 1, publication: { epoch, sequence: seq } } }, menu: { body } });
const timed = (exported, body = 'x', version = 31) => JSON.stringify({ _meta: { exported, version }, routing: { body } });
const board = (generated, body = 'x') => JSON.stringify({ _generated: generated, _version: 'h' + body, WEEKS: { body } });

async function freshPage(ctx) { const p = await (ctx || await browser.newContext()).newPage(); await p.goto(srv.url); return p; }

// ── A. The calls exist and are plain functions on the page ──────────────────────────────────────────────────────
{
  const p = await freshPage();
  const names = await p.evaluate(() => ['houseKeptCopyPut', 'houseKeptCopyPutAll', 'houseKeptCopyGet', 'houseKeptCopyRead',
    'houseKeptCopyAccepted', 'houseKeptCopyList', 'houseKeptCopyAdopt', 'houseKeptCopyAdoptAll', 'houseKeptCopyFile',
    'houseKeptCopySource', 'houseKeptCopyOrder', 'houseKeptCopyCompare'].filter((n) => typeof window[n] !== 'function'));
  ok('A1 every call is defined by the block', names.length === 0, names);
  await p.context().close();
}

// ── B. One entry per file, whichever way it was read; the database's shape; the census ─────────────────────────
{
  const p = await freshPage();
  const r = await p.evaluate(async ({ MENU, MENU_RAW, MENU_API, text, TOKEN }) => {
    const keys = [MENU + '?t=111', MENU_RAW + '?token=' + TOKEN, MENU_API + '?ref=main', 'conc-kitchen-door/menu_current.json',
      'https://x:' + TOKEN + '@kennedyjasondavid-eng.github.io/conc-kitchen-door/menu_current.json#frag'].map(houseKeptCopyFile);
    const put = await houseKeptCopyPut(MENU + '?t=111', text);
    const viaRaw = await houseKeptCopyGet(MENU_RAW);
    const viaKey = await houseKeptCopyGet('conc-kitchen-door/menu_current.json');
    const list = await houseKeptCopyList();
    const db = await new Promise((res) => { const q = indexedDB.open('house-kept-copies'); q.onsuccess = () => res(q.result); });
    const shape = { version: db.version, stores: Array.from(db.objectStoreNames).sort() }; db.close();
    return { keys, put, viaRaw, viaKey, list, shape,
      nested: houseKeptCopyFile(location.origin.replace(/^http:\/\/[^/]+/, 'https://kennedyjasondavid-eng.github.io') + '/conc-recipe-hub/data/library_public.json'),
      other: houseKeptCopyFile('https://example.com/conc-kitchen-door/menu_current.json'), rel: houseKeptCopyFile('/menu_current.json'),
      traverse: houseKeptCopyFile('conc-kitchen-door/../conc-kitchen-hub/x.json'),
      putOther: await houseKeptCopyPut('https://example.com/a/b.json', '{}'), bad: await houseKeptCopyPut(MENU, { not: 'text' }),
      miss: await houseKeptCopyGet(MENU + 'nope') };
  }, { MENU, MENU_RAW, MENU_API, text: door(5), TOKEN });
  ok('B1 Pages, raw, the Contents API, a credentialed address and a plain key all name one file', r.keys.every((k) => k === 'conc-kitchen-door/menu_current.json'), r.keys);
  ok('B2 a good fetch is kept', r.put === 'stored', r.put);
  ok('B3 it comes back by any address of the same file', r.viaRaw && r.viaRaw.text === door(5) && r.viaKey && r.viaKey.file === 'conc-kitchen-door/menu_current.json', r.viaRaw && r.viaRaw.file);
  ok('B4 the entry keeps where it came from (no cache-buster), what it is and when', r.viaRaw && r.viaRaw.source === MENU && r.viaRaw.kind === 'pages' && r.viaRaw.order.sequence === 5 && !isNaN(Date.parse(r.viaRaw.fetchedAt)), r.viaRaw);
  ok('B5 the census lists it with its size, never its text', Array.isArray(r.list) && r.list.length === 1 && r.list[0].chars === door(5).length && !('text' in r.list[0]), r.list);
  ok('B6 the database is version 1 with its two stores', r.shape.version === 1 && r.shape.stores.join() === 'accepted,files', r.shape);
  ok('B7 a nested path keeps its folders', r.nested === 'conc-recipe-hub/data/library_public.json', r.nested);
  ok('B8 an address that isn\'t a HOUSE repository file is not kept', r.other === null && r.rel === null && r.putOther === false, r);
  ok('B9 a path that climbs out of its repository is refused', r.traverse === null, r.traverse);
  const k = await p.evaluate(() => ({
    refsHeads: houseKeptCopyFile('https://raw.githubusercontent.com/kennedyjasondavid-eng/conc-kitchen-door/refs/heads/main/menu_current.json'),
    refsTags: houseKeptCopyFile('https://raw.githubusercontent.com/kennedyjasondavid-eng/conc-kitchen-door/refs/tags/v1/menu_current.json'),
    upper: houseKeptCopyFile('Conc-Kitchen-Door/menu_current.json'),
    ownerCase: houseKeptCopyFile('https://KennedyJasonDavid-eng.github.io/conc-kitchen-door/menu_current.json'),
    otherOwnerPages: houseKeptCopyFile('https://evil.github.io/conc-kitchen-door/menu_current.json'),
    otherOwnerRaw: houseKeptCopyFile('https://raw.githubusercontent.com/evil/conc-kitchen-door/main/menu_current.json'),
    otherOwnerApi: houseKeptCopyFile('https://api.github.com/repos/evil/conc-kitchen-door/contents/menu_current.json'),
    notHouseRepo: houseKeptCopyFile('https://kennedyjasondavid-eng.github.io/other-repo/x.json'),
    relativeFolder: houseKeptCopyFile('site_profiles/conc_site_profile.json'),
    encodedSlash: houseKeptCopyFile('https://kennedyjasondavid-eng.github.io/conc-kitchen-door/a%2F..%2Fb.json') }));
  ok('B12 a raw address with refs/heads or refs/tags names the same file', k.refsHeads === 'conc-kitchen-door/menu_current.json' && k.refsTags === 'conc-kitchen-door/menu_current.json', k);
  ok('B13 the repository name is case-blind; the owner too', k.upper === 'conc-kitchen-door/menu_current.json' && k.ownerCase === 'conc-kitchen-door/menu_current.json', k);
  ok('B14 another account\'s Pages, raw or API file is never taken for HOUSE\'s', k.otherOwnerPages === null && k.otherOwnerRaw === null && k.otherOwnerApi === null, k);
  ok('B15 only HOUSE\'s conc-* repositories; an app-relative folder is not a repository', k.notHouseRepo === null && k.relativeFolder === null, k);
  ok('B16 an encoded slash is refused', k.encodedSlash === null, k.encodedSlash);
  ok('B10 only text is kept; anything else is refused quietly', r.bad === false);
  ok('B11 a file never kept reads as no kept copy', r.miss === null);
  await p.context().close();
}

// ── C. Which copy wins ──────────────────────────────────────────────────────────────────────────────────────────
{
  const p = await freshPage();
  const r = await p.evaluate(async (t) => {
    const U = t.PAGES + '/conc-kitchen-door/routing_by_meal.json';
    const out = {};
    out.s10 = await houseKeptCopyPut(U, t.s10);
    out.s9 = await houseKeptCopyPut(U, t.s9);                 out.after9 = (await houseKeptCopyGet(U)).text === t.s10;
    out.s9v99 = await houseKeptCopyPut(U, t.s9v99);           out.after9v99 = (await houseKeptCopyGet(U)).text === t.s10;
    const before = (await houseKeptCopyGet(U)).fetchedAt; await new Promise((r) => setTimeout(r, 5));
    out.same = await houseKeptCopyPut(U, t.s10b);
    const g = await houseKeptCopyGet(U); out.sameText = g.text === t.s10; out.sameTouched = g.fetchedAt > before;
    out.s11v1 = await houseKeptCopyPut(U, t.s11v1);           out.after11 = (await houseKeptCopyGet(U)).text === t.s11v1;
    out.epoch = await houseKeptCopyPut(U, t.epoch2s1);        out.afterEpoch = (await houseKeptCopyGet(U)).text === t.epoch2s1;
    out.oldExportSameEpoch = await houseKeptCopyPut(U, t.epoch2s2old); // flow beats the clock
    const T = t.PAGES + '/conc-kitchen-door/registry_summary.json';
    out.t1 = await houseKeptCopyPut(T, t.t_noon);
    out.t0 = await houseKeptCopyPut(T, t.t_morning);          out.afterT0 = (await houseKeptCopyGet(T)).text === t.t_noon;
    out.tEq = await houseKeptCopyPut(T, t.t_noon_b);          out.afterTEq = (await houseKeptCopyGet(T)).text === t.t_noon_b;
    out.t2 = await houseKeptCopyPut(T, t.t_evening);
    const B = t.PAGES + '/conc-kitchen-hub/hub_schedule.json';
    out.b1 = await houseKeptCopyPut(B, t.b_new); out.b0 = await houseKeptCopyPut(B, t.b_old);
    const N = t.PAGES + '/conc-kitchen-house/sites.json';
    out.n1 = await houseKeptCopyPut(N, '{"sites":1}'); out.n2 = await houseKeptCopyPut(N, '{"sites":2}');
    out.afterN = (await houseKeptCopyGet(N)).text;
    out.html1 = await houseKeptCopyPut(t.PAGES + '/conc-kitchen-house/x.txt', '<html>'); out.html2 = await houseKeptCopyPut(t.PAGES + '/conc-kitchen-house/x.txt', 'not json either');
    return out;
  }, {
    PAGES, s10: door(10), s9: door(9), s9v99: door(9, { version: 99, exported: '2027-01-01T00:00:00Z' }), s10b: door(10, { body: 'same publication' }),
    s11v1: door(11, { version: 1, exported: '2020-01-01T00:00:00Z' }),
    epoch2s1: door(1, { epoch: 'rexdale-f4-2027-cutover' }), epoch2s2old: door(2, { epoch: 'rexdale-f4-2027-cutover', exported: '2001-01-01T00:00:00Z' }),
    t_noon: timed('2026-11-30T12:00:00Z'), t_morning: timed('2026-11-30T08:00:00Z', 'x', 99), t_noon_b: timed('2026-11-30T12:00:00Z', 'b'),
    t_evening: timed('2026-11-30T20:00:00Z'), b_new: board('2026-11-30T15:00:00Z'), b_old: board('2026-11-29T15:00:00Z'),
  });
  ok('C1 a later F4 publication is kept', r.s10 === 'stored');
  ok('C2 an earlier sequence in the same epoch is refused', r.s9 === 'older' && r.after9, r);
  ok('C3 _meta.version and the export time never outrank the sequence', r.s9v99 === 'older' && r.after9v99, r);
  ok('C4 the same publication keeps its text and only refreshes when it was fetched', r.same === 'same' && r.sameText && r.sameTouched, r);
  ok('C5 a higher sequence wins even with a lower _meta.version and an old export time', r.s11v1 === 'stored' && r.after11, r);
  ok('C6 a new epoch is a reset: the later fetch wins', r.epoch === 'stored' && r.afterEpoch, r);
  ok('C7 within the new epoch the sequence still decides', r.oldExportSameEpoch === 'stored', r);
  ok('C8 without F4, an earlier export time is refused', r.t1 === 'stored' && r.t0 === 'older' && r.afterT0, r);
  ok('C9 an equal export time is not earlier: the later fetch wins', r.tEq === 'stored' && r.afterTEq, r);
  ok('C10 a later export time is kept', r.t2 === 'stored');
  ok('C11 the board orders by _generated', r.b1 === 'stored' && r.b0 === 'older', r);
  ok('C12 with no stamp at all, a later live fetch with other content wins', r.n1 === 'stored' && r.n2 === 'stored' && r.afterN === '{"sites":2}', r);
  ok('C13 a file that is not JSON follows the same rule', r.html1 === 'stored' && r.html2 === 'stored', r);
  const r2 = await p.evaluate(async (t) => {
    const L = t.PAGES + '/conc-recipe-hub/library_public.json', out = {};
    out.l1 = await houseKeptCopyPut(L, t.libNew); out.l0 = await houseKeptCopyPut(L + '?t=2', t.libOld);
    out.dateOnly = houseKeptCopyOrder('{"_meta":{"exported":"2026-11-30"}}');
    const E = t.PAGES + '/conc-kitchen-door/registry_summary_e.json';
    out.e2 = await houseKeptCopyPut(E, t.newEpoch); out.e1late = await houseKeptCopyPut(E, t.oldEpochLate);
    out.eKept = (await houseKeptCopyGet(E)).order.epoch;
    return out;
  }, { PAGES, libNew: JSON.stringify({ _meta: { version: 1, generated: '2026-11-30T15:00:00Z' }, recipes: [1, 2] }),
    libOld: JSON.stringify({ _meta: { version: 1, generated: '2026-11-29T15:00:00Z' }, recipes: [1] }),
    newEpoch: door(1, { epoch: 'rexdale-f4-2027', exported: '2026-12-02T10:00:00Z' }), oldEpochLate: door(90, { epoch: 'rexdale-f4-2026-11-09', exported: '2026-12-01T10:00:00Z' }) });
  ok('C14 the shared Library orders by its _meta.generated: a stale Library answer is refused', r2.l1 === 'stored' && r2.l0 === 'older', r2);
  ok('C15 a date without a time is not a stamp', r2.dateOnly === null, r2.dateOnly);
  ok('C16 after an epoch reset, a late answer from the old epoch (an earlier export) never replaces the new one', r2.e2 === 'stored' && r2.e1late === 'older' && r2.eKept === 'rexdale-f4-2027', r2);
  await p.context().close();
}

// ── C′. Pages' cache behind a raw read (an unstamped file) ──────────────────────────────────────────────────────
{
  const p = await freshPage();
  const r = await p.evaluate(async ({ PAGES }) => {
    const F = 'conc-recipe-hub/recipe_aliases.json';
    const raw = 'https://raw.githubusercontent.com/kennedyjasondavid-eng/' + F.replace('/', '/main/');
    const pages = PAGES + '/' + F;
    const out = {};
    out.pagesOld = await houseKeptCopyPut(pages, '{"aliases":"old"}');
    out.rawNew = await houseKeptCopyPut(raw + '?t=1', '{"aliases":"new"}');
    out.delayed = await houseKeptCopyPut(pages + '?t=2', '{"aliases":"old"}');   // Pages still serving the older file
    out.kept = (await houseKeptCopyGet(F)).text;
    out.pagesSame = await houseKeptCopyPut(pages + '?t=3', '{"aliases":"new"}'); // Pages caught up: same content
    out.kind = (await houseKeptCopyGet(F)).kind;
    out.lateAgain = await houseKeptCopyPut(pages + '?t=4', '{"aliases":"old"}'); // another Pages edge still has the old file
    out.after = (await houseKeptCopyGet(F)).text;
    const G = 'conc-recipe-hub/other.json', graw = raw.replace('recipe_aliases', 'other');
    await houseKeptCopyPut(graw, '{"v":"raw"}');
    const realLag = HOUSE_KEPT_COPY_PAGES_LAG_MS; HOUSE_KEPT_COPY_PAGES_LAG_MS = 0; // as if Pages' lag window had passed
    out.afterLag = await houseKeptCopyPut(PAGES + '/' + G, '{"v":"pages later"}'); HOUSE_KEPT_COPY_PAGES_LAG_MS = realLag;
    const S = 'conc-kitchen-door/menu_current.json';
    return out;
  }, { PAGES });
  ok('C′1 a newer raw copy replaces an older Pages copy', r.pagesOld === 'stored' && r.rawNew === 'stored', r);
  ok('C′2 an older Pages copy, delayed by Pages\' cache, arriving after the newer raw copy is refused', r.delayed === 'older' && r.kept === '{"aliases":"new"}', r);
  ok('C′3 Pages with the same content is the same file, and the copy stays a repository read', r.pagesSame === 'same' && r.kind === 'repo', r);
  ok('C′4 after Pages served the same file, a late older Pages copy is still refused (the guard runs from the repository read)', r.lateAgain === 'older' && r.after === '{"aliases":"new"}', r);
  ok('C′5 after Pages\' lag window a Pages copy replaces a raw one', r.afterLag === 'stored', r);
  const nl = await p.evaluate(async ({ PAGES }) => {
    const F = PAGES + '/conc-kitchen-house/cached.json';
    const first = await houseKeptCopyPut(F, '{"v":"live"}');
    const stale = await houseKeptCopyPut(F, '{"v":"from a stale cache"}', { live: false });
    return { first, stale, kept: (await houseKeptCopyGet(F)).text };
  }, { PAGES });
  ok('C′7 a copy the app knows came from a stale cache (live: false) never replaces an unstamped kept copy', nl.first === 'stored' && nl.stale === 'older' && nl.kept === '{"v":"live"}', nl);
  const s = await p.evaluate(async ({ MENU, MENU_RAW, s7, s6 }) => [await houseKeptCopyPut(MENU_RAW, s7), await houseKeptCopyPut(MENU, s6), (await houseKeptCopyGet(MENU)).order.sequence], { MENU, MENU_RAW, s7: door(7), s6: door(6) });
  ok('C′6 a stamped file orders by its stamp whatever the source (a stale Pages publication 6 after raw 7 is refused)', s[0] === 'stored' && s[1] === 'older' && s[2] === 7, s);
  await p.context().close();
}

// ── D. Two writers at once (two pages: two apps on one computer) ────────────────────────────────────────────────
{
  const ctx = await browser.newContext();
  const [p1, p2] = [await freshPage(ctx), await freshPage(ctx)];
  const seqs = Array.from({ length: 40 }, (_, i) => i + 1);
  const shuffled = (s) => { const a = seqs.slice(); let x = s; for (let i = a.length - 1; i > 0; i--) { x = (x * 1103515245 + 12345) % 2147483648; const j = x % (i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const fire = (p, src, order) => p.evaluate(async ({ src, texts }) => Promise.all(texts.map((t) => houseKeptCopyPut(src, t))), { src, texts: order.map((s) => door(s)) });
  const [r1, r2] = await Promise.all([fire(p1, MENU, shuffled(7).filter((s) => s % 2)), fire(p2, MENU_API, shuffled(11).filter((s) => !(s % 2)))]);
  const end = await p1.evaluate(async (MENU) => (await houseKeptCopyGet(MENU)).order.sequence, MENU);
  ok('D1 every concurrent write finished with an answer', [...r1, ...r2].every((x) => x === 'stored' || x === 'older'), [...r1, ...r2]);
  ok('D2 after 40 publications written at once from two pages (Pages and the Contents API), the latest (40) is kept', end === 40, end);
  const late = await p2.evaluate(async ({ MENU, t }) => [await houseKeptCopyPut(MENU, t), (await houseKeptCopyGet(MENU)).order.sequence], { MENU, t: door(39) });
  ok('D3 a late answer for publication 39 is refused after 40', late[0] === 'older' && late[1] === 40, late);
  await ctx.close();
}

// ── E. A blocked open gives up in time, the page goes without, and it recovers ─────────────────────────────────
{
  const ctx = await browser.newContext();
  const holder = await freshPage(ctx);
  await holder.evaluate(async () => {
    // Another page holds the database without ever closing on a version change, and a delete waits behind it.
    window.raw = await new Promise((res) => { const q = indexedDB.open('house-kept-copies', 1);
      q.onupgradeneeded = () => { q.result.createObjectStore('files', { keyPath: 'file' }); q.result.createObjectStore('accepted', { keyPath: 'key' }); };
      q.onsuccess = () => res(q.result); });
    window.delDone = new Promise((res) => { const d = indexedDB.deleteDatabase('house-kept-copies'); d.onsuccess = () => res('deleted'); });
    await new Promise((r) => setTimeout(r, 100));
  });
  const p = await freshPage(ctx);
  const r = await p.evaluate(async (MENU) => {
    const t0 = performance.now(); const got = await houseKeptCopyGet(MENU); const t1 = performance.now();
    const again = await houseKeptCopyPut(MENU, '{"a":1}'); const t2 = performance.now();
    return { got, waited: t1 - t0, again, fast: t2 - t1 };
  }, MENU);
  ok('E1 a blocked open reads as no kept copy', r.got === null, r);
  ok('E2 it gives up after the time limit (about 3 s), never hangs the boot', r.waited >= 2500 && r.waited < 6000, r.waited);
  ok('E3 the next call in the same boot answers at once, without waiting again', r.again === false && r.fast < 500, r);
  await holder.evaluate(() => window.raw.close());
  const del = await holder.evaluate(() => window.delDone);
  ok('E4 once the other page lets go, the waiting delete finishes and nothing is left waiting', del === 'deleted', del);
  const rec = await p.evaluate(async (MENU) => { _houseKeptCopyFailedUntil = 0; // the retry window has passed
    return [await houseKeptCopyPut(MENU, '{"a":2}'), (await houseKeptCopyGet(MENU) || {}).text]; }, MENU);
  ok('E5 a failed open is not kept: after the retry window the store opens and works', rec[0] === 'stored' && rec[1] === '{"a":2}', rec);
  await ctx.close();
}

// ── F. A failed open (the database at another version), a missing IndexedDB, an open that throws ───────────────
{
  const ctx = await browser.newContext();
  const pre = await freshPage(ctx);
  await pre.evaluate(() => new Promise((res) => { const q = indexedDB.open('house-kept-copies', 2); q.onsuccess = () => { q.result.close(); res(); }; }));
  const p = await freshPage(ctx);
  const r = await p.evaluate(async (MENU) => {
    localStorage.setItem('pp_door_menu_cache', '{"old":1}');
    const t0 = performance.now();
    const out = { got: await houseKeptCopyGet(MENU), took: performance.now() - t0 };
    out.put = await houseKeptCopyPut(MENU, '{"a":1}'); out.list = await houseKeptCopyList();
    out.adopt = await houseKeptCopyAdopt(MENU, 'pp_door_menu_cache', { app: 'EXPO', accept: () => true }); out.stays = localStorage.getItem('pp_door_menu_cache');
    out.read = await houseKeptCopyRead('CODEX', MENU, () => true);
    return out;
  }, MENU);
  ok('F1 a failed open reads as no kept copy, at once', r.got === null && r.took < 1500, r);
  ok('F2 put, list and read answer false / null without throwing', r.put === false && r.list === null && r.read === null, r);
  ok('F3 moving an old cupboard copy in leaves it where it is', r.adopt === false && r.stays === '{"old":1}', r);
  await ctx.close();

  const ctx2 = await browser.newContext();
  await ctx2.addInitScript(() => { Object.defineProperty(window, 'indexedDB', { value: undefined, configurable: true }); });
  const q = await freshPage(ctx2);
  const r2 = await q.evaluate(async (MENU) => { localStorage.setItem('hub_schedule_cache', '{"b":1}');
    return { got: await houseKeptCopyGet(MENU), put: await houseKeptCopyPut(MENU, '{}'), adopt: await houseKeptCopyAdopt(MENU, 'hub_schedule_cache', { app: 'HUB', accept: () => true }),
      stays: localStorage.getItem('hub_schedule_cache'), lsKeys: localStorage.length }; }, MENU);
  ok('F4 with no IndexedDB at all (a private window) nothing throws and nothing is kept', r2.got === null && r2.put === false, r2);
  ok('F5 … and no kept copy falls back into the cupboard; the old item stays', r2.adopt === false && r2.stays === '{"b":1}' && r2.lsKeys === 1, r2);
  await ctx2.close();

  const ctx3 = await browser.newContext();
  await ctx3.addInitScript(() => { const real = indexedDB; Object.defineProperty(window, 'indexedDB', { configurable: true, value: { open() { throw new DOMException('denied', 'SecurityError'); }, deleteDatabase: real.deleteDatabase.bind(real) } }); });
  const s = await freshPage(ctx3);
  const r3 = await s.evaluate(async (MENU) => ({ got: await houseKeptCopyGet(MENU), put: await houseKeptCopyPut(MENU, '{}') }), MENU);
  ok('F6 an open that throws reads as no kept copy', r3.got === null && r3.put === false, r3);
  await ctx3.close();
}

// ── G. The block lets go when another page changes or deletes the database ──────────────────────────────────────
{
  const ctx = await browser.newContext();
  const p = await freshPage(ctx);
  await p.evaluate(async (MENU) => { await houseKeptCopyPut(MENU, '{"a":1}'); }, MENU); // the block now holds a connection
  const other = await freshPage(ctx);
  const del = await other.evaluate(() => new Promise((res) => { let blocked = false; const d = indexedDB.deleteDatabase('house-kept-copies');
    d.onblocked = () => { blocked = true; }; d.onsuccess = () => res({ ok: true, blocked }); d.onerror = () => res({ ok: false, blocked }); }));
  ok('G1 a delete from another page is never blocked by the block\'s open connection', del.ok && !del.blocked, del);
  const after = await p.evaluate(async (MENU) => [await houseKeptCopyGet(MENU), await houseKeptCopyPut(MENU, '{"a":2}'), (await houseKeptCopyGet(MENU) || {}).text], MENU);
  ok('G2 afterwards the block reopens a fresh store and works', after[0] === null && after[1] === 'stored' && after[2] === '{"a":2}', after);
  await ctx.close();
}

// ── H. Moving an old cupboard copy in (each K slice, once) ──────────────────────────────────────────────────────
{
  const p = await freshPage();
  const r = await p.evaluate(async (t) => {
    const U = t.MENU, out = {};
    localStorage.setItem('hub_menu_old', t.s5);
    out.a = await houseKeptCopyAdopt(U, 'hub_menu_old', { fetchedAt: '2026-11-29T10:00:00Z', app: 'HUB', accept: () => true });
    const g = await houseKeptCopyGet(U); out.aText = g.text === t.s5; out.aAt = g.fetchedAt; out.aGone = localStorage.getItem('hub_menu_old') === null;
    localStorage.setItem('expo_menu_older', t.s4);
    out.b = await houseKeptCopyAdopt(U, 'expo_menu_older', { app: 'EXPO', accept: () => true }); out.bStore = (await houseKeptCopyGet(U)).text === t.s5; out.bGone = localStorage.getItem('expo_menu_older') === null;
    out.bMine = ((await houseKeptCopyAccepted('EXPO', U)) || {}).text === t.s4;
    localStorage.setItem('door_menu_newer', t.s6);
    out.c = await houseKeptCopyAdopt(U, 'door_menu_newer', { app: 'HUB', accept: () => true }); out.cStore = (await houseKeptCopyGet(U)).text === t.s6;
    localStorage.setItem('menu_nostamp', '{"unstamped":true}');
    out.d = await houseKeptCopyAdopt(U, 'menu_nostamp', { app: 'HUB', accept: () => true }); out.dStore = (await houseKeptCopyGet(U)).text === t.s6; out.dGone = localStorage.getItem('menu_nostamp') === null;
    out.e = await houseKeptCopyAdopt(U, 'never_there', { app: 'HUB', accept: () => true });
    const S = t.PAGES + '/conc-kitchen-house/sites.json';
    localStorage.setItem('sites_old', '{"s":1}');
    out.f = await houseKeptCopyAdopt(S, 'sites_old', { app: 'HUB', accept: () => true });
    // A derived copy (HUB's reshaped recipe records) is not the published file: the app's check refuses it.
    const R = t.PAGES + '/conc-recipe-hub/recipe_production.json';
    localStorage.setItem('door_recipe_prod_records_cache', '{"Beef Stew":{"plannerDBKey":"x"}}');
    out.g = await houseKeptCopyAdopt(R, 'door_recipe_prod_records_cache', { app: 'HUB', accept: (txt) => Array.isArray(JSON.parse(txt).recipes) });
    out.gStays = localStorage.getItem('door_recipe_prod_records_cache') !== null; out.gStore = await houseKeptCopyGet(R);
    out.noCheck = await houseKeptCopyAdopt(R, 'door_recipe_prod_records_cache', { app: 'HUB' });
    localStorage.removeItem('door_recipe_prod_records_cache'); out.fStore = (await houseKeptCopyGet(S)).text;
    out.ls = localStorage.length;
    return out;
  }, { MENU, PAGES, s4: door(4), s5: door(5), s6: door(6) });
  ok('H1 an old cupboard copy moves in byte for byte and leaves the cupboard', r.a === 'moved' && r.aText && r.aGone, r);
  ok('H2 its saved fetch time comes with it', r.aAt === '2026-11-29T10:00:00Z', r.aAt);
  ok('H3 an older cupboard copy never replaces a newer kept one; the old item goes', r.b === 'superseded' && r.bStore && r.bGone, r);
  ok('H4 … and the app that had it keeps it as its own last-accepted copy', r.bMine === true, r);
  ok('H5 a later cupboard copy (by its own stamp) replaces the kept one', r.c === 'moved' && r.cStore, r);
  ok('H6 an unstamped cupboard copy never overwrites a kept one', r.d === 'superseded' && r.dStore && r.dGone, r);
  ok('H7 no old item: nothing to do', r.e === 'none');
  ok('H8 an unstamped file with nothing kept yet moves in', r.f === 'moved' && r.fStore === '{"s":1}', r);
  ok('H9 the cupboard is empty afterwards', r.ls === 0, r.ls);
  ok('H10 a derived or reshaped copy is never moved in under the file\'s name; it stays for the app to free', r.g === false && r.gStays && r.gStore === null, r);
  ok('H11 moving old copies needs the app and its check', r.noCheck === false, r);
  await p.context().close();
}

// ── H′. HUB's board and its version marker move together, the marker last ──────────────────────────────────────
{
  const ctx = await browser.newContext();
  await ctx.addInitScript(() => { const real = Storage.prototype.removeItem; window.__removed = [];
    Storage.prototype.removeItem = function (k) { window.__removed.push(k); return real.call(this, k); }; });
  const p = await freshPage(ctx);
  const BOARD = PAGES + '/conc-kitchen-hub/hub_schedule.json', VER = PAGES + '/conc-kitchen-hub/hub_schedule_version.json';
  const r = await p.evaluate(async ({ BOARD, VER, bNew, bOld }) => {
    const out = {};
    localStorage.setItem('hub_schedule_cache', bNew); localStorage.setItem('hub_schedule_version', '{"version":"hA"}');
    out.moved = await houseKeptCopyAdoptAll([{ file: BOARD, storageKey: 'hub_schedule_cache' }, { file: VER, storageKey: 'hub_schedule_version' }], { app: 'HUB', accept: () => true });
    out.order = window.__removed.slice();
    out.both = [(await houseKeptCopyGet(BOARD) || {}).text === bNew, (await houseKeptCopyGet(VER) || {}).text === '{"version":"hA"}'];
    // A live pair where the board would be refused: neither file is written.
    out.pair = await houseKeptCopyPutAll([{ source: BOARD, text: bOld }, { source: VER, text: '{"version":"hOld"}' }], { together: true, app: 'HUB' });
    out.verAfter = (await houseKeptCopyGet(VER)).text;
    out.pairOk = await houseKeptCopyPutAll([{ source: BOARD + '?t=1', text: bNew.replace('x', 'y').replace('2026-11-30T15', '2026-11-30T16') }, { source: VER, text: '{"version":"hB"}' }], { together: true });
    return out;
  }, { BOARD, VER, bNew: board('2026-11-30T15:00:00Z'), bOld: board('2026-11-29T15:00:00Z') });
  ok('H′1 both items move in one go', JSON.stringify(r.moved) === '["moved","moved"]' && r.both.every(Boolean), r);
  ok('H′2 the board leaves the cupboard first and the version marker last', JSON.stringify(r.order) === '["hub_schedule_cache","hub_schedule_version"]', r.order);
  ok('H′3 written as a pair, a refused board holds back its version marker too', JSON.stringify(r.pair) === '["older","held"]' && r.verAfter === '{"version":"hA"}', r);
  ok('H′4 a good pair is written together', JSON.stringify(r.pairOk) === '["stored","stored"]', r.pairOk);
  // CODEX already stored a later board (it reads _cycleStart), with no marker; HUB then moves its old pair in.
  const r2 = await p.evaluate(async ({ BOARD, VER, b1, b2 }) => {
    const B = BOARD.replace('hub_schedule', 'hub_schedule_k'), V = VER.replace('hub_schedule_version', 'hub_schedule_k_version');
    await houseKeptCopyPut(B, b2);
    localStorage.setItem('k_board', b1); localStorage.setItem('k_ver', '{"version":"h1"}');
    const res = await houseKeptCopyAdoptAll([{ file: B, storageKey: 'k_board' }, { file: V, storageKey: 'k_ver' }], { app: 'HUB', accept: () => true, together: true });
    return { res, board: (await houseKeptCopyGet(B)).text === b2, marker: await houseKeptCopyGet(V), left: [localStorage.getItem('k_board'), localStorage.getItem('k_ver')],
      mineBoard: ((await houseKeptCopyAccepted('HUB', B)) || {}).text === b1 };
  }, { BOARD, VER, b1: board('2026-11-29T15:00:00Z', 'one'), b2: board('2026-11-30T15:00:00Z', 'two') });
  ok('H′5 moving an old pair in beside a later board: the old marker never lands beside the newer board', r2.marker === null && r2.board, r2);
  ok('H′6 … both old items are superseded and leave the cupboard; HUB keeps its old board as its own copy', JSON.stringify(r2.res) === '["superseded","superseded"]' && r2.left.every((x) => x === null) && r2.mineBoard, r2);
  const dup = await p.evaluate(async ({ BOARD, b1, b2 }) => {
    const F = BOARD.replace('hub_schedule', 'dup');
    localStorage.setItem('dup_a', '{"a":1}'); localStorage.setItem('dup_b', '{"b":2}');
    return { put: await houseKeptCopyPutAll([{ source: F, text: b2 }, { source: F + '?t=9', text: b1 }]), got: await houseKeptCopyGet(F),
      adopt: await houseKeptCopyAdoptAll([{ file: F, storageKey: 'dup_a' }, { file: F, storageKey: 'dup_b' }], { app: 'HUB', accept: () => true }),
      stay: [localStorage.getItem('dup_a'), localStorage.getItem('dup_b')] };
  }, { BOARD, b1: board('2026-11-29T15:00:00Z'), b2: board('2026-11-30T15:00:00Z') });
  ok('H′7 the same file twice in one write is refused (list order would decide which is later)', dup.put === false && dup.got === null, dup);
  ok('H′8 … and two old cupboard items for one file both stay', dup.adopt === false && dup.stay.every((x) => x !== null), dup);
  await ctx.close();
}

// ── I. An app on older code keeps the copy it accepted when a newer app moves the shared copy on ────────────────
{
  const ctx = await browser.newContext();
  const expo = await freshPage(ctx), newer = await freshPage(ctx);
  const acceptV32 = 'function (t) { try { return JSON.parse(t)._meta.version === 32; } catch (e) { return false; } }';
  await expo.evaluate(async ({ MENU, t }) => houseKeptCopyPut(MENU, t, { app: 'EXPO' }), { MENU, t: door(7) });
  await newer.evaluate(async ({ MENU_API, t }) => houseKeptCopyPut(MENU_API, t, { app: 'DOOR' }), { MENU_API, t: door(8, { version: 33 }) });
  const r = await expo.evaluate(async ({ MENU, acceptV32 }) => {
    const accept = eval('(' + acceptV32 + ')');
    const shared = await houseKeptCopyGet(MENU);
    return { shared: shared.order.sequence, expo: await houseKeptCopyRead('EXPO', MENU, accept),
      hubNever: await houseKeptCopyRead('HUB', MENU, accept), door: await houseKeptCopyRead('DOOR', MENU, () => true),
      codexFirst: await houseKeptCopyRead('CODEX', MENU, () => true), codexMarked: !!(await houseKeptCopyAccepted('CODEX', MENU)) };
  }, { MENU, acceptV32 });
  ok('I1 the shared copy moves on to the newer publication', r.shared === 8, r.shared);
  ok('I2 EXPO, refusing version 33, still reads the copy it accepted (publication 7)', r.expo && r.expo.from === 'accepted' && JSON.parse(r.expo.text)._meta.flow.publication.sequence === 7, r.expo);
  ok('I3 an app that never accepted a copy and refuses the shared one gets none (its built-in copy is next)', r.hubNever === null, r.hubNever);
  ok('I4 an app that accepts the shared copy reads it', r.door && r.door.from === 'shared' && JSON.parse(r.door.text)._meta.version === 33, r.door);
  ok('I5 reading an accepted shared copy makes it that app\'s last-accepted copy', r.codexFirst && r.codexFirst.from === 'shared' && r.codexMarked, r);
  // Two tabs of one app: tab B has already recorded publication 9; tab A, slow, reads an older shared 8.
  const race = await expo.evaluate(async ({ s8, s9 }) => {
    const F = 'conc-kitchen-door/registry_summary.json';
    await houseKeptCopyPut(F, s9, { app: 'EXPO' });
    await new Promise((res) => { const q = indexedDB.open('house-kept-copies'); q.onsuccess = () => { const tx = q.result.transaction('files', 'readwrite');
      tx.objectStore('files').put({ file: F, text: s8, source: null, kind: 'pages', fetchedAt: new Date().toISOString(), order: houseKeptCopyOrder(s8) });
      tx.oncomplete = () => { q.result.close(); res(); }; }; });
    const read = await houseKeptCopyRead('EXPO', F, () => true);
    return { read: read.from, mine: JSON.parse((await houseKeptCopyAccepted('EXPO', F)).text)._meta.flow.publication.sequence };
  }, { s8: door(8), s9: door(9) });
  ok('I6 a slow tab reading an older shared copy never puts it back over the app\'s later accepted one', race.read === 'shared' && race.mine === 9, race);
  const age = await expo.evaluate(async (t) => {
    const F = 'conc-kitchen-door/old_feed.json';
    localStorage.setItem('old_feed', t);
    await houseKeptCopyAdopt(F, 'old_feed', { app: 'EXPO', accept: () => true, fetchedAt: '2026-10-01T09:00:00Z' });
    const back = await new Promise((res) => { const q = indexedDB.open('house-kept-copies'); q.onsuccess = () => { const tx = q.result.transaction('files', 'readwrite');
      tx.objectStore('files').put({ file: F, text: '{"refused":true}', source: null, kind: 'pages', fetchedAt: new Date().toISOString(), order: null });
      tx.oncomplete = () => { q.result.close(); res(); }; }; });
    void back;
    const r = await houseKeptCopyRead('EXPO', F, (txt) => !/refused/.test(txt));
    return { from: r && r.from, fetchedAt: r && r.fetchedAt };
  }, '{"feed":"old"}');
  ok('I7 an app\'s own copy reports when it was really fetched (weeks ago), never "now"', age.from === 'accepted' && age.fetchedAt === '2026-10-01T09:00:00Z', age);
  await ctx.close();
}

// ── J. Persistent storage: asked once where it doesn't prompt, never in Firefox ─────────────────────────────────
{
  const spy = () => { window.__persistCalls = 0; const s = navigator.storage;
    s.persisted = () => Promise.resolve(false); s.persist = () => { window.__persistCalls++; return Promise.resolve(true); }; };
  const ctx = await browser.newContext(); await ctx.addInitScript(spy);
  const p = await freshPage(ctx);
  const r = await p.evaluate(async (MENU) => { await houseKeptCopyPut(MENU, '{}'); await houseKeptCopyGet(MENU); const why = await _houseKeptCopyAskPersist(); return [window.__persistCalls, why]; }, MENU);
  ok('J1 Chromium (Edge, Chrome) is asked once per page', r[0] === 1 && r[1] === 'granted', r);
  await ctx.close();
  const ff = await browser.newContext({ userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:133.0) Gecko/20100101 Firefox/133.0' });
  await ff.addInitScript(spy);
  await ff.addInitScript(() => { Object.defineProperty(Navigator.prototype, 'userAgentData', { get: () => undefined, configurable: true }); });
  const q = await freshPage(ff);
  const r2 = await q.evaluate(async (MENU) => { await houseKeptCopyPut(MENU, '{}'); const why = await _houseKeptCopyAskPersist(); return [window.__persistCalls, why]; }, MENU);
  ok('J2 Firefox is never asked (it would show the cook a prompt)', r2[0] === 0 && r2[1] === 'not asked', r2);
  await ff.close();
}

// ── L. No key or token is ever stored ───────────────────────────────────────────────────────────────────────────
{
  const p = await freshPage();
  const r = await p.evaluate(async ({ MENU_API, TOKEN, text }) => {
    const out = {};
    out.viaKeyedRead = await houseKeptCopyPut(MENU_API + '?ref=main&access_token=' + TOKEN, text, { app: 'DOOR' });
    out.viaUserinfo = await houseKeptCopyPut('https://door:' + TOKEN + '@api.github.com/repos/kennedyjasondavid-eng/conc-kitchen-door/contents/registry_summary.json', '{"r":1}');
    out.textWithToken = await houseKeptCopyPut('conc-kitchen-door/door_state.json', JSON.stringify({ note: 'token ' + TOKEN }));
    out.textWithPat = await houseKeptCopyPut('conc-kitchen-door/door_state.json', '{"k":"github_pat_' + 'x'.repeat(60) + '"}');
    out.textWithBearer = await houseKeptCopyPut('conc-kitchen-door/door_state.json', '{"h":"Authorization: Bearer ' + 'y'.repeat(40) + '"}');
    out.textWithGhsat = await houseKeptCopyPut('conc-kitchen-door/door_state.json', '{"download_url":"https://raw.githubusercontent.com/o/r/main/f.json?token=GHSAT0AAAAAACXYZ' + 'Q'.repeat(30) + '"}');
    out.textWithOldToken = await houseKeptCopyPut('conc-kitchen-door/door_state.json', '{"download_url":"https://raw.githubusercontent.com/o/r/main/f.json?token=AAAA' + 'B'.repeat(30) + '"}');
    localStorage.setItem('conc_gh_token', TOKEN);
    out.adoptToken = await houseKeptCopyAdopt('conc-kitchen-door/token.json', 'conc_gh_token', { app: 'DOOR', accept: () => true }); out.tokenStays = localStorage.getItem('conc_gh_token') === TOKEN;
    // Every key and every stored value, in both stores, read straight from IndexedDB.
    const dump = await new Promise((res) => { const q = indexedDB.open('house-kept-copies'); q.onsuccess = () => {
      const db = q.result, rows = [], tx = db.transaction(['files', 'accepted']);
      ['files', 'accepted'].forEach((s) => { const c = tx.objectStore(s).openCursor(); c.onsuccess = () => { const cur = c.result; if (cur) { rows.push(JSON.stringify(cur.key) + JSON.stringify(cur.value)); cur.continue(); } }; });
      tx.oncomplete = () => { db.close(); res(rows); }; }; });
    out.rows = dump.length; out.leak = dump.filter((x) => /gh[pousr]_|github_pat_|Bearer|access_token|door:|GHSAT|token=/.test(x));
    return out;
  }, { MENU_API, TOKEN, text: door(3) });
  ok('L1 a file read through DOOR\'s keyed repository read is kept, by its file, without the query', r.viaKeyedRead === 'stored' && r.viaUserinfo === 'stored', r);
  ok('L2 text that carries a GitHub key, a fine-grained token or a bearer header is refused', r.textWithToken === false && r.textWithPat === false && r.textWithBearer === false, r);
  ok('L2b … and so is a raw-download token (GHSAT…, or ?token= in a private file\'s download_url)', r.textWithGhsat === false && r.textWithOldToken === false, r);
  ok('L3 the connection key in the cupboard is never moved in and stays where it is', r.adoptToken === false && r.tokenStays, r);
  ok('L4 no stored key or text, in either store, carries a key or token', r.rows >= 3 && r.leak.length === 0, r.leak);
  await p.context().close();
}

// ── P. Called from code above the block (functions hoist, the block's settings don't) ──────────────────────────
{
  const ctx = await browser.newContext();
  const { blockRegion } = await import('./_house_blocks_browser.mjs');
  await ctx.route(srv.origin + '/early.html', (route) => route.fulfill({ contentType: 'text/html', body:
    '<!doctype html><meta charset="utf-8"><script>window.earlyPut = houseKeptCopyPut(' + JSON.stringify(MENU) + ', \'{"early":1}\');\n' + blockRegion('kept-copies') + '\n</script>' }));
  const p = await ctx.newPage(); await p.goto(srv.origin + '/early.html');
  const r = await p.evaluate(async (MENU) => ({ put: await window.earlyPut, got: (await houseKeptCopyGet(MENU) || {}).text,
    dbs: (await indexedDB.databases()).map((d) => d.name) }), MENU);
  ok('P1 a call made before the block\'s settings run still keeps the copy', r.put === 'stored' && r.got === '{"early":1}', r);
  ok('P2 … in the right database (never one named "undefined")', r.dbs.includes('house-kept-copies') && !r.dbs.includes('undefined'), r.dbs);
  await ctx.close();
}

// ── K. Opened from file:// it never throws ──────────────────────────────────────────────────────────────────────
{
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'house-kept-'));
  const f = path.join(dir, 'page.html'); fs.writeFileSync(f, pageHtml(['kept-copies']));
  const p = await (await browser.newContext()).newPage();
  await p.goto(pathToFileURL(f).href);
  const r = await p.evaluate(async (MENU) => { try { const put = await houseKeptCopyPut(MENU, '{"f":1}'); const got = await houseKeptCopyGet(MENU);
    return { put, got: got && got.text, rel: houseKeptCopyFile('menu_current.json'), threw: false }; } catch (e) { return { threw: String(e) }; } }, MENU);
  ok('K1 from file:// the block works or answers "no kept copy", never throws', r.threw === false && (r.put === 'stored' ? r.got === '{"f":1}' : r.got === null), r);
  await p.context().close();
  fs.rmSync(dir, { recursive: true, force: true });
}

await browser.close();
await srv.close();
finish('house_kept_copies_gate');
