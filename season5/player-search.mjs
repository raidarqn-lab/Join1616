import {digits} from './application-core.mjs?v=players-1';

const labels=['search','searchHint','searchEmpty','searchFailed','searchChoose','discordHandle','transferGroupIntro','transferWithGroup','transferGroupNameHelp','groupMembers','groupMembersSectionIntro','groupMemberError','alreadyListed','groupTotalError','memberName','memberServer','memberAlliance'];
const copy={
 en:['Search','Enter at least two characters to search, or type the full name yourself.','No matches. You can use the name you typed.','Search is unavailable. Try again or enter the name manually.','Choose a player, or enter more of the name and search again.','Discord username','You can list just the players you know and add more later.','Are you transferring with other players?','If your group has a name, use the same one as your teammates. Count everyone coming with you, even if you only list some names.','Players coming with you','Search for a player or enter their name. Add more names now or later with your edit code.','Enter a player name and check any server or alliance you entered.','You already listed this player on this form.','Include everyone you listed in the total, or leave it blank.','In-game name','Server','Alliance'],
 es:['Buscar','Escribe al menos dos caracteres para buscar o introduce el nombre completo.','Sin resultados. Puedes usar el nombre escrito.','La búsqueda no está disponible. Inténtalo de nuevo o escribe el nombre.','Elige un jugador o escribe más y vuelve a buscar.','Usuario de Discord','Indica los nombres que conozcas y añade otros más tarde.','¿Te transfieres con otros jugadores?','Si tu grupo tiene nombre, usad el mismo. Cuenta a todos los que te acompañan, aunque solo indiques algunos nombres.','Jugadores que te acompañan','Busca a cada jugador o escribe su nombre. Puedes añadir más después con tu código de edición.','Introduce el nombre y revisa los datos de servidor y alianza.','Ya has incluido a este jugador en el formulario.','Incluye a todos los jugadores indicados en el total o déjalo en blanco.','Nombre en el juego','Servidor','Alianza'],
 pt:['Buscar','Digite ao menos dois caracteres para buscar ou informe o nome completo.','Nenhum resultado. Você pode usar o nome digitado.','Busca indisponível. Tente de novo ou digite o nome.','Escolha um jogador ou digite mais e busque novamente.','Usuário do Discord','Informe os nomes que souber e adicione outros depois.','Vai se transferir com outras pessoas?','Se o grupo tiver nome, use o mesmo dos colegas. Conte todos que vão com você, mesmo se só informar alguns nomes.','Jogadores que vão com você','Busque um jogador ou digite o nome. Adicione outros depois com seu código de edição.','Digite o nome e confira os dados do servidor e da aliança.','Você já incluiu este jogador no formulário.','Inclua todos os jogadores listados no total ou deixe em branco.','Nome no jogo','Servidor','Aliança'],
 fr:['Rechercher','Saisissez au moins deux caractères pour rechercher ou entrez le nom complet.','Aucun résultat. Vous pouvez garder le nom saisi.','Recherche indisponible. Réessayez ou saisissez le nom.','Choisissez un joueur ou précisez le nom et relancez la recherche.','Identifiant Discord','Indiquez les noms connus et ajoutez les autres plus tard.','Vous partez avec d’autres joueurs ?','Si votre groupe a un nom, utilisez le même que vos coéquipiers. Comptez toutes les personnes qui vous accompagnent, même si la liste est partielle.','Joueurs qui vous accompagnent','Recherchez un joueur ou saisissez son nom. Vous pourrez en ajouter avec votre code de modification.','Indiquez un nom et vérifiez le serveur et l’alliance saisis.','Ce joueur figure déjà sur ce formulaire.','Comptez tous les joueurs indiqués ou laissez le total vide.','Nom en jeu','Serveur','Alliance'],
 de:['Suchen','Für die Suche mindestens zwei Zeichen eingeben oder den vollen Namen selbst eintragen.','Keine Treffer. Du kannst den eingegebenen Namen verwenden.','Suche nicht verfügbar. Versuche es erneut oder gib den Namen ein.','Wähle einen Spieler oder ergänze den Namen und suche erneut.','Discord-Benutzername','Gib die bekannten Namen an. Weitere kannst du später hinzufügen.','Wechselst du mit anderen Spielern?','Verwendet denselben Gruppennamen, falls ihr einen habt. Zähle alle Mitreisenden, auch wenn du nur einige namentlich angibst.','Spieler, die mit dir wechseln','Suche einen Spieler oder gib den Namen ein. Mit deinem Bearbeitungscode kannst du später weitere hinzufügen.','Gib einen Namen ein und prüfe die Angaben zu Server und Allianz.','Du hast diesen Spieler im Formular bereits angegeben.','Zähle alle aufgeführten Spieler mit oder lass das Feld leer.','Spielname','Server','Allianz'],
 ar:['بحث','أدخل حرفين على الأقل للبحث أو اكتب الاسم كاملاً.','لا توجد نتائج. يمكنك استخدام الاسم الذي كتبته.','البحث غير متاح. حاول مجدداً أو اكتب الاسم يدوياً.','اختر لاعباً أو أكمل الاسم وابحث مجدداً.','اسم مستخدم Discord','اكتب الأسماء التي تعرفها وأضف المزيد لاحقاً.','هل تنتقل مع لاعبين آخرين؟','إذا كان لمجموعتكم اسم فاستخدم الاسم نفسه. احسب كل من ينتقل معك حتى إن لم تذكر إلا بعض الأسماء.','اللاعبون المرافقون لك','ابحث عن لاعب أو اكتب اسمه. يمكنك إضافة المزيد لاحقاً برمز التعديل.','أدخل اسم اللاعب وتحقق من بيانات الخادم والتحالف.','سبق أن أضفت هذا اللاعب في هذا النموذج.','أدرج كل اللاعبين المذكورين في العدد أو اتركه فارغاً.','الاسم في اللعبة','الخادم','التحالف'],
 vi:['Tìm','Nhập ít nhất hai ký tự để tìm hoặc tự nhập tên đầy đủ.','Không có kết quả. Bạn có thể giữ tên đã nhập.','Không thể tìm kiếm. Hãy thử lại hoặc tự nhập tên.','Chọn người chơi hoặc nhập thêm rồi tìm lại.','Tên người dùng Discord','Bạn có thể ghi những tên đã biết và thêm sau.','Bạn chuyển cùng người chơi khác?','Nếu nhóm có tên, hãy dùng cùng tên với đồng đội. Tính tất cả người đi cùng dù bạn chỉ ghi một số tên.','Người chơi đi cùng','Tìm người chơi hoặc nhập tên. Bạn có thể thêm sau bằng mã chỉnh sửa.','Nhập tên và kiểm tra thông tin máy chủ và liên minh đã điền.','Bạn đã thêm người chơi này vào biểu mẫu.','Tính tất cả người đã ghi tên hoặc để trống tổng số.','Tên trong game','Máy chủ','Liên minh'],
 ko:['검색','두 글자 이상 검색하거나 전체 이름을 직접 입력하세요.','결과가 없습니다. 입력한 이름을 사용해도 됩니다.','검색할 수 없습니다. 다시 시도하거나 이름을 직접 입력하세요.','플레이어를 선택하거나 이름을 더 입력해 다시 검색하세요.','Discord 사용자명','아는 이름만 입력하고 나중에 더 추가할 수 있습니다.','다른 플레이어와 함께 이전하나요?','그룹명이 있다면 모두 같은 이름을 사용하세요. 일부 이름만 입력하더라도 동행하는 모든 인원을 포함하세요.','함께 이전하는 플레이어','플레이어를 검색하거나 이름을 입력하세요. 나중에 수정 코드로 더 추가할 수 있습니다.','이름을 입력하고 서버와 연맹 정보를 확인하세요.','이미 이 양식에 추가한 플레이어입니다.','입력한 인원을 모두 포함하거나 총인원을 비워 두세요.','게임 내 이름','서버','연맹'],
 'zh-CN':['搜索','输入至少两个字符搜索，或直接填写完整名称。','没有匹配结果，可以保留已输入的名称。','搜索暂不可用，请重试或手动填写名称。','请选择玩家，或补充名称后重新搜索。','Discord 用户名','先填写您知道的名字，之后可以继续添加。','您与其他玩家一起转服吗？','如有小组名称，请与队友使用相同的名称。即使只填写部分名字，也请统计所有同行者。','同行玩家','搜索玩家或手动输入名字。之后可用编辑码继续添加。','请填写玩家名称，并检查已填写的服务器和联盟。','您已在本表中添加了此玩家。','总人数应包括列出的所有玩家，也可以留空。','游戏名称','服务器','联盟'],
 'zh-TW':['搜尋','輸入至少兩個字元搜尋，或直接填寫完整名稱。','沒有相符結果，可保留已輸入的名稱。','搜尋暫時無法使用，請重試或手動填寫名稱。','請選擇玩家，或補充名稱後重新搜尋。','Discord 使用者名稱','先填寫您知道的名字，之後可以繼續新增。','您與其他玩家一起轉服嗎？','如有小組名稱，請與隊友使用相同的名稱。即使只填寫部分名字，也請統計所有同行者。','同行玩家','搜尋玩家或手動輸入名字。之後可用編輯碼繼續新增。','請填寫玩家名稱，並檢查已填寫的伺服器和聯盟。','您已在本表中新增此玩家。','總人數應包括列出的所有玩家，也可以留空。','遊戲名稱','伺服器','聯盟']
};
export const playerCopy=Object.fromEntries(Object.entries(copy).map(([lang,values])=>[lang,Object.fromEntries(labels.map((key,i)=>[key,values[i]]))]));

