import {allianceTag} from './alliance-names.mjs?v=1';
import {rulesPath} from './alliance-rules-core.js?v=zh-1';
const keys=['title','approval','alliance','seat','unselected','unconfirmed','reason','noReason','note','unavailable','approved','pending','declined','withdrawn'];
const rows={
"zh-CN":[
  "申请状态",
  "审批结果",
  "分配的联盟",
  "已确认的席位颜色",
  "尚未选定",
  "尚未确认",
  "拒绝理由",
  "请联系转服团队了解原因。",
  "联盟选择和席位确认与申请审批是分开进行的。打开申请表时，此处显示的是最近保存的审核记录。修改个人信息并不会使您的申请获得批准。",
  "您的申请状态无法确认。您仍然可以修改申请，请联系转服团队获取最新信息。",
  "已批准",
  "待审核",
  "未批准",
  "已撤回"
],
"zh-TW":[
  "申請狀態",
  "審批結果",
  "分配的聯盟",
  "已確認的席位顏色",
  "尚未選定",
  "尚未確認",
  "拒絕理由",
  "請聯絡轉服團隊瞭解原因。",
  "聯盟選擇和席位確認與申請審批是分開進行的。開啟申請表時，此處顯示的是最近儲存的審核記錄。修改個人資訊並不會使您的申請獲得批准。",
  "您的申請狀態無法確認。您仍然可以修改申請，請聯絡轉服團隊獲取最新資訊。",
  "已批准",
  "待審核",
  "未批准",
  "已撤回"
],

 en:['Application status','Approval','Selected destination alliance','Confirmed seat colour','Not selected yet','Not confirmed yet','Reason for rejection','Contact the transfer team for the reason.','Alliance selection and seat confirmation are separate from approval. This shows the latest saved review when you open your application. Editing your details does not approve your application.','Your status could not be confirmed. You can still edit your application; contact the transfer team for an update.','Approved','Pending','Not approved','Withdrawn'],
 de:['Bewerbungsstatus','Genehmigung','Ausgewählte Zielallianz','Bestätigte Sitzfarbe','Noch nicht ausgewählt','Noch nicht bestätigt','Ablehnungsgrund','Bitte frage das Transferteam nach dem Grund.','Allianzauswahl und Sitzbestätigung sind von der Genehmigung getrennt. Beim Öffnen siehst du den zuletzt gespeicherten Stand. Änderungen an deinen Angaben genehmigen die Bewerbung nicht.','Dein Status konnte nicht bestätigt werden. Du kannst deine Bewerbung weiterhin bearbeiten. Frage das Transferteam nach einem Update.','Genehmigt','Ausstehend','Nicht genehmigt','Zurückgezogen'],
 pt:['Estado da candidatura','Aprovação','Aliança de destino selecionada','Cor da vaga confirmada','Ainda não selecionada','Ainda não confirmada','Motivo da recusa','Contacte a equipa de transferência para saber o motivo.','A seleção da aliança e a confirmação da vaga são separadas da aprovação. Ao abrir a candidatura, vê a última análise guardada. Editar os dados não aprova a candidatura.','Não foi possível confirmar o estado. Pode continuar a editar a candidatura; contacte a equipa de transferência para obter informações.','Aprovada','Pendente','Não aprovada','Retirada'],
 fr:['Statut de la candidature','Approbation','Alliance de destination choisie','Couleur de place confirmée','Pas encore choisie','Pas encore confirmée','Motif du refus','Contactez l’équipe de transfert pour connaître le motif.','Le choix de l’alliance et la confirmation de la place sont distincts de l’approbation. Le dernier examen enregistré apparaît à l’ouverture. Modifier vos informations ne valide pas la candidature.','Votre statut n’a pas pu être confirmé. Vous pouvez toujours modifier votre candidature ; contactez l’équipe de transfert pour en savoir plus.','Approuvée','En attente','Non approuvée','Retirée'],
 es:['Estado de la solicitud','Aprobación','Alianza de destino seleccionada','Color de plaza confirmado','Aún no seleccionada','Aún no confirmado','Motivo del rechazo','Contacta con el equipo de transferencias para conocer el motivo.','La selección de alianza y la confirmación de plaza son independientes de la aprobación. Al abrir la solicitud verás la última revisión guardada. Editar tus datos no aprueba la solicitud.','No se pudo confirmar tu estado. Puedes seguir editando la solicitud; contacta con el equipo de transferencias para obtener información.','Aprobada','Pendiente','No aprobada','Retirada'],
 ko:['신청 상태','승인 여부','선택된 목적지 연맹','확정된 좌석 색상','아직 선택되지 않음','아직 확정되지 않음','거절 사유','사유는 이전 담당 팀에 문의하세요.','연맹 선택과 좌석 확정은 신청 승인과 별개입니다. 신청서를 열면 가장 최근에 저장된 검토 결과가 표시됩니다. 정보를 수정해도 신청이 승인되지는 않습니다.','상태를 확인할 수 없습니다. 신청서는 계속 수정할 수 있습니다. 최신 상태는 이전 담당 팀에 문의하세요.','승인됨','대기 중','승인되지 않음','철회됨'],
 vi:['Trạng thái đơn đăng ký','Phê duyệt','Liên minh đích đã chọn','Màu suất đã xác nhận','Chưa được chọn','Chưa được xác nhận','Lý do từ chối','Liên hệ đội phụ trách chuyển máy chủ để biết lý do.','Chọn liên minh và xác nhận suất khác với phê duyệt đơn. Khi mở đơn, bạn sẽ thấy kết quả xét duyệt được lưu gần nhất. Sửa thông tin không đồng nghĩa với việc đơn được phê duyệt.','Không thể xác nhận trạng thái. Bạn vẫn có thể sửa đơn; hãy liên hệ đội phụ trách chuyển máy chủ để cập nhật.','Đã duyệt','Đang chờ','Chưa được duyệt','Đã rút'],
 ar:['حالة الطلب','الموافقة','تحالف الوجهة المحدد','لون المقعد المؤكد','لم يتم التحديد بعد','لم يتم التأكيد بعد','سبب الرفض','تواصل مع فريق النقل لمعرفة السبب.','اختيار التحالف وتأكيد المقعد منفصلان عن الموافقة. عند فتح الطلب تظهر آخر مراجعة محفوظة. تعديل بياناتك لا يعني الموافقة على الطلب.','تعذر تأكيد الحالة. يمكنك متابعة تعديل طلبك؛ تواصل مع فريق النقل للحصول على تحديث.','تمت الموافقة','قيد الانتظار','غير موافق عليه','تم سحبه']
};
const statusKeys=['Received','Pending','Under Review','Approved','Waitlisted','Declined','Withdrawn','Transferred','Unconfirmed','Gold','Purple','Blue','White'];
const statusRows={
"zh-CN":[
  "已收到",
  "待审核",
  "正在审核中",
  "已批准",
  "候补名单",
  "已拒绝",
  "已撤回",
  "已转服",
  "未确认",
  "金色",
  "紫色",
  "蓝色",
  "白色"
],
"zh-TW":[
  "已收到",
  "待審核",
  "正在審核中",
  "已批准",
  "候補名單",
  "已拒絕",
  "已撤回",
  "已轉服",
  "未確認",
  "金色",
  "紫色",
  "藍色",
  "白色"
],
en:['Received','Pending','Under review','Approved','Waitlisted','Rejected','Withdrawn','Transferred','Unconfirmed','Gold','Purple','Blue','White'],de:['Eingegangen','Ausstehend','In Prüfung','Genehmigt','Warteliste','Abgelehnt','Zurückgezogen','Transfer abgeschlossen','Unbestätigt','Gold','Violett','Blau','Weiß'],pt:['Recebida','Pendente','Em análise','Aprovada','Lista de espera','Recusada','Retirada','Transferência concluída','Não confirmada','Dourado','Roxo','Azul','Branco'],fr:['Reçue','En attente','En cours d’examen','Approuvée','Liste d’attente','Refusée','Retirée','Transfert effectué','Non confirmée','Or','Violet','Bleu','Blanc'],es:['Recibida','Pendiente','En revisión','Aprobada','Lista de espera','Rechazada','Retirada','Transferencia completada','Sin confirmar','Dorado','Morado','Azul','Blanco'],ko:['접수됨','대기 중','검토 중','승인됨','대기 명단','거절됨','철회됨','이전 완료','미확정','금색','보라색','파란색','흰색'],vi:['Đã nhận','Đang chờ','Đang xét duyệt','Đã duyệt','Danh sách chờ','Đã từ chối','Đã rút','Đã chuyển','Chưa xác nhận','Vàng','Tím','Xanh dương','Trắng'],ar:['تم الاستلام','قيد الانتظار','قيد المراجعة','تمت الموافقة','قائمة الانتظار','مرفوض','تم سحبه','تم النقل','غير مؤكد','ذهبي','بنفسجي','أزرق','أبيض']};
const reasonKeys=['no_seat','requirements','placement','information'];
const reasonRows={
"zh-CN":[
  "没有合适的席位",
  "未满足转服要求",
  "联盟/团体安排不可用",
  "申请信息不完整或未经核实"
],
"zh-TW":[
  "沒有合適的席位",
  "未滿足轉服要求",
  "聯盟/團體安排不可用",
  "申請資訊不完整或未經核實"
],
en:['No suitable seat available','Transfer requirements not met','Alliance/group placement unavailable','Application information incomplete or unverified'],de:['Kein geeigneter Sitz verfügbar','Transferanforderungen nicht erfüllt','Keine Platzierung für Allianz/Gruppe verfügbar','Bewerbungsangaben unvollständig oder nicht bestätigt'],pt:['Não há vaga adequada disponível','Requisitos de transferência não cumpridos','Não é possível acomodar a aliança/grupo','Informações da candidatura incompletas ou não verificadas'],fr:['Aucune place adaptée disponible','Conditions de transfert non remplies','Placement en alliance/groupe indisponible','Informations de candidature incomplètes ou non vérifiées'],es:['No hay una plaza adecuada disponible','No se cumplen los requisitos de transferencia','No hay ubicación disponible para la alianza/grupo','Información de la solicitud incompleta o sin verificar'],ko:['적합한 좌석이 없음','이전 요건을 충족하지 못함','연맹/그룹 배치가 불가능함','신청 정보가 불완전하거나 확인되지 않음'],vi:['Không có suất phù hợp','Chưa đáp ứng yêu cầu chuyển máy chủ','Không thể sắp xếp liên minh/nhóm','Thông tin đơn chưa đầy đủ hoặc chưa được xác minh'],ar:['لا يوجد مقعد مناسب متاح','لم تُستوفَ متطلبات النقل','لا يتوفر مكان للتحالف أو المجموعة','معلومات الطلب غير مكتملة أو غير موثقة']};
const decisionKeys=['approved','pending','declined','withdrawn'];
const decisionRows={
"zh-CN":[
  "您的转服申请已获批准。",
  "您的申请正在等待团队审核。",
  "您的申请未获批准。原因如下。",
  "您的转服申请已经撤回。"
],
"zh-TW":[
  "您的轉服申請已獲批准。",
  "您的申請正在等待團隊審核。",
  "您的申請未獲批准。原因如下。",
  "您的轉服申請已經撤回。"
],

 en:['Your transfer application has been approved.','Your application is awaiting a team decision.','Your application was not approved. See the reason below.','Your application has been withdrawn.'],
 de:['Deine Transferbewerbung wurde genehmigt.','Deine Bewerbung wartet auf eine Entscheidung des Teams.','Deine Bewerbung wurde nicht genehmigt. Den Grund findest du unten.','Deine Bewerbung wurde zurückgezogen.'],
 pt:['A sua candidatura de transferência foi aprovada.','A sua candidatura aguarda uma decisão da equipa.','A sua candidatura não foi aprovada. Consulte o motivo abaixo.','A sua candidatura foi retirada.'],
 fr:['Votre candidature de transfert a été approuvée.','Votre candidature attend une décision de l’équipe.','Votre candidature n’a pas été approuvée. Consultez le motif ci-dessous.','Votre candidature a été retirée.'],
 es:['Tu solicitud de transferencia ha sido aprobada.','Tu solicitud está pendiente de una decisión del equipo.','Tu solicitud no ha sido aprobada. Consulta el motivo a continuación.','Tu solicitud ha sido retirada.'],
 ko:['이전 신청이 승인되었습니다.','신청이 담당 팀의 결정을 기다리고 있습니다.','신청이 승인되지 않았습니다. 아래 사유를 확인하세요.','신청이 철회되었습니다.'],
 vi:['Đơn đăng ký chuyển máy chủ của bạn đã được duyệt.','Đơn của bạn đang chờ quyết định từ đội phụ trách.','Đơn của bạn không được duyệt. Xem lý do bên dưới.','Đơn của bạn đã được rút.'],
 ar:['تمت الموافقة على طلب النقل الخاص بك.','طلبك بانتظار قرار الفريق.','لم تتم الموافقة على طلبك. راجع السبب أدناه.','تم سحب طلبك.']
};
export function statusCopy(lang='en'){const selected=Object.hasOwn(rows,lang)?lang:'en';return {decisions:Object.fromEntries(decisionKeys.map((key,i)=>[key,decisionRows[selected][i]])),...Object.fromEntries(keys.map((key,i)=>[key,rows[selected][i]])),statuses:Object.fromEntries(statusKeys.map((key,i)=>[key,statusRows[selected][i]])),reasons:Object.fromEntries(reasonKeys.map((key,i)=>[key,reasonRows[selected][i]]))};}
export function rejectionMessage(data,copy){
 const message=typeof data.rejectionReasonText==='string'?data.rejectionReasonText.trim():'';
 return message||copy.reasons[data.rejectionReasonCode]||copy.noReason;
}
let snapshot=null,language='en',stopCelebration=()=>{};
export function celebrateApproval(){
 stopCelebration();
 const root=document.getElementById('application-status-summary');
 if(!root||root.hidden||snapshot?.applicationStatus!=='Approved'||snapshot?.approval!=='approved'||window.matchMedia('(prefers-reduced-motion: reduce)').matches||!root.getClientRects().length)return;
 const layer=document.createElement('div');layer.className='approval-confetti';layer.setAttribute('aria-hidden','true');root.append(layer);
 const motion=window.matchMedia('(prefers-reduced-motion: reduce)'),animations=[];
 let cleanupTimer;
 stopCelebration=()=>{clearTimeout(cleanupTimer);animations.forEach(a=>a.cancel());layer.remove();motion.removeEventListener('change',onMotion);};
 const onMotion=()=>{if(motion.matches)stopCelebration();};motion.addEventListener('change',onMotion);
 const width=root.clientWidth,height=root.clientHeight;
 for(let i=0;i<50;i++){
  const piece=document.createElement('span');piece.className='approval-confetti-piece';piece.style.left=`${Math.random()*width}px`;piece.style.setProperty('--confetti-colour',['#f4c982','#a9e4cb','#e2a0bd','#fff4ed'][i%4]);piece.style.borderRadius=i%3===0?'50%':'1px';layer.append(piece);
  const drift=(Math.random()-.5)*100;
  animations.push(piece.animate([
   {transform:'translate(0,-16px) rotate(0deg)',opacity:0},
   {transform:`translate(${drift*.1}px,${height*.05}px) rotate(30deg)`,opacity:.9,offset:.1},
   {transform:`translate(${drift*.6}px,${height*.55}px) rotate(240deg)`,opacity:.8,offset:.6},
   {transform:`translate(${drift}px,${height+16}px) rotate(550deg)`,opacity:0}
  ],{duration:2200+Math.random()*350,delay:Math.random()*400,easing:'linear',fill:'both'}));
 }
 cleanupTimer=setTimeout(stopCelebration,3000);
}
const guidelineLabels={
"zh-CN":[
  "请阅读联盟规则和指南。",
  "关于这个联盟",
  "规则与指南",
  "该联盟尚未公布相关规定。请稍后查看或联系转服团队。",
  "关闭"
],
"zh-TW":[
  "請閱讀聯盟規則和指南。",
  "關於這個聯盟",
  "規則與指南",
  "該聯盟尚未公佈相關規定。請稍後檢視或聯絡轉服團隊。",
  "關閉"
],

 en:['Please read alliance rules and guidelines.','About this alliance','Rules & guidelines','This alliance has not published its guidelines yet. Please check back or contact the transfer team.','Close'],
 de:['Bitte lies die Allianzregeln und Richtlinien.','Über diese Allianz','Regeln & Richtlinien','Diese Allianz hat ihre Richtlinien noch nicht veröffentlicht. Schau später noch einmal nach oder kontaktiere das Transferteam.','Schließen'],
 pt:['Leia as regras e diretrizes da aliança.','Sobre esta aliança','Regras e diretrizes','Esta aliança ainda não publicou suas diretrizes. Volte mais tarde ou contate a equipe de transferência.','Fechar'],
 fr:['Veuillez lire les règles et consignes de l’alliance.','À propos de cette alliance','Règles et consignes','Cette alliance n’a pas encore publié ses consignes. Revenez plus tard ou contactez l’équipe de transfert.','Fermer'],
 es:['Lee las reglas y directrices de la alianza.','Sobre esta alianza','Reglas y directrices','Esta alianza aún no ha publicado sus directrices. Vuelve más tarde o contacta con el equipo de traslados.','Cerrar'],
 ko:['연맹 규칙과 지침을 읽어주세요.','연맹 소개','규칙 및 지침','아직 이 연맹의 지침이 게시되지 않았습니다. 나중에 다시 확인하거나 이전 담당 팀에 문의하세요.','닫기'],
 vi:['Vui lòng đọc nội quy và hướng dẫn của liên minh.','Giới thiệu liên minh','Nội quy và hướng dẫn','Liên minh này chưa công bố hướng dẫn. Vui lòng kiểm tra lại sau hoặc liên hệ đội phụ trách chuyển máy chủ.','Đóng'],
 ar:['يرجى قراءة قواعد التحالف وإرشاداته.','عن هذا التحالف','القواعد والإرشادات','لم ينشر هذا التحالف إرشاداته بعد. يرجى العودة لاحقًا أو التواصل مع فريق النقل.','إغلاق']
};
export function assignedAlliance(data){return ['NvSP','NvEM','WaE','DRoN','ECKO'].includes(data?.destinationAlliance)&&!['Declined','Withdrawn','Unconfirmed'].includes(data?.applicationStatus)?data.destinationAlliance:null;}
export function localizedGuidelines(published,lang='en'){return published?.translations?.[lang]||(lang==='en'?published:null);}
export function showApplicationStatus(data,lang='en'){snapshot=data;language=lang;render();}
function render(){
 stopCelebration();
 const root=document.getElementById('application-status-summary');if(!root)return;
 const copy=statusCopy(language);root.replaceChildren();root.hidden=false;delete root.dataset.approval;
 const el=(tag,text,cls)=>{const n=document.createElement(tag);n.textContent=text;if(cls)n.className=cls;return n;};
 const header=el('div','','status-heading');header.append(el('h3',copy.title));root.append(header);
 if(!snapshot){header.append(el('p',copy.unavailable,'status-message'));return;}
 const status=statusKeys.slice(0,9).includes(snapshot.applicationStatus)?snapshot.applicationStatus:'Unconfirmed';
 const approval=decisionKeys.includes(snapshot.approval)?snapshot.approval:'pending';root.dataset.approval=approval;
 const outcome=el('div','','status-outcome');const icon=el('span',{approved:'✓',pending:'…',declined:'×',withdrawn:'–'}[approval],'status-icon');icon.setAttribute('aria-hidden','true');
 outcome.append(icon,el('strong',copy.statuses[status],'status-badge'));header.append(outcome,el('p',copy.decisions[approval],'status-message'));
 const body=el('div','','status-body'),facts=el('dl','','status-facts');
 for(const [label,value]of [[copy.alliance,allianceTag(assignedAlliance(snapshot))||copy.unselected],[copy.seat,copy.statuses[snapshot.confirmedSeat]||copy.unconfirmed]]){
  const box=el('div','');box.append(el('dt',label),el('dd',value));
  if(label===copy.alliance&&assignedAlliance(snapshot)){const link=el('a',(guidelineLabels[language]||guidelineLabels.en)[0],'alliance-guidelines-link');link.href=rulesPath(assignedAlliance(snapshot),language);link.target='_blank';link.rel='noopener';const detail=el('dd','');detail.append(link);box.append(detail);}
  facts.append(box);
 }
 body.append(facts);
 if(status==='Declined'){
  const reason=el('div','','rejection-explanation');reason.append(el('strong',copy.reason),el('p',rejectionMessage(snapshot,copy)));body.append(reason);
 }
 const decision=el('dl','','status-approval');decision.append(el('dt',copy.approval),el('dd',copy[approval]));body.append(decision,el('p',copy.note,'status-note'));root.append(body);
}
if(typeof window!=='undefined')window.Join1616Status={setLanguage(lang){language=lang;render();},stopCelebration(){stopCelebration();}};
