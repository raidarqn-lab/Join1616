
(()=>{const root=document.getElementById('frontier-cinema');const assets=["season5/cinema/panoramas/scene-01.jpg", "season5/cinema/panoramas/scene-02.jpg", "season5/cinema/panoramas/cowboy-ready-scruff.jpg", "season5/cinema/panoramas/roman-shadow.jpg", "season5/cinema/panoramas/scene-03.jpg", "season5/cinema/panoramas/scene-06.jpg", "season5/cinema/panoramas/scene-07.jpg", "season5/cinema/panoramas/final-trio-cheers-viewer.jpg"];
const labels=['Outside the saloon','Inside the saloon','A cowboy’s welcome','The figure in the shadows','The poker table','Play your cards right','Frontier 1616','A toast at the bar'];
const durations=[4200,3500,5200,4800,3800,5200,7000,4200];const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;let current=0,playing=false,elapsed=0,last=0,frame,ended=false,started=false,welcoming=false;const imgs=root.querySelector('.fc-images');
assets.forEach((src,i)=>{const shot=document.createElement('div');shot.className='fc-shot'+(i===0?' active':'');const img=document.createElement('img');img.decoding='async';img.dataset.src=src;img.alt=labels[i];shot.append(img);imgs.append(shot)});
const shots=[...imgs.children];
[2,3,4,5,7].forEach(i=>shots[i].classList.add('fc-people-shot'));
shots[7].classList.add('fc-toast-shot');
shots[6].classList.add('fc-card-shot');
const hatFrame=document.createElement('img');hatFrame.className='fc-hat-frame';hatFrame.dataset.src="season5/cinema/panoramas/cowboy-hat-tip-scruff.jpg";hatFrame.alt='The cowboy tips his hat';shots[2].append(hatFrame);shots[2].classList.add('fc-cowboy-shot');shots[3].classList.add('fc-shadow-shot');shots[5].classList.add('fc-raid-shot');
for(let i=0;i<28;i++){const mote=document.createElement('i');mote.style.cssText='left:'+((i*37)%100)+'%;top:'+((i*19)%100)+'%;--drift:'+(9+i%9)+'s;--delay:-'+(i%13)+'s';root.querySelector('.fc-dust').append(mote)}
function dialogue(){const bubble=root.querySelector('.fc-bubble');bubble.hidden=![2,3,5].includes(current);bubble.classList.toggle('fc-greeting',current===2);bubble.textContent=current===2?greetings[language][0]:current===3?greetings[language][1]:languages[language][1];}
// Hold later scenes until playback starts. Keep one scene ahead for the crossfade.
function prepareScene(index,priority){
 for(const img of shots[index].querySelectorAll('img')){
  img.fetchPriority=priority;
  if(!img.hasAttribute('src'))img.src=img.dataset.src;
 }
}
function schedule(){
 if(playing&&!document.hidden){
  if(frame==null)frame=requestAnimationFrame(tick);
 }else{
  if(frame!=null)cancelAnimationFrame(frame);
  frame=null;last=0;
 }
}
function paint(){
 prepareScene(current,'high');
 if(playing&&current+1<shots.length&&!navigator.connection?.saveData)prepareScene(current+1,'low');
 schedule();
 const t=ui[language];root.classList.toggle('paused',!playing);root.classList.toggle('awaiting-language',!started);root.classList.toggle('is-welcome',welcoming);root.classList.toggle('is-card-scene',current===6);root.querySelector('.fc-play').textContent=welcoming?t[0]:playing?t[1]:ended?t[3]:t[2];root.querySelector('.fc-replay').hidden=!started||welcoming;root.querySelector('.fc-skip').hidden=!started||welcoming;root.querySelector('.fc-prev').hidden=root.querySelector('.fc-next').hidden=!started;root.querySelector('.fc-application-actions').hidden=!started;root.querySelector('.fc-prev').disabled=current===0;root.querySelector('.fc-next').disabled=current===7;shots.forEach((s,i)=>{s.classList.toggle('active',i===current);s.setAttribute('aria-hidden',String(i!==current))});root.querySelector('.fc-count').textContent=String(current+1).padStart(2,'0')+' / 08';root.querySelector('.fc-scene-label').textContent=sceneNames[language][current];root.querySelector('.fc-opening').hidden=current!==0;root.querySelector('.fc-opening').style.opacity=current===0?1:0;root.querySelector('.fc-ending').hidden=current!==7;dialogue();}
function setScene(i){current=i;elapsed=0;last=0;shots[i].querySelector('img').style.animation='none';void shots[i].offsetWidth;shots[i].querySelector('img').style.animation='';paint();color()}
function color(){root.style.setProperty('--mono',String(Math.max(0,1-(current+elapsed/durations[current])/6.5)));const e=elapsed;hatFrame.style.opacity=current===2?(reduce?1:Math.max(0,Math.min(1,(e-900)/550,(4300-e)/600))):0;}
function tick(t){frame=null;if(last&&playing){elapsed+=Math.min(t-last,100);if(elapsed>=durations[current]){if(current<7){setScene(current+1)}else{playing=false;ended=true;paint()}}color()}last=t;schedule()}
function watchStory(){if(!started)return;welcoming=false;ended=false;playing=true;setScene(0);localize();save()}
function showWelcome(){playing=false;ended=false;welcoming=true;setScene(7);localize()}
root.querySelector('.fc-play').onclick=()=>{if(!started)return;if(welcoming){watchStory();return}if(ended){ended=false;setScene(0)}playing=!playing;last=0;paint();save()};root.querySelector('.fc-replay').onclick=watchStory;root.querySelector('.fc-skip').onclick=()=>{showWelcome();root.querySelector('.fc-apply').focus({preventScroll:true});save()};
function browse(direction){if(!started)return;const target=current+direction;if(target<0||target>7)return;welcoming=false;playing=false;ended=false;setScene(target);save()}
root.querySelector('.fc-prev').onclick=()=>browse(-1);root.querySelector('.fc-next').onclick=()=>browse(1);
const languages={
"zh-CN":[
  "简体中文",
  "各位，如果你们策略得当……",
  "我们桌边还有个空位。",
  "选择一种语言继续您的旅程。"
],
"zh-TW":[
  "繁體中文",
  "各位，如果你們策略得當……",
  "我們桌邊還有個空位。",
  "選擇一種語言繼續您的旅程。"
],
ar:['العربية','والآن يا رفاق، إذا أحسنتم لعب أوراقكم…','هناك مكان لك على طاولتنا.','اختر لغة لمتابعة رحلتك.'],en:['English','Now folks, if you play your cards right…','There’s a seat at our table.','Select a language to continue your journey.'],fr:['Français','Alors, si vous jouez bien vos cartes…','Une place vous attend à notre table.','Choisissez une langue pour continuer votre aventure.'],de:['Deutsch','Also Leute, wenn ihr eure Karten richtig spielt…','An unserem Tisch ist noch ein Platz frei.','Wählt eine Sprache, um eure Reise fortzusetzen.'],es:['Español','Bueno, amigos, si juegan bien sus cartas…','Hay un lugar para ti en nuestra mesa.','Elige un idioma para continuar tu viaje.'],pt:['Português','Bem, pessoal, se jogarem bem as suas cartas…','Há um lugar para você à nossa mesa.','Escolha um idioma para continuar sua jornada.'],ko:['한국어','자, 여러분, 카드를 잘 활용한다면…','우리 테이블에 당신의 자리가 있어요.','여정을 계속하려면 언어를 선택하세요.'],vi:['Tiếng Việt','Nào mọi người, nếu biết chơi đúng bài…','Có một chỗ dành cho bạn tại bàn của chúng tôi.','Chọn ngôn ngữ để tiếp tục hành trình.']};let language='en';
const greetings={
"zh-CN":[
  "你好。",
  "我们一直在等你。"
],
"zh-TW":[
  "你好。",
  "我們一直在等你。"
],
ar:['أهلًا بك.','كنا بانتظارك.'],en:['Howdy.','We’ve been waiting for you.'],fr:['Salut.','Nous vous attendions.'],de:['Howdy.','Wir haben auf dich gewartet.'],es:['Hola.','Te estábamos esperando.'],pt:['Olá.','Estávamos esperando por você.'],ko:['안녕하시오.','당신을 기다리고 있었어요.'],vi:['Chào bạn.','Chúng tôi đã chờ bạn.']};
const actionCopy={
"zh-CN":[
  "开始新的申请",
  "查看或编辑申请",
  "使用您的确认码查看或编辑您的申请。"
],
"zh-TW":[
  "開始新的申請",
  "檢視或編輯申請",
  "使用您的確認碼檢視或編輯您的申請。"
],
ar:['بدء طلب جديد','عرض الطلب أو تعديله','استخدم رمز التأكيد لعرض طلبك أو تعديله.'],
en:['Start a new application','View or edit application','Use your confirmation code to view or edit your application.'],
fr:['Commencer une candidature','Consulter ou modifier','Utilisez votre code de confirmation pour consulter ou modifier votre candidature.'],
de:['Neue Bewerbung starten','Bewerbung ansehen oder bearbeiten','Verwende deinen Bestätigungscode, um deine Bewerbung anzusehen oder zu bearbeiten.'],
es:['Iniciar una solicitud','Ver o editar solicitud','Usa tu código de confirmación para ver o editar tu solicitud.'],
pt:['Iniciar uma inscrição','Ver ou editar inscrição','Use seu código de confirmação para ver ou editar sua inscrição.'],
ko:['새 신청서 작성','신청서 조회 또는 수정','확인 코드를 사용하여 신청서를 조회하거나 수정하세요.'],
vi:['Bắt đầu đơn đăng ký mới','Xem hoặc sửa đơn đăng ký','Dùng mã xác nhận để xem hoặc chỉnh sửa đơn đăng ký của bạn.']};
const ui={
"zh-CN":[
  "重播动画",
  "暂停",
  "播放",
  "重播",
  "跳过动画",
  "上一幕",
  "下一幕",
  "选择您的语言",
  "你的旅程从这里开始。",
  "边疆在召唤",
  "每个传奇都有其起源。",
  "请搬把椅子过来。",
  "随时可以更改语言。"
],
"zh-TW":[
  "重播動畫",
  "暫停",
  "播放",
  "重播",
  "跳過動畫",
  "上一幕",
  "下一幕",
  "選擇您的語言",
  "你的旅程從這裡開始。",
  "邊疆在召喚",
  "每個傳奇都有其起源。",
  "請搬把椅子過來。",
  "隨時可以更改語言。"
],
ar:['إعادة العرض','إيقاف مؤقت','تشغيل','إعادة','تخطي العرض','المشهد السابق','المشهد التالي','اختر لغتك','رحلتك تبدأ هنا.','الغرب يناديك','لكل أسطورة بداية.','تفضل بالجلوس.','يمكنك تغيير اللغة في أي وقت.'],
en:['Replay animation','Pause','Play','Replay','Skip animation','Previous scene','Next scene','Choose your language','Your journey starts here.','THE FRONTIER IS CALLING','Every legend starts somewhere.','Pull up a chair.','Change your language anytime.'],
fr:['Voir l’histoire','Pause','Lire','Revoir','Passer l’histoire','Scène précédente','Scène suivante','Choisissez votre langue','Votre aventure commence ici.','LA FRONTIÈRE VOUS APPELLE','Chaque légende a un début.','Prenez place.','Changez de langue à tout moment.'],
de:['Geschichte ansehen','Pause','Abspielen','Wiederholen','Geschichte überspringen','Vorherige Szene','Nächste Szene','Wähle deine Sprache','Deine Reise beginnt hier.','DIE FRONTIER RUFT','Jede Legende beginnt irgendwo.','Nimm Platz.','Du kannst die Sprache jederzeit ändern.'],
es:['Ver la historia','Pausa','Reproducir','Repetir','Saltar historia','Escena anterior','Escena siguiente','Elige tu idioma','Tu viaje empieza aquí.','LA FRONTERA TE LLAMA','Toda leyenda tiene un comienzo.','Toma asiento.','Cambia de idioma cuando quieras.'],
pt:['Ver a história','Pausar','Reproduzir','Repetir','Pular história','Cena anterior','Próxima cena','Escolha seu idioma','Sua jornada começa aqui.','A FRONTEIRA CHAMA','Toda lenda começa em algum lugar.','Puxe uma cadeira.','Mude de idioma quando quiser.'],
ko:['이야기 보기','일시 정지','재생','다시 보기','이야기 건너뛰기','이전 장면','다음 장면','언어를 선택하세요','여기서 여정이 시작됩니다.','프런티어가 부릅니다','모든 전설에는 시작이 있습니다.','함께 앉으세요.','언제든지 언어를 변경할 수 있어요.'],
vi:['Xem câu chuyện','Tạm dừng','Phát','Xem lại','Bỏ qua câu chuyện','Cảnh trước','Cảnh tiếp theo','Chọn ngôn ngữ của bạn','Hành trình của bạn bắt đầu tại đây.','MIỀN BIÊN VIỄN ĐANG GỌI','Huyền thoại nào cũng có khởi đầu.','Mời bạn ngồi.','Bạn có thể đổi ngôn ngữ bất cứ lúc nào.']};
const sceneNames={
"zh-CN":[
  "酒吧外",
  "酒吧内部",
  "牛仔的欢迎",
  "阴影中的身影",
  "扑克桌",
  "打好你的牌",
  "边境1616",
  "在酒吧举杯庆祝"
],
"zh-TW":[
  "酒吧外",
  "酒吧內部",
  "牛仔的歡迎",
  "陰影中的身影",
  "撲克桌",
  "打好你的牌",
  "邊境1616",
  "在酒吧舉杯慶祝"
],
ar:['خارج الصالون','داخل الصالون','ترحيب راعي البقر','الشخص في الظلال','طاولة البوكر','أحسن لعب أوراقك','Frontier 1616','نخب عند البار'],en:labels,fr:['Le saloon','À l’intérieur','Un accueil chaleureux','La silhouette dans l’ombre','La table de poker','À vous de jouer','Frontier 1616','Un toast au bar'],de:['Der Saloon','Im Saloon','Ein Cowboy begrüßt dich','Die Gestalt im Schatten','Der Pokertisch','Spiel deine Karten richtig','Frontier 1616','Ein Prost an der Bar'],es:['El saloon','Dentro del saloon','La bienvenida','La figura entre sombras','La mesa de póker','Juega bien tus cartas','Frontier 1616','Un brindis en la barra'],pt:['O saloon','Dentro do saloon','As boas-vindas','A figura nas sombras','A mesa de pôquer','Jogue bem suas cartas','Frontier 1616','Um brinde no bar'],ko:['살롱 앞','살롱 안','카우보이의 환영','그림자 속 인물','포커 테이블','카드를 잘 활용하세요','Frontier 1616','바에서 건배'],vi:['Bên ngoài quán rượu','Bên trong quán rượu','Lời chào của cao bồi','Bóng người trong góc','Bàn bài poker','Chơi đúng bài','Frontier 1616','Nâng ly tại quầy bar']};
function localize(){const l=languages[language],t=ui[language],a=actionCopy[language];root.querySelector('.fc-apply').textContent=a[0];root.querySelector('.fc-edit').textContent=a[1];root.querySelector('.fc-code-help').textContent=a[2];root.querySelector('.fc-apply').href='application.html?lang='+language;root.querySelector('.fc-edit').href='application.html?mode=lookup&lang='+language;root.lang=language;document.documentElement.lang=language;root.querySelectorAll('.fc-opening,.fc-bubble,.fc-ending,.fc-language-prompt,.fc-application-actions').forEach(el=>el.dir=language==='ar'?'rtl':'ltr');root.querySelector('.fc-welcome-title').textContent=l[2];root.querySelector('.fc-language-prompt').textContent=started?t[12]:l[3];root.querySelector('.fc-opening small').textContent=started?t[9]:t[8];root.querySelector('.fc-opening h1').textContent=started?t[10]:t[7];root.querySelector('.fc-ending h2').textContent=t[11];root.querySelector('.fc-replay').textContent=t[3];root.querySelector('.fc-replay').setAttribute('aria-label',t[3]);root.querySelector('.fc-skip').textContent=t[4];root.querySelector('.fc-prev').setAttribute('aria-label',t[5]);root.querySelector('.fc-next').setAttribute('aria-label',t[6]);root.querySelector('.fc-languages').setAttribute('aria-label',t[7]);root.querySelectorAll('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',String(started&&b.dataset.lang===language)));paint()}
Object.entries(languages).sort(([a],[b])=>a==='ar'?1:b==='ar'?-1:0).forEach(([key,l],i)=>{const b=document.createElement('button');b.type='button';b.dataset.lang=key;b.className='cursor-interaction';b.setAttribute('aria-label',l[0]);b.style.setProperty('--tilt',[-5,-4,-3,-2,-1,1,2,3,4,5][i]+'deg');const suit=['♠','♦','♣','♥'][i%4];const rank=({'zh-CN':'简','zh-TW':'繁'})[key]||key.toUpperCase();for(let n=0;n<3;n++){const span=document.createElement('span');span.className=n===1?'fc-card-face':'fc-card-corner';span.setAttribute('aria-hidden','true');if(n===1){const pip=document.createElement('span');pip.className='fc-card-suit';pip.textContent=suit;const name=document.createElement('span');name.className='fc-card-name';name.textContent=l[0];span.append(pip,name)}else{const code=document.createElement('span');code.textContent=rank;const pip=document.createElement('span');pip.textContent=suit;span.append(code,pip)}b.append(span)}b.onclick=()=>{language=key;if(!started){started=true;watchStory()}else{localize()}root.querySelector('.fc-selection').textContent=l[0];save()};root.querySelector('.fc-languages').append(b)});
root.querySelectorAll('.fc-application-actions a').forEach(a=>a.addEventListener('click',()=>{playing=false;paint()}));
function save(){try{localStorage.setItem('raid-preferred-language',language);sessionStorage.setItem('raid-preferred-language',language)}catch{}}
try{const saved=new URLSearchParams(location.search).get('lang')||sessionStorage.getItem('raid-preferred-language')||localStorage.getItem('raid-preferred-language');if(languages[saved])language=saved}catch{}
paint();localize();document.addEventListener('visibilitychange',schedule);
})();
