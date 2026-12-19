'use strict';
// One set of scene layers powers the web editor, portable edition and full export.
const eventDesign = (()=>{
  const sheets = {
    'wanted-crew':['butcher','frank','dog','kaiju'],
    'season-legends':['ice','worm','shogun','jaguar'],
    'arcade-crew':['gates','troops','helicopter','airship'],
    'field-crew':['trophy','pilot','spy','fish']
  };
  const pieces = new Set(catalogue.map(x=>x.id));
  const formats={banner:[1480,576],post:[1024,1024],badge:[768,768]};
  const cache=new Map();
  function image(path) {
    if(!cache.has(path)){
      const el=new Image();
      el.src=asset(path);
      cache.set(path,el.decode().then(()=>el).catch(error=>{cache.delete(path);throw error}));
      if(cache.size>36)cache.delete(cache.keys().next().value);
    }
    return cache.get(path);
  }
  async function layer(id) {
    const pack=layerPacks['pieces/'+id+'.webp'];
    if(pack)await openMediaPack(pack);
    for(const [sheet,names] of Object.entries(sheets)){
      const slot=names.indexOf(id);
      if(slot<0)continue;
      const atlas=await image('art/'+sheet+'.webp');
      const w=atlas.width/2,h=atlas.height/2;
      return [atlas,(slot%2)*w,Math.floor(slot/2)*h,w,h];
    }
    const pic=await image((pieces.has(id)?'pieces/':'art/')+id+'.webp');
    return [pic,0,0,pic.width,pic.height];
  }
  const keyFor = item => {
    if(['Deals','Festivals'].includes(item.group))return 'jackpot';
    if(item.group==='PvE'||item.tags.includes('PvE')||item.group==='S1')return 'outbreak';
    if(item.group==='PvP'||item.tags.includes('PvP'))return 'frontline';
    return item.group==='S5'||item.group==='Alliance'?'frontline':'jackpot';
  };
  async function render(item,format,mode,title=item.name,finish='auto'){
    const light=mode==='light', badge=format==='badge', post=format==='post';
    const [width,height]=formats[format];
    const base=keyFor(item);
    const sky=post?({frontline:'outbreak',outbreak:'jackpot',jackpot:'frontline'})[base]:base;
    const [primary,second,third,logo,bg]=await Promise.all([
      ...item.art.map(layer), layer(light?'nova-blue':'nova-transparent'),
      badge?null:image('art/'+sky+(light?'-light':'')+'.webp'),
      document.fonts.load('100px Anton',title),document.fonts.load('italic 800 48px Tomorrow',title),
      document.fonts.load('800 60px "Noto Sans"',title)
    ]);
    const canvas=document.createElement('canvas');
    canvas.width=width;canvas.height=height;
    const ctx=canvas.getContext('2d');
    ctx.imageSmoothingQuality='high';
    const ink=light?'#062959':'#f6fcff', panel=light?'#f3fcff':'#03142e';
    const lime=light?'#287719':'#c5ff51',cyan=light?'#0070ed':'#23deff';
    function gradient(x,y,x2,y2,...stops){
      const g=ctx.createLinearGradient(x,y,x2,y2);
      stops.forEach((colour,i)=>g.addColorStop(i/(stops.length-1),colour));
      return g;
    }
    function poly(coords,fill,edge,line=1){
      ctx.beginPath();
      for(let i=0;i<coords.length;i+=2)ctx.lineTo(coords[i],coords[i+1]);
      ctx.closePath();
      if(fill){ctx.fillStyle=fill;ctx.fill()}
      if(edge){ctx.lineWidth=line;ctx.strokeStyle=edge;ctx.stroke()}
    }
    function draw(img,x,y,w,h,rotation=0,shadow=true){
      const scale=Math.min(w/img[3],h/img[4]);
      const dx=img[3]*scale,dy=img[4]*scale;
      ctx.save();ctx.translate(x,y);ctx.rotate(rotation);
      if(shadow){
        ctx.shadowColor=light?'#02276669':'#001130ed';ctx.shadowOffsetY=11;ctx.shadowBlur=18;
      }
      ctx.drawImage(...img,-dx/2,-dy/2,dx,dy);ctx.restore();
    }
    function glow(x,y,r,colour){
      const g=ctx.createRadialGradient(x,y,0,x,y,r);
      g.addColorStop(0,colour);g.addColorStop(1,colour.slice(0,7)+'00');
      ctx.fillStyle=g;ctx.fillRect(x-r,y-r,r*2,r*2);
    }
    function glint(x,y,r){
      glow(x,y,r*1.5,'#33ecffbb');
      poly([x-r,y,x-3,y-3,x,y-r,x+3,y-3,x+r,y,x+3,y+3,x,y+r,x-3,y+3],'#fff');
    }
    const spectral=(x,w)=>gradient(x,0,x+w,0,light?'#005cce':'#15adff',light?'#007885':'#24f5e9',lime);
    const boss={'code-39':'MUTANT BULLDOG','code-64':'FRANKENSTEIN','code-87':'FRENZIED BUTCHER'}[item.id];
    const words=title.trim().toUpperCase();
    const display=/[\u1100-\u11ff\uac00-\ud7af\u1ea0-\u1ef9]/i.test(words)?'800 120px "Noto Sans",sans-serif':'120px Anton,"Noto Sans",sans-serif';
    function rows(){
      ctx.font=display;
      if(boss&&title===item.name)return [words,boss];
      if(!words.includes(' '))return [words];
      const split=words.split(/\s+/);
      let best=Infinity,winner=[];
      for(let i=1;i<split.length;i++){
        const a=split.slice(0,i).join(' '),b=split.slice(i).join(' ');
        const score=Math.abs(ctx.measureText(a).width-ctx.measureText(b).width);
        if(score<best){best=score;winner=[a,b]}
      }
      return winner;
    }
    function line(str,x,y,maxW,maxH,accent,italic=false,center=false){
      if(!str)return;
      ctx.save();
      ctx.font=italic?'italic 800 120px Tomorrow, "Noto Sans", sans-serif':display;
      const m=ctx.measureText(str);
      const h=Math.max(1,m.actualBoundingBoxAscent+m.actualBoundingBoxDescent);
      const w=Math.max(1,m.actualBoundingBoxLeft+m.actualBoundingBoxRight);
      const sy=Math.min(maxH/h,1.25*maxW/w),sx=Math.min(maxW/w,sy);
      const offset=center?-w/2:0;
      ctx.translate(x,y);ctx.scale(sx,sy);
      ctx.translate(m.actualBoundingBoxLeft+offset,m.actualBoundingBoxAscent-h/2);
      const fade=finish==='gradient'||(finish==='auto'&&format==='banner');
      ctx.fillStyle=accent?(fade?spectral(0,w):badge?ink:light?'#0054b2':item.group==='PvP'?'#bcec56':'#3ce9ff'):ink;
      ctx.shadowColor=light?'#ffffffaa':accent?'#0ba8ffa6':'#000a1f';
      ctx.shadowOffsetY=3;ctx.shadowBlur=accent&&fade?13:4;
      ctx.fillText(str,0,0);
      ctx.restore();
    }
    if(badge){
      // Faceted enamel rim, raised centre and a transparent silhouette.
      const rim=gradient(115,60,630,675,'#acecff','#168afe','#071949','#14cffe','#befc4a');
      const shape=[384,24,634,120,696,238,647,542,550,650,384,744,218,650,121,542,72,238,134,120];
      poly(shape,rim,'#071f43',15);
      ctx.save();ctx.translate(384,384);ctx.scale(.936,.936);ctx.translate(-384,-384);
      poly(shape,panel,light?'#175da7':'#77eeff',6);
      ctx.clip();
      glow(380,238,400,light?'#52d9ffff':'#087dffdf');
      for(let i=0;i<24;i++){
        ctx.save();ctx.translate(384,360);ctx.rotate(i*Math.PI/12);
        poly([0,0,490,-30,490,18],i%2?'#5ceeff33':'#2474da40');
        ctx.restore();
      }
      ctx.restore();
      for(const n of [-1,1]){
        ctx.save();ctx.translate(384,390);ctx.scale(n,1);
        for(let i=0;i<3;i++){
          const y=65*i-122,d=350-i*20;
          poly([196,y+60,d,y,d-26,y+53,190,y+102],rim,'#0b3056',5);
        }
        ctx.restore();
      }
      draw(primary,384,278,535,474);
      draw(second,563,423,181,188,.13);
      poly([32,500,68,466,714,466,736,503,704,626,51,626],panel,rim,11);
      if(words)line(words,384,545,608,80,true,false,true);
      else draw(third,384,545,170,140);
      draw(logo,384,674,106,87,0,false);
      glint(107,467,36);glint(665,622,28);
      return canvas;
    }
    const scale=Math.max(width/bg.width,height/bg.height);
    ctx.drawImage(bg,(width-bg.width*scale)/2,(height-bg.height*scale)/2,bg.width*scale,bg.height*scale);
    const lines=rows();
    if(post){
      glow(512,420,540,light?'#ffffffbd':'#0060edd9');
      // Pair the main subject with a squad member or local adversary.
      const hasArt=item.art.map(id=>!pieces.has(id));
      if(!hasArt[0]&&(hasArt[1]||hasArt[2])){
        draw(primary,244,385,448,485,-.09);
        draw(hasArt[1]?third:second,839,430,347,460,.11);
        draw(hasArt[1]?second:third,536,476,598,581);
      }else{
        const roles={S1:'mutant-boss',S2:'ice',S3:'worm',S4:'shogun',S5:'spy',S6:'jaguar',S7:'worm',PvE:'pilot',PvP:'tank-commander',Alliance:'pilot',Deals:'reward-cache',Festivals:'trophy'};
        const partner=hasArt[0]?third:await layer(roles[item.group]);
        draw(partner,786,410,440,465,.055);
        draw(second,221,480,391,430,-.1);
        draw(primary,478,432,596,563);
      }
      const strip=gradient(0,651,0,970,panel+'00',panel+'f7',panel);
      poly([0,635,width,576,width,height,0,height],strip);
      ctx.save();ctx.translate(512,815);ctx.rotate(-.047);
      poly([-530,-90,535,-132,535,158,-530,142],panel+'ed');
      poly([-535,-90,530,-135,530,-131,-535,-84],spectral(-458,916));
      poly([-495,148,509,162,279,170,-412,154],spectral(-466,932));
      if(lines.length===2){
        line(lines[0],0,-41,836,74,false,true,true);
        line(lines[1],0,74,863,112,true,false,true);
      }else line(words,0,23,875,143,true,false,true);
      ctx.restore();
      draw(logo,519,88,183,162,0,false);
      glint(897,671,37);glint(141,989,24);
    }else{
      ctx.fillStyle=gradient(0,0,993,100,panel+'f9',panel+'f1',panel+'d7',panel+'00');
      ctx.fillRect(0,0,width,height);
      glow(1110,286,395,light?'#ffffffd9':'#117dfff1');
      draw(third,1287,265,372,392,.06);
      draw(primary,1073,291,588,539);
      draw(second,1302,431,253,249,.12);
      draw(logo,142,91,165,156,0,false);
      if(lines.length===2){
        line(lines[0],72,231,694,100,false);
        line(lines[1],72,391,703,163,true);
      }else line(words,72,328,702,202,true);
      poly([65,519,752,519,676,523,65,526],spectral(65,656));
      for(let i=0;i<3;i++){
        const x=720+i*20;
        poly([x,536,x+18,504,x+33,504,x+15,536],i===2?lime:cyan);
      }
      glint(616,521,29);
    }
    return canvas;
  }
  return {formats,render};
})();
