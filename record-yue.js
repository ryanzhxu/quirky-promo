const { chromium } = require('playwright');
const fs = require('fs');
const T = (p,ms)=>p.waitForTimeout(ms);
async function type(page,val,d=45){ const gi=page.locator('#guess-input'); await gi.click(); await gi.type(val,{delay:d}); await T(page,450); await page.keyboard.press('Enter'); }
const flows = {
  greatcircle: async(p)=>{ await T(p,900); await p.click('a.app-card[href*="greatcircle"]'); await p.waitForSelector('#globe canvas',{timeout:9000}).catch(()=>{}); await T(p,1200); await type(p,'LHR'); await T(p,1600); await type(p,'DXB'); await T(p,1500); },
  skyline: async(p)=>{ await T(p,900); await p.click('a.app-card[href*="skyline"]'); await p.waitForSelector('#skyline',{timeout:9000}).catch(()=>{}); await T(p,1100); await type(p,'Paris'); await T(p,1500); await type(p,'Tokyo'); await T(p,1400); },
  tickertape: async(p)=>{ await T(p,900); await p.click('a.app-card[href*="tickertape"]'); await p.waitForSelector('#chart',{timeout:9000}).catch(()=>{}); await T(p,1300); await type(p,'Apple'); await T(p,1600); await type(p,'Tesla'); await T(p,1400); },
  pulse: async(p)=>{ await T(p,900); await p.click('a.app-card[href*="pulse"]'); await T(p,700); await p.click('#btn-start').catch(()=>{}); for(let i=0;i<9;i++){ await T(p,430); await p.keyboard.press('Space'); } await T(p,900); },
  cosmic: async(p)=>{ await T(p,900); await p.click('a.app-card[href*="cosmic"]'); await p.waitForSelector('#sign-picker',{timeout:9000}).catch(()=>{}); await T(p,900); await p.locator('#sign-picker > *').nth(4).click().catch(()=>{}); await T(p,1800); await p.locator('#sign-picker > *').nth(8).click().catch(()=>{}); await T(p,1500); },
  vibecheck: async(p)=>{ await T(p,900); await p.click('a.app-card[href*="quiz"]'); await p.waitForSelector('#quiz-grid',{timeout:9000}).catch(()=>{}); await T(p,900); await p.locator('#quiz-grid > *').first().click().catch(()=>{}); await p.waitForSelector('#q-options',{timeout:6000}).catch(()=>{}); await T(p,900); for(let i=0;i<4;i++){ await p.locator('#q-options > *').first().click().catch(()=>{}); await T(p,850); } await T(p,900); },
  fire: async(p)=>{ await T(p,900); await p.click('a.app-card[href*="fire"]'); await T(p,1100); const m=p.locator('#in-monthly'); for(const v of ['500','1500','3200','6000']){ await m.click({clickCount:3}).catch(()=>{}); await m.fill(v).catch(()=>{}); await T(p,950); } await T(p,900); },
};
(async()=>{
  for(const name of Object.keys(flows)){
    const browser=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-webgl','--ignore-gpu-blocklist']});
    const ctx=await browser.newContext({viewport:{width:1280,height:720},recordVideo:{dir:'raw-yue',size:{width:1280,height:720}},deviceScaleFactor:1,colorScheme:'dark'});
    const page=await ctx.newPage();
    await page.addInitScript(()=>{try{localStorage.clear();localStorage.setItem('quirky:qa',JSON.stringify(true));localStorage.setItem('quirky:lang',JSON.stringify('zh-hk'));}catch(e){}});
    await page.goto('https://playorbit.pages.dev/',{waitUntil:'networkidle'});
    await page.evaluate(()=>document.fonts.ready);
    const lang=await page.evaluate(()=>document.documentElement.getAttribute('data-lang'));
    if(lang!=='zh-hk'){console.log('LANG-FAIL',name,lang);}
    try{ await flows[name](page);}catch(e){console.log(name,'ERR',e.message);}
    const v=page.video(); await ctx.close(); await browser.close();
    const p=await v.path(); fs.renameSync(p,'raw-yue/'+name+'.webm'); console.log('OK',name);
  }
})().catch(e=>{console.error(e);process.exit(1);});
