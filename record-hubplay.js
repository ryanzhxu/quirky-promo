const { chromium } = require('playwright');
const fs = require('fs');
const T = (p,ms)=>p.waitForTimeout(ms);

// Captures the hub's new playable Connections board (hubplay.js, 8ea5e0f) — not
// apps/connections/app.js. Fresh browser context per take means cx:state never
// carries progress in, so no explicit clear-before-set ordering is needed: the
// qa flag is set in the same addInitScript pass, on a store that started empty.
// Group 0 (yellow, #eab308) is solved on camera — the easiest, and the one
// developer-17 flagged as the money shot (tiles -> .sel -> banner).

(async () => {
  for (const lang of [null, 'zh-hk']) {
    const dir = lang ? 'raw-yue' : 'raw';
    const langKey = lang || 'en';
    fs.mkdirSync(dir, { recursive: true });

    const browser = await chromium.launch({ args: ['--use-gl=angle','--use-angle=swiftshader','--enable-webgl','--ignore-gpu-blocklist'] });
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, recordVideo: { dir, size: { width: 1280, height: 900 } }, deviceScaleFactor: 1, colorScheme: 'dark' });
    const page = await ctx.newPage();
    await page.addInitScript((l) => {
      try {
        localStorage.clear();
        localStorage.setItem('quirky:qa', JSON.stringify(true));
        if (l) localStorage.setItem('quirky:lang', JSON.stringify(l));
      } catch (e) {}
    }, lang);

    await page.goto('https://quirky.gg/', { waitUntil: 'load', timeout: 45000 });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForSelector('.hp-tile', { timeout: 15000 }).catch(()=>{});
    await T(page, 1200);

    // Read group 0's words from the same resolver the board itself uses, so
    // the click targets are always today's real puzzle, never guessed text.
    const words = await page.evaluate((l) => {
      const item = Quirky.link.resolve(Quirky.data.connections, 'connections').item;
      const board = item[l] || item.en;
      return board.groups[0].words;
    }, langKey).catch(() => []);

    if (words.length !== 4) {
      console.log('WARN hubplay', langKey, 'could not resolve group 0 words, got', words);
    }

    const tiles = page.locator('.hp-tile');
    const count = await tiles.count();
    for (const w of words) {
      for (let i = 0; i < count; i++) {
        const txt = (await tiles.nth(i).textContent().catch(() => '')).trim();
        if (txt === w) { await tiles.nth(i).click().catch(()=>{}); await T(page, 350); break; }
      }
    }
    await T(page, 500);
    await page.click('button.hp-btn.primary').catch(()=>{});
    await page.waitForSelector('.cx-banner', { timeout: 5000 }).catch(()=>{});
    await T(page, 1600);

    const v = page.video();
    await ctx.close(); await browser.close();
    fs.renameSync(await v.path(), `${dir}/hubplay.webm`);
    console.log('OK hubplay', langKey);
  }
})().catch(e => { console.error(e); process.exit(1); });
