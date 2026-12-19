// DRY RUN. A device that installed the live CONC Library, then reads the proposed file: does it take the correction?
//   node device_check.mjs <live library_shared.json> <proposed library_shared.json>
import fs from 'node:fs'; import path from 'node:path'; import { pathToFileURL } from 'node:url';
import { execSync } from 'node:child_process';
const [,, livePath, propPath] = process.argv;
const root = execSync('npm root -g', { encoding: 'utf8' }).trim();
const pw = await import(root + '/playwright/index.js'); const chromium = pw.chromium ?? pw.default?.chromium;
const live = JSON.parse(fs.readFileSync(livePath, 'utf8')), prop = JSON.parse(fs.readFileSync(propPath, 'utf8'));
// The same proposal with the old savedAt kept, to show why savedAt must move.
const propOldTs = JSON.parse(JSON.stringify(prop));
propOldTs.recipes.forEach((r) => { if (/^Butter Chick/.test(r.recipeName)) r.savedAt = live.recipes.find((x) => x.recipeName === r.recipeName).savedAt; });
const browser = await chromium.launch();
async function run(second) {
  const page = await browser.newPage();
  const errs = []; page.on('pageerror', (e) => errs.push(e.message));
  await page.route('https://**/*', (r) => r.abort());
  await page.goto(pathToFileURL(path.resolve('index.html')).href);
  await page.waitForFunction(() => typeof _cxApplySharedLibrary === 'function' && typeof loadRecipeLibrary === 'function');
  await page.waitForTimeout(800);
  const r = await page.evaluate(([a, b]) => {
    const fam = (l) => [...new Set((l || []).map((x) => String(x).split(' (')[0]))].sort().join('/');
    const t = (s) => (typeof s === 'string' ? s : (s && s.text) || '');
    const first = _cxApplySharedLibrary(a, loadRecipeLibrary(), { now: '2026-12-19T11:00:00.000Z', source: 'test' });
    localStorage.setItem(RECIPE_LIBRARY_KEY, JSON.stringify(first.lib));
    const before = first.lib['Butter Chickpeas'];
    const res = _cxApplySharedLibrary(b, loadRecipeLibrary(), { now: '2026-12-19T12:30:00.000Z', source: 'test' });
    const after = res.lib['Butter Chickpeas'], ch = res.lib['Butter Chicken'];
    return { before: fam(before.allergens), after: fam(after.allergens), updated: res.receipt.updated, keptLocal: res.receipt.keptLocal,
      afterStep1: t(after.instructions[0]).slice(0, 70), kitchenNote: after.kitchenNote, pull: t(ch.instructions.find((s) => /^FOR VEGAN/.test(t(s)))).slice(0, 80), chNote: /FOR VEGAN step/.test(ch.notes || ''),
      vegan: _cxVeganFriendlyFlag(after, { self: _cxSelfNames(['Butter Chickpeas']) }),
      toCheck: _cxAllergensToCheck('Butter Chickpeas', after).map((f) => f.family) };
  }, [live, second]);
  await page.close();
  return Object.assign(r, { errs });
}
console.log('proposed (savedAt moved):', JSON.stringify(await run(prop)));
console.log('proposed, savedAt NOT moved:', JSON.stringify(await run(propOldTs)));
await browser.close();
