const { chromium } = require('playwright');
const fs = require('fs');
const T = (p, ms) => p.waitForTimeout(ms);

// Prism is 32 forced-choice questions, so a clip that answers all of them at a
// readable pace would run past a minute. Shape instead: read four questions at
// human speed, race the rest so the progress bar visibly fills, then hold on the
// four-letter result card, which is the shareable payload the post is about.
// 900px viewport to match record-greatcircle.js and compose-greatcircle.sh's crop.
const H = 900;

async function answer(p, slow) {
  const btn = Math.random() < 0.5 ? '#opt-a' : '#opt-b';
  await p.click(btn).catch(() => {});
  await T(p, slow ? 1100 : 120);
}

(async () => {
  for (const lang of [null, 'zh-hk']) {
    const dir = lang ? 'raw-yue' : 'raw';
    const b = await chromium.launch({ args: ['--use-gl=angle','--use-angle=swiftshader','--enable-webgl','--ignore-gpu-blocklist'] });
    const c = await b.newContext({ viewport: { width: 1280, height: H }, recordVideo: { dir, size: { width: 1280, height: H } }, deviceScaleFactor: 1, colorScheme: 'dark' });
    const p = await c.newPage();
    await p.addInitScript((l) => {
      try {
        localStorage.clear();
        localStorage.setItem('quirky:qa', JSON.stringify(true));
        if (l) localStorage.setItem('quirky:lang', JSON.stringify(l));
      } catch (e) {}
    }, lang);
    // networkidle times out on this page - something keeps a connection open.
    // Wait for the actual start button instead; that is what the flow needs.
    await p.goto('https://quirky.gg/apps/prism/', { waitUntil: 'domcontentloaded' });
    await p.waitForSelector('#btn-start', { timeout: 20000 });
    await p.evaluate(() => document.fonts.ready);
    await T(p, 1300);
    await p.click('#btn-start').catch(() => {});
    await T(p, 800);
    for (let i = 0; i < 32; i++) {
      const done = await p.locator('#view-result').isVisible().catch(() => false);
      if (done) break;
      await answer(p, i < 4);
    }
    await p.waitForSelector('#result-card', { timeout: 6000 }).catch(() => {});
    await T(p, 3200);
    const v = p.video();
    await c.close(); await b.close();
    fs.renameSync(await v.path(), dir + '/prism.webm');
    console.log('OK prism', lang || 'en');
  }
})().catch(e => { console.error(e); process.exit(1); });
