import assert from 'node:assert/strict';
import { chromium } from 'playwright';
const base=process.env.QA_BASE_URL || 'http://127.0.0.1:4321';
const route='/mdai-insight/cron-ai-agents/';
const browser=await chromium.launch({headless:true});
try {
 for(const width of [320,390,768,1440]){
  const ctx=await browser.newContext({viewport:{width,height:900},colorScheme:'light'});
  try {
   const home=await ctx.newPage(), article=await ctx.newPage();
   assert.equal((await home.goto(base+'/')).status(),200);
   assert.equal((await article.goto(base+'/')).status(),200);
   await article.locator('#mdai-insight a[href="'+route+'"]').click();
   assert.equal(new URL(article.url()).pathname,route);
   assert.match(await article.locator('h1').innerText(),/시간을 가르치다/);
   await article.locator('.cover img').evaluate(el=>el.decode());
   assert.ok(await article.locator('.cover img').evaluate(el=>el.naturalWidth>=1200&&el.naturalHeight>=800),'Cover resolution');
   await article.locator('#hour').selectOption('9');
   await article.locator('#minute').selectOption('30');
   await article.locator('#repeat').selectOption('1-5');
   assert.equal(await article.locator('#expr').innerText(),'30 9 * * 1-5');
   assert.equal(await article.locator('#week .active').count(),5);
   for(const mode of ['light','dark','system']){
    await home.evaluate(m=>window.SrebornTheme.save(m),mode);
    const expected=mode==='system'?'light':mode;
    await article.waitForFunction(m=>document.documentElement.dataset.theme===m,expected);
    await article.reload();
    assert.equal(await article.locator('html').getAttribute('data-theme'),expected);
    const dimensions=await article.evaluate(()=>({scroll:document.documentElement.scrollWidth,width:innerWidth}));
    assert.ok(dimensions.scroll<=dimensions.width+1,'Horizontal overflow at '+width);
    const contrast=await article.evaluate(()=>{
     const rgb=s=>s.match(/[\d.]+/g).slice(0,3).map(x=>{const n=Number(x)/255;return n<=.04045?n/12.92:((n+.055)/1.055)**2.4});
     const lum=s=>rgb(s).reduce((v,x,i)=>v+x*[.2126,.7152,.0722][i],0);
     return [...document.querySelectorAll('p,h1,h2,dt,dd,li,a,figcaption,aside')].map(el=>{
      let bg=el;while(bg&&getComputedStyle(bg).backgroundColor==='rgba(0, 0, 0, 0)')bg=bg.parentElement;
      const a=lum(getComputedStyle(el).color),b=lum(getComputedStyle(bg||document.body).backgroundColor);
      return (Math.max(a,b)+.05)/(Math.min(a,b)+.05);
     });
    });
    assert.ok(contrast.every(x=>x>=4.5),'Text contrast at '+width+' '+mode);
   }
   await article.emulateMedia({colorScheme:'dark'});
   await article.waitForFunction(()=>document.documentElement.dataset.theme==='dark');
   await article.locator('header a[href="/"]').click();
   assert.equal(new URL(article.url()).pathname,'/');
  } finally {await ctx.close();}
 }
 console.log('MDAI browser QA passed');
} finally {await browser.close();}
