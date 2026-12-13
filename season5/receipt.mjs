export const receiptCopy = {
"zh-CN":{
  "wanted": "通缉",
  "invitation": "你会是下一位加入我们的玩家吗？",
  "note": "您的申请已提交。但这并不意味着转服申请已获批准。",
  "copyFallback": "选择并复制确认码，或截屏保存。"
},
"zh-TW":{
  "wanted": "通緝",
  "invitation": "你會是下一位加入我們的玩家嗎？",
  "note": "您的申請已提交。但這並不意味著轉服申請已獲批准。",
  "copyFallback": "選擇並複製確認碼，或截圖儲存。"
},

  en: {wanted:'WANTED', invitation:'Will you be our next transfer?', note:'Your application has been submitted. This is not a transfer approval.', copyFallback:'Select and copy the code, or take a screenshot.'},
  es: {wanted:'SE BUSCA', invitation:'¿Serás nuestro próximo fichaje por transferencia?', note:'Tu solicitud ha sido enviada. Esto no significa que tu transferencia esté aprobada.', copyFallback:'Selecciona y copia el código, o haz una captura de pantalla.'},
  pt: {wanted:'PROCURA-SE', invitation:'Você será nossa próxima transferência?', note:'Sua inscrição foi enviada. Isso não significa que sua transferência foi aprovada.', copyFallback:'Selecione e copie o código ou faça uma captura de tela.'},
  fr: {wanted:'AVIS DE RECHERCHE', invitation:'Serez-vous notre prochaine recrue par transfert ?', note:'Votre candidature a été envoyée. Cela ne signifie pas que votre transfert est approuvé.', copyFallback:'Sélectionnez et copiez le code, ou faites une capture d’écran.'},
  ar: {wanted:'مطلوب', invitation:'هل ستكون لاعبنا القادم عبر الانتقال؟', note:'تم إرسال طلبك. هذا لا يعني الموافقة على انتقالك.', copyFallback:'حدّد الرمز وانسخه، أو التقط لقطة شاشة.'},
  vi: {wanted:'TÌM KIẾM', invitation:'Bạn sẽ là người tiếp theo chuyển đến với chúng tôi?', note:'Đơn đăng ký của bạn đã được gửi. Điều này không có nghĩa là việc chuyển máy chủ đã được chấp thuận.', copyFallback:'Chọn và sao chép mã, hoặc chụp ảnh màn hình.'},
  ko: {wanted:'모집', invitation:'다음 전입의 주인공은 당신인가요?', note:'신청서가 제출되었습니다. 서버 이전이 승인된 것은 아닙니다.', copyFallback:'코드를 선택하여 복사하거나 스크린샷을 찍어 주세요.'},
  de: {wanted:'GESUCHT', invitation:'Wirst du unser nächster Neuzugang per Transfer?', note:'Deine Bewerbung wurde eingereicht. Das ist noch keine Transferzusage.', copyFallback:'Markiere und kopiere den Code oder mache einen Screenshot.'}
};
const escapeHTML = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const posterCopy = {
"zh-CN":{
  "season": "第五赛季",
  "keep": "保存此确认码以查看或编辑您的申请。"
},
"zh-TW":{
  "season": "第五賽季",
  "keep": "儲存此確認碼以檢視或編輯您的申請。"
},

  en: {season:'SEASON 5', keep:'Save this code to view or edit your application.'},
  es: {season:'TEMPORADA 5', keep:'Guarda este código para consultar o editar tu solicitud.'},
  pt: {season:'TEMPORADA 5', keep:'Guarde este código para consultar ou editar sua inscrição.'},
  fr: {season:'SAISON 5', keep:'Gardez ce code pour consulter ou modifier votre candidature.'},
  ar: {season:'الموسم 5', keep:'احفظ هذا الرمز لعرض طلبك أو تعديله.'},
  vi: {season:'MÙA 5', keep:'Lưu mã này để xem hoặc chỉnh sửa đơn đăng ký.'},
  ko: {season:'시즌 5', keep:'신청서를 조회하거나 수정하려면 이 코드를 저장하세요.'},
  de: {season:'SAISON 5', keep:'Speichere diesen Code, um deine Bewerbung anzusehen oder zu bearbeiten.'}
};
// Live SVG lettering keeps the original poster proportions without baking language into art.
let inkId=0;
function lettering(text, width, height, size, {shadow=false,plain=false}={}) {
  const e=escapeHTML, y=height*.78, id=`poster-ink-${++inkId}`;
  const line=`<text x="${width/2}" y="${y}" text-anchor="middle" textLength="${width-8}" lengthAdjust="spacingAndGlyphs" font-size="${size}">${e(text)}</text>`;
  return `<svg class="ww-poster-lettering${plain?' ww-lettering-plain':''}" viewBox="0 0 ${width} ${height}" preserveAspectRatio="none" aria-hidden="true" focusable="false"><defs><filter id="${id}-noise"><feTurbulence type="fractalNoise" baseFrequency=".55" numOctaves="1" seed="8"/><feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 -20 0 0 0 15.2"/></filter><mask id="${id}" maskUnits="userSpaceOnUse" x="-10" y="-20" width="${width+30}" height="${height+50}"><rect x="-10" y="-20" width="${width+30}" height="${height+50}" fill="white" filter="url(#${id}-noise)"/></mask></defs><g mask="url(#${id})">${shadow?`<g class="ww-ink-shadow" transform="translate(3 9)">${line}</g>`:''}${line}</g></svg><span class="ww-poster-sr">${e(text)}</span>`;
}
export function renderReceipt({lang, code, editing, copied, t}) {
  const copy = receiptCopy[lang] || receiptCopy.en, poster=posterCopy[lang]||posterCopy.en, e=escapeHTML;
  const status=t(editing?'changesSaved':'confirmationReceived');
  return `<main class="ww-main ww-receipt-main">
    <article class="ww-wanted-poster" aria-labelledby="wanted-receipt-title">
      <p class="ww-poster-brand" dir="ltr">${lettering('JOIN 1616',430,90,76)}</p>
      <p class="ww-poster-season">${lettering(poster.season,430,78,63)}</p>
      <p class="ww-wanted-heading">${lettering(copy.wanted,920,255,lang==='ar'?190:lang==='ko'?220:280,{shadow:true})}</p>
      <p class="ww-wanted-invitation">${lettering(copy.invitation.toLocaleUpperCase(lang),914,88,70)}</p>
      <h1 class="ww-title ww-receipt-stamp" id="wanted-receipt-title" tabindex="-1">${lettering(status.toLocaleUpperCase(lang),700,86,63)}</h1>
      <section class="ww-poster-code" aria-labelledby="wanted-code-label">
        <h2 id="wanted-code-label">${lettering(t('confirmationCodeLabel').toLocaleUpperCase(lang),590,50,44,{plain:true})}</h2>
        <bdi class="ww-receipt-code${String(code).length>19?' ww-code-long':''}" dir="ltr" tabindex="0">${e(code)}</bdi>
        <p class="ww-poster-keep">${e(poster.keep)}</p>
      </section>
    </article>
    <div class="ww-receipt-tools">
      <p class="ww-receipt-instruction">${e(poster.keep)}</p>
      <button class="ww-button ww-copy-poster" data-action="copy-code" type="button">${e(t(copied?'copyDone':'copyConfirmationCode'))}</button>
      <p class="ww-receipt-feedback" role="status">${copied?e(t('copyDone')):''}</p>
      <p class="ww-receipt-hint">${e(t('confirmationScreenshot'))}</p>
      ${editing?'':`<p class="ww-poster-note">${e(copy.note)}</p>`}
      <div class="ww-actions ww-poster-actions"><button class="ww-button" type="button" data-action="lookup">${e(t('statusLink'))}</button><a class="ww-button ww-secondary" href="./">${e(t('home'))}</a></div>
    </div>
  </main>`;
}
