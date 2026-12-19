import fs from 'node:fs'; import path from 'node:path'; import { pathToFileURL } from 'node:url';
import { execSync } from 'node:child_process';
const root = execSync('npm root -g',{encoding:'utf8'}).trim();
const m = await import(root + '/playwright/index.js'); const chromium = m.chromium ?? m.default?.chromium;
const lib = JSON.parse(fs.readFileSync(process.argv[2],'utf8')).recipes;
const browser = await chromium.launch(); const page = await browser.newPage();
const errs = []; page.on('pageerror', (e) => errs.push(e.message));
await page.route('https://**/*', (r) => r.abort());
await page.goto(pathToFileURL(path.resolve('index.html')).href);
await page.waitForFunction(() => typeof _cxVeganFriendlyFlag === 'function' && typeof loadRecipeLibrary === 'function');
await page.waitForTimeout(800);
const out = await page.evaluate((recs) => {
  const J = (x) => JSON.parse(JSON.stringify(x));
  const L = loadRecipeLibrary();
  recs.forEach((r) => { L[r.recipeName] = Object.assign(J(r), { status: 'production' }); });
  localStorage.setItem(RECIPE_LIBRARY_KEY, JSON.stringify(L));
  if (typeof buildRecipeLinkIndex === 'function') buildRecipeLinkIndex();
  if (typeof _cxInvalidateSubRecipeContext === 'function') _cxInvalidateSubRecipeContext();
  const lib2 = loadRecipeLibrary();
  const text = (s) => typeof s === 'string' ? s : (s && s.text) || '';
  const res = { stepRefs: [], namedByRow: [], vfUnknownPrep: [], doorDiff: [], qtyMismatch: [] };
  recs.forEach((rec) => {
    const name = rec.recipeName, e = lib2[name];
    const self = _cxSelfNames([name]);
    // (a) cross-recipe step references
    const steps = (rec.instructions || []).map(text);
    const baseRows = (rec.ingredients || []).filter((i) => !i.isHeader && /\(see recipe\)/i.test(i.name || ''));
    steps.forEach((s, idx) => {
      const refs = s.match(/\b(?:its|that recipe'?s?|the [A-Z][\w ]+?'s)\s+step\s+(\d+)/gi) || s.match(/\bstep\s+\d+\b/gi);
      if (refs && baseRows.length) res.stepRefs.push({ name, step: idx + 1, text: s.slice(0, 160), bases: baseRows.map((b) => b.name + ' ' + b.quantity + ' ' + b.unit) });
    });
    // (b) allergens a row names by words but its linked recipe does not list
    try { const tc = _cxAllergensToCheck(name, e).filter((f) => f.namedByRow); if (tc.length) res.namedByRow.push({ name, fams: tc.map((f) => f.labels.join('/')) }); } catch (x) {}
    // (c) vegan reader: rows unknown where preparation facts are not identity-safe
    try {
      const v = _cxVeganFriendly(e, { self });
      v.hold.filter((h) => h.unknown).forEach((h) => { const f = _cxPreparationFacts(h.name); if (f && !f.identitySafe) res.vfUnknownPrep.push({ name, row: h.name, door: rec.door && rec.door.veganFriendly }); });
    } catch (x) {}
    // (d) stored door block vs the projection the app makes today
    try {
      const built = _cxSharedLibraryRecordFromEntry(e, { actorName: '', site: '' }).door;
      if (_cxSharedDoorSig(built) !== _cxSharedDoorSig(rec.door)) res.doorDiff.push({ name, stored: { a: rec.door && rec.door.allergens, vf: rec.door && rec.door.veganFriendly }, now: { a: built.allergens, vf: built.veganFriendly } });
    } catch (x) { res.doorDiff.push({ name, err: String(x).slice(0, 100) }); }
    // (e) a base row quantity that the method writes differently
    baseRows.forEach((b) => {
      const q = b.quantity; if (q == null) return;
      const nums = []; steps.forEach((s) => { const mm = s.match(/(\d+(?:\.\d+)?|\d*[½¼¾⅓⅔])\s*(?:lbs?|kg|L|qt)\b/g); if (mm) nums.push(...mm); });
      if (nums.length) res.qtyMismatch.push({ name, row: b.name, qty: q + ' ' + b.unit, method: nums });
    });
  });
  return res;
}, lib);
fs.writeFileSync(process.argv[3], JSON.stringify(out, null, 1));
console.log('stepRefs', out.stepRefs.length, 'namedByRow', out.namedByRow.length, 'vfUnknownPrep', out.vfUnknownPrep.length, 'doorDiff', out.doorDiff.length, 'qty', out.qtyMismatch.length, 'errors', errs.slice(0,3));
await browser.close();
