(() => {
 'use strict';
 window.createRaidAnimation = function(host) {
  const canvas=document.createElement('canvas');
  canvas.width=232;canvas.height=512;canvas.setAttribute('aria-hidden','true');
  host.classList.add('sequence');host.append(canvas);
  const ctx=canvas.getContext('2d',{alpha:true});
  let walk,stop,hat,raf=0,started=0,loaded=false,lastFrame='';
  const load=src=>new Promise((resolve,reject)=>{const image=new Image();image.onload=()=>resolve(image);image.onerror=reject;image.src=src;});
  function frame(sequence,index,name){
   const key=name+index;if(key===lastFrame)return;lastFrame=key;
   const local=index%32,image=sequence[Math.floor(index/32)];
   ctx.clearRect(0,0,232,512);
   ctx.drawImage(image,(local%8)*232,Math.floor(local/8)*512,232,512,0,0,232,512);
  }
  function paint(ms){
   if(!loaded)return;
   if(ms<280){frame(walk,0,'walk');host.dataset.phase='ready';return;}
   if(ms<2280){frame(walk,Math.floor((ms-280)/1000*64)%64,'walk');host.dataset.phase='walking';return;}
   if(ms<2580){frame(stop,Math.min(17,Math.floor((ms-2280)/300*18)),'stop');host.dataset.phase='stopping';return;}
   if(ms<2780){frame(hat,0,'hat');host.dataset.phase='standing';return;}
   if(ms>=4680){frame(hat,95,'hat');host.dataset.phase='finished';return;}
   const i=Math.min(95,Math.floor((ms-2780)/1900*96));
   frame(hat,i,'hat');host.dataset.phase='hat-tip';host.dataset.hatPose=String(Math.floor(i/12));
  }
  function tick(now){paint(now-started);if(now-started<4700)raf=requestAnimationFrame(tick);}
  function finish(){cancelAnimationFrame(raf);raf=0;paint(4700);}
  const ready=Promise.all(['walk-0','walk-1','stop-0','hat-0','hat-1','hat-2'].map(name=>load('season5/assets/raid-smooth-'+name+'.webp'))).then(images=>{walk=images.slice(0,2);stop=images.slice(2,3);hat=images.slice(3);loaded=true;host.classList.add('sequence-ready');finish();}).catch(()=>{host.dataset.phase='unavailable';});
  return {ready,play(){if(!loaded)return;cancelAnimationFrame(raf);started=performance.now();paint(0);raf=requestAnimationFrame(tick);},finish,destroy(){cancelAnimationFrame(raf);}};
 };
})();