export function nameField({t,esc,id,value,index}){
 const own=index===undefined,key=own?'username':'member-'+index;
 return `<div class="ww-field ww-full ww-find">
  <label for="${id(key)}">${esc(t(own?'username':'memberName'))} <span class="ww-required">*</span></label>
  <div class="ww-find-control">
   <input id="${id(key)}" ${own?'name="username" data-value="username"':`data-member="${index}" data-member-field="name"`}
    value="${esc(value)}" dir="auto" type="text" spellcheck="false" autocomplete="off" maxlength="200"
    aria-required="true" aria-describedby="${id(key+'-hint')}" aria-controls="${id(key+'-results')}">
   <button type="button" data-search-name aria-controls="${id(key+'-results')}" aria-expanded="false">
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg>${esc(t('search'))}</button>
  </div>
  <small id="${id(key+'-hint')}" role="status">${esc(t('searchHint'))}</small>
  <div id="${id(key+'-results')}" class="ww-found" hidden></div>
 </div>`;
}

// Searches are explicit. No keystrokes, drafts or saved names are sent in the background.
export function installNameSearch(root,{t,model,send,onSelect}){
 let active;
 function clear(){
  if(!active)return;
  active.list.hidden=true;
  active.list.replaceChildren();
  active.status.textContent=t('searchHint');
  active.button.setAttribute('aria-expanded','false');
  active.button.disabled=false;
  active=null;
 }
 async function search(box){
  if(model.busy||active?.busy)return;
  clear();
  const input=box.querySelector('input'),button=box.querySelector('button'),list=box.querySelector('.ww-found'),status=box.querySelector('small[role=status]');
  const index=input.dataset.member;
  const current=index===undefined?model.values:model.values.members[index];
  const term=input.value.trim(),server=digits(current.server).trim();
  const request=active={input,button,list,status,busy:false};
  if([...term].length<2||term.length>120||!/[\p{L}\p{N}]/u.test(term)){status.textContent=t('searchHint');input.focus();return;}
  request.busy=button.disabled=true;
  status.textContent=t('working');
  try{
   const result=await send({requestType:'player.search',term,server:/^[1-9]\d{0,5}$/.test(server)?server:''});
   if(active!==request||!box.isConnected)return;
   if(!result.players.length){status.textContent=t('searchEmpty');return;}
   status.textContent=t('searchChoose');
   for(const {name,server,alliance} of result.players){
    const item=document.createElement('button'),title=document.createElement('bdi'),meta=document.createElement('bdi');
    item.type='button';title.textContent=name;title.translate=false;
    meta.textContent=[alliance,'#'+server].filter(Boolean).join(' · ');meta.translate=false;
    item.append(title,meta);
    item.onclick=()=>{
     if(active!==request||model.busy)return;
     clear();
     onSelect(index,{name,server,alliance});
     input.focus({preventScroll:true});
     input.scrollIntoView({block:'nearest'});
    };
    list.append(item);
   }
   list.hidden=false;
   button.setAttribute('aria-expanded','true');
   if(document.activeElement===document.body||box.contains(document.activeElement)){
    list.firstElementChild.focus({preventScroll:true});
    if(list.offsetHeight<window.innerHeight*0.7)list.scrollIntoView({block:'nearest'});
    else list.firstElementChild.scrollIntoView({block:'center'});
   }
  }catch{if(active===request)status.textContent=t('searchFailed');}
  finally{
   request.busy=button.disabled=false;
   if(active===request&&list.hidden&&(document.activeElement===document.body||box.contains(document.activeElement))){
    input.focus({preventScroll:true});
    status.scrollIntoView({block:'nearest'});
   }
  }
 }
 root.addEventListener('click',e=>{
  const button=e.target.closest('[data-search-name]');
  if(button)search(button.closest('.ww-find'));
  else if(active&&!active.list.contains(e.target))clear();
 });
 root.addEventListener('input',clear);
 root.addEventListener('keydown',e=>{
  const box=e.target.closest('.ww-find');
  if(!box||e.isComposing)return;
  if(e.key==='Enter'&&e.target.matches('input')){e.preventDefault();search(box);}
  if(e.key==='Escape'&&active){e.preventDefault();clear();box.querySelector('input').focus();}
  if(active&&box.contains(active.list)&&!active.list.hidden&&['ArrowUp','ArrowDown'].includes(e.key)){
   e.preventDefault();
   const options=[...active.list.children],i=options.indexOf(e.target);
   options[(i+(e.key==='ArrowDown'?1:-1)+options.length)%options.length].focus();
  }
 });
 return clear;
}
