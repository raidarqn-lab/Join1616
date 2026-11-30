(() => {
 'use strict';
 const audio=document.querySelector('#saloon-music');
 const button=document.querySelector('.music-toggle');
 if(!audio||!button)return;
 let wanted=true,blocked=false,pending=false;
 try{wanted=localStorage.getItem('raid-music-muted')!=='true';}catch{}
 audio.volume=.38;
 function update(){
  const playing=!audio.paused&&!audio.muted;
  button.textContent=playing?'♫ Mute music':'♫ Play music';
  button.setAttribute('aria-label',playing?'Mute background humming':'Play background humming');
  button.setAttribute('aria-pressed',String(playing));
  button.dataset.state=playing?'playing':'paused';
 }
 async function play(){
  if(!wanted||pending)return;
  pending=true;
  try{await audio.play();blocked=false;if(!wanted)audio.pause();}
  catch{blocked=true;}
  finally{pending=false;update();}
 }
 button.addEventListener('click',()=>{
  wanted=audio.paused;
  try{localStorage.setItem('raid-music-muted',String(!wanted));}catch{}
  if(wanted)play();else{blocked=false;audio.pause();update();}
 });
 function unlock(event){
  if(event.target.closest?.('.music-toggle'))return;
  if(blocked&&wanted)play();
 }
 document.addEventListener('click',unlock);
 document.addEventListener('keydown',unlock);
 audio.addEventListener('playing',update);
 audio.addEventListener('pause',update);
 audio.addEventListener('error',()=>{button.textContent='♫ Retry music';blocked=true;});
 window.addEventListener('pagehide',()=>audio.pause());
 window.addEventListener('pageshow',()=>{if(wanted)play();});
 if(wanted)play();else{audio.autoplay=false;audio.pause();update();}
})();
