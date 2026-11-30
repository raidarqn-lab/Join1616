(() => {
 'use strict';
 window.createCowboyAnimation=function(stage){
  const actors=['a','b'].map((name,index)=>{
   const host=document.createElement('div');host.className='cowboy cowboy-'+name;host.setAttribute('aria-hidden','true');
   const canvas=document.createElement('canvas');canvas.width=256;canvas.height=512;host.append(canvas);stage.append(host);
   return {host,ctx:canvas.getContext('2d'),images:[],delay:index?1250:850,last:-1};
  });
  let loaded=false,raf=0,started=0;
  const load=src=>new Promise((resolve,reject)=>{const im=new Image();im.onload=()=>resolve(im);im.onerror=reject;im.src=src;});
  function draw(actor,frame){
   if(actor.last===frame)return;actor.last=frame;
   const local=frame%32;actor.ctx.clearRect(0,0,256,512);
   actor.ctx.drawImage(actor.images[Math.floor(frame/32)],local%8*256,Math.floor(local/8)*512,256,512,0,0,256,512);
  }
  function paint(ms){
   if(!loaded)return;
   for(const actor of actors){
    const t=ms-actor.delay;
    if(t<0){draw(actor,0);actor.host.dataset.phase='waiting';}
    else if(t<2200){draw(actor,Math.floor(t/1100*48)%48);actor.host.dataset.phase='walking';}
    else if(t<2500){draw(actor,48+Math.min(15,Math.floor((t-2200)/300*16)));actor.host.dataset.phase='stopping';}
    else if(t<2800){draw(actor,64);actor.host.dataset.phase='standing';}
    else if(t<4600){draw(actor,64+Math.min(95,Math.floor((t-2800)/1800*96)));actor.host.dataset.phase='hat-tip';}
    else{draw(actor,159);actor.host.dataset.phase='finished';}
   }
  }
  function tick(now){paint(now-started);if(now-started<5900)raf=requestAnimationFrame(tick);}
  function finish(){cancelAnimationFrame(raf);paint(6000);}
  const ready=Promise.all(actors.map(async(actor,i)=>{
   actor.images=await Promise.all(Array.from({length:5},(_,page)=>load('season5/assets/cowboy-'+(i?'b':'a')+'-motion-'+page+'.webp')));
  })).then(()=>{loaded=true;actors.forEach(a=>a.host.classList.add('ready'));finish();}).catch(()=>actors.forEach(a=>a.host.hidden=true));
  return {ready,play(){if(!loaded)return;cancelAnimationFrame(raf);started=performance.now();paint(0);raf=requestAnimationFrame(tick);},finish,destroy(){cancelAnimationFrame(raf);}};
 };
})();
