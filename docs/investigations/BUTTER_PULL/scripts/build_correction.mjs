// DRY RUN ONLY. Builds the proposed corrected CONC Library records for Butter Chicken and Butter Chickpeas
// in the real CODEX app (index.html at the checked-out commit), with the app's own record writer
// (_cxSharedLocalRecordFromShared -> edit -> _cxSharedLibraryRecordFromEntry), so the door block, the
// fingerprint and the Option C stamp are what the app would write. Writes nothing to GitHub.
//
//   node build_correction.mjs <library_shared.json> <outdir> --pull 7.5|9 --rinse yes|no
//
// Output: <outdir>/library_shared.proposed.json (the live file with only the two records replaced),
//         <outdir>/records.proposed.json, <outdir>/checks.json, and a printed summary.
import fs from 'node:fs'; import path from 'node:path'; import { pathToFileURL } from 'node:url';
import { execSync } from 'node:child_process';

const [,, sharedPath, outDir, ...rest] = process.argv;
const arg = (k, d) => { const i = rest.indexOf(k); return i >= 0 ? rest[i + 1] : d; };
// Jason, 2026-12-19: Q1 no dairy (coconut milk only), remove Milk; Q2 reserve 8 lbs; Q3 drain and rinse;
// Q5 retire the old minimum-batch note, the requirement is 12-15 lbs of finished vegan Butter Chickpeas.
const PULL = '8'; const RINSE = 'yes';
const NOW = arg('--now', '2026-12-19T12:00:00.000Z');
const ACTOR = arg('--actor', 'Jason');

const root = execSync('npm root -g', { encoding: 'utf8' }).trim();
const pw = await import(root + '/playwright/index.js'); const chromium = pw.chromium ?? pw.default?.chromium;
const live = JSON.parse(fs.readFileSync(sharedPath, 'utf8'));
const find = (n) => live.recipes.find((r) => r.recipeName === n);
const CH = find('Butter Chicken'), PU = find('Butter Chickpeas');

// The words. Step references name the step instead of numbering it, so a later edit to Butter Chicken cannot strand them.
// 8 lbs of sauce at the recipe's own 7½ lbs ≈ 3.5 L is about 3.7 L. The finished weight: 8 lbs of sauce plus one
// CONC 2.84 L can of chickpeas, drained (CODEX convention 2268 g ≈ 5 lbs; a lighter-draining can gives about 4 lbs).
const W = { lbs: '8', litres: '3.7', qty: 8, makes: 'about 12 to 13 lbs' };
const REQUIREMENT = 'Rexdale needs 12 to 15 lbs of finished Butter Chickpeas.';
const chickpeaRow = RINSE === 'yes' ? 'Chickpeas, drained and rinsed' : 'Chickpeas, drained';
const chickpeaStep = RINSE === 'yes' ? 'Drain and rinse the Chickpeas.' : 'Drain the Chickpeas. Do not rinse them.';

const browser = await chromium.launch(); const page = await browser.newPage();
const errs = []; page.on('pageerror', (e) => errs.push(e.message));
await page.route('https://**/*', (r) => r.abort());
await page.goto(pathToFileURL(path.resolve('index.html')).href);
await page.waitForFunction(() => typeof _cxSharedLibraryRecordFromEntry === 'function' && typeof loadRecipeLibrary === 'function');
await page.waitForTimeout(800);

