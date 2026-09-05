const { chromium } = require('playwright');
const fs = require('fs');
const T = (p,ms)=>p.waitForTimeout(ms);
(async () => {
  for (const [name, lang] of [['hub', null], ['hub', 'zh-hk']]) {
    const dir = lang ? 'raw-yue' : 'raw';
    const browser = await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-webgl','--ignore-gpu-blocklist']});
    const ctx = await browser.newContext({viewport:{width:1280,height:720},recordVideo:{dir,size:{width:1280,height:720}},deviceScaleFactor:1,colorScheme:'dark'});
    const page = await ctx.newPage();
    await page.addInitScript((l)=>{try{localStorage.clear();localStorage.setItem('quirky:qa',JSON.stringify(true)); if(l) localStorage.setItem('quirky:lang', JSON.stringify(l));}catch(e){}}, lang);
    await page.goto('https://playorbit.pages.dev/',{waitUntil:'networkidle'});
    await page.evaluate(()=>document.fonts.ready);
    // Hub tour: no scrolling at all. The page is short, so any scroll drags the footer
    // into frame — and the footer carries a "Remove ads $2.99" link that has no place in
    // a promo clip. At scroll 0 the crop already frames hero + streak + the first grid
    // rows, which is the whole pitch. .hover() auto-scrolls, so pass force:true.
    await T(page,1700);
    const cards = page.locator('a.app-card');
    for (const i of [0,1,3,2]) {
      await cards.nth(i).hover({force:true}).catch(()=>{});
      await T(page,620);
    }
    await T(page,1100);
    const v = page.video(); await ctx.close(); await browser.close();
    const p = await v.path(); fs.renameSync(p, dir + '/hub.webm');
    console.log('OK hub', lang || 'en');
  }
})().catch(e=>{console.error(e);process.exit(1);});
