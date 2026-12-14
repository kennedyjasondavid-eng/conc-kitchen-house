const fs = require('node:fs');
const {pathToFileURL} = require('node:url');
const {chromium} = require('playwright');
const assert = require('node:assert/strict');

(async () => {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage();
    await page.goto(pathToFileURL('HOUSE.html').href);
    await page.emulateMedia({media:'print'});
    const overflow = await page.evaluate(() =>
      [...document.querySelectorAll('section')].filter(section => {
        const bottom = () => section.lastElementChild.getBoundingClientRect().bottom
          - section.getBoundingClientRect().top;
        if (bottom() > 1021) section.classList.add('dense');
        return bottom() > 1022;
      }).map(section => section.id));
    assert.deepEqual(overflow, [], 'Letter page overflow: ' + overflow.join(', '));
    fs.writeFileSync('HOUSE.html', await page.content());
    await page.pdf({path:'HOUSE.pdf',preferCSSPageSize:true,tagged:true,outline:true,printBackground:true});
    await page.emulateMedia({media:'screen'});
    for (const width of [320,390,768]) {
      await page.setViewportSize({width,height:800});
      assert.equal(await page.evaluate(() => document.body.scrollWidth), width);
    }
  } finally {
    await browser.close();
  }
})();
