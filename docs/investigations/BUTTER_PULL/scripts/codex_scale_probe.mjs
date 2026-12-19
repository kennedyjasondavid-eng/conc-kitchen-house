// READ-ONLY probe. Installs the proposed Butter Chickpeas/Chicken records (dry-run file) into a throwaway
// CODEX browser profile, then opens ?recipe=<name>&portions=N and records what the cook sees.
//   cd /home/user/conc-recipe-hub && node /tmp/claude-0/s/295782973024/scratchpad/scale/codex_scale_probe.mjs <library_shared.proposed.json> [name] [N...]
import fs from 'node:fs'; import path from 'node:path'; import { pathToFileURL } from 'node:url';
import { execSync } from 'node:child_process';
const [,, libPath, name = 'Butter Chickpeas', ...ns] = process.argv;
const counts = ns.length ? ns.map(Number) : [0, 10, 5, 15, 30];
const root = execSync('npm root -g', { encoding: 'utf8' }).trim();
const pw = await import(root + '/playwright/index.js'); const chromium = pw.chromium ?? pw.default?.chromium;
const lib = JSON.parse(fs.readFileSync(libPath, 'utf8'));
const browser = await chromium.launch();
const ctx = await browser.newContext();
const served = [];
await ctx.route('https://**/*', async (r) => {
  const u = new URL(r.request().url());
  const m = /^\/(conc-kitchen-door|conc-kitchen-house|conc-kitchen-hub)\/([^?]+)$/.exec(u.pathname);
  if (process.env.SERVE_DOOR && u.hostname.endsWith('github.io') && m) {
    const f = '/home/user/' + m[1] + '/' + m[2];
    if (fs.existsSync(f)) { served.push(m[1] + '/' + m[2]); return r.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: fs.readFileSync(f) }); }
  }
  return r.abort();
});
const appUrl = pathToFileURL(path.resolve('index.html')).href;
// 1. Install into a scratch page; read back the resulting library string.
let page = await ctx.newPage();
await page.goto(appUrl);
await page.waitForFunction(() => typeof _cxApplySharedLibrary === 'function' && typeof loadRecipeLibrary === 'function');
await page.waitForTimeout(800);
const installed = await page.evaluate((l) => {
  const res = _cxApplySharedLibrary(l, loadRecipeLibrary(), { now: '2026-12-19T12:30:00.000Z', source: 'test' });
  return { key: RECIPE_LIBRARY_KEY, json: JSON.stringify(res.lib) };
}, lib);
await page.close();
const out = {};
for (const n of counts) {
  page = await ctx.newPage();
  const errs = []; page.on('pageerror', (e) => errs.push(e.message));
  await page.addInitScript(([k, v]) => { try { localStorage.setItem(k, v); } catch (e) {} }, [installed.key, installed.json]);
  const q = '?recipe=' + encodeURIComponent(name) + (n ? '&portions=' + n : '');
  await page.goto(appUrl + q);
  await page.waitForTimeout(+(process.env.WAIT || 2500));
  const r = await page.evaluate(() => {
    const panel = document.querySelector('#libReviewPanel') || document.body;
    const txt = (sel) => [...panel.querySelectorAll(sel)].map((e) => e.innerText.trim().replace(/\s+/g, ' '));
    return {
      base: window._browseViewBasePortions, scale: window._browseViewScale,
      portionsInput: (document.getElementById('cxPortionsInput') || {}).value,
      batchNote: txt('.cx-method-batch-note'),
      steps: txt('.cx-method-step'),
      ingRows: txt('tr').filter((t) => /lb|can|kg|L\b|qt|cup/i.test(t)).slice(0, 25),
      cookBtn: [...document.querySelectorAll('button')].map((b) => b.innerText.trim()).filter((t) => /^Cook this/.test(t)),
      production: [...panel.querySelectorAll('*')].map((e) => e.childElementCount === 0 || e.tagName === 'DIV' ? e.innerText : '').filter((t) => /Production note|12 to 15|12 to 13/.test(t || '')).map((t) => t.trim().replace(/\s+/g, ' ')).filter((t, i, a) => a.indexOf(t) === i).sort((a, b) => a.length - b.length).slice(0, 4),
      batch: [...document.querySelectorAll('#cxBatchTarget')].map((e) => e.innerText.trim().replace(/\s+/g, ' ')),
      yieldLine: [...panel.querySelectorAll('*')].map((e) => e.childElementCount === 0 ? e.innerText : '').filter((t) => /yield|lbs? total|Makes/i.test(t || '')).map((t) => t.trim()).slice(0, 6),
    };
  });
  out[n || 'none'] = Object.assign(r, { errs: errs.slice(0, 3) });
  // Cook's Card as the read view prints it (browseViewPrintCard), window.print stubbed.
  out[n || 'none'].cooksCard = await page.evaluate(() => {
    if (typeof browseViewPrintCard !== 'function') return 'no browseViewPrintCard';
    const op = window.print; window.print = () => {};
    let r; try { r = browseViewPrintCard(); } catch (e) { return 'threw ' + e.message; } finally { window.print = op; }
    const c = document.getElementById('recipeCardContent'); const t = c ? c.innerText.replace(/\s+/g, ' ') : '';
    const pick = (re) => (t.match(re) || []).slice(0, 4);
    return { ok: r && r.ok, head: t.slice(0, 260), rows: pick(/[\d¼½¾⅓⅔.]+ ?(lbs?|can \(2\.84L\))[^|]{0,60}?(base|Chickpeas)[^ ]*/g),
      batch: pick(/Cook for[^.]*\.|amounts on this card are for[^.]*\./g), planning: pick(/Ingredient planning only[^.]*\./g),
      take: pick(/Take the 8 lbs[^.]*?\.|\(for \d+\)/g), prod: pick(/Production note[^.]*\./g), kept: pick(/kept as written when scaled/g) };
  });
  await page.close();
}
out.served = [...new Set(served)];
console.log(JSON.stringify(out, null, 1));
await browser.close();
