import path from 'node:path'; import { pathToFileURL } from 'node:url'; import { execSync } from 'node:child_process';
const root = execSync('npm root -g', { encoding: 'utf8' }).trim();
const pw = await import(root + '/playwright/index.js'); const chromium = pw.chromium ?? pw.default?.chromium;
const b = await chromium.launch(); const page = await b.newPage();
await page.route('https://**/*', (r) => r.abort());
await page.goto(pathToFileURL(path.resolve('index.html')).href);
await page.waitForFunction(() => typeof _cxRawWeightLbs === 'function'); await page.waitForTimeout(500);
console.log(JSON.stringify(await page.evaluate(() => [
  ['Chickpeas', 1, 'can (2.84L)'], ['Chickpeas', 1, 'cans (2.84L each)'], ['Chickpeas, drained and rinsed', 1, 'can (2.84L)'],
  ['Chickpeas, drained', 1, 'can (2.84L)'], ['Chickpeas, drained but not rinsed.', 1, 'can (2.84L)'], ['Chickpeas, drained and rinsed', 1, 'can'],
  ['Butter Chicken base (see recipe)', 8, 'lbs']].map(([n, q, u]) => [n + ' | ' + u, Math.round(_cxRawWeightLbs({ name: n, quantity: q, unit: u }) * 100) / 100]))));
console.log(execSync('true').toString());
await b.close();
