const { chromium } = require('playwright');
const fs = require('fs');
const T = (p,ms)=>p.waitForTimeout(ms);
// Great Circle needs a taller viewport than the other apps. The 3D globe pushes the
// guess input to y~702, and the autocomplete list renders at y 708-807 — entirely
// below a 720px fold. At 900 the dropdown and the guess-result rows are both in frame.
const H = 900;
async function type(p, val){
  const gi = p.locator('#guess-input');
  await gi.click(); await gi.type(val,{delay:70}); await T(p,1100);  // hold so the dropdown reads
  await p.keyboard.press('Enter'); await T(p,1300);
}
(async () => {
  for (const lang of [null,'zh-hk']) {
    const dir = lang ? 'raw-yue' : 'raw';
    const b = await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-webgl','--ignore-gpu-blocklist']});
    const c = await b.newContext({viewport:{width:1280,height:H},recordVideo:{dir,size:{width:1280,height:H}},deviceScaleFactor:1,colorScheme:'dark'});
    const p = await c.newPage();
    await p.addInitScript((l)=>{try{localStorage.clear();localStorage.setItem('quirky:qa',JSON.stringify(true)); if(l) localStorage.setItem('quirky:lang', JSON.stringify(l));}catch(e){}}, lang);
    await p.goto('https://quirky.gg/apps/greatcircle/',{waitUntil:'networkidle'});
    await p.evaluate(()=>document.fonts.ready);
    await p.waitForSelector('#globe canvas',{timeout:9000}).catch(()=>{});
    await T(p,1400);
    await type(p,'LHR');
    await type(p,'DXB');
    await T(p,1200);
    const v = p.video(); await c.close(); await b.close();
    fs.renameSync(await v.path(), dir + '/greatcircle.webm');
    console.log('OK greatcircle', lang || 'en');
  }
})().catch(e=>{console.error(e);process.exit(1);});
