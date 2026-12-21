// Run from the repo root. Local assets only. No outgoing requests.
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME_BIN,headless:true,
  args:['--disable-background-networking','--host-resolver-rules=MAP * ~NOTFOUND']});
 try{
  for(const width of [1280,390]){
   const page=await browser.newPage({viewport:{width,height:970},serviceWorkers:'block',reducedMotion:'reduce'});
   page.setDefaultTimeout(6500);
   const origin='https://join.test',errors=[];
   page.on('pageerror',e=>errors.push(e.message));
   await page.route('**/*',route=>{
    const url=new URL(route.request().url());
    if(url.origin!==origin)return route.abort();
    const name=path.resolve('.'+url.pathname);
    if(!name.startsWith(process.cwd()+path.sep)||!fs.existsSync(name)||!fs.statSync(name).isFile())return route.abort();
    return route.fulfill({path:name});
   });
   await page.goto(origin+'/Sapphire/index.html#directory/nova/places');
   const entry=page.locator('#results .inspect[data-id="scene-61"]');
   await entry.locator('canvas').waitFor();
   const size=await entry.locator('canvas').boundingBox();
   assert.ok(Math.abs(size.width/size.height-2)<.02);
   assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),true);
   await entry.scrollIntoViewIfNeeded();
   if(process.argv[2])await page.screenshot({path:path.join(process.argv[2],'gallery-'+width+'.png')});
   await entry.click();
   const file=page.locator('#files a[download="scene-61-sapphire.png"]');
   await file.waitFor();
   assert.equal(await page.locator('#art-name').textContent(),'Christmas Flight');
   assert.deepEqual(await page.locator('#rendition').evaluate(c=>[c.width,c.height]),[1774,887]);
   assert.ok(await page.evaluate(()=>{
    const c=document.getElementById('rendition'),original=document.createElement('canvas');
    original.width=c.width;original.height=c.height;
    const ctx=original.getContext('2d',{willReadFrequently:true});
    ctx.drawImage(document.getElementById('full'),0,0,c.width,c.height);
    const pixels=ctx.getImageData(0,0,c.width,c.height).data;
    const painted=c.getContext('2d').getImageData(0,0,c.width,c.height).data;
    return pixels.every((x,i)=>x===painted[i]);
   }));
   const [download]=await Promise.all([page.waitForEvent('download'),file.click()]);
   assert.equal(download.suggestedFilename(),'scene-61-sapphire.png');
   assert.equal(await download.failure(),null);
   await page.locator('#close').click();
   for(const lang of ['fr','es','pt','vi','ko','de','en']){
    await page.selectOption('#language',lang);
    assert.ok((await entry.locator('strong').textContent()).length>3);
   }
   await page.locator('#search').fill('christmas sleigh');
   await entry.waitFor();
   assert.deepEqual(errors,[]);
   await page.close();
   console.log('Gallery, palette, all seven labels, search and PNG verified at',width);
  }
 }finally{await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
