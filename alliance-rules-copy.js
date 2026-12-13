export const languages={en:'English',es:'Español',pt:'Português',fr:'Français',de:'Deutsch',ko:'한국어','zh-CN':'简体中文','zh-TW':'繁體中文',vi:'Tiếng Việt',ar:'العربية'};
const keys=['back','title','copy','copied','contents','quick','full','loading','empty','error','retry','language','updated','summaryNote','linkLabel'];
const rows={
"zh-CN":[
  "加入 1616",
  "联盟规则及成员期望",
  "复制链接",
  "链接已复制",
  "本页",
  "规则速览",
  "完整规则",
  "正在加载已发布的规则……",
  "该联盟尚未以这种语言发布其规则。",
  "规则加载失败，请重试。",
  "再试一次",
  "语言",
  "已发布",
  "请阅读以下完整规则，其中包含针对个别情况的灵活措施。",
  "分享此页面"
],
"zh-TW":[
  "加入 1616",
  "聯盟規則及成員期望",
  "複製連結",
  "連結已複製",
  "本頁",
  "規則速覽",
  "完整規則",
  "正在載入已釋出的規則……",
  "該聯盟尚未以這種語言釋出其規則。",
  "規則載入失敗，請重試。",
  "再試一次",
  "語言",
  "已釋出",
  "請閱讀以下完整規則，其中包含針對個別情況的靈活措施。",
  "分享此頁面"
],

 en:['Join 1616','Alliance rules & member expectations','Copy link','Link copied','On this page','Quick reference','Full rules','Loading the published rules…','This alliance has not published its rules in this language yet.','The rules could not be loaded. Please try again.','Try again','Language','Published','Read the full rules below, including flexibility for individual circumstances.','Share this page'],
 es:['Unirse a 1616','Normas de la alianza y expectativas','Copiar enlace','Enlace copiado','En esta página','Referencia rápida','Normas completas','Cargando las normas publicadas…','Esta alianza aún no ha publicado sus normas en este idioma.','No se pudieron cargar las normas. Inténtalo de nuevo.','Reintentar','Idioma','Publicado','Lee las normas completas, incluida la flexibilidad según las circunstancias personales.','Compartir esta página'],
 pt:['Entrar em 1616','Regras da aliança e expectativas','Copiar link','Link copiado','Nesta página','Referência rápida','Regras completas','Carregando as regras publicadas…','Esta aliança ainda não publicou regras neste idioma.','Não foi possível carregar as regras. Tente novamente.','Tentar novamente','Idioma','Publicado','Leia as regras completas, incluindo a flexibilidade para circunstâncias individuais.','Compartilhar esta página'],
 fr:['Rejoindre 1616','Règles de l’alliance et attentes','Copier le lien','Lien copié','Sur cette page','Repères essentiels','Règles complètes','Chargement des règles publiées…','Cette alliance n’a pas encore publié ses règles dans cette langue.','Impossible de charger les règles. Veuillez réessayer.','Réessayer','Langue','Publié','Lisez les règles complètes, y compris la souplesse prévue pour les situations individuelles.','Partager cette page'],
 de:['1616 beitreten','Allianzregeln und Erwartungen','Link kopieren','Link kopiert','Auf dieser Seite','Kurzüberblick','Vollständige Regeln','Veröffentlichte Regeln werden geladen…','Diese Allianz hat noch keine Regeln in dieser Sprache veröffentlicht.','Die Regeln konnten nicht geladen werden. Bitte versuche es erneut.','Erneut versuchen','Sprache','Veröffentlicht','Lies die vollständigen Regeln, einschließlich der Flexibilität für individuelle Umstände.','Diese Seite teilen'],
 ko:['1616 가입','연맹 규칙 및 회원 기대 사항','링크 복사','링크 복사됨','페이지 목차','핵심 기준','전체 규칙','게시된 규칙을 불러오는 중…','이 연맹은 아직 이 언어로 규칙을 게시하지 않았습니다.','규칙을 불러올 수 없습니다. 다시 시도해 주세요.','다시 시도','언어','게시일','개인 사정에 대한 배려를 포함한 전체 규칙을 읽어주세요.','이 페이지 공유'],
 vi:['Tham gia 1616','Nội quy liên minh và kỳ vọng','Sao chép liên kết','Đã sao chép','Nội dung trang','Tiêu chuẩn nhanh','Nội quy đầy đủ','Đang tải nội quy đã công bố…','Liên minh chưa công bố nội quy bằng ngôn ngữ này.','Không tải được nội quy. Vui lòng thử lại.','Thử lại','Ngôn ngữ','Công bố','Đọc toàn bộ nội quy bên dưới, bao gồm sự linh hoạt theo hoàn cảnh cá nhân.','Chia sẻ trang này'],
 ar:['الانضمام إلى 1616','قواعد التحالف وتوقعات الأعضاء','نسخ الرابط','تم نسخ الرابط','محتويات الصفحة','مرجع سريع','القواعد الكاملة','جارٍ تحميل القواعد المنشورة…','لم ينشر هذا التحالف قواعده بهذه اللغة بعد.','تعذر تحميل القواعد. يرجى المحاولة مجددًا.','حاول مجددًا','اللغة','تاريخ النشر','اقرأ القواعد كاملة أدناه، بما فيها المرونة للظروف الفردية.','مشاركة هذه الصفحة']
};
export function rulesCopy(lang){return {...Object.fromEntries(keys.map((k,i)=>[k,(rows[lang]||rows.en)[i]])),server:({'zh-CN':'1616 服务器','zh-TW':'1616 伺服器',en:'SERVER 1616',es:'SERVIDOR 1616',pt:'SERVIDOR 1616',fr:'SERVEUR 1616',de:'SERVER 1616',ko:'서버 1616',vi:'MÁY CHỦ 1616',ar:'الخادم 1616'})[lang]||'SERVER 1616'};}
