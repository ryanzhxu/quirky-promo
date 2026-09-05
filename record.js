const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch({ args: ['--use-gl=angle','--use-angle=swiftshader','--enable-webgl','--ignore-gpu-blocklist'] });
  const context = await browser.newContext({ viewport:{width:1280,height:720}, recordVideo:{dir:'raw',size:{width:1280,height:720}}, deviceScaleFactor:1, colorScheme:'dark' });
  const page = await context.newPage();
  await page.addInitScript(() => { try { localStorage.clear(); localStorage.setItem('quirky:qa', JSON.stringify(true)); } catch(e){} });
  await page.goto('https://quirky.gg/', { waitUntil:'networkidle' });
  await page.waitForTimeout(900);                                  // hub grid
  await page.click('a.app-card[href*="greatcircle"]');
  await page.waitForSelector('#globe canvas', { timeout: 9000 }).catch(()=>{});
  await page.waitForTimeout(1200);                                 // globe rotating
  const input = page.locator('#guess-input');
  await input.click(); await input.type('LHR', { delay: 40 });
  await page.waitForTimeout(350); await page.keyboard.press('Enter');   // guess -> globe flies + heat pin + row
  await page.waitForTimeout(1700);
  await input.click(); await input.type('DXB', { delay: 40 });
  await page.waitForTimeout(350); await page.keyboard.press('Enter');   // second guess
  await page.waitForTimeout(1600);
  const v = page.video(); await context.close(); await browser.close();
  console.log('RAW', await v.path());
})().catch(e=>{console.error('ERR',e);process.exit(1);});
