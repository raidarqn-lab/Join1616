// The fixtures serve only files from this checkout. External requests are blocked.
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME_BIN,headless:true,args:['--disable-background-networking','--host-resolver-rules=MAP * ~NOTFOUND']});
 try{
  for(const width of [390,1366]){
   const page=await browser.newPage({viewport:{width,height:900},serviceWorkers:'block'});
   const errors=[],requests=[],origin='https://join.test';
   page.setDefaultTimeout(4500);
   page.on('pageerror',e=>errors.push(e.message));
   await page.route('**/*',route=>{
    const url=new URL(route.request().url());
    if(url.origin!==origin)return route.abort();
    requests.push(url.pathname);
    if(route.request().resourceType()==='image')return route.fulfill({contentType:'image/svg+xml',body:'<svg xmlns="http://www.w3.org/2000/svg" width="120" height="60"/>'});
    const file=path.resolve('.'+url.pathname);
    if(!file.startsWith(process.cwd()+path.sep)||!fs.existsSync(file)||!fs.statSync(file).isFile())return route.abort();
    return route.fulfill({path:file});
   });
   await page.goto(origin+'/index.html');
   const landingLinks = () => page.locator('a[href]').evaluateAll(links => links.map(a => a.getAttribute('href')));
   assert.deepEqual(await landingLinks(), ['application.html?lang=en', 'application.html?mode=lookup&lang=en']);
   assert.equal(await page.locator('footer, .project-credit, .jg, .jg-feature').count(), 0);
   assert.deepEqual(requests.filter(p => /^\/(S5|S5bg|guides|feedback)\//i.test(p)), []);
   const scenes=()=>requests.filter(p=>p.includes('/panoramas/'));
   assert.equal(scenes().length,1);
   await page.locator('button[data-lang=en]').click();
   await page.locator('.fc-play').click();
   assert.equal(scenes().length,2);
   await page.locator('.fc-next').click();await page.locator('.fc-next').click();
   await page.waitForFunction(()=>document.querySelector('.fc-shot.active .fc-hat-frame')?.naturalWidth>0);
   assert.equal(scenes().length,4);
   await page.locator('.fc-skip').click();
   await page.waitForFunction(()=>document.querySelector('.fc-shot.active img').naturalWidth>0);
   assert.equal(scenes().length,5);
   await page.locator('button[data-lang=fr]').press('Enter');
   assert.deepEqual(await landingLinks(), ['application.html?lang=fr', 'application.html?mode=lookup&lang=fr']);
   await page.locator('button[data-lang=en]').click();
   await page.locator('.fc-play').click();
   assert.equal(await page.locator('.fc-count').innerText(),'01 / 08');
   await page.locator('.fc-apply').click();
   await page.locator('.ww-header').waitFor();
   for(const name of ['application-core','acknowledgement','receipt','ui-copy'])assert.equal(requests.filter(p=>p.endsWith('/'+name+'.mjs')).length,1);
   await page.goto(origin+'/S5/code-boss-lineups.html?theme=dark&lang=en&view=39');
   const posters=()=>requests.filter(p=>/^\/S5\/boss-(formations|guide|87|39|64)-/.test(p));
   assert.deepEqual(posters(),['/S5/boss-39-dark.webp']);
   await page.locator('[data-view="39"]').click();
   assert.equal(posters().length,1);
   await page.selectOption('#language','fr');
   await page.locator('.team').first().waitFor();
   await page.locator('[data-mode=light]').click();
   assert.equal(posters().length,1);
   await page.goto(origin+'/S5/index.html#/guides');
   await page.locator('#guide-page').waitFor();
   assert.equal(await page.locator('#view article').count(),0);
   await page.locator('[data-route=mail]').click();
   await page.locator('#view article').waitFor({state:'attached'});
   assert.deepEqual(errors,[]);
   console.log(width,'intro, skip, replay, application, localized guides, inbox passed');
   await page.close();
  }
 }finally{await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1});
