const { chromium } = require('playwright');
const fs = require('fs');
const T = (p,ms)=>p.waitForTimeout(ms);

// Four of these apps (plottwist, babel, atlas, stargaze) share the same Quirky.ui.autocomplete
// widget that caused the Great Circle dropdown-cutoff bug — its list renders below y=700,
// which a 720px capture clips. Capturing all four at 900px from the start, learned the hard way.
const TALL = new Set(['plottwist','babel','atlas','stargaze']);

async function type(page, val) {
  const gi = page.locator('#guess-input');
  await gi.click(); await gi.type(val, { delay: 60 }); await T(page, 900);
}

const flows = {
  connections: async (p) => {
    await T(p, 1200);
    for (let i = 0; i < 4; i++) await p.locator('.cx-tile').nth(i).click().catch(()=>{});
    await T(p, 400);
    await p.click('#btn-submit').catch(()=>{});
    await T(p, 1300);
  },
  rankle: async (p) => {
    await T(p, 1200);
    await p.click('#btn-higher').catch(()=>{}); await T(p, 1200);
    await p.click('#btn-next').catch(()=>{}); await T(p, 900);
    await p.click('#btn-lower').catch(()=>{}); await T(p, 1400);
  },
  plottwist: async (p) => {
    await T(p, 1200);
    await type(p, 'inter'); await T(p, 1000);
    await p.keyboard.press('Escape').catch(()=>{});
    await p.locator('#guess-input').fill('').catch(()=>{});
    await type(p, 'the'); await T(p, 1200);
  },
  babel: async (p) => {
    await T(p, 1200);
    await type(p, 'span'); await T(p, 1200);
  },
  rewind: async (p) => {
    await T(p, 1200);
    await p.fill('#year-input', '1990').catch(()=>{});
    await p.click('#btn-guess').catch(()=>{}); await T(p, 1300);
    await p.fill('#year-input', '1975').catch(()=>{});
    await p.click('#btn-guess').catch(()=>{}); await T(p, 1300);
  },
  atlas: async (p) => {
    await T(p, 1200);
    await type(p, 'fra'); await T(p, 1200);
  },
  // Capped at 2 guesses on purpose: the 📜 mythology hint (misses >= 3) is the one flagged
  // as self-naming the answer in Chinese. Staying under that tier sidesteps the bug entirely.
  stargaze: async (p) => {
    await T(p, 1200);
    await type(p, 'ori'); await T(p, 1200);
  },
  reflex: async (p) => {
    await T(p, 900);
    await p.click('#stage').catch(()=>{}); // idle -> starts round
    for (let n = 0; n < 3; n++) {
      let hit = false;
      for (let i = 0; i < 400 && !hit; i++) {
        const cls = await p.locator('#stage').getAttribute('class').catch(()=>'');
        if (cls && cls.includes(' go')) { await p.click('#stage'); hit = true; await T(p, 700); }
        else await T(p, 20);
      }
    }
    await T(p, 900);
  }
};

(async () => {
  for (const lang of [null, 'zh-hk']) {
    const dir = lang ? 'raw-yue' : 'raw';
    for (const [name, flow] of Object.entries(flows)) {
      const h = TALL.has(name) ? 900 : 720;
      const browser = await chromium.launch({ args: ['--use-gl=angle','--use-angle=swiftshader','--enable-webgl','--ignore-gpu-blocklist'] });
      const ctx = await browser.newContext({ viewport: { width: 1280, height: h }, recordVideo: { dir, size: { width: 1280, height: h } }, deviceScaleFactor: 1, colorScheme: 'dark' });
      const page = await ctx.newPage();
      await page.addInitScript((l) => {
        try {
          localStorage.clear();
          localStorage.setItem('quirky:qa', JSON.stringify(true));
          if (l) localStorage.setItem('quirky:lang', JSON.stringify(l));
        } catch (e) {}
      }, lang);
      await page.goto(`https://quirky.gg/apps/${name}/`, { waitUntil: 'networkidle' });
      await page.evaluate(() => document.fonts.ready);
      try { await flow(page); } catch (e) { console.log(name, 'ERR', e.message); }
      const v = page.video();
      await ctx.close(); await browser.close();
      const dest = `${dir}/${name}.webm`;
      fs.renameSync(await v.path(), dest);
      console.log('OK', name, lang || 'en', `(${h}px)`);
    }
  }
})().catch(e => { console.error(e); process.exit(1); });
