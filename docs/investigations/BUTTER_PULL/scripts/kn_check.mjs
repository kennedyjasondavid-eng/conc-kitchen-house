import fs from 'node:fs'; import path from 'node:path'; import { pathToFileURL } from 'node:url'; import { execSync } from 'node:child_process';
const root = execSync('npm root -g', { encoding: 'utf8' }).trim();
const pw = await import(root + '/playwright/index.js'); const chromium = pw.chromium ?? pw.default?.chromium;
const live = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const b = await chromium.launch(); const page = await b.newPage();
await page.route('https://**/*', (r) => r.abort());
await page.goto(pathToFileURL(path.resolve('index.html')).href);
await page.waitForFunction(() => typeof _cxApplySharedLibrary === 'function'); await page.waitForTimeout(800);
const r = await page.evaluate((live) => {
  const out = {};
  for (const variant of ['deleted', 'empty', 'replaced']) {
    localStorage.removeItem(RECIPE_LIBRARY_KEY);
    const first = _cxApplySharedLibrary(live, loadRecipeLibrary(), { now: '2026-12-19T11:00:00.000Z' });
    localStorage.setItem(RECIPE_LIBRARY_KEY, JSON.stringify(first.lib));
    const next = JSON.parse(JSON.stringify(live));
    const pu = next.recipes.find((x) => x.recipeName === 'Butter Chickpeas');
    if (variant === 'deleted') delete pu.kitchenNote; else if (variant === 'empty') pu.kitchenNote = ''; else pu.kitchenNote = 'NEW NOTE';
    pu.notes = pu.notes + ' (edited)'; pu.savedAt = '2026-12-19T12:00:00.000Z'; pu.contentFingerprint = 'x' + pu.contentFingerprint.slice(1);
    const res = _cxApplySharedLibrary(next, loadRecipeLibrary(), { now: '2026-12-19T12:30:00.000Z' });
    out[variant] = { updated: res.receipt.updated, kitchenNote: res.lib['Butter Chickpeas'].kitchenNote || null, notesTaken: /edited/.test(res.lib['Butter Chickpeas'].notes) };
  }
  // Writer side: a cleared note on the entry
  const e = loadRecipeLibrary()['Butter Chickpeas']; e.kitchenNote = '';
  out.writer = Object.prototype.hasOwnProperty.call(_cxSharedLibraryRecordFromEntry(e, { actorName: '', site: '' }), 'kitchenNote');
  return out;
}, live);
console.log(JSON.stringify(r, null, 1)); await b.close();
