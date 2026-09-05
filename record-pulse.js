const { chromium } = require('playwright');
const fs = require('fs');
const T = (p,ms)=>p.waitForTimeout(ms);

// Pulse: a marker sweeps a ring at `speed` rad/s; you press as it crosses `target`
// (half-width 0.42 rad). Blind fixed-interval taps land outside the arc ~87% of the
// time, which is why the old capture ended on "RUN OVER / chain 0". Instead we wrap
// window.PulseGame to grab the instance, then tap on real angle-vs-target state.
const CAPTURE = () => {
  // game.js defines window.PulseGame and app.js constructs it in the same synchronous
  // pass, so a polling interval never gets a turn between them. Intercept the property
  // assignment itself, which fires at definition time.
  Object.defineProperty(window, "PulseGame", {
    configurable: true,
    get() { return undefined; },
    set(Orig) {
      const Wrapped = function (canvas, opts) {
        const inst = new Orig(canvas, opts);
        window.__pulse = inst;
        return inst;
      };
      Wrapped.prototype = Orig.prototype;
      Object.defineProperty(window, "PulseGame", {
        value: Wrapped, writable: true, configurable: true
      });
    }
  });
};

(async () => {
  for (const lang of [null, 'zh-hk']) {
    const dir = lang ? 'raw-yue' : 'raw';
    const browser = await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-webgl','--ignore-gpu-blocklist']});
    const ctx = await browser.newContext({viewport:{width:1280,height:720},recordVideo:{dir,size:{width:1280,height:720}},deviceScaleFactor:1,colorScheme:'dark'});
    const page = await ctx.newPage();
    await page.addInitScript((l)=>{try{localStorage.clear();localStorage.setItem('quirky:qa',JSON.stringify(true)); if(l) localStorage.setItem('quirky:lang', JSON.stringify(l));}catch(e){}}, lang);
    await page.addInitScript(CAPTURE);
    await page.goto('https://playorbit.pages.dev/',{waitUntil:'networkidle'});
    await page.evaluate(()=>document.fonts.ready);
    await T(page,800);
    await page.click('a.app-card[href*="pulse"]');
    await T(page,900);
    await page.click('#btn-start').catch(()=>{});
    await T(page,600);

    const bound = await page.evaluate(() => !!window.__pulse);
    if (!bound) console.log("  WARN: game instance not captured");
    let hits = 0;
    for (let i = 0; i < 400 && hits < 12; i++) {
      const ready = await page.evaluate(() => {
        const g = window.__pulse;
        if (!g || typeof g.angle !== 'number') return false;
        const TAU = Math.PI * 2;
        const norm = a => ((a % TAU) + TAU) % TAU;
        let d = norm(g.target - g.angle);
        if (d > Math.PI) d -= TAU;
        return Math.abs(d) < 0.10;      // well inside the 0.42 rad arc
      }).catch(()=>false);
      if (ready) { await page.keyboard.press('Space'); hits++; await T(page,120); }
      else await T(page,16);
    }
    console.log('  taps landed:', hits, lang || 'en');
    await T(page,1100);
    const v = page.video(); await ctx.close(); await browser.close();
    const p = await v.path(); fs.renameSync(p, dir + '/pulse.webm');
    console.log('OK pulse', lang || 'en');
  }
})().catch(e=>{console.error(e);process.exit(1);});
