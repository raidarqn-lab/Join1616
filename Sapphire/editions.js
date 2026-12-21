'use strict';
// Theme the existing S5 illustration layers without altering the shared source files.
const sapphire = (() => {
  // Gradient maps use the same brand colours for the paintings and the game
  // engravings. Apply them to the source, never to a previous colour edition.
  const pigments={
    novaInk:['#0B1423','#082B50','#168CF0','#27DDE8','#86F0D0','#F4F8FC'],
    electric:['#030E22','#082B50','#094EA7','#168CF0','#60DAFF','#F4F8FC'],
    mint:    ['#031526','#082B50','#076777','#0FB7AF','#86F0D0','#F4F8FC'],
    lime:    ['#071824','#103946','#287060','#78AE37','#B5DD4A','#FBFFE9'],
    ice:     ['#0B1423','#223B5C','#536E94','#97B9D9','#D5ECFD','#F4F8FC']
  };
  function tint(data,tone){
    const stops=pigments[tone].map(hex=>hex.slice(1).match(/../g).map(s=>parseInt(s,16)));
    const table=new Uint8ClampedArray(256*3);
    for(let i=0;i<256;i++){
      const pos=tone==='novaInk'?(i<65?i/65:i<139?1+(i-65)/74:i<187?2+(i-139)/48:i<210?3+(i-187)/23:4+Math.min(1,(i-210)/36)):i/51;
      const a=Math.min(4,Math.floor(pos)), f=pos-a;
      for(let k=0;k<3;k++)table[i*3+k]=stops[a][k]*(1-f)+stops[a+1][k]*f;
    }
    for(let i=0;i<data.length;i+=4){
      if(!data[i+3])continue;
      const r=data[i],g=data[i+1],b=data[i+2],light=r*.29+g*.56+b*.15;
      if(tone==='novaInk'){
        // Keep paper pale, turn coral into sapphire, and reserve lime for
        // saturated gold details. Preserve contrast within each brushstroke.
        const coral=Math.max(0,r-g-0.55*Math.max(0,g-b));
        const paper=Math.max(0,Math.min(1,(light-195)/30));
        const j=3*Math.max(0,Math.min(255,Math.round(light-.47*coral+15*paper)));
        const gold=Math.max(0,Math.min(1,(g-b-78)/75,(r-b-96)/80));
        const amount=gold*Math.max(0,1-Math.abs(light-182)/58);
        data[i]=table[j]+(181-table[j])*amount;
        data[i+1]=table[j+1]+(221-table[j+1])*amount;
        data[i+2]=table[j+2]+(74-table[j+2])*amount;
      }else{
        const j=3*Math.round(light);
        data[i]=table[j];data[i+1]=table[j+1];data[i+2]=table[j+2];
      }
    }
  }
  function renderImage(canvas,img,tone,width=img.naturalWidth,height=img.naturalHeight){
    canvas.width=width; canvas.height=height;
    const ctx=canvas.getContext('2d',{willReadFrequently:true});
    ctx.drawImage(img,0,0,width,height);
    // Christmas Flight was painted in Sapphire ink. Keep that palette intact
    // in the gallery, inspector, individual PNG and fleet pack.
    if(tone==='novaInk'&&/^(small-)?scene-61[.]webp$/.test(img.src.split('/').pop()))return;
    if(Object.hasOwn(pigments,tone)){
      const pixels=ctx.getImageData(0,0,width,height);
      tint(pixels.data,tone);
      ctx.putImageData(pixels,0,0);
    }
  }
  // Prepare a normal download link before the click so browsers can save it
  // directly from the user gesture. Each viewer holds at most one PNG URL.
  function pngExport(){
    let url;
    function clear(){
      if(url)URL.revokeObjectURL(url);
      url=null;
    }
    async function prepare(canvas,filename,active){
      const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'));
      if(!blob)throw Error('PNG export failed');
      if(!active())return null;
      clear();
      const a=document.createElement('a');
      a.href=url=URL.createObjectURL(blob);
      a.download=filename;
      return a;
    }
    return {prepare,clear};
  }
  const colors = {
    dark: [
      [[2,12,38],[6,33,76],[7,77,157],[17,137,255],[47,223,255],[211,255,255]],
      [[2,14,39],[8,36,82],[13,75,151],[7,146,212],[74,240,244],[213,252,255]],
      [[4,17,42],[11,43,81],[48,86,130],[98,156,210],[176,221,252],[249,255,255]]
    ],
    light: [
      [[2,11,35],[4,28,77],[21,69,144],[12,114,221],[22,179,248],[172,245,255]],
      [[3,15,40],[5,31,69],[6,73,133],[8,137,184],[23,213,226],[196,250,255]],
      [[1,14,40],[22,57,98],[64,100,148],[131,177,221],[199,226,255],[249,254,255]]
    ]
  };
  const cache = new Map();
  function load(src) {
    if (!cache.has(src)) {
      const img=new Image();
      img.src='../S5bg/'+src;
      cache.set(src,img.decode().then(()=>img));
      if (cache.size>10) cache.delete(cache.keys().next().value);
    }
    return cache.get(src);
  }
  function file(item,pose,mode) {
    return item.id+(item.images.length>1 ? '-'+(pose?'body':'portrait'):'')+'-'+mode+'.png';
  }
  async function draw(item, pose, mode, limit=1600) {
    const {src,cell=[0,0,1,1]}=item.images[pose];
    const image=await load(src);
    const [column,row,columns,rows]=cell;
    const w=image.naturalWidth/columns, h=image.naturalHeight/rows;
    const scale=Math.min(1,limit/Math.max(w,h));
    const canvas=document.createElement('canvas');
    const W=canvas.width=Math.round(w*scale), H=canvas.height=Math.round(h*scale);
    const ctx=canvas.getContext('2d');
    ctx.imageSmoothingQuality='high';
    ctx.drawImage(image,column*w,row*h,w,h,0,0,W,H);
    const pixels=ctx.getImageData(0,0,W,H), p=pixels.data;
    if(Object.hasOwn(pigments,mode)){
      tint(p,mode);
      ctx.putImageData(pixels,0,0);
      return canvas;
    }
    // Copper, engraved ink and neutral paper each need a different tonal ramp.
    // Keep the ink on duration labels and tiny progression text dark against ice.
    const ramps=colors[mode], dark=mode==='dark';
    const graphic=item.group==='trees'||item.group==='templates';
    for (let y=0,i=0;y<H;y++) {
      const depth=y/H;
      for (let x=0;x<W;x++,i+=4) {
        if (p[i+3]<3) continue;
        const r=p[i],g=p[i+1],b=p[i+2], warmth=r-b;
        const key=warmth>42 && r>g+12 ? 0 : (g>r+11 || b>r+14) ? 1 : 2;
        const ramp=ramps[key];
        const light=(r*0.29+g*0.59+b*0.12)/255;
        const side=x/W;
        const hue=0.55*side+0.45*(1-depth);
        const level=Math.min(4.999,Math.max(0,light*5 + (key===0 ? 0.43*(hue-0.55) : 0)));
        const low=level|0, f=level-low;
        const lime=key===0 && !graphic ? Math.max(0,Math.min(1,(hue-0.72)*6))*Math.max(0,1-Math.abs(light-0.78)*2.2) : 0;
        for(let k=0;k<3;k++){
          const channel=ramp[low][k]*(1-f)+ramp[low+1][k]*f;
          p[i+k]=channel*(1-lime)+(k===0?172:k===1?248:50)*lime;
        }
      }
    }
    ctx.putImageData(pixels,0,0);
    // A narrow rim separates each cutout from its background, including fine lettering.
    if (item.group!=='templates') {
      const rim=document.createElement('canvas');
      rim.width=W; rim.height=H;
      const edge=rim.getContext('2d');
      const radius=Math.max(1,Math.min(W,H)*(graphic?0.0009:0.0024));
      for(const [dx,dy] of [[1,0],[-1,0],[0,-1],[0,1]]) edge.drawImage(canvas,dx*radius,dy*radius);
      edge.globalCompositeOperation='source-in';
      const glow=edge.createLinearGradient(0,H,W,0);
      glow.addColorStop(0,dark?'#147ad6':'#062248');
      glow.addColorStop(.54,dark?'#44efff':'#0a5184');
      glow.addColorStop(1,dark?'#c1fc5a':'#05575a');
      edge.fillStyle=glow;
      edge.fillRect(0,0,W,H);
      ctx.globalCompositeOperation='destination-over';
      ctx.drawImage(rim,0,0);
      ctx.globalCompositeOperation='source-over';
    }
    return canvas;
  }
  return {draw,file,tones:Object.keys(pigments).filter(k=>k!=='novaInk'),renderImage,pngExport};
})();
