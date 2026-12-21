// Exercise the real public pages with only local responses.
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs'), path=require('node:path');
const root=path.resolve(__dirname,'..');
let origin;
// Chrome downloads can bypass route interception. Serve only the poster
// files on a loopback port and keep all other responses in the route below.
const server=require('node:http').createServer((req,res)=>{
  console.log('local server',req.url);
  if(!/^\/S5\/coffee-factories\/posters\/Coffee-Factories-[a-zA-Z-]+\.png$/.test(req.url)){
    res.writeHead(404).end();return;
  }
  const file=path.join(root,req.url);
  if(!fs.existsSync(file)){res.writeHead(404).end();return}
  res.writeHead(200,{'Content-Type':'image/png'});
  fs.createReadStream(file).pipe(res);
});
const guide='/S5/coffee-factories/';
const assets=path.resolve(process.env.S5_ASSET_ROOT||path.join(root,'S5bg/assets'));
async function check(browser,width){
  const phone=width<500,errors=[];
  const ctx=await browser.newContext({viewport:{width,height:phone?850:960},isMobile:phone,hasTouch:phone,
    acceptDownloads:true,locale:'en-US',serviceWorkers:'block',colorScheme:'light',reducedMotion:'reduce'});
  await ctx.routeWebSocket('**/*',s=>{errors.push('socket');s.close()});
  await ctx.route('**/*',route=>{
    const url=new URL(route.request().url()),asset=url.pathname.startsWith('/S5bg/assets/');
    const base=asset?assets:root;
    const file=path.resolve(base,asset?path.basename(url.pathname):'.'+url.pathname+(url.pathname.endsWith('/')?'index.html':''));
    if(url.origin===origin&&url.pathname.startsWith(guide+'posters/'))return route.continue();
    if(url.origin!==origin||!file.startsWith(base+path.sep)||!fs.existsSync(file)){
      errors.push(url.pathname);
      return route.abort();
    }
    return route.fulfill({path:file});
  });
  const p=await ctx.newPage();
  p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(5000);
  const find=s=>p.locator(s);
  const go=part=>p.goto(origin+part);
  const open=s=>phone?find(s).tap():find(s).press('Enter');
  const snap=async name=>{
    if(process.env.GUIDE_SHOTS){
      await p.evaluate(()=>document.fonts.ready);
      await p.screenshot({path:path.join(process.env.GUIDE_SHOTS,name+'-'+width+'.png'),fullPage:true});
    }
  };
  await go('/S5/?lang=en&theme=light#/guides');
  const entry='.guide-links .factory-link';
  await find(entry).waitFor();
  await snap('academy');
  await open(entry);
  await find('#language').waitFor();
  assert.equal(new URL(p.url()).pathname,guide);
  await p.evaluate(()=>Promise.all([...document.images].map(img=>img.decode())));
  const langs=await find('#language option').evaluateAll(opts=>opts.map(o=>o.value));
  assert.equal(langs.length,17);
  for(const lang of langs){
    await find('#language').selectOption(lang);
    const state=await p.evaluate(async()=>{
      await document.fonts.ready;
      const html=document.documentElement;
      return [html.lang,html.dir,html.scrollWidth<=innerWidth+1,
        document.querySelectorAll('td[aria-label]').length,document.querySelectorAll('td').length];
    });
    assert.deepEqual(state,[lang,lang==='ar'?'rtl':'ltr',true,14,51],lang+' '+width);
    assert.equal(await find('#png').getAttribute('href'),'./posters/Coffee-Factories-'+lang+'.png');
    if(['en','ar','de'].includes(lang))await snap('guide-'+lang);
  }
  await find('#language').selectOption('de');
  await p.reload();
  assert.equal(await find('#language').inputValue(),'de');
  const [png]=await Promise.all([p.waitForEvent('download'),open('#png')]);
  assert.equal(png.suggestedFilename(),'Coffee-Factories-de.png');
  assert.ok(fs.readFileSync(await png.path()).equals(fs.readFileSync(path.join(root,guide,'posters',png.suggestedFilename()))));
  assert.equal(await find('#pdf').getAttribute('href'),'./Coffee-Factories-17-languages.pdf');
  await p.evaluate(()=>window.print=()=>window.printed=true);
  await open('#print');assert.equal(await p.evaluate(()=>window.printed),true);
  await p.emulateMedia({media:'print'});assert.equal(await find('#tools').isVisible(),false);
  await p.emulateMedia({media:'screen'});
  await open('#back');await find(entry).waitFor();
  assert.equal(await find('#lang').inputValue(),'de');
  await open('#theme');
  await open('.library summary');
  const menu='.library .factory-link';
  assert.match(await find(menu).getAttribute('href'),/lang=de&theme=dark/);
  await open(menu);await find('#language').waitFor();await open('#back');
  assert.equal(await find('html').getAttribute('data-theme'),'dark');
  for(const route of ['#/tips/coffee-recipes','#coffee-menu']){
    await go('/S5/?lang=en&theme=light'+route);
    const link=(route.startsWith('#/')?'#factory-tip':'#view')+' .factory-link';
    await find(link).waitFor();
    await open('#theme');
    assert.match(await find(link).getAttribute('href'),/lang=en&theme=dark/);
    await open(link);await find('#language').waitFor();
  }
  await go('/guides/?lang=ja');
  const card='[data-guide="season-5-coffee-factories"]';
  await find('#search').fill('Kaffeefabriken');
  await find('#topic').selectOption('buildings');
  await find(card).waitFor();
  assert.equal(await find('[data-guide]:visible').count(),1);
  assert.equal(await find(card+' a[href$="?lang=ja"]').count(),3);
  await open(card+' .button');await find('#language').waitFor();
  assert.equal(await find('#language').inputValue(),'ja');
  assert.deepEqual([...new Set(errors)],[]);
  console.log('Academy, tips, letters, search, all 17 languages, print and download passed at',width);
  await ctx.close();
}
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROME_BIN,
    args:['--disable-background-networking','--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1']});
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  origin='http://127.0.0.1:'+server.address().port;
  try{for(const width of [1280,390,320])await check(browser,width)}finally{await browser.close();server.close()}
})().catch(error=>{console.error(error);process.exitCode=1});
