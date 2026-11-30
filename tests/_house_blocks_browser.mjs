// Shared harness for the HOUSE storage block gates (not a gate itself): a localhost server that serves a page
// carrying the reference blocks exactly as an app would (a classic <script>), and a Chromium from Playwright, where
// IndexedDB and localStorage are the real browser's. Test-only: CI installs playwright@1.56.1 with --no-save.
import http from 'node:http';
import fs from 'node:fs';
import { createHash } from 'node:crypto';

export const BLOCKS = {
  'kept-copies': new URL('../blocks/house_kept_copies.js', import.meta.url),
  'storage-alarm': new URL('../blocks/house_storage_alarm.js', import.meta.url),
};

// The block exactly as an app copies it: from its START marker to its END marker, line endings normalized.
export function blockRegion(name) {
  const src = fs.readFileSync(BLOCKS[name], 'utf8').replace(/\r\n?/g, '\n');
  const start = `/* HOUSE_TESTABLE_CORE_START ${name} */`, end = `/* HOUSE_TESTABLE_CORE_END ${name} */`;
  const a = src.indexOf(start), e = src.indexOf(end);
  if (a < 0 || e < a || src.indexOf(start, a + 1) >= 0) throw new Error(`block ${name}: one START and END marker expected`);
  return src.slice(a, e + end.length);
}
export const blockDigest = (name) => createHash('sha256').update(blockRegion(name), 'utf8').digest('hex');

export function pageHtml(names) {
  return '<!doctype html><meta charset="utf-8"><title>HOUSE block gate</title><body>\n' +
    names.map((n) => '<script>\n' + blockRegion(n) + '\n</script>').join('\n') + '\n</body>';
}

export async function startServer(names) {
  const html = pageHtml(names);
  const server = http.createServer((req, res) => {
    if (req.url.startsWith('/page.html')) { res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' }); res.end(html); return; }
    res.writeHead(404); res.end('');
  });
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  const origin = `http://127.0.0.1:${server.address().port}`;
  return { origin, url: origin + '/page.html', close: () => new Promise((r) => server.close(r)) };
}

export async function launch() {
  let chromium;
  try { ({ chromium } = await import('playwright')); }
  catch (e) {
    console.error('GATE: FAIL — Playwright is not installed. Run: npm i --no-save --package-lock=false playwright@1.56.1 && npx playwright install chromium');
    process.exit(1);
  }
  return chromium.launch();
}

export function tally() {
  let pass = 0; const fails = [];
  const ok = (label, cond, detail) => {
    if (cond) { pass++; return; }
    fails.push(label + (detail === undefined ? '' : '  → ' + JSON.stringify(detail).slice(0, 400)));
  };
  const finish = (name) => {
    if (fails.length) {
      console.error(`${name}: ${fails.length} failed, ${pass} passed`);
      for (const f of fails) console.error('  ✗ ' + f);
      process.exit(1);
    }
    if (pass === 0) { console.error(`${name}: no checks ran`); process.exit(1); }
    console.log(`${name}: all ${pass} checks pass`);
  };
  return { ok, finish };
}
