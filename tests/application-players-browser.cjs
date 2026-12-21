// Offline fixture for the Season 5 page, including receipt-code editing.
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const rows=[{name:'Sunrise',server:'1592',alliance:'West'},{name:'Sunset Rider',server:'1592',alliance:'DUST'}];
const code='S5-1592-0001-12345';
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME_BIN,args:['--disable-background-networking','--host-resolver-rules=MAP * ~NOTFOUND']});
 try{
  for(const [width,lang] of [[1366,'en'],[390,'en'],[320,'fr'],[390,'ar']]){
   const mobile=width<600,height=mobile?740:880;
   const p=await browser.newPage({viewport:{width,height},hasTouch:mobile,isMobile:mobile,serviceWorkers:'block',reducedMotion:mobile?'reduce':'no-preference'});
   p.setDefaultTimeout(5000);
   const errors=[],requests=[],shots=process.env.FORM_SHOTS;
   let application,release;
   const origin='https://join.test',start=origin+'/application.html?lang='+lang;
   p.on('pageerror',e=>errors.push(e.message));
   await p.addInitScript(()=>window.turnstile={render:(_,x)=>{setTimeout(()=>x.callback('offline'),5);return 'fixture'},remove(){}});
   await p.route('**/*',async r=>{
    const req=r.request(),u=new URL(req.url());
    if(u.origin===origin){
     const file=path.resolve('.'+u.pathname);
     if(file.startsWith(process.cwd()+path.sep)&&fs.existsSync(file)&&fs.statSync(file).isFile())return r.fulfill({path:file});
    }
    if(req.method()!=='POST'||!u.pathname.endsWith('/functions/v1/intake-public'))return r.abort();
    const body=req.postDataJSON();requests.push(body);
    if(body.requestType==='player.search'){
     if(body.term==='delay')await new Promise(resolve=>release=resolve);
     if(body.term==='fail')return r.fulfill({status:503,json:{ok:false}});
     return r.fulfill({json:{ok:true,players:body.term==='none'?[]:rows}});
    }
    if(body.requestType==='application.lookup')return r.fulfill({json:{ok:true,application,editRevision:0,applicationStatus:{applicationStatus:'Pending'}}});
    application={...body,applicationSeason:5,confirmationCode:code};
    return r.fulfill({json:{ok:true,confirmationCode:code,editRevision:body.requestType==='application'?0:1}});
   });
   const control=k=>p.locator('[data-value="'+k+'"]'),act=k=>p.locator('[data-action="'+k+'"]');
   const name=i=>p.locator('[data-member="'+i+'"][data-member-field=name]');
   const click=el=>mobile?el.tap():el.click();
   const next=()=>click(act('next'));
   const options=p.locator('.ww-found:visible button');
   const screenshot=async label=>{
    assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
    if(shots)await p.screenshot({path:path.join(shots,lang+'-'+width+'-'+label+'.png')});
   };
   try{
    await p.goto(start);await p.locator('[data-acknowledgement]').check();await click(act('start'));
    await control('server').fill('1592');await control('username').fill('delay');
    assert.equal(requests.length,0);
    await control('username').press('Enter');
    await p.waitForRequest(r=>r.method()==='POST',{timeout:1200}).catch(()=>assert(release));
    await control('username').fill('Sun');await control('username').press('Enter');
    await options.first().waitFor();release();
    assert.equal(await options.count(),2);
    assert(await options.first().evaluate(el=>el===document.activeElement&&el.getBoundingClientRect().bottom<=innerHeight));
    await screenshot('search');
    if(mobile)await click(options.nth(1));else{await p.keyboard.press('ArrowDown');await p.keyboard.press('Enter')}
    assert.equal(await control('username').inputValue(),'Sunset Rider');
    assert.equal(await control('alliance').inputValue(),'DUST');
    await control('discordHandle').fill('@rider');await next();
    await control('hero').fill('110000000');await control('profession').fill('100');await control('kills').fill('8M');await next();
    await click(p.locator('[data-value=withGroup][value=yes]'));await control('expected').fill('5');
    await click(act('add-member'));await name(0).fill('Sun');await click(p.locator('[data-search-name]'));
    await click(options.first());await click(act('add-member'));
    for(const term of ['none','fail']){
     await name(1).fill(term);await name(1).press('Enter');
     await p.locator('dialog').waitFor({state:'hidden'});
     await p.waitForFunction(()=>!document.querySelectorAll('[data-search-name]')[1].disabled);
     assert.equal(await name(1).inputValue(),term);
     assert.equal(await options.count(),0);
    }
    await name(1).fill('Indigo');await screenshot('group');
    await p.reload();assert.equal(await name(0).inputValue(),'Sunrise');assert.equal(await name(1).inputValue(),'Indigo');
    await next();await next();
    assert.equal(await p.locator('[data-review-value=discordHandle]').innerText(),'@rider');
    await click(p.locator('[data-review-key=members] summary'));await click(act('add-member'));
    await click(p.locator('[data-remove-member="2"]'));assert.equal(await p.locator('[data-member-field=name]').count(),2);
    await next();await p.locator('.ww-receipt-code').waitFor();
    assert.equal(application.expectedAdditionalPlayers,'5');
    assert.deepEqual(application.groupMembers,[rows[0],{name:'Indigo',server:'',alliance:''}]);
    assert.equal(requests.filter(r=>r.requestType==='application').length,1);
    assert.equal(await p.evaluate(()=>localStorage.getItem('server1616-transfer-application-S5-v1')),null);
    await p.goto(start+'&mode=lookup');await p.locator('[data-code]').fill(code);await p.locator('[data-code]').press('Enter');
    await click(act('edit'));
    if(await p.locator('[data-acknowledgement]').count()){await p.locator('[data-acknowledgement]').check();await click(act('start'))}
    assert.equal(await control('discordHandle').inputValue(),'@rider');
    await control('discordHandle').fill('');await click(p.locator('[data-step="4"]'));
    await click(p.locator('[data-review-key=members] summary'));await click(p.locator('[data-remove-member="1"]'));
    await next();await p.locator('.ww-receipt-code').waitFor();
    assert.equal(application.requestType,'application.update');assert.equal(application.discordHandle,'');
    assert.deepEqual(application.groupMembers,[rows[0]]);assert.deepEqual(errors,[]);
    console.log(width,lang,'search, stale reply, manual fallback, draft, group, receipt and edit passed');
   }catch(e){console.error(errors,requests.map(r=>r.requestType),(await p.locator('body').innerText()).slice(-400));throw e}
   finally{await p.close()}
  }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
