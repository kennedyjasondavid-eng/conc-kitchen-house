// Makes SUMMARY.pdf from SUMMARY.md for one dated edition of the refinement archive.
// Usage, from the repository root: node docs/refinement-archive/make_pdf.cjs 2026-12-15
// Needs Pandoc and Playwright with its Chromium. The Markdown stays the source; the PDF is regenerated, never edited.
// Images are embedded. Links into the repository become GitHub links, since a PDF has no repository beside it.
const fs = require('node:fs');
const path = require('node:path');
const {execFileSync} = require('node:child_process');
const {pathToFileURL} = require('node:url');
let chromium;
try { ({chromium} = require('playwright')); } catch (e) { ({chromium} = require('/opt/node-tools/node_modules/playwright')); }

const date = process.argv[2];
// A second edition on the same day takes a number: YYYY-MM-DD-2.
if (!/^\d{4}-\d{2}-\d{2}(-\d+)?$/.test(date || '')) { console.error('Give the edition date, YYYY-MM-DD (or YYYY-MM-DD-2 for a second that day).'); process.exit(1); }
const dir = path.join(__dirname, date);
const md = path.join(dir, 'SUMMARY.md');
const html = path.join(dir, 'SUMMARY.print.html');
const pdf = path.join(dir, 'SUMMARY.pdf');
const repoBlob = 'https://github.com/kennedyjasondavid-eng/conc-kitchen-house/blob/main/docs/';

const css = `
@page { size: letter portrait; margin: 0.6in 0.65in 0.7in; }
html { font: 10.5pt/1.45 Arial, Helvetica, sans-serif; color: #1a322d; }
body { max-width: none; margin: 0; padding: 0; }
h1 { font: bold 22pt/1.15 Georgia, serif; color: #103e34; margin: 0 0 10pt; }
h2 { font: bold 15pt/1.2 Georgia, serif; color: #103e34; border-bottom: 1.5pt solid #164c40; padding-bottom: 3pt; margin: 18pt 0 8pt; break-after: avoid; }
h3 { font-size: 12pt; margin: 14pt 0 3pt; color: #12463b; break-after: avoid; }
h2 + p { break-after: avoid; }
h3 + p { margin-top: 0; color: #31675a; font-size: 9.5pt; break-after: avoid; }
p, li { orphans: 3; widows: 3; }
ul, ol { padding-left: 18pt; margin: 4pt 0 6pt; }
li { margin: 2pt 0; }
a { color: #125e50; }
hr { border: 0; border-top: 1pt solid #abc3b8; margin: 14pt 0; }
table { border-collapse: collapse; width: 100%; font-size: 9pt; margin: 6pt 0 10pt; break-inside: avoid; }
th, td { border: 0.75pt solid #abc3b8; padding: 4pt 5pt; vertical-align: top; text-align: left; }
th { background: #e1f1e6; }
p:has(> img) { margin: 8pt 0 2pt; break-inside: avoid; break-after: avoid; text-align: center; }
img { max-width: 100%; max-height: 8.2in; border: 0.75pt solid #c9d6cf; }
p:has(> img) + p > em:only-child { display: block; text-align: center; font-size: 9pt; color: #405b54; }
p:has(> img) + p { margin-top: 0; break-before: avoid; }
* { print-color-adjust: exact; }
`;

execFileSync('pandoc', [md, '-f', 'gfm', '-t', 'html5', '--standalone', '--embed-resources',
  '--resource-path', dir, '--metadata', 'pagetitle=HOUSE refinement archive ' + date, '-o', html]);
let page = fs.readFileSync(html, 'utf8');
page = page.replace(/href="((?:\.\.\/)+)([^"#]+)"/g, (m, up, rest) => {
  // Paths are relative to docs/refinement-archive/<date>/; two levels up is docs/.
  const levels = up.length / 3;
  return levels === 2 ? 'href="' + repoBlob + rest + '"' : m;
});
page = page.replace('</head>', '<style>' + css + '</style></head>');
fs.writeFileSync(html, page);

(async () => {
  const browser = await chromium.launch();
  try {
    const p = await browser.newPage();
    await p.goto(pathToFileURL(html).href);
    const broken = await p.evaluate(() => [...document.images].filter(i => !i.complete || !i.naturalWidth).map(i => i.alt));
    if (broken.length) throw new Error('Images that did not load: ' + broken.join(' | '));
    // A tall picture (a phone screen, a long form) is held to about half a page, so a before-and-after pair can share one.
    await p.evaluate(() => { for (const i of document.images) if (i.naturalHeight > 1.2 * i.naturalWidth) i.style.maxHeight = '4.3in'; });
    await p.pdf({path: pdf, format: 'Letter', printBackground: true, tagged: true, outline: true, preferCSSPageSize: true,
      displayHeaderFooter: true, headerTemplate: '<span></span>',
      footerTemplate: '<div style="font:8px Arial;color:#557;width:100%;padding:0 0.65in;display:flex;justify-content:space-between"><span>HOUSE refinement archive · ' + date + '</span><span><span class="pageNumber"></span> / <span class="totalPages"></span></span></div>'});
    console.log('Wrote ' + path.relative(process.cwd(), pdf));
  } finally {
    await browser.close();
    fs.rmSync(html, {force: true});
  }
})().catch(e => { console.error(e.message); process.exit(1); });