const res = await page.evaluate(({ ch, pu, W, REQUIREMENT, chickpeaRow, chickpeaStep, NOW, ACTOR }) => {
  const J = (x) => JSON.parse(JSON.stringify(x));
  const text = (s) => (typeof s === 'string' ? s : (s && s.text) || '');
  // Both records installed as a device would hold them, so the sub-recipe link and the vegan reader see the Library.
  const L = loadRecipeLibrary();
  const local = { ch: _cxSharedLocalRecordFromShared(J(ch), { now: NOW }), pu: _cxSharedLocalRecordFromShared(J(pu), { now: NOW }) };
  L['Butter Chicken'] = local.ch; L['Butter Chickpeas'] = local.pu;
  localStorage.setItem(RECIPE_LIBRARY_KEY, JSON.stringify(L));
  if (typeof buildRecipeLinkIndex === 'function') buildRecipeLinkIndex();
  if (typeof _cxInvalidateSubRecipeContext === 'function') _cxInvalidateSubRecipeContext();
  const opts = { actorName: ACTOR, site: 'bloor', now: NOW };
  // Fidelity: an unedited round trip must reproduce the live record's content and DOOR block.
  const strip = (r) => { const o = J(r); delete o.publishedBy; delete o.savedAt; return o; };
  const rt = { ch: _cxSharedLibraryRecordFromEntry(J(local.ch), opts), pu: _cxSharedLibraryRecordFromEntry(J(local.pu), opts) };
  const roundTrip = {
    chContent: JSON.stringify(strip(rt.ch)) === JSON.stringify(strip(ch)),
    puContent: JSON.stringify(strip(rt.pu)) === JSON.stringify(strip(pu)),
    chDiffKeys: Object.keys(Object.assign({}, rt.ch, ch)).filter((k) => JSON.stringify(rt.ch[k]) !== JSON.stringify(ch[k])),
    puDiffKeys: Object.keys(Object.assign({}, rt.pu, pu)).filter((k) => JSON.stringify(rt.pu[k]) !== JSON.stringify(pu[k]))
  };

  // ---- Butter Chicken: the pull amount and the note's step reference.
  const c = J(local.ch);
  const pullIdx = c.instructions.findIndex((s) => /^FOR VEGAN:/.test(text(s)));
  c.instructions[pullIdx] = 'FOR VEGAN: with a clean ladle, move ' + W.lbs + ' lbs (about ' + W.litres + ' L) of the sauce into a clean pot or hotel pan before any Chicken goes in. That is the base for Butter Chickpeas (see that recipe). ' + REQUIREMENT;
  c.notes = String(c.notes).replace('is pulled from this pot at step 8, before the chicken goes in.', 'is pulled from this pot at the FOR VEGAN step, before the chicken goes in.');

  // ---- Butter Chickpeas: Milk off with its confirmation, the row, the steps.
  const p = J(local.pu);
  p.ingredients = p.ingredients.map((i) => {
    // Q10 (Jason, 2026-12-19): an established batch, 12-15 lbs finished whatever the routing count: both rows
    // "Stays the same" when scaled (scalingPolicy hold).
    if (/^Butter Chicken base \(see recipe\)$/.test(i.name)) return Object.assign({}, i, { quantity: W.qty, scalingPolicy: 'hold' });
    if (/^Chickpeas,/.test(i.name)) return Object.assign({}, i, { name: chickpeaRow, scalingPolicy: 'hold' });
    return i;
  });
  p.instructions = [
    'Make the Butter Chicken base stew (see that recipe) up to its FOR VEGAN step: the lentils, tomatoes, coconut milk and cilantro all go in before the chicken.',
    chickpeaStep,
    'Take the ' + W.lbs + ' lbs of sauce pulled before any Chicken went in (its FOR VEGAN step) into a clean pot or hotel pan with a clean ladle. Fold in the Chickpeas and bring to 165 °F (74 °C), stirring gently from the bottom. Keep the chicken tongs, spoons and boards away from it.',
    'Cool in the blast chiller, vac bag and label VEGAN. It travels and is stored with the Butter Chicken, in its own bags. Makes ' + W.makes + '. ' + REQUIREMENT
  ];
  p.notes = String(p.notes)
    .replace('refrigerate at 4°C (40°F) or below', 'refrigerate at 40 °F (4 °C) or below')
    .replace('Reheat to 74°C (165°F), stirring.', 'Reheat to 165 °F (74 °C), stirring.');
  // Q5: a cleared kitchen note does not reach devices that hold one (index.html: the writer leaves an empty note out and
  // the device update keeps its own), so the old note is replaced with the requirement rather than emptied.
  p.kitchenNote = REQUIREMENT + ' This batch makes ' + W.makes + ' (Jason, 2026-12-19).';
  p.allergens = p.allergens.filter((a) => !/^Milk\b/.test(a));
  p.allergenRemovalsConfirmed = [{ family: 'Milk', at: NOW.slice(0, 10), by: ACTOR + ' (2026-12-19: no dairy, coconut milk only)' }];

  const out = { ch: _cxSharedLibraryRecordFromEntry(c, opts), pu: _cxSharedLibraryRecordFromEntry(p, opts) };
  // A fresh fingerprint for the changed content (the entry carried the old one).
  delete c.contentFingerprint; delete p.contentFingerprint;
  out.ch.contentFingerprint = _cxRecipeContentFingerprint(c); out.pu.contentFingerprint = _cxRecipeContentFingerprint(p);

  // ---- Checks on what the app reads from the proposed records.
  L['Butter Chicken'] = _cxSharedLocalRecordFromShared(J(out.ch), { now: NOW });
  L['Butter Chickpeas'] = _cxSharedLocalRecordFromShared(J(out.pu), { now: NOW });
  localStorage.setItem(RECIPE_LIBRARY_KEY, JSON.stringify(L));
  if (typeof buildRecipeLinkIndex === 'function') buildRecipeLinkIndex();
  if (typeof _cxInvalidateSubRecipeContext === 'function') _cxInvalidateSubRecipeContext();
  const L2 = loadRecipeLibrary();
  const fam = (list) => [...new Set((list || []).map((a) => String(a).split(' (')[0]))].sort();
  const v = _cxVeganFriendly(L2['Butter Chickpeas'], { self: _cxSelfNames(['Butter Chickpeas']) });
  // An older device copy that still lists Milk, updated from the proposed shared record (Option C).
  const oldDevice = _cxSharedLocalRecordFromShared(J(pu), { now: NOW });
  _cxSharedUpdateLocalFromShared(oldDevice, J(out.pu), { now: NOW });
  // The same proposed list without its stamp: an old device must keep its Milk (no unconfirmed removal travels).
  const unstamped = J(out.pu); delete unstamped.allergenRemovalsConfirmed;
  const oldDevice2 = _cxSharedLocalRecordFromShared(J(pu), { now: NOW });
  _cxSharedUpdateLocalFromShared(oldDevice2, unstamped, { now: NOW });
  const pullStep = out.ch.instructions.map(text).findIndex((s) => /^FOR VEGAN:/.test(s)) + 1;
  const checks = {
    veganFriendly: v.status, veganHold: v.hold.map((h) => h.name + ': ' + h.why),
    doorPu: out.pu.door, doorCh: out.ch.door,
    familiesPu: fam(out.pu.allergens), familiesCh: fam(out.ch.allergens),
    readerPu: _cxIngredientAllergenFamilies(L2['Butter Chickpeas'].ingredients, _cxSelfNames(['Butter Chickpeas'])).map((f) => f.family),
    toCheckPu: _cxAllergensToCheck('Butter Chickpeas', L2['Butter Chickpeas']).map((f) => f.family),
    oldDeviceAfterStamped: fam(oldDevice.allergens), oldDeviceAfterUnstamped: fam(oldDevice2.allergens),
    pullStepNumber: pullStep,
    childStepRefsNumbered: out.pu.instructions.map(text).filter((s) => /\bstep\s+\d/.test(s)).length,
    parentNoteNumbered: /pulled from this pot at step \d/.test(out.ch.notes),
    methodPullLbs: (out.pu.instructions.map(text).join(' ').match(/Take the ([\d½]+) lbs/) || [])[1], kitchenNote: out.pu.kitchenNote, codexRawLbs: out.pu.ingredients.filter((i) => !i.isHeader).map((i) => [i.name, Math.round(_cxRawWeightLbs(i) * 100) / 100]), perCountLines: out.pu.instructions.concat(out.ch.instructions).map(text).filter((s) => /per 5 portions/.test(s)).length,
    parentPullLbs: (out.ch.instructions.map(text).join(' ').match(/move ([\d½]+) lbs/) || [])[1],
    ingredientPullLbs: (out.pu.ingredients.find((i) => /base \(see recipe\)/.test(i.name)) || {}).quantity,
    rinseRow: (out.pu.ingredients.find((i) => /^Chickpeas/.test(i.name)) || {}).name, rinseStep: text(out.pu.instructions[1]),
    celsiusFirst: [out.pu, out.ch].map((r) => r.instructions.map(text).concat([r.notes || '']).filter((s) => /\d\s*°C\s*\(\d/.test(s)).length)
  };
  return { roundTrip, out, checks };
}, { ch: CH, pu: PU, W, REQUIREMENT, chickpeaRow, chickpeaStep, NOW, ACTOR });
await browser.close();

fs.mkdirSync(outDir, { recursive: true });
// As the edition script's owedRecord does: the live record, with only the corrected fields and what is derived from
// them taken from the record the app built (nothing else in the record moves).
const DERIVED = ['door', 'contentFingerprint', 'savedAt', 'publishedBy'];
const owed = (liveRec, built, fields) => {
  const o = JSON.parse(JSON.stringify(liveRec));
  fields.concat(DERIVED).forEach((k) => { if (built[k] === undefined) delete o[k]; else o[k] = JSON.parse(JSON.stringify(built[k])); });
  // A device takes a shared copy only when its savedAt is later than the one it holds (index.html _cxApplySharedLibrary);
  // the 2026-11-29 correction (shared-library 0f69785) moved it the same way.
  o.savedAt = NOW;
  return o;
};
res.out.ch = owed(CH, res.out.ch, ['instructions', 'notes']);
res.out.pu = owed(PU, res.out.pu, ['ingredients', 'instructions', 'notes', 'kitchenNote', 'allergens', 'allergenRemovalsConfirmed']);
const proposed = JSON.parse(JSON.stringify(live));
proposed.recipes = proposed.recipes.map((r) => r.recipeName === 'Butter Chicken' ? res.out.ch : r.recipeName === 'Butter Chickpeas' ? res.out.pu : r);
// Every other record byte-identical.
const others = live.recipes.filter((r) => !/^Butter Chick/.test(r.recipeName));
const othersAfter = proposed.recipes.filter((r) => !/^Butter Chick/.test(r.recipeName));
res.checks.otherRecordsIdentical = JSON.stringify(others) === JSON.stringify(othersAfter);
fs.writeFileSync(path.join(outDir, 'records.proposed.json'), JSON.stringify(res.out, null, 2) + '\n');
fs.writeFileSync(path.join(outDir, 'checks.json'), JSON.stringify({ roundTrip: res.roundTrip, checks: res.checks }, null, 2) + '\n');
fs.writeFileSync(path.join(outDir, 'library_shared.proposed.json'), JSON.stringify(proposed, null, 2) + '\n');
console.log(JSON.stringify({ pull: PULL, rinse: RINSE, roundTrip: res.roundTrip, checks: res.checks, pageErrors: errs }, null, 1));
