(() => {
 'use strict';
 const root=document.querySelector('main');
 const scene=document.querySelector('.scene');
 const dialogue=document.querySelector('.dialogue');
 const character=document.querySelector('.character');
 const raid=window.createRaidAnimation(character);
 const cowboys=window.createCowboyAnimation(document.querySelector('.scene-stage'));
 const replay=document.querySelector('.replay');
 const skip=document.querySelector('.skip');
 const languages=[['en','English','EN'],['es','Español','ES'],['pt','Português','PT'],['fr','Français','FR'],['ar','العربية','AR'],['vi','Tiếng Việt','VI'],['ko','한국어','KO'],['de','Deutsch','DE']];
 const copy={
 en:['Welcome to 1616.','Let’s get your application started.','New application','Tell us about yourself and your account.','Already applied?','View your status or update your details.','Change language','Continue to join1616.com. You can also choose your language there.'],
 es:['Te damos la bienvenida a 1616.','Empecemos tu solicitud.','Nueva solicitud','Cuéntanos sobre ti y tu cuenta.','¿Ya has enviado tu solicitud?','Consulta tu estado o actualiza tus datos.','Cambiar idioma','Continúa en join1616.com. También puedes elegir tu idioma allí.'],
 pt:['Boas-vindas ao 1616.','Vamos começar sua inscrição.','Nova inscrição','Conte-nos sobre você e sua conta.','Já se inscreveu?','Veja o status ou atualize seus dados.','Mudar idioma','Continue em join1616.com. Você também pode escolher seu idioma lá.'],
 fr:['Bienvenue sur 1616.','Commençons votre candidature.','Nouvelle candidature','Parlez-nous de vous et de votre compte.','Vous avez déjà postulé ?','Consultez votre statut ou modifiez vos informations.','Changer de langue','Continuez sur join1616.com. Vous pourrez aussi y choisir votre langue.'],
 ar:['مرحبًا بك في 1616.','لنبدأ طلبك.','طلب جديد','أخبرنا عن نفسك وعن حسابك.','هل سبق أن تقدمت بطلب؟','تحقق من حالة طلبك أو حدّث بياناتك.','تغيير اللغة','تابع إلى join1616.com. يمكنك أيضًا اختيار لغتك هناك.'],
 vi:['Chào mừng đến với 1616.','Hãy bắt đầu đơn đăng ký của bạn.','Đăng ký mới','Hãy cho chúng tôi biết về bạn và tài khoản của bạn.','Bạn đã đăng ký?','Xem trạng thái hoặc cập nhật thông tin.','Đổi ngôn ngữ','Tiếp tục đến join1616.com. Bạn cũng có thể chọn ngôn ngữ tại đó.'],
 ko:['1616에 오신 것을 환영합니다.','신청을 시작해 볼까요?','새 신청','본인과 계정에 대해 알려 주세요.','이미 신청하셨나요?','신청 상태를 확인하거나 정보를 수정하세요.','언어 변경','join1616.com으로 이동합니다. 해당 사이트에서도 언어를 선택할 수 있습니다.'],
 de:['Willkommen auf 1616.','Lass uns mit deiner Bewerbung beginnen.','Neue Bewerbung','Erzähl uns von dir und deinem Account.','Schon beworben?','Prüfe deinen Status oder aktualisiere deine Angaben.','Sprache ändern','Weiter zu join1616.com. Dort kannst du deine Sprache ebenfalls auswählen.']
 };
 const languageList=document.querySelector('.languages');
 for(const [code,name,short] of languages){
  const b=document.createElement('button');b.type='button';b.className='language';b.dataset.language=code;b.style.setProperty('--sign-delay',(6.1+languages.findIndex(l=>l[0]===code)*.15)+'s');b.setAttribute('aria-pressed','false');b.setAttribute('aria-label',name);
  const detail=document.createElement('span');detail.className='lang-detail';const n=document.createElement('span');n.className='native';n.lang=code;n.dir=code==='ar'?'rtl':'auto';n.textContent=name;const c=document.createElement('span');c.className='code';c.textContent=short;c.setAttribute('aria-hidden','true');detail.append(n,c);const arrow=document.createElement('span');arrow.className='arrow';arrow.textContent='';arrow.setAttribute('aria-hidden','true');b.append(detail,arrow);languageList.append(b);
  b.addEventListener('click',()=>selectLanguage(code,name));
 }
 let current='en';let timer;let lastFocus;
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
 function finish(){clearTimeout(timer);raid.finish();cowboys.finish();scene.classList.remove('playing');dialogue.classList.remove('intro-wait');skip.hidden=true;languageList.classList.remove('dropping');}
 function start(){finish();if(reduced.matches)return;scene.classList.add('playing');raid.play();cowboys.play();dialogue.classList.add('intro-wait');skip.hidden=false;const hanging=document.body.dataset.concept==='hanging';if(hanging)languageList.classList.add('dropping');timer=setTimeout(finish,hanging?8400:6500);}
 replay.addEventListener('click',()=>{finish();requestAnimationFrame(()=>requestAnimationFrame(start));});
 skip.addEventListener('click',()=>{finish();languageList.querySelector('button').focus();});
 reduced.addEventListener('change',finish);
 function selectLanguage(code,name){
  finish();current=code;lastFocus=languageList.querySelector('[data-language="'+code+'"]');
  languageList.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.language===code)));
  const t=copy[code],step=document.querySelector('.welcome-step');
  step.lang=code;step.dir=code==='ar'?'rtl':'ltr';
  step.querySelector('.badge-language').textContent=name;
  step.querySelector('h2').textContent=t[0];step.querySelector('.welcome-sub').textContent=t[1];
  step.querySelector('.choice strong').textContent=t[2];step.querySelector('.choice span').textContent=t[3];
  step.querySelector('.choice.secondary strong').textContent=t[4];step.querySelector('.choice.secondary span').textContent=t[5];
  step.querySelector('.back-language').textContent=t[6];step.querySelector('.handoff-note').hidden=true;
  step.querySelector('.choice').href='application.html?lang='+code;
  step.querySelector('.choice.secondary').href='application.html?mode=lookup&lang='+code;
  document.querySelector('.language-step').hidden=true;step.hidden=false;step.querySelector('h2').focus({preventScroll:true});
  try{sessionStorage.setItem('raid-preferred-language',code);}catch{}
 }
 document.querySelector('.back-language').addEventListener('click',()=>{document.querySelector('.welcome-step').hidden=true;document.querySelector('.language-step').hidden=false;lastFocus?.focus({preventScroll:true});});
 window.addEventListener('pagehide',()=>{clearTimeout(timer);raid.destroy();cowboys.destroy();});
 // Wait for both visual layers before the one-time entrance; language controls work immediately.
 const backdrop=new Promise(resolve=>{const im=new Image();im.onload=resolve;im.onerror=resolve;im.src=document.querySelector('.scene-bg').getAttribute('src');});
 Promise.all([backdrop,raid.ready,cowboys.ready]).then(()=>{if(!document.querySelector('.language-step').hidden)start();});
})();
