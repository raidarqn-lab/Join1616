export const receiptCopy = {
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
export function renderReceipt({lang, code, editing, copied, t}) {
  const copy = receiptCopy[lang] || receiptCopy.en;
  const e = escapeHTML;
  return `<main class="ww-main ww-receipt-main">
    <article class="ww-wanted-poster" aria-labelledby="wanted-receipt-title">
      <p class="ww-poster-brand" dir="ltr">JOIN 1616</p>
      <p class="ww-poster-season">${e(t('season'))}</p>
      <p class="ww-wanted-heading">${e(copy.wanted)}</p>
      <p class="ww-wanted-invitation">${e(copy.invitation)}</p>
      <img class="ww-mystery-recruit" src="season5/assets/mystery-recruit.png" alt="" width="1456" height="1088">
      <h1 class="ww-title ww-receipt-stamp" id="wanted-receipt-title" tabindex="-1">${e(t(editing?'changesSaved':'confirmationReceived'))}</h1>
      <section class="ww-poster-code" aria-labelledby="wanted-code-label">
        <h2 id="wanted-code-label">${e(t('confirmationCodeLabel'))}</h2>
        <bdi class="ww-receipt-code" dir="ltr" tabindex="0">${e(code)}</bdi>
        <p class="ww-poster-keep">${e(t('keepCode'))}</p>
        <button class="ww-button ww-copy-poster" data-action="copy-code" type="button">${e(t(copied?'copyDone':'copyConfirmationCode'))}</button>
        <p class="ww-receipt-feedback" role="status">${copied?e(t('copyDone')):''}</p>
        <p class="ww-receipt-hint">${e(t('confirmationScreenshot'))}</p>
      </section>
      ${editing?'':`<p class="ww-poster-note">${e(copy.note)}</p>`}
    </article>
    <div class="ww-actions ww-poster-actions"><button class="ww-button" type="button" data-action="lookup">${e(t('statusLink'))}</button><a class="ww-button ww-secondary" href="./">${e(t('home'))}</a></div>
  </main>`;
}
