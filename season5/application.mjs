import {ACKNOWLEDGEMENT_VERSION,acknowledgementCopy} from './acknowledgement.mjs?v=zh-1';
import {alliancePreferences,preferenceCopy,preferenceLabel} from './alliance-preference.mjs?v=zh-1';
import {renderReceipt,receiptCopy} from './receipt.mjs?v=zh-1';
import {playerCopy,nameField,installNameSearch} from './player-search.mjs?v=players-1';
import {LANGUAGES,DRAFT_KEY,CODE,blankValues,validate,payloadFor,valuesFrom,restoreDraft,saveDraft} from './application-core.mjs?v=players-1';
import {uiCopy} from './ui-copy.mjs?v=zh-1';
import {sendPublicIntake} from './transport.mjs?v=players-1';
import {config} from './config.mjs';
import {icon} from './icons.mjs';
import {showApplicationStatus} from '../application-status.js';

(() => {
const root=document.getElementById('frontier-express-application');
const copy={
"zh-CN":{
  "stepYourInfo": "您的信息",
  "stepGameDetails": "游戏详情",
  "stepTransferGroup": "转服小组",
  "stepAdditional": "附加信息",
  "stepReview": "审核并提交",
  "stepLanguage": "语言",
  "stepOfFive": "步骤 {step}（共 5 步）",
  "currentServer": "你目前连接的是哪个服务器？",
  "username": "你的完整游戏内用户名是什么？",
  "allianceTag": "你目前的联盟名称/标签是什么？",
  "professionLevel": "您的职业级别是什么？",
  "killCount": "你目前的击杀数是多少？",
  "heroPower": "你的英雄总战力是多少？",
  "heroPowerHelp": "在“战力详情”中的“英雄战力”旁边输入完整数值。",
  "heroHelp1": "点击游戏左上角的个人头像。",
  "heroHelp2": "点击盾牌旁边的交叉双剑图标旁边的数值，或者点击“战力详情/信息”按钮。",
  "heroHelp3": "找到“英雄战力”标题。标题旁边的数字就是需要输入的总战力。",
  "heroHelp4": "复制完整的数字，不要包含 M 或 K。不要在下方添加类别值。",
  "heroGuideRow": "英雄战力",
  "heroGuideUse": "请输入完整数值",
  "heroGuideExample": "仅供参考。请使用您自己的游戏内数据。",
  "heroGuideTip": "主屏幕和个人资料页面上显示的战力数值包含您的部队数量，并会随着部队数量的变化而变化。英雄战力则不包含部队数量，仅显示英雄战力。本次申请请使用英雄战力总和。",
  "howToFind": "在哪里查看？",
  "gold": "金色",
  "purple": "紫色",
  "blue": "蓝色",
  "white": "白色",
  "yes": "是",
  "no": "否",
  "unsure": "不确定",
  "transferWithGroup": "您是否计划和其他玩家一起转服？",
  "transferGroupIntro": "如果您与其他玩家一同转服，请告知我们。如果是，请添加每位玩家的信息，以便我们在审核期间保持您的团队联系。",
  "transferGroupNameShort": "转服组名称",
  "expectedAdditionalPlayers": "预计会有更多玩家加入",
  "transferGroupNameHelp": "如果您是转服负责人，请创建一个简短且唯一的群组名称，并将其分享给您的群组成员。如果其他人已经告诉过您群组名称，请直接输入相同的名称。",
  "referrerUsername": "推荐人的游戏内用户名",
  "referrerAlliance": "推荐人的联盟/标签",
  "comments": "评论",
  "optional": "（选填）",
  "notProvided": "未提供",
  "reviewIntro": "提交前请仔细核对您的信息。您可以返回任何部分进行修改。",
  "back": "返回",
  "continue": "继续",
  "infoIntro": "请告诉我们你是谁，以及你目前在哪个服务器玩。",
  "statsIntro": "输入您游戏个人资料中显示的当前值。",
  "additionalIntro": "补充任何有助于 1616 团队审核您的转服申请的信息。"
},
"zh-TW":{
  "stepYourInfo": "您的資訊",
  "stepGameDetails": "遊戲詳情",
  "stepTransferGroup": "轉服小組",
  "stepAdditional": "附加資訊",
  "stepReview": "審核並提交",
  "stepLanguage": "語言",
  "stepOfFive": "步驟 {step}（共 5 步）",
  "currentServer": "你目前連線的是哪個伺服器？",
  "username": "你的完整遊戲內使用者名稱是什麼？",
  "allianceTag": "你目前的聯盟名稱/標籤是什麼？",
  "professionLevel": "您的職業級別是什麼？",
  "killCount": "你目前的擊殺數是多少？",
  "heroPower": "你的英雄總戰力是多少？",
  "heroPowerHelp": "在“戰力詳情”中的“英雄戰力”旁邊輸入完整數值。",
  "heroHelp1": "點選遊戲左上角的個人頭像。",
  "heroHelp2": "點選盾牌旁邊的交叉雙劍圖示旁邊的數值，或者點選“戰力詳情/資訊”按鈕。",
  "heroHelp3": "找到“英雄戰力”標題。標題旁邊的數字就是需要輸入的總戰力。",
  "heroHelp4": "複製完整的數字，不要包含 M 或 K。不要在下方新增類別值。",
  "heroGuideRow": "英雄戰力",
  "heroGuideUse": "請輸入完整數值",
  "heroGuideExample": "僅供參考。請使用您自己的遊戲內資料。",
  "heroGuideTip": "主螢幕和個人資料頁面上顯示的戰力數值包含您的部隊數量，並會隨著部隊數量的變化而變化。英雄戰力則不包含部隊數量，僅顯示英雄戰力。本次申請請使用英雄戰力總和。",
  "howToFind": "在哪裡檢視？",
  "gold": "金色",
  "purple": "紫色",
  "blue": "藍色",
  "white": "白色",
  "yes": "是",
  "no": "否",
  "unsure": "不確定",
  "transferWithGroup": "您是否計劃和其他玩家一起轉服？",
  "transferGroupIntro": "如果您與其他玩家一同轉服，請告知我們。如果是，請新增每位玩家的資訊，以便我們在審核期間保持您的團隊聯絡。",
  "transferGroupNameShort": "轉服組名稱",
  "expectedAdditionalPlayers": "預計會有更多玩家加入",
  "transferGroupNameHelp": "如果您是轉服負責人，請建立一個簡短且唯一的群組名稱，並將其分享給您的群組成員。如果其他人已經告訴過您群組名稱，請直接輸入相同的名稱。",
  "referrerUsername": "推薦人的遊戲內使用者名稱",
  "referrerAlliance": "推薦人的聯盟/標籤",
  "comments": "評論",
  "optional": "（選填）",
  "notProvided": "未提供",
  "reviewIntro": "提交前請仔細核對您的資訊。您可以返回任何部分進行修改。",
  "back": "返回",
  "continue": "繼續",
  "infoIntro": "請告訴我們你是誰，以及你目前在哪個伺服器玩。",
  "statsIntro": "輸入您遊戲個人資料中顯示的當前值。",
  "additionalIntro": "補充任何有助於 1616 團隊審核您的轉服申請的資訊。"
},
"en": {"stepYourInfo": "Your Information", "stepGameDetails": "Game Details", "stepTransferGroup": "Transfer Group", "stepAdditional": "Additional Information", "stepReview": "Review & Submit", "stepLanguage": "Language", "stepOfFive": "Step {step} of 5", "currentServer": "What server are you currently on?", "username": "What is your full in-game username?", "allianceTag": "What is your current alliance name / tag?", "professionLevel": "What is your profession level?", "killCount": "What is your current kill count?", "heroPower": "What is your total HERO power?", "heroPowerHelp": "Enter the full number beside Hero Power in Power Details.", "heroHelp1": "Tap your profile picture in the top-left corner of the game.", "heroHelp2": "Tap the power number beside the shield with crossed swords, or its Power Details / Info button.", "heroHelp3": "Find the Hero Power header. The number beside that header is the total to enter.", "heroHelp4": "Copy the full number, without M or K. Do not add the category values underneath.", "heroGuideRow": "Hero Power", "heroGuideUse": "Enter this total", "heroGuideExample": "Illustration only. Use your own in-game numbers.", "heroGuideTip": "The large power number on your main screen and profile includes your troops and can change as your troop count changes. Hero Power measures your heroes without troop count. Use the Hero Power header total for this application.", "howToFind": "How to find this", "gold": "Gold", "purple": "Purple", "blue": "Blue", "white": "White", "yes": "Yes", "no": "No", "unsure": "Unsure", "transferWithGroup": "Are you hoping to transfer with a group of people from your server?", "transferGroupIntro": "Let us know if you are transferring with other players. If so, add each player so we can keep your group connected during review.", "transferGroupNameShort": "Transfer Group Name", "expectedAdditionalPlayers": "Expected additional players", "transferGroupNameHelp": "If you are the transfer lead, create one short, unique group name and share it with your group. If someone already gave you the name, enter it exactly the same way.", "referrerUsername": "Referrer's in-game username", "referrerAlliance": "Referrer's alliance / tag", "comments": "Comments", "optional": "(Optional)", "notProvided": "Not provided", "reviewIntro": "Review your information before submitting. You can go back to any section to make changes.", "back": "Back", "continue": "Continue", "infoIntro": "Tell us who you are and where you are currently playing.", "statsIntro": "Enter the current values shown in your game profile.", "additionalIntro": "Add anything else that would help the 1616 team review your transfer request."}, "es": {"stepYourInfo": "Tu información", "stepGameDetails": "Datos del juego", "stepTransferGroup": "Grupo de transferencia", "stepAdditional": "Información adicional", "stepReview": "Revisar y enviar", "stepLanguage": "Idioma", "stepOfFive": "Paso {step} de 5", "currentServer": "¿En qué servidor estás actualmente?", "username": "¿Cuál es tu nombre de usuario completo en el juego?", "allianceTag": "¿Cuál es el nombre o etiqueta de tu alianza actual?", "professionLevel": "¿Cuál es tu nivel de profesión?", "killCount": "¿Cuál es tu número actual de bajas?", "heroPower": "¿Cuál es tu poder total de HÉROES?", "heroPowerHelp": "Introduce el número completo junto a Poder de Héroes en Detalles de Poder.", "heroHelp1": "Toca tu foto de perfil en la esquina superior izquierda del juego.", "heroHelp2": "Toca el número de poder junto al escudo con espadas cruzadas, o su botón de Detalles de Poder / Información.", "heroHelp3": "Busca el encabezado Poder de Héroes. El número junto a ese encabezado es el total que debes introducir.", "heroHelp4": "Copia el número completo, sin M ni K. No sumes los valores de las categorías que aparecen debajo.", "heroGuideRow": "Poder de Héroes", "heroGuideUse": "Introduce este total", "heroGuideExample": "Solo es una ilustración. Usa tus propios números del juego.", "heroGuideTip": "El número grande de poder en la pantalla principal y en tu perfil incluye tus tropas y puede cambiar cuando cambia su cantidad. El Poder de Héroes mide a tus héroes sin contar las tropas. Para esta solicitud, usa el total del encabezado Poder de Héroes.", "howToFind": "Cómo encontrarlo", "gold": "Dorado", "purple": "Morado", "blue": "Azul", "white": "Blanco", "yes": "Sí", "no": "No", "unsure": "No estoy seguro/a", "transferWithGroup": "¿Esperas transferirte con un grupo de personas de tu servidor?", "transferGroupIntro": "Dinos si te transfieres con otras personas. Si es así, añade a cada jugador para mantener el grupo conectado durante la revisión.", "transferGroupNameShort": "Nombre del grupo", "expectedAdditionalPlayers": "Jugadores adicionales esperados", "transferGroupNameHelp": "Si eres el líder, crea un nombre corto y único y comparte exactamente ese nombre con todos. No uses el nombre de tu alianza. Si no eres el líder, introduce exactamente el nombre que te dio tu líder. Todo el grupo debe usar el mismo nombre.", "referrerUsername": "Usuario en el juego de quien te recomendó", "referrerAlliance": "Alianza / tag de quien te recomendó", "comments": "Comentarios", "optional": "(Opcional)", "notProvided": "No proporcionado", "reviewIntro": "Revisa tu información antes de enviarla. Puedes volver a cualquier sección para hacer cambios.", "back": "Atrás", "continue": "Continuar", "infoIntro": "Cuéntanos quién eres y dónde juegas actualmente.", "statsIntro": "Introduce los valores actuales que aparecen en tu perfil del juego.", "additionalIntro": "Añade cualquier dato que pueda ayudar al equipo de 1616 a revisar tu solicitud."}, "pt": {"stepYourInfo": "Suas informações", "stepGameDetails": "Dados do jogo", "stepTransferGroup": "Grupo de transferência", "stepAdditional": "Informações adicionais", "stepReview": "Revisar e enviar", "stepLanguage": "Idioma", "stepOfFive": "Etapa {step} de 5", "currentServer": "Em qual servidor você está atualmente?", "username": "Qual é o seu nome de usuário completo no jogo?", "allianceTag": "Qual é o nome ou a tag da sua aliança atual?", "professionLevel": "Qual é o seu nível de profissão?", "killCount": "Qual é o seu número atual de eliminações?", "heroPower": "Qual é o seu poder total de HERÓIS?", "heroPowerHelp": "Informe o número completo ao lado de Poder de Heróis em Detalhes de Poder.", "heroHelp1": "Toque na sua foto de perfil no canto superior esquerdo do jogo.", "heroHelp2": "Toque no número de poder ao lado do escudo com espadas cruzadas, ou no botão Detalhes de Poder / Informações.", "heroHelp3": "Encontre o cabeçalho Poder de Heróis. O número ao lado dele é o total que você deve informar.", "heroHelp4": "Copie o número completo, sem M ou K. Não some os valores das categorias abaixo.", "heroGuideRow": "Poder de Heróis", "heroGuideUse": "Informe este total", "heroGuideExample": "Apenas uma ilustração. Use seus próprios números do jogo.", "heroGuideTip": "O número grande de poder na tela principal e no perfil inclui suas tropas e pode mudar conforme a quantidade delas muda. O Poder de Heróis mede seus heróis sem contar as tropas. Nesta inscrição, use o total do cabeçalho Poder de Heróis.", "howToFind": "Como encontrar", "gold": "Dourado", "purple": "Roxo", "blue": "Azul", "white": "Branco", "yes": "Sim", "no": "Não", "unsure": "Não tenho certeza", "transferWithGroup": "Você espera se transferir com um grupo de pessoas do seu servidor?", "transferGroupIntro": "Informe se você está se transferindo com outros jogadores. Se sim, adicione cada pessoa para mantermos o grupo conectado durante a análise.", "transferGroupNameShort": "Nome do grupo", "expectedAdditionalPlayers": "Jogadores adicionais esperados", "transferGroupNameHelp": "Se você é o líder, crie um nome curto e único e compartilhe exatamente esse nome com todos. Não use o nome da aliança. Se você não é o líder, digite exatamente o nome que recebeu. Todos devem usar o mesmo nome.", "referrerUsername": "Nome de usuário de quem indicou", "referrerAlliance": "Aliança / tag de quem indicou", "comments": "Comentários", "optional": "(Opcional)", "notProvided": "Não informado", "reviewIntro": "Revise suas informações antes de enviar. Você pode voltar a qualquer seção para fazer alterações.", "back": "Voltar", "continue": "Continuar", "infoIntro": "Conte quem você é e onde joga atualmente.", "statsIntro": "Insira os valores atuais mostrados no seu perfil do jogo.", "additionalIntro": "Adicione qualquer informação que possa ajudar a equipe 1616 a avaliar sua solicitação."}, "fr": {"stepYourInfo": "Vos informations", "stepGameDetails": "Données du jeu", "stepTransferGroup": "Groupe de transfert", "stepAdditional": "Informations supplémentaires", "stepReview": "Vérifier et envoyer", "stepLanguage": "Langue", "stepOfFive": "Étape {step} sur 5", "currentServer": "Sur quel serveur êtes-vous actuellement ?", "username": "Quel est votre nom d’utilisateur complet dans le jeu ?", "allianceTag": "Quel est le nom ou le tag de votre alliance actuelle ?", "professionLevel": "Quel est votre niveau de profession ?", "killCount": "Quel est votre nombre actuel d’éliminations ?", "heroPower": "Quelle est votre puissance totale de HÉROS ?", "heroPowerHelp": "Saisissez le nombre complet à côté de Puissance des héros dans Détails de puissance.", "heroHelp1": "Touchez votre photo de profil en haut à gauche du jeu.", "heroHelp2": "Touchez le nombre de puissance à côté du bouclier avec les épées croisées, ou le bouton Détails de puissance / Informations.", "heroHelp3": "Repérez l’en-tête Puissance des héros. Le nombre à côté est le total à saisir.", "heroHelp4": "Copiez le nombre complet, sans M ni K. N’additionnez pas les valeurs des catégories en dessous.", "heroGuideRow": "Puissance des héros", "heroGuideUse": "Saisissez ce total", "heroGuideExample": "Illustration uniquement. Utilisez vos propres nombres dans le jeu.", "heroGuideTip": "Le grand nombre de puissance sur l’écran principal et le profil inclut vos troupes et peut varier avec leur nombre. La Puissance des héros mesure vos héros sans compter les troupes. Pour cette demande, utilisez le total de l’en-tête Puissance des héros.", "howToFind": "Comment la trouver", "gold": "Or", "purple": "Violet", "blue": "Bleu", "white": "Blanc", "yes": "Oui", "no": "Non", "unsure": "Incertain", "transferWithGroup": "Souhaitez-vous vous transférer avec un groupe de joueurs de votre serveur ?", "transferGroupIntro": "Indiquez si vous vous transférez avec d’autres joueurs. Si oui, ajoutez chaque joueur afin que nous puissions garder le groupe lié pendant l’examen.", "transferGroupNameShort": "Nom du groupe", "expectedAdditionalPlayers": "Joueurs supplémentaires prévus", "transferGroupNameHelp": "Si vous êtes responsable, créez un nom court et unique et partagez exactement ce nom avec tous. N’utilisez pas le nom de votre alliance. Sinon, saisissez exactement le nom donné par votre responsable. Tout le groupe doit utiliser le même nom.", "referrerUsername": "Nom d’utilisateur du parrain", "referrerAlliance": "Alliance / tag du parrain", "comments": "Commentaires", "optional": "(Facultatif)", "notProvided": "Non renseigné", "reviewIntro": "Vérifiez vos informations avant l’envoi. Vous pouvez revenir à n’importe quelle section pour les modifier.", "back": "Retour", "continue": "Continuer", "infoIntro": "Indiquez-nous qui vous êtes et où vous jouez actuellement.", "statsIntro": "Saisissez les valeurs actuelles affichées dans votre profil de jeu.", "additionalIntro": "Ajoutez tout renseignement pouvant aider l’équipe 1616 à examiner votre demande."}, "ar": {"stepYourInfo": "معلوماتك", "stepGameDetails": "تفاصيل اللعبة", "stepTransferGroup": "مجموعة الانتقال", "stepAdditional": "معلومات إضافية", "stepReview": "المراجعة والإرسال", "stepLanguage": "اللغة", "stepOfFive": "الخطوة {step} من 5", "currentServer": "ما هو السيرفر الذي تتواجد عليه حاليًا؟", "username": "ما هو اسم المستخدم الكامل داخل اللعبة؟", "allianceTag": "ما اسم أو وسم التحالف الحالي؟", "professionLevel": "ما هو مستوى مهنتك؟", "killCount": "ما هو عدد القتلى الحالي لديك؟", "heroPower": "ما هو إجمالي قوة الأبطال لديك؟", "heroPowerHelp": "أدخل الرقم الكامل بجانب قوة الأبطال في تفاصيل القوة.", "heroHelp1": "اضغط على صورة ملفك الشخصي في الزاوية العلوية اليسرى من اللعبة.", "heroHelp2": "اضغط على رقم القوة بجانب الدرع ذي السيفين المتقاطعين، أو على زر تفاصيل القوة / المعلومات بجانبه.", "heroHelp3": "ابحث عن عنوان قوة الأبطال. الرقم بجانب هذا العنوان هو الإجمالي المطلوب إدخاله.", "heroHelp4": "انسخ الرقم كاملًا دون M أو K. لا تجمع قيم الفئات الموجودة تحته.", "heroGuideRow": "قوة الأبطال", "heroGuideUse": "أدخل هذا الإجمالي", "heroGuideExample": "رسم توضيحي فقط. استخدم أرقامك الخاصة من اللعبة.", "heroGuideTip": "يشمل رقم القوة الكبير في الشاشة الرئيسية وملفك الشخصي قواتك، وقد يتغير بتغير عددها. تقيس قوة الأبطال أبطالك دون احتساب عدد القوات. استخدم إجمالي عنوان قوة الأبطال في هذا الطلب.", "howToFind": "كيفية العثور عليه", "gold": "ذهبي", "purple": "بنفسجي", "blue": "أزرق", "white": "أبيض", "yes": "نعم", "no": "لا", "unsure": "غير متأكد", "transferWithGroup": "هل تأمل في الانتقال مع مجموعة من الأشخاص من سيرفرك؟", "transferGroupIntro": "أخبرنا إذا كنت ستنتقل مع لاعبين آخرين. إذا نعم، أضف كل لاعب حتى نبقي مجموعتك مرتبطة أثناء المراجعة.", "transferGroupNameShort": "اسم مجموعة الانتقال", "expectedAdditionalPlayers": "عدد اللاعبين الإضافيين المتوقع", "transferGroupNameHelp": "إذا كنت القائد، أنشئ اسمًا قصيرًا وفريدًا وشاركه بنفس الصيغة مع الجميع. لا تستخدم اسم التحالف. إذا لم تكن القائد، أدخل الاسم نفسه الذي أعطاك إياه القائد. يجب على الجميع استخدام الاسم نفسه.", "referrerUsername": "اسم المستخدم داخل اللعبة للشخص الذي أحالك", "referrerAlliance": "تحالف / وسم الشخص الذي أحالك", "comments": "التعليقات", "optional": "(اختياري)", "notProvided": "غير متوفر", "reviewIntro": "راجع معلوماتك قبل الإرسال. يمكنك العودة إلى أي قسم لإجراء تغييرات.", "back": "رجوع", "continue": "متابعة", "infoIntro": "أخبرنا من أنت وأين تلعب حاليًا.", "statsIntro": "أدخل القيم الحالية الظاهرة في ملفك داخل اللعبة.", "additionalIntro": "أضف أي معلومات أخرى قد تساعد فريق 1616 في مراجعة طلبك."}, "vi": {"stepYourInfo": "Thông tin của bạn", "stepGameDetails": "Thông tin game", "stepTransferGroup": "Nhóm chuyển server", "stepAdditional": "Thông tin bổ sung", "stepReview": "Kiểm tra & gửi", "stepLanguage": "Ngôn ngữ", "stepOfFive": "Bước {step} / 5", "currentServer": "Bạn hiện đang ở server nào?", "username": "Tên người dùng đầy đủ trong game của bạn là gì?", "allianceTag": "Tên hoặc tag liên minh hiện tại của bạn là gì?", "professionLevel": "Cấp độ nghề nghiệp của bạn là bao nhiêu?", "killCount": "Số lượng tiêu diệt hiện tại của bạn là bao nhiêu?", "heroPower": "Tổng sức mạnh ANH HÙNG của bạn là bao nhiêu?", "heroPowerHelp": "Nhập đầy đủ con số bên cạnh Sức Mạnh Tướng trong Chi Tiết Sức Mạnh.", "heroHelp1": "Nhấn vào ảnh hồ sơ ở góc trên bên trái của trò chơi.", "heroHelp2": "Nhấn vào số sức mạnh cạnh biểu tượng khiên và hai thanh kiếm bắt chéo, hoặc nút Chi Tiết Sức Mạnh / Thông Tin bên cạnh.", "heroHelp3": "Tìm tiêu đề Sức Mạnh Tướng. Con số bên cạnh tiêu đề là tổng cần nhập.", "heroHelp4": "Chép đầy đủ con số, không dùng M hoặc K. Không cộng thêm các giá trị thành phần bên dưới.", "heroGuideRow": "Sức Mạnh Tướng", "heroGuideUse": "Nhập tổng này", "heroGuideExample": "Chỉ là hình minh họa. Hãy dùng số liệu của bạn trong trò chơi.", "heroGuideTip": "Số sức mạnh lớn trên màn hình chính và hồ sơ bao gồm quân lính, nên có thể thay đổi theo số lượng quân. Sức Mạnh Tướng đo sức mạnh các tướng mà không tính số lượng quân. Trong đơn này, hãy dùng tổng ở tiêu đề Sức Mạnh Tướng.", "howToFind": "Cách tìm", "gold": "Vàng", "purple": "Tím", "blue": "Xanh dương", "white": "Trắng", "yes": "Có", "no": "Không", "unsure": "Không chắc", "transferWithGroup": "Bạn có muốn chuyển cùng một nhóm người từ server của bạn không?", "transferGroupIntro": "Cho chúng tôi biết bạn có chuyển cùng người chơi khác không. Nếu có, hãy thêm từng người để chúng tôi có thể giữ nhóm của bạn được liên kết khi xét duyệt.", "transferGroupNameShort": "Tên Nhóm Chuyển Server", "expectedAdditionalPlayers": "Số người chơi bổ sung dự kiến", "transferGroupNameHelp": "Nếu bạn là trưởng nhóm, hãy tạo một tên ngắn, độc đáo và chia sẻ chính xác tên đó với mọi người. Không dùng tên liên minh. Nếu bạn không phải trưởng nhóm, hãy nhập chính xác tên nhóm mà trưởng nhóm đã gửi. Mọi người phải dùng cùng một tên.", "referrerUsername": "Tên trong game của người giới thiệu", "referrerAlliance": "Liên minh / tag của người giới thiệu", "comments": "Nhận xét", "optional": "(Không bắt buộc)", "notProvided": "Không cung cấp", "reviewIntro": "Kiểm tra thông tin trước khi gửi. Bạn có thể quay lại bất kỳ phần nào để chỉnh sửa.", "back": "Quay lại", "continue": "Tiếp tục", "infoIntro": "Hãy cho chúng tôi biết bạn là ai và hiện đang chơi ở đâu.", "statsIntro": "Nhập các giá trị hiện tại hiển thị trong hồ sơ game của bạn.", "additionalIntro": "Thêm bất kỳ thông tin nào có thể giúp đội 1616 xem xét yêu cầu chuyển của bạn."}, "ko": {"stepYourInfo": "내 정보", "stepGameDetails": "게임 정보", "stepTransferGroup": "이전 그룹", "stepAdditional": "추가 정보", "stepReview": "검토 및 제출", "stepLanguage": "언어", "stepOfFive": "5단계 중 {step}단계", "currentServer": "현재 어느 서버에 계신가요?", "username": "게임 내 전체 사용자 이름은 무엇인가요?", "allianceTag": "현재 연합 이름 / 태그는 무엇인가요?", "professionLevel": "직업 레벨은 얼마인가요?", "killCount": "현재 처치 수는 얼마인가요?", "heroPower": "총 영웅 전투력은 얼마인가요?", "heroPowerHelp": "전투력 상세 정보에서 영웅 전투력 옆에 표시된 전체 숫자를 입력하세요.", "heroHelp1": "게임 화면 왼쪽 위의 프로필 사진을 누르세요.", "heroHelp2": "교차된 두 검과 방패 아이콘 옆의 전투력 숫자 또는 전투력 상세 정보 / 정보 버튼을 누르세요.", "heroHelp3": "영웅 전투력 제목을 찾으세요. 제목 옆의 숫자가 입력해야 할 총합입니다.", "heroHelp4": "M이나 K 없이 전체 숫자를 입력하세요. 아래 세부 항목의 값을 다시 더하지 마세요.", "heroGuideRow": "영웅 전투력", "heroGuideUse": "이 총합을 입력하세요", "heroGuideExample": "설명용 예시입니다. 게임에 표시된 본인의 숫자를 사용하세요.", "heroGuideTip": "메인 화면과 프로필의 큰 전투력 숫자에는 병력이 포함되므로 병력 수에 따라 달라질 수 있습니다. 영웅 전투력은 병력 수를 제외한 영웅의 전투력을 나타냅니다. 이 신청서에는 영웅 전투력 제목 옆의 총합을 입력하세요.", "howToFind": "확인 방법", "gold": "골드", "purple": "보라색", "blue": "파란색", "white": "흰색", "yes": "예", "no": "아니요", "unsure": "불확실", "transferWithGroup": "서버의 다른 사람들과 함께 이동하시기를 원하시나요?", "transferGroupIntro": "다른 플레이어와 함께 이동하는지 알려주세요. 함께 이동한다면 각 플레이어를 추가하여 검토 중에도 그룹을 연결해 두겠습니다.", "transferGroupNameShort": "이동 그룹 이름", "expectedAdditionalPlayers": "예상 추가 플레이어 수", "transferGroupNameHelp": "그룹 리더라면 짧고 고유한 이름을 만든 뒤 모든 사람에게 정확히 같은 이름을 공유하세요. 연맹 이름은 사용하지 마세요. 리더가 아니라면 리더가 준 정확한 이름을 입력하세요. 모두 같은 이름을 사용해야 합니다.", "referrerUsername": "추천인의 게임 내 사용자명", "referrerAlliance": "추천인의 연맹 / 태그", "comments": "의견", "optional": "(선택 사항)", "notProvided": "미입력", "reviewIntro": "제출 전에 정보를 확인하세요. 변경하려면 어느 섹션으로든 돌아갈 수 있습니다.", "back": "뒤로", "continue": "계속", "infoIntro": "현재 누구이며 어디에서 플레이하고 있는지 알려주세요.", "statsIntro": "게임 프로필에 표시된 현재 수치를 입력하세요.", "additionalIntro": "1616 팀이 이전 요청을 검토하는 데 도움이 될 정보를 추가해 주세요."}, "de": {"stepYourInfo": "Deine Informationen", "stepGameDetails": "Spieldaten", "stepTransferGroup": "Transfergruppe", "stepAdditional": "Zusätzliche Informationen", "stepReview": "Prüfen & senden", "stepLanguage": "Sprache", "stepOfFive": "Schritt {step} von 5", "currentServer": "Auf welchem Server bist du derzeit?", "username": "Wie lautet dein vollständiger In-Game-Benutzername?", "allianceTag": "Wie lautet dein aktueller Allianzname / Tag?", "professionLevel": "Was ist dein Berufslevel?", "killCount": "Wie viele Einheiten hast du insgesamt getötet (Kills)?", "heroPower": "Wie hoch ist deine gesamte HELDENSTÄRKE?", "heroPowerHelp": "Gib die vollständige Zahl neben Heldenstärke in den Stärkedetails ein.", "heroHelp1": "Tippe oben links im Spiel auf dein Profilbild.", "heroHelp2": "Tippe auf die Stärkezahl neben dem Schild mit den gekreuzten Schwertern oder auf die Schaltfläche Stärkedetails / Info daneben.", "heroHelp3": "Suche die Überschrift Heldenstärke. Die Zahl daneben ist die Summe, die du eingeben sollst.", "heroHelp4": "Übernimm die vollständige Zahl ohne M oder K. Addiere die darunterstehenden Einzelwerte nicht dazu.", "heroGuideRow": "Heldenstärke", "heroGuideUse": "Diese Summe eingeben", "heroGuideExample": "Nur eine Abbildung. Verwende deine eigenen Zahlen aus dem Spiel.", "heroGuideTip": "Die große Stärkezahl auf dem Hauptbildschirm und im Profil enthält deine Truppen und kann sich mit deren Anzahl ändern. Heldenstärke misst deine Helden ohne die Truppenanzahl. Verwende für diese Bewerbung die Summe neben der Überschrift Heldenstärke.", "howToFind": "So findest du es", "gold": "Gold", "purple": "Lila", "blue": "Blau", "white": "Weiß", "yes": "Ja", "no": "Nein", "unsure": "Unsicher", "transferWithGroup": "Möchtest du dich mit einer Gruppe von Personen von deinem Server transferieren?", "transferGroupIntro": "Sag uns, ob du mit anderen Spielern wechselst. Wenn ja, füge jeden Spieler hinzu, damit wir eure Gruppe bei der Prüfung zusammenhalten können.", "transferGroupNameShort": "Transfergruppenname", "expectedAdditionalPlayers": "Erwartete zusätzliche Spieler", "transferGroupNameHelp": "Wenn du die Gruppe leitest, erstelle einen kurzen, eindeutigen Namen und teile exakt diesen Namen mit allen. Verwende nicht den Allianznamen. Wenn du nicht leitest, gib exakt den Namen ein, den du erhalten hast. Alle müssen denselben Namen verwenden.", "referrerUsername": "Ingame-Name der empfehlenden Person", "referrerAlliance": "Allianz / Tag der empfehlenden Person", "comments": "Kommentare", "optional": "(Optional)", "notProvided": "Nicht angegeben", "reviewIntro": "Prüfe deine Angaben vor dem Absenden. Du kannst jederzeit zu einem Abschnitt zurückkehren und Änderungen vornehmen.", "back": "Zurück", "continue": "Weiter", "infoIntro": "Sag uns, wer du bist und wo du aktuell spielst.", "statsIntro": "Trage die aktuellen Werte aus deinem Spielprofil ein.", "additionalIntro": "Füge alles hinzu, was dem 1616-Team bei der Prüfung deiner Transferanfrage helfen könnte."}};
const custom={
"zh-CN":{
  "season": "第五赛季 · 狂野西部",
  "frontierTitle": "你的下一个前沿",
  "welcome": "欢迎来到1616。让我们开始您的申请吧。",
  "expressTitle": "边疆快运",
  "progress": "申请进度",
  "trailNote": "一步一步来。提交前你可以随时返回查看任何部分。",
  "noteTitle": "填写提示",
  "previewOnly": "设计预览 · 尚未提交任何内容",
  "finishPreview": "完成预览",
  "previewFinished": "预览完成。尚未提交任何申请。",
  "totalHeroPower": "英雄总战力",
  "heroFormat": "逗号会自动添加。请输入所有数字，请勿使用 M 或 K。",
  "heroFullError": "请输入您的完整英雄战力值，以正整数形式表示。请勿使用 M、K 或小数。",
  "beforeTitle": "出发前",
  "beforeLead": "以下是我们对本赛季加入 1616 的玩家的要求。",
  "anticipated": "预期最低值",
  "killsBenchmark": "击杀数（250万）",
  "professionBenchmark": "专业级别",
  "belowTitle": "比这些数字略低一些？",
  "belowBody": "欢迎您继续申请。由于转服名额有限，我们将优先审核符合这些标准的申请人，然后根据剩余名额考虑条件稍低的申请人。",
  "demandBody": "上个转服窗口期间，有超过 600 名玩家表示了兴趣，我们预计本赛季的需求会更大。",
  "beginApplication": "开始我的申请",
  "revisitIntro": "我们正在寻找什么",
  "journeyReady": "您的申请之旅即将开始。",
  "heroAccuracyTitle": "准确性至关重要",
  "heroAccuracyBody": "我们将使用此数值审核您的申请。请从“战力详情”中复制准确的英雄总战力，包括所有数字。请勿使用您的总战力或四舍五入后的估算值。",
  "professionHelp1": "点击游戏左上角的个人头像。",
  "professionHelp2": "在玩家名称下方的统计数据行中，您可以在战力和击杀数旁边找到您的职业徽章（工程师或战争统领）。",
  "professionHelp3": "输入职业徽章旁边的等级数字。",
  "professionHelpTip": "您的总部等级会显示在玩家名称旁边，并且是一个不同的数字。您也可以在职业大厅 → 职业中查看您的职业等级。",
  "killsHelp1": "点击游戏左上角的个人头像。",
  "killsHelp2": "在玩家名称下方的统计数据行中，找到位于力量和职业徽章之间的交叉双枪图标。",
  "killsHelp3": "完全复制此图标旁边的数字，包括任何字母后缀（例如 25.1M）。",
  "killsHelpTip": "使用你击杀敌军的总数。僵尸击杀数、活动积分和单场战斗的击杀数是不同的统计数据。",
  "killsDisplayHint": "请输入您个人资料中显示的值，例如 25.1M。",
  "killsExample": "例如：2510万",
  "professionExample": "例如 100",
  "currentServer": "你目前在哪个服务器上玩游戏？",
  "currentServerHint": "选择您要离开的服务器以加入 1616。",
  "currentServerPlaceholder": "选择您当前的服务器",
  "identityNoticeTitle": "请确保您的申请信息保持最新。",
  "identityNoticeBody": "请尽量在本赛季保持相同的游戏内用户名。如果您更改了用户名，请返回申请页面更新用户名，或通知1616招募团队。如果您在转服期结束前更换了阵营，也请执行相同的操作。",
  "identityNoticeRisk": "如果您的信息不再匹配，我们可能无法识别您的申请并接受您的转服。",
  "editingCodeNote": "提交申请后，您将收到一个确认码。请保存此确认码，以便日后返回并更新您的申请。"
},
"zh-TW":{
  "season": "第五賽季 · 狂野西部",
  "frontierTitle": "你的下一個前沿",
  "welcome": "歡迎來到1616。讓我們開始您的申請吧。",
  "expressTitle": "邊疆快運",
  "progress": "申請進度",
  "trailNote": "一步一步來。提交前你可以隨時返回檢視任何部分。",
  "noteTitle": "填寫提示",
  "previewOnly": "設計預覽 · 尚未提交任何內容",
  "finishPreview": "完成預覽",
  "previewFinished": "預覽完成。尚未提交任何申請。",
  "totalHeroPower": "英雄總戰力",
  "heroFormat": "逗號會自動新增。請輸入所有數字，請勿使用 M 或 K。",
  "heroFullError": "請輸入您的完整英雄戰力值，以正整數形式表示。請勿使用 M、K 或小數。",
  "beforeTitle": "出發前",
  "beforeLead": "以下是我們對本賽季加入 1616 的玩家的要求。",
  "anticipated": "預期最低值",
  "killsBenchmark": "擊殺數（250萬）",
  "professionBenchmark": "專業級別",
  "belowTitle": "比這些數字略低一些？",
  "belowBody": "歡迎您繼續申請。由於轉服名額有限，我們將優先審核符合這些標準的申請人，然後根據剩餘名額考慮條件稍低的申請人。",
  "demandBody": "上個轉服視窗期間，有超過 600 名玩家表示了興趣，我們預計本賽季的需求會更大。",
  "beginApplication": "開始我的申請",
  "revisitIntro": "我們正在尋找什麼",
  "journeyReady": "您的申請之旅即將開始。",
  "heroAccuracyTitle": "準確性至關重要",
  "heroAccuracyBody": "我們將使用此數值審核您的申請。請從“戰力詳情”中複製準確的英雄總戰力，包括所有數字。請勿使用您的總戰力或四捨五入後的估算值。",
  "professionHelp1": "點選遊戲左上角的個人頭像。",
  "professionHelp2": "在玩家名稱下方的統計資料行中，您可以在戰力和擊殺數旁邊找到您的職業徽章（工程師或戰爭統領）。",
  "professionHelp3": "輸入職業徽章旁邊的等級數字。",
  "professionHelpTip": "您的總部等級會顯示在玩家名稱旁邊，並且是一個不同的數字。您也可以在職業大廳 → 職業中檢視您的職業等級。",
  "killsHelp1": "點選遊戲左上角的個人頭像。",
  "killsHelp2": "在玩家名稱下方的統計資料行中，找到位於力量和職業徽章之間的交叉雙槍圖示。",
  "killsHelp3": "完全複製此圖示旁邊的數字，包括任何字母后綴（例如 25.1M）。",
  "killsHelpTip": "使用你擊殺敵軍的總數。殭屍擊殺數、活動積分和單場戰鬥的擊殺數是不同的統計資料。",
  "killsDisplayHint": "請輸入您個人資料中顯示的值，例如 25.1M。",
  "killsExample": "例如：2510萬",
  "professionExample": "例如 100",
  "currentServer": "你目前在哪個伺服器上玩遊戲？",
  "currentServerHint": "選擇您要離開的伺服器以加入 1616。",
  "currentServerPlaceholder": "選擇您當前的伺服器",
  "identityNoticeTitle": "請確保您的申請資訊保持最新。",
  "identityNoticeBody": "請儘量在本賽季保持相同的遊戲內使用者名稱。如果您更改了使用者名稱，請返回申請頁面更新使用者名稱，或通知1616招募團隊。如果您在轉服期結束前更換了陣營，也請執行相同的操作。",
  "identityNoticeRisk": "如果您的資訊不再匹配，我們可能無法識別您的申請並接受您的轉服。",
  "editingCodeNote": "提交申請後，您將收到一個確認碼。請儲存此確認碼，以便日後返回並更新您的申請。"
},
"en": {"season": "Season 5 · Wild West", "frontierTitle": "Your next frontier", "welcome": "Welcome to 1616. Let’s get your application started", "expressTitle": "Frontier Express", "progress": "Application progress", "trailNote": "Take it one step at a time. You can revisit any section before submitting.", "noteTitle": "A little trail advice", "previewOnly": "Design preview · Nothing is submitted", "finishPreview": "Finish preview", "previewFinished": "Preview complete. No application has been submitted.", "totalHeroPower": "Total HERO power", "heroFormat": "Commas are added automatically. Enter every digit; do not use M or K.", "heroFullError": "Enter your full Hero Power as a positive whole number. Do not use M, K or decimals.", "beforeTitle": "Before you saddle up", "beforeLead": "Here’s what we’re looking for from players joining 1616 this season.", "anticipated": "Anticipated minimums", "killsBenchmark": "Kills (2.5M)", "professionBenchmark": "Profession level", "belowTitle": "A little below these numbers?", "belowBody": "You’re still welcome to apply. With limited transfer spaces, we’ll review applicants who meet these benchmarks first, then consider applications below them as space allows.", "demandBody": "More than 600 players expressed interest during the last transfer window, and we expect even greater demand this season.", "beginApplication": "Start my application", "revisitIntro": "What we’re looking for", "journeyReady": "Your application journey is ready to begin.", "heroAccuracyTitle": "Accuracy is essential", "heroAccuracyBody": "We use this number to review your application. Please copy the exact Hero Power total from Power Details, including every digit. Do not use your overall profile power or a rounded estimate.", "professionHelp1": "Tap your profile picture in the top-left corner of the game.", "professionHelp2": "Find your profession badge (Engineer or War Leader) in the stats row beneath your player name, alongside power and kills.", "professionHelp3": "Enter the Lv. number beside that profession badge.", "professionHelpTip": "Your HQ level appears beside your player name and is a different number. You can also check your profession level in Profession Hall → Professions.", "killsHelp1": "Tap your profile picture in the top-left corner of the game.", "killsHelp2": "Find the crossed-guns icon in the stats row beneath your player name, between power and your profession badge.", "killsHelp3": "Copy the number beside this icon exactly as displayed, including any letter suffix (e.g. 25.1M).", "killsHelpTip": "Use your total enemy troop kills. Zombie kills, event points and kills from a single battle are different statistics.", "killsDisplayHint": "Enter the value as shown in your profile, e.g. 25.1M.", "killsExample": "ex. 25.1M", "professionExample": "ex. 100", "currentServer": "Which server are you currently playing on?", "currentServerHint": "Select the server you would be leaving to join 1616.", "currentServerPlaceholder": "Select your current server", "identityNoticeTitle": "Keep your application details up to date", "identityNoticeBody": "Please consider keeping the same in-game username for the season. If you change your username, return to your application to update it or notify the 1616 recruitment team. Do the same if you change alliances before the transfer period ends.", "identityNoticeRisk": "If your details no longer match, we may be unable to identify your application and accept your transfer.", "editingCodeNote": "After you submit your application, you’ll receive an editing code. Save this code so you can return and update your application later."}, "es": {"season": "Temporada 5 · Lejano Oeste", "frontierTitle": "Tu próxima frontera", "welcome": "Bienvenido a 1616. Vamos a comenzar tu solicitud", "expressTitle": "Expreso del Oeste", "progress": "Progreso de la solicitud", "trailNote": "Ve paso a paso. Puedes volver a cualquier sección antes de enviar.", "noteTitle": "Un consejo para el camino", "previewOnly": "Vista previa · No se envía nada", "finishPreview": "Terminar vista previa", "previewFinished": "Vista previa completada. No se ha enviado ninguna solicitud.", "totalHeroPower": "Poder total de HÉROES", "heroFormat": "Las comas se añaden automáticamente. Introduce todos los dígitos; no uses M ni K.", "heroFullError": "Introduce tu Poder de Héroes completo como un número entero positivo. No uses M, K ni decimales.", "beforeTitle": "Antes de emprender el viaje", "beforeLead": "Esto es lo que buscamos en los jugadores que se unan a 1616 esta temporada.", "anticipated": "Mínimos previstos", "killsBenchmark": "Bajas (2.5M)", "professionBenchmark": "Nivel de profesión", "belowTitle": "¿Estás un poco por debajo?", "belowBody": "Puedes presentar tu solicitud. Como las plazas de transferencia son limitadas, primero revisaremos las solicitudes que cumplan estos criterios y después consideraremos las demás según la disponibilidad.", "demandBody": "Más de 600 jugadores mostraron interés durante la última ventana de transferencia, y esperamos aún más demanda esta temporada.", "beginApplication": "Comenzar mi solicitud", "revisitIntro": "Lo que buscamos", "journeyReady": "Tu proceso de solicitud está listo para comenzar.", "heroAccuracyTitle": "La precisión es esencial", "heroAccuracyBody": "Usamos este número para evaluar tu solicitud. Copia el total exacto de Poder de Héroe que aparece en Detalles de Poder, incluyendo todos los dígitos. No uses el poder general de tu perfil ni una cifra redondeada.", "professionHelp1": "Toca tu foto de perfil en la esquina superior izquierda del juego.", "professionHelp2": "Busca tu insignia de profesión (Ingeniero o Líder de Guerra) en la fila de estadísticas debajo de tu nombre, junto al poder y las bajas.", "professionHelp3": "Introduce el número de nivel que aparece junto a esa insignia de profesión.", "professionHelpTip": "El nivel de tu cuartel general aparece junto a tu nombre y es un número distinto. También puedes consultar tu nivel de profesión en Sala de Profesiones → Profesiones.", "killsHelp1": "Toca tu foto de perfil en la esquina superior izquierda del juego.", "killsHelp2": "Busca el icono de armas cruzadas en la fila de estadísticas debajo de tu nombre, entre el poder y tu insignia de profesión.", "killsHelp3": "Copia el número junto a este icono exactamente como aparece, incluyendo cualquier letra al final (p. ej., 25.1M).", "killsHelpTip": "Usa tu total de tropas enemigas eliminadas. Las bajas de zombis, los puntos de eventos y las bajas de una sola batalla son estadísticas diferentes.", "killsDisplayHint": "Introduce el valor tal como aparece en tu perfil, p. ej., 25.1M.", "killsExample": "p. ej., 25.1M", "professionExample": "p. ej., 100", "currentServer": "¿En qué servidor estás jugando actualmente?", "currentServerHint": "Selecciona el servidor que dejarías para unirte al 1616.", "currentServerPlaceholder": "Selecciona tu servidor actual", "identityNoticeTitle": "Mantén actualizados los datos de tu solicitud", "identityNoticeBody": "Considera mantener el mismo nombre de usuario durante la temporada. Si lo cambias, vuelve a tu solicitud para actualizarlo o avisa al equipo de reclutamiento de 1616. Haz lo mismo si cambias de alianza antes de que termine el periodo de transferencias.", "identityNoticeRisk": "Si tus datos dejan de coincidir, es posible que no podamos identificar tu solicitud ni aceptar tu transferencia.", "editingCodeNote": "Después de enviar tu solicitud, recibirás un código de edición. Guárdalo para poder volver y actualizar tu solicitud más adelante."}, "pt": {"season": "Temporada 5 · Velho Oeste", "frontierTitle": "Sua próxima fronteira", "welcome": "Bem-vindo a 1616. Vamos começar sua inscrição", "expressTitle": "Expresso do Oeste", "progress": "Progresso da inscrição", "trailNote": "Um passo de cada vez. Você pode voltar a qualquer seção antes de enviar.", "noteTitle": "Uma dica para a jornada", "previewOnly": "Prévia do design · Nada será enviado", "finishPreview": "Concluir prévia", "previewFinished": "Prévia concluída. Nenhuma inscrição foi enviada.", "totalHeroPower": "Poder total de HERÓIS", "heroFormat": "As vírgulas são adicionadas automaticamente. Digite todos os algarismos; não use M ou K.", "heroFullError": "Informe seu Poder de Heróis completo como um número inteiro positivo. Não use M, K ou decimais.", "beforeTitle": "Antes de partir", "beforeLead": "Veja o que buscamos nos jogadores que vão se juntar a 1616 nesta temporada.", "anticipated": "Mínimos previstos", "killsBenchmark": "Abates (2.5M)", "professionBenchmark": "Nível de profissão", "belowTitle": "Está um pouco abaixo?", "belowBody": "Você também pode se inscrever. Como as vagas de transferência são limitadas, avaliaremos primeiro quem atende a esses critérios e depois consideraremos as demais inscrições conforme houver espaço.", "demandBody": "Mais de 600 jogadores demonstraram interesse na última janela de transferência, e esperamos uma procura ainda maior nesta temporada.", "beginApplication": "Começar minha inscrição", "revisitIntro": "O que buscamos", "journeyReady": "Sua jornada de inscrição está pronta para começar.", "heroAccuracyTitle": "A precisão é essencial", "heroAccuracyBody": "Usamos este número para avaliar sua inscrição. Copie o total exato de Poder dos Heróis em Detalhes de Poder, incluindo todos os dígitos. Não use o poder geral do seu perfil nem um valor arredondado.", "professionHelp1": "Toque na sua foto de perfil no canto superior esquerdo do jogo.", "professionHelp2": "Encontre o emblema da sua profissão (Engenheiro ou Líder de Guerra) na linha de estatísticas abaixo do seu nome, junto ao poder e às eliminações.", "professionHelp3": "Digite o número do nível ao lado desse emblema de profissão.", "professionHelpTip": "O nível do seu QG aparece ao lado do seu nome e é um número diferente. Você também pode consultar o nível da profissão em Salão de Profissões → Profissões.", "killsHelp1": "Toque na sua foto de perfil no canto superior esquerdo do jogo.", "killsHelp2": "Encontre o ícone de armas cruzadas na linha de estatísticas abaixo do seu nome, entre o poder e o emblema da profissão.", "killsHelp3": "Copie o número ao lado deste ícone exatamente como aparece, incluindo qualquer letra no final (por exemplo, 25.1M).", "killsHelpTip": "Use o total de tropas inimigas eliminadas. Zumbis eliminados, pontos de eventos e eliminações de uma única batalha são estatísticas diferentes.", "killsDisplayHint": "Digite o valor como aparece no seu perfil, por exemplo, 25.1M.", "killsExample": "ex. 25.1M", "professionExample": "ex. 100", "currentServer": "Em qual servidor você está jogando atualmente?", "currentServerHint": "Selecione o servidor que você deixaria para entrar no 1616.", "currentServerPlaceholder": "Selecione seu servidor atual", "identityNoticeTitle": "Mantenha os dados da sua inscrição atualizados", "identityNoticeBody": "Considere manter o mesmo nome de usuário no jogo durante a temporada. Se mudar de nome, volte à sua inscrição para atualizá-lo ou avise a equipe de recrutamento do 1616. Faça o mesmo se mudar de aliança antes do fim do período de transferência.", "identityNoticeRisk": "Se seus dados não corresponderem mais, talvez não consigamos identificar sua inscrição e aceitar sua transferência.", "editingCodeNote": "Após enviar sua inscrição, você receberá um código de edição. Guarde esse código para voltar e atualizar sua inscrição depois."}, "fr": {"season": "Saison 5 · Far West", "frontierTitle": "Votre nouvelle frontière", "welcome": "Bienvenue à 1616. Commençons votre candidature", "expressTitle": "Express de l’Ouest", "progress": "Progression de la candidature", "trailNote": "Avancez à votre rythme. Vous pouvez revenir à chaque section avant l’envoi.", "noteTitle": "Un conseil pour la route", "previewOnly": "Aperçu du design · Aucun envoi", "finishPreview": "Terminer l’aperçu", "previewFinished": "Aperçu terminé. Aucune candidature n’a été envoyée.", "totalHeroPower": "Puissance totale des HÉROS", "heroFormat": "Les virgules sont ajoutées automatiquement. Saisissez tous les chiffres, sans M ni K.", "heroFullError": "Saisissez votre Puissance des héros complète sous forme de nombre entier positif. Sans M, K ni décimales.", "beforeTitle": "Avant de prendre la route", "beforeLead": "Voici ce que nous recherchons chez les joueurs qui rejoindront 1616 cette saison.", "anticipated": "Minimums envisagés", "killsBenchmark": "Éliminations (2.5M)", "professionBenchmark": "Niveau de profession", "belowTitle": "Un peu en dessous ?", "belowBody": "Vous pouvez tout de même postuler. Les places de transfert étant limitées, nous examinerons d’abord les candidatures qui répondent à ces critères, puis les autres selon les places disponibles.", "demandBody": "Plus de 600 joueurs ont manifesté leur intérêt lors de la dernière période de transfert. Nous prévoyons une demande encore plus forte cette saison.", "beginApplication": "Commencer ma candidature", "revisitIntro": "Ce que nous recherchons", "journeyReady": "Votre parcours de candidature est prêt à commencer.", "heroAccuracyTitle": "L’exactitude est essentielle", "heroAccuracyBody": "Nous utilisons ce nombre pour examiner votre candidature. Recopiez le total exact de Puissance des héros dans les Détails de puissance, avec tous les chiffres. N’utilisez ni la puissance globale de votre profil ni une estimation arrondie.", "professionHelp1": "Touchez votre photo de profil en haut à gauche du jeu.", "professionHelp2": "Repérez votre insigne de profession (Ingénieur ou Chef de guerre) dans la ligne de statistiques sous votre nom, à côté de la puissance et des éliminations.", "professionHelp3": "Saisissez le nombre de niveau indiqué à côté de cet insigne de profession.", "professionHelpTip": "Le niveau de votre QG figure à côté de votre nom et correspond à une autre valeur. Vous pouvez aussi consulter votre niveau de profession dans Salle des professions → Professions.", "killsHelp1": "Touchez votre photo de profil en haut à gauche du jeu.", "killsHelp2": "Repérez l’icône des armes croisées dans la ligne de statistiques sous votre nom, entre la puissance et votre insigne de profession.", "killsHelp3": "Recopiez le nombre à côté de cette icône exactement tel qu’il est affiché, y compris toute lettre à la fin (par exemple 25.1M).", "killsHelpTip": "Utilisez le total des troupes ennemies éliminées. Les zombies éliminés, les points d’événement et les éliminations d’une seule bataille sont des statistiques différentes.", "killsDisplayHint": "Saisissez la valeur telle qu’elle apparaît sur votre profil, par exemple 25.1M.", "killsExample": "ex. 25.1M", "professionExample": "ex. 100", "currentServer": "Sur quel serveur jouez-vous actuellement ?", "currentServerHint": "Sélectionnez le serveur que vous quitteriez pour rejoindre le 1616.", "currentServerPlaceholder": "Sélectionnez votre serveur actuel", "identityNoticeTitle": "Gardez les informations de votre candidature à jour", "identityNoticeBody": "Envisagez de conserver le même pseudo en jeu pendant la saison. Si vous en changez, revenez modifier votre candidature ou prévenez l’équipe de recrutement du 1616. Faites de même si vous changez d’alliance avant la fin de la période de transfert.", "identityNoticeRisk": "Si vos informations ne correspondent plus, nous risquons de ne pas pouvoir identifier votre candidature et accepter votre transfert.", "editingCodeNote": "Après avoir envoyé votre candidature, vous recevrez un code de modification. Conservez-le pour pouvoir revenir et mettre à jour votre candidature plus tard."}, "ar": {"season": "الموسم 5 · الغرب الأمريكي", "frontierTitle": "وجهتك الجديدة", "welcome": "مرحبًا بك في 1616. لنبدأ طلبك", "expressTitle": "قطار الغرب", "progress": "تقدم الطلب", "trailNote": "تقدّم خطوة بخطوة. يمكنك العودة إلى أي قسم قبل الإرسال.", "noteTitle": "نصيحة للرحلة", "previewOnly": "معاينة التصميم · لن يُرسل شيء", "finishPreview": "إنهاء المعاينة", "previewFinished": "اكتملت المعاينة. لم يُرسل أي طلب.", "totalHeroPower": "إجمالي قوة الأبطال", "heroFormat": "تُضاف فواصل الآلاف تلقائيًا. أدخل جميع الأرقام دون M أو K.", "heroFullError": "أدخل قوة الأبطال كاملةً كعدد صحيح موجب. لا تستخدم M أو K أو الكسور العشرية.", "beforeTitle": "قبل أن تبدأ الرحلة", "beforeLead": "إليك ما نتطلع إليه لدى اللاعبين المنضمين إلى 1616 هذا الموسم.", "anticipated": "الحدود الدنيا المتوقعة", "killsBenchmark": "القتلات (2.5M)", "professionBenchmark": "مستوى المهنة", "belowTitle": "أقل من هذه الأرقام قليلًا؟", "belowBody": "لا يزال بإمكانك التقديم. نظرًا لمحدودية أماكن الانتقال، سنراجع أولًا طلبات من يستوفون هذه المعايير، ثم ننظر في الطلبات الأقل منها بحسب الأماكن المتاحة.", "demandBody": "أبدى أكثر من 600 لاعب اهتمامهم خلال فترة الانتقال السابقة، ونتوقع طلبًا أكبر هذا الموسم.", "beginApplication": "ابدأ طلبي", "revisitIntro": "ما نبحث عنه", "journeyReady": "رحلة تقديم طلبك جاهزة للبدء.", "heroAccuracyTitle": "دقة هذا الرقم ضرورية", "heroAccuracyBody": "نستخدم هذا الرقم لمراجعة طلبك. يُرجى نسخ إجمالي قوة الأبطال بدقة من تفاصيل القوة، مع إدخال جميع الأرقام. لا تستخدم القوة الإجمالية في ملفك الشخصي أو قيمة تقريبية.", "professionHelp1": "اضغط على صورة ملفك الشخصي في الزاوية العلوية اليسرى من اللعبة.", "professionHelp2": "ابحث عن شارة مهنتك (مهندس أو قائد حرب) في صف الإحصاءات أسفل اسمك، بجانب القوة والقتلى.", "professionHelp3": "أدخل رقم المستوى الظاهر بجانب شارة المهنة.", "professionHelpTip": "يظهر مستوى المقر الرئيسي بجانب اسمك، وهو رقم مختلف. يمكنك أيضًا معرفة مستوى مهنتك من قاعة المهن ← المهن.", "killsHelp1": "اضغط على صورة ملفك الشخصي في الزاوية العلوية اليسرى من اللعبة.", "killsHelp2": "ابحث عن أيقونة السلاحين المتقاطعين في صف الإحصاءات أسفل اسمك، بين القوة وشارة المهنة.", "killsHelp3": "انسخ الرقم بجانب هذه الأيقونة كما يظهر تمامًا، بما في ذلك أي حرف في نهايته (مثل ‎25.1M‎).", "killsHelpTip": "استخدم إجمالي قوات العدو التي قضيت عليها. قتلى الزومبي ونقاط الأحداث وقتلى معركة واحدة إحصاءات مختلفة.", "killsDisplayHint": "أدخل القيمة كما تظهر في ملفك الشخصي، مثل ‎25.1M‎.", "killsExample": "مثال: ‎25.1M‎", "professionExample": "مثال: 100", "currentServer": "على أي سيرفر تلعب حاليًا؟", "currentServerHint": "اختر السيرفر الذي ستغادره للانضمام إلى 1616.", "currentServerPlaceholder": "اختر سيرفرك الحالي", "identityNoticeTitle": "حافظ على تحديث بيانات طلبك", "identityNoticeBody": "يُفضّل الاحتفاظ باسم المستخدم نفسه داخل اللعبة طوال الموسم. إذا غيّرت اسمك، فارجع إلى طلبك لتحديثه أو أبلغ فريق التجنيد في 1616. وافعل الشيء نفسه إذا غيّرت تحالفك قبل انتهاء فترة الانتقال.", "identityNoticeRisk": "إذا لم تعد بياناتك متطابقة، فقد يتعذر علينا تحديد طلبك وقبول انتقالك.", "editingCodeNote": "بعد إرسال طلبك، ستتلقى رمزًا للتعديل. احتفظ بهذا الرمز لتتمكن من العودة وتحديث طلبك لاحقًا."}, "vi": {"season": "Mùa 5 · Miền Tây hoang dã", "frontierTitle": "Miền đất mới của bạn", "welcome": "Chào mừng đến với 1616. Hãy bắt đầu đơn đăng ký", "expressTitle": "Chuyến tàu miền Tây", "progress": "Tiến độ đăng ký", "trailNote": "Đi từng bước một. Bạn có thể quay lại bất kỳ phần nào trước khi gửi.", "noteTitle": "Một lời khuyên cho hành trình", "previewOnly": "Xem trước thiết kế · Không gửi dữ liệu", "finishPreview": "Kết thúc xem trước", "previewFinished": "Đã hoàn tất xem trước. Chưa có đơn nào được gửi.", "totalHeroPower": "Tổng Sức Mạnh Tướng", "heroFormat": "Dấu phẩy được thêm tự động. Nhập đầy đủ các chữ số; không dùng M hoặc K.", "heroFullError": "Nhập đầy đủ Sức Mạnh Tướng bằng một số nguyên dương. Không dùng M, K hoặc số thập phân.", "beforeTitle": "Trước khi lên đường", "beforeLead": "Đây là những tiêu chí chúng tôi mong đợi ở người chơi gia nhập 1616 mùa này.", "anticipated": "Mức tối thiểu dự kiến", "killsBenchmark": "Số kill (2.5M)", "professionBenchmark": "Cấp nghề", "belowTitle": "Bạn thấp hơn một chút?", "belowBody": "Bạn vẫn được chào đón đăng ký. Vì số chỗ chuyển server có hạn, chúng tôi sẽ xét người đạt các tiêu chí này trước, rồi cân nhắc các đơn thấp hơn tùy số chỗ còn lại.", "demandBody": "Hơn 600 người chơi đã bày tỏ quan tâm trong đợt chuyển server trước, và chúng tôi dự kiến nhu cầu sẽ còn cao hơn mùa này.", "beginApplication": "Bắt đầu đăng ký", "revisitIntro": "Tiêu chí của chúng tôi", "journeyReady": "Hành trình đăng ký của bạn đã sẵn sàng bắt đầu.", "heroAccuracyTitle": "Độ chính xác là rất quan trọng", "heroAccuracyBody": "Chúng tôi dùng con số này để xét đơn của bạn. Hãy sao chép chính xác tổng Sức Mạnh Tướng trong phần Chi Tiết Sức Mạnh, bao gồm đầy đủ các chữ số. Không dùng tổng sức mạnh trên hồ sơ hoặc số đã làm tròn.", "professionHelp1": "Nhấn ảnh đại diện ở góc trên bên trái màn hình trò chơi.", "professionHelp2": "Tìm huy hiệu nghề của bạn (Kỹ sư hoặc Chỉ huy chiến tranh) trong hàng chỉ số dưới tên, cạnh sức mạnh và số kill.", "professionHelp3": "Nhập số cấp hiển thị bên cạnh huy hiệu nghề đó.", "professionHelpTip": "Cấp HQ nằm cạnh tên người chơi và là một chỉ số khác. Bạn cũng có thể xem cấp nghề tại Sảnh Nghề Nghiệp → Nghề Nghiệp.", "killsHelp1": "Nhấn ảnh đại diện ở góc trên bên trái màn hình trò chơi.", "killsHelp2": "Tìm biểu tượng hai khẩu súng bắt chéo trong hàng chỉ số dưới tên, giữa sức mạnh và huy hiệu nghề.", "killsHelp3": "Sao chép số bên cạnh biểu tượng này đúng như hiển thị, bao gồm cả chữ cái ở cuối (ví dụ 25.1M).", "killsHelpTip": "Dùng tổng số quân địch đã tiêu diệt. Số zombie tiêu diệt, điểm sự kiện và số kill trong một trận là các chỉ số khác.", "killsDisplayHint": "Nhập giá trị như hiển thị trên hồ sơ của bạn, ví dụ 25.1M.", "killsExample": "VD: 25.1M", "professionExample": "VD: 100", "currentServer": "Bạn hiện đang chơi trên server nào?", "currentServerHint": "Chọn server bạn sẽ rời đi để gia nhập 1616.", "currentServerPlaceholder": "Chọn server hiện tại của bạn", "identityNoticeTitle": "Luôn cập nhật thông tin đơn đăng ký", "identityNoticeBody": "Bạn nên cân nhắc giữ nguyên tên trong game suốt mùa. Nếu đổi tên, hãy quay lại chỉnh sửa đơn đăng ký hoặc báo cho đội tuyển quân của 1616. Hãy làm tương tự nếu bạn đổi liên minh trước khi giai đoạn chuyển server kết thúc.", "identityNoticeRisk": "Nếu thông tin không còn khớp, chúng tôi có thể không xác định được đơn đăng ký của bạn để chấp nhận việc chuyển server.", "editingCodeNote": "Sau khi gửi đơn đăng ký, bạn sẽ nhận được mã chỉnh sửa. Hãy lưu mã này để có thể quay lại cập nhật đơn sau này."}, "ko": {"season": "시즌 5 · 와일드 웨스트", "frontierTitle": "새로운 여정", "welcome": "1616에 오신 것을 환영합니다. 신청을 시작해 볼까요", "expressTitle": "서부 급행", "progress": "신청 진행 상황", "trailNote": "한 단계씩 진행하세요. 제출 전에 어느 항목으로든 돌아갈 수 있습니다.", "noteTitle": "여정을 위한 작은 조언", "previewOnly": "디자인 미리보기 · 제출되지 않습니다", "finishPreview": "미리보기 완료", "previewFinished": "미리보기가 완료되었습니다. 신청서는 제출되지 않았습니다.", "totalHeroPower": "총 영웅 전투력", "heroFormat": "쉼표는 자동으로 추가됩니다. M이나 K 없이 모든 숫자를 입력하세요.", "heroFullError": "영웅 전투력 전체를 양의 정수로 입력하세요. M, K 또는 소수는 사용할 수 없습니다.", "beforeTitle": "출발하기 전에", "beforeLead": "이번 시즌 1616에 합류할 플레이어에게 기대하는 기준입니다.", "anticipated": "예상 최소 기준", "killsBenchmark": "처치 수 (2.5M)", "professionBenchmark": "직업 레벨", "belowTitle": "기준보다 조금 낮나요?", "belowBody": "그래도 신청하실 수 있습니다. 이동 자리가 한정되어 있어 기준을 충족하는 신청자를 먼저 검토한 뒤, 남은 자리에 따라 기준 미만의 신청자도 고려합니다.", "demandBody": "지난 이동 기간에는 600명이 넘는 플레이어가 관심을 보였으며, 이번 시즌에는 수요가 더 늘어날 것으로 예상합니다.", "beginApplication": "신청 시작하기", "revisitIntro": "모집 기준", "journeyReady": "신청 여정을 시작할 준비가 되었습니다.", "heroAccuracyTitle": "정확한 수치가 매우 중요합니다", "heroAccuracyBody": "이 수치는 신청서 검토에 사용됩니다. 전투력 상세 정보에 표시된 영웅 전투력 합계를 모든 자릿수까지 정확히 입력해 주세요. 프로필의 전체 전투력이나 반올림한 수치를 입력하지 마세요.", "professionHelp1": "게임 화면 왼쪽 위의 프로필 사진을 누르세요.", "professionHelp2": "플레이어 이름 아래 전투력과 처치 수가 있는 통계 줄에서 직업 배지(엔지니어 또는 전쟁 지휘관)를 찾으세요.", "professionHelp3": "해당 직업 배지 옆에 표시된 레벨 숫자를 입력하세요.", "professionHelpTip": "이름 옆의 HQ 레벨은 별도의 수치입니다. 직업 회관 → 직업에서도 직업 레벨을 확인할 수 있습니다.", "killsHelp1": "게임 화면 왼쪽 위의 프로필 사진을 누르세요.", "killsHelp2": "이름 아래 통계 줄에서 전투력과 직업 배지 사이에 있는 교차된 총 아이콘을 찾으세요.", "killsHelp3": "이 아이콘 옆의 숫자를 뒤에 붙은 문자까지 표시된 그대로 입력하세요. 예: 25.1M.", "killsHelpTip": "처치한 적 병력의 누적 합계를 사용하세요. 좀비 처치 수, 이벤트 점수, 한 전투의 처치 수는 각각 다른 통계입니다.", "killsDisplayHint": "프로필에 표시된 형식 그대로 입력하세요. 예: 25.1M.", "killsExample": "예: 25.1M", "professionExample": "예: 100", "currentServer": "현재 어느 서버에서 플레이하고 있나요?", "currentServerHint": "1616에 합류하기 위해 떠나게 될 현재 서버를 선택하세요.", "currentServerPlaceholder": "현재 플레이 중인 서버 선택", "identityNoticeTitle": "신청서 정보를 최신 상태로 유지해 주세요", "identityNoticeBody": "시즌 동안 같은 게임 내 닉네임을 유지하는 것을 권장합니다. 닉네임을 바꾸면 신청서로 돌아와 수정하거나 1616 모집팀에 알려 주세요. 서버 이동 기간이 끝나기 전에 연맹을 바꾸는 경우에도 동일하게 해 주세요.", "identityNoticeRisk": "정보가 일치하지 않으면 신청서를 확인하지 못해 서버 이동을 승인하지 못할 수 있습니다.", "editingCodeNote": "신청서를 제출하면 수정 코드가 제공됩니다. 나중에 다시 방문해 신청서를 수정할 수 있도록 이 코드를 보관해 주세요."}, "de": {"season": "Saison 5 · Wilder Westen", "frontierTitle": "Dein neuer Horizont", "welcome": "Willkommen in 1616. Starten wir deine Bewerbung", "expressTitle": "Frontier-Express", "progress": "Bewerbungsfortschritt", "trailNote": "Schritt für Schritt. Vor dem Absenden kannst du jeden Abschnitt erneut aufrufen.", "noteTitle": "Ein Tipp für unterwegs", "previewOnly": "Designvorschau · Es wird nichts gesendet", "finishPreview": "Vorschau abschließen", "previewFinished": "Vorschau abgeschlossen. Es wurde keine Bewerbung gesendet.", "totalHeroPower": "Gesamte HELDENSTÄRKE", "heroFormat": "Kommas werden automatisch eingefügt. Gib alle Ziffern ein, ohne M oder K.", "heroFullError": "Gib deine vollständige Heldenstärke als positive ganze Zahl ein. Verwende weder M oder K noch Dezimalzahlen.", "beforeTitle": "Bevor du aufbrichst", "beforeLead": "Das erwarten wir von Spielern, die sich 1616 in dieser Saison anschließen möchten.", "anticipated": "Voraussichtliche Mindestwerte", "killsBenchmark": "Kills (2.5M)", "professionBenchmark": "Berufslevel", "belowTitle": "Liegt dein Wert etwas darunter?", "belowBody": "Du kannst dich trotzdem gerne bewerben. Da die Transferplätze begrenzt sind, prüfen wir zuerst Bewerbungen, die diese Richtwerte erfüllen. Danach berücksichtigen wir weitere Bewerbungen, soweit Plätze verfügbar sind.", "demandBody": "Im letzten Transferfenster haben mehr als 600 Spieler Interesse gezeigt. In dieser Saison rechnen wir mit noch größerer Nachfrage.", "beginApplication": "Meine Bewerbung starten", "revisitIntro": "Was wir suchen", "journeyReady": "Deine Bewerbungsreise kann beginnen.", "heroAccuracyTitle": "Genauigkeit ist entscheidend", "heroAccuracyBody": "Wir verwenden diese Zahl, um deine Bewerbung zu prüfen. Übertrage die genaue gesamte Heldenstärke aus den Stärkedetails mit allen Ziffern. Verwende weder die Gesamtstärke deines Profils noch einen gerundeten Schätzwert.", "professionHelp1": "Tippe oben links im Spiel auf dein Profilbild.", "professionHelp2": "Suche dein Berufssymbol (Ingenieur oder Kriegsführer) in der Statistikzeile unter deinem Namen, neben Stärke und Kills.", "professionHelp3": "Gib die Levelzahl neben diesem Berufssymbol ein.", "professionHelpTip": "Dein HQ-Level steht neben deinem Spielernamen und ist ein anderer Wert. Du findest dein Berufslevel auch unter Berufshalle → Berufe.", "killsHelp1": "Tippe oben links im Spiel auf dein Profilbild.", "killsHelp2": "Suche das Symbol mit den gekreuzten Gewehren in der Statistikzeile unter deinem Namen, zwischen Stärke und Berufssymbol.", "killsHelp3": "Übertrage die Zahl neben diesem Symbol genau wie angezeigt, einschließlich eines Buchstabens am Ende (z. B. 25.1M).", "killsHelpTip": "Verwende die Gesamtzahl der besiegten feindlichen Truppen. Getötete Zombies, Eventpunkte und Kills aus einer einzelnen Schlacht sind andere Statistiken.", "killsDisplayHint": "Gib den Wert so ein, wie er in deinem Profil steht, z. B. 25.1M.", "killsExample": "z. B. 25.1M", "professionExample": "z. B. 100", "currentServer": "Auf welchem Server spielst du aktuell?", "currentServerHint": "Wähle den Server aus, den du verlassen würdest, um zu 1616 zu wechseln.", "currentServerPlaceholder": "Wähle deinen aktuellen Server", "identityNoticeTitle": "Halte deine Bewerbungsdaten aktuell", "identityNoticeBody": "Behalte deinen Spielernamen möglichst während der gesamten Saison bei. Wenn du ihn änderst, kehre zu deiner Bewerbung zurück und aktualisiere ihn oder informiere das Rekrutierungsteam von 1616. Das Gleiche gilt, wenn du vor Ende des Transferzeitraums die Allianz wechselst.", "identityNoticeRisk": "Wenn deine Angaben nicht mehr übereinstimmen, können wir deine Bewerbung möglicherweise nicht zuordnen und deinen Transfer nicht annehmen.", "editingCodeNote": "Nach dem Absenden deiner Bewerbung erhältst du einen Bearbeitungscode. Bewahre ihn auf, damit du später zurückkehren und deine Bewerbung aktualisieren kannst."}};
const languages=[['en','English'],['es','Español'],['pt','Português'],['fr','Français'],['ar','العربية'],['zh-CN','简体中文'],['zh-TW','繁體中文'],['vi','Tiếng Việt'],['ko','한국어'],['de','Deutsch']];
const stepKeys=['stepYourInfo','stepGameDetails','stepTransferGroup','stepAdditional','stepReview'];
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

const models=[];
function normalizeHeroDigits(value){
  return String(value).replace(/[\u0660-\u0669\u06f0-\u06f9\uff10-\uff19]/g,c=>String(c.charCodeAt(0)-(c>='\uff10'?0xff10:c>='\u06f0'?0x6f0:0x660))).replace(/\u066c/g,',');
}
function formatHeroPower(value){
  const normalized=normalizeHeroDigits(value);
  if(!/^[0-9,\s]*$/.test(normalized))return null;
  const digits=normalized.replace(/[,\s]/g,'').replace(/^0+(?=\d)/,'');
  return digits.replace(/\B(?=(\d{3})+(?!\d))/g,',');
}
function isValidHero(value){
  const formatted=formatHeroPower(value);
  return formatted!==null&&/[1-9]/.test(formatted);
}
root.querySelectorAll('.ww-product').forEach((product,index)=>{
  const model={design:product.dataset.design,progress:product.dataset.progress,preScreen:true,previous:1,animate:false,lang:'en',step:0,help:false,professionHelp:false,killsHelp:false,heroError:false,gap:20,radius:14,finished:false,values:blankValues(),mode:'form',editing:false,busy:false,error:'',issues:[]};
  const query=new URLSearchParams(location.search),chosen=query.get('lang');
  let draft=null;try{draft=restoreDraft(localStorage);}catch{}
  if(draft){Object.assign(model,draft);model.preScreen=model.acknowledgementVersion!==ACKNOWLEDGEMENT_VERSION;}
  if(LANGUAGES.includes(chosen))model.lang=chosen;
  if(query.get('mode')==='lookup'){model.mode='lookup';model.preScreen=false;}
  if(query.get('receipt')==='1'){
    try{const receipt=JSON.parse(sessionStorage.getItem('join1616-S5-receipt'));if(CODE.test(receipt?.code||'')){model.mode='receipt';model.confirmationCode=receipt.code;model.editing=receipt.editing===true;}}catch{}
  }


  models.push(model);
  const t=k=>playerCopy[model.lang]?.[k]??preferenceCopy[model.lang]?.[k]??uiCopy[model.lang]?.[k]??custom[model.lang]?.[k]??copy[model.lang]?.[k]??custom.en[k]??copy.en[k]??k;
  const id=k=>`ww-${index}-${k}`;
  function progressNav(){
    if(model.preScreen||model.mode!=='form')return '';
    const kind=model.progress;
    const artwork='<span class="ww-new-art"><span class="ww-facing"><span class="ww-sprite"></span>'+(kind==='train'?'<i class="ww-puff"></i><i class="ww-puff"></i>':'')+'</span></span>';
    return `<nav class="ww-motion-route ww-motion-top" data-motion="${kind}" aria-label="${esc(t('progress'))}"><span class="ww-motion-track" aria-hidden="true"></span><span class="ww-motion-marker" aria-hidden="true">${artwork}</span>${stepKeys.map((key,i)=>`<button class="ww-motion-step" type="button" data-step="${i}" aria-label="${i+1} ${esc(t(key))}" ${model.step===i?'aria-current="step"':''}><span class="ww-motion-number">${i+1}</span><span class="ww-motion-label">${esc(t(key))}</span></button>`).join('')}</nav>`;
  }
  function positionProgress(animate=model.animate){
    const route=product.querySelector('.ww-motion-route');if(!route||!route.getBoundingClientRect().width)return;
    const marker=route.querySelector('.ww-motion-marker'),track=route.querySelector('.ww-motion-track');
    const bounds=route.getBoundingClientRect();
    const points=[...route.querySelectorAll('.ww-motion-number')].map(el=>{const b=el.getBoundingClientRect();return {x:b.left-bounds.left+b.width/2,y:b.top-bounds.top+b.height/2};});
    const next=points[model.step],prev=points[Math.max(0,Math.min(4,model.previous-1))];
    const tumble=true,lift=50;
    marker.style.setProperty('--face',model.progress==='card'?1:next.x<prev.x?-1:next.x>prev.x?1:model.lang==='ar'?-1:1);
    marker.style.setProperty('--motion-x',(next.x-23)+'px');marker.style.setProperty('--motion-y',(next.y-23-lift)+'px');
    marker.style.setProperty('--motion-old-x',(prev.x-23)+'px');marker.style.setProperty('--motion-old-y',(prev.y-23-lift)+'px');
    marker.style.setProperty('--motion-spin',(next.x<prev.x?-680:680)+'deg');
    const vertical=Math.abs(points[4].y-points[0].y)>Math.abs(points[4].x-points[0].x);
    route.dataset.orientation=vertical?'vertical':'horizontal';
    if(vertical){Object.assign(track.style,{left:(points[0].x-1)+'px',top:points[0].y+'px',width:'2px',height:(points[4].y-points[0].y)+'px'});}
    else{Object.assign(track.style,{left:Math.min(points[0].x,points[4].x)+'px',top:(points[0].y-(model.design==='panorama'?3:18))+'px',width:Math.abs(points[4].x-points[0].x)+'px',height:'2px'});}
    if(animate)marker.classList.add('ww-motion-travelling');
  }
  function acknowledgementScreen(){
    const a=acknowledgementCopy[model.lang]||acknowledgementCopy.en;
    return `<section class="ww-acknowledgement" aria-labelledby="${id('ack-title')}"><h2 id="${id('ack-title')}">${esc(a.title)}</h2><p>${esc(a.lead)}</p><ul id="${id('ack-points')}">${a.items.map(item=>`<li>${esc(item)}</li>`).join('')}</ul><label class="ww-acknowledgement-check" for="${id('acknowledgement')}"><input id="${id('acknowledgement')}" type="checkbox" data-acknowledgement required aria-describedby="${id('ack-points')} ${id('ack-error')}" ${model.acknowledgementVersion===ACKNOWLEDGEMENT_VERSION?'checked':''}><span>${esc(a.label)}</span></label><p id="${id('ack-error')}" class="ww-field-error" role="alert" ${model.acknowledgementError?'':'hidden'}>${esc(a.error)}</p></section>`;
  }
  function requireAcknowledgement(){
    if(model.acknowledgementVersion===ACKNOWLEDGEMENT_VERSION)return true;
    model.preScreen=true;model.acknowledgementError=true;render();
    product.querySelector('[data-acknowledgement]')?.focus();return false;
  }
  function introScreen(){return `<main class="ww-main ww-welcome"><p class="ww-kicker">${esc(t('season'))}</p><h1 class="ww-title" tabindex="-1">${esc(t('beforeTitle'))}</h1><p class="ww-welcome-lead">${esc(t('beforeLead'))}</p>${acknowledgementScreen()}<section class="ww-benchmarks" aria-label="${esc(t('anticipated'))}"><h2>${esc(t('anticipated'))}</h2><div class="ww-benchmark-grid"><div><bdi>2,500,000</bdi><span>${esc((acknowledgementCopy[model.lang]||acknowledgementCopy.en).kills)}</span></div><div><bdi>100</bdi><span>${esc(t('professionBenchmark'))}</span></div></div></section><section class="ww-welcome-copy"><h2>${esc(t('belowTitle'))}</h2><p>${esc(t('belowBody'))}</p></section><div class="ww-demand-note">${icon('users')}<p>${esc(t('demandBody'))}</p></div><div class="ww-welcome-actions"><button class="ww-button" type="button" data-action="start">${esc(t('beginApplication'))}</button></div></main>`;}
  function input(key,label,placeholder='',required=true,type='text',full=false){
    if(key==='username')return nameField({t,esc,id,value:model.values.username});
    const hasHelp=key==='profession'||key==='kills';
    const helpOpen=key==='profession'?model.professionHelp:model.killsHelp;
    const labelHtml=`<label for="${id(key)}">${esc(t(label))}${required?' <span class="ww-required">*</span>':['referrer','referrerAlliance','groupName','expected','discordHandle'].includes(key)?' <span>'+esc(t('optional'))+'</span>':''}</label>`;
    const heading=hasHelp?`<div class="ww-power-label">${labelHtml}<button type="button" class="ww-help-button" data-action="help-${key}" aria-expanded="${helpOpen}" aria-controls="${id(key+'-help')}">${icon('circle-help')}${esc(t('howToFind'))}</button></div>`:labelHtml;
    const guidance=hasHelp?`<div class="ww-help ww-stat-help" id="${id(key+'-help')}" ${helpOpen?'':'hidden'}><ol>${[1,2,3].map(n=>`<li>${esc(t(key+'Help'+n))}</li>`).join('')}</ol><p class="ww-help-note">${esc(t(key+'HelpTip'))}</p></div>`:'';
    return `<div class="ww-field ${full?'ww-full':''}">${heading}<input id="${id(key)}" name="${key}" data-value="${key}" ${key==='discordHandle'?'maxlength="64" autocomplete="off" autocapitalize="none" spellcheck="false" dir="ltr"':''} ${['username','alliance'].includes(key)&&model.step===0?`aria-describedby="${id('identity-notice')}"`:''} type="${type}" ${['profession','hero','expected'].includes(key)?'inputmode="numeric"':key==='kills'?'inputmode="text" dir="ltr" spellcheck="false" autocomplete="off"':''} value="${esc(model.values[key])}" placeholder="${esc(placeholder)}" ${required?'aria-required="true"':''} ${key==='kills'||hasHelp&&helpOpen?`aria-describedby="${[key==='kills'?id('kills-format'):'',hasHelp&&helpOpen?id(key+'-help'):''].filter(Boolean).join(' ')}"`:''}>${key==='kills'?`<small id="${id('kills-format')}">${esc(t('killsDisplayHint'))}</small>`:''}${guidance}</div>`;
  }
  function choice(key,options){return options.map(([value,label])=>`<label class="ww-seat-choice"><input type="radio" name="${id(key)}" data-value="${key}" value="${value}" ${model.values[key]===value?'checked':''}>${esc(t(label))}</label>`).join('');}
  function guide(){return `<div class="ww-help" ${model.help?'':'hidden'} id="${id('help')}"><ol>${[1,2,3,4].map(n=>`<li>${esc(t('heroHelp'+n))}</li>`).join('')}</ol><div class="ww-help-number"><span>${esc(t('heroGuideRow'))}<br><small>${esc(t('heroGuideUse'))}</small></span><bdi>110,203,377</bdi></div><p class="ww-help-note">${esc(t('heroGuideExample'))}</p><p class="ww-help-note">${esc(t('heroGuideTip'))}</p></div>`;}
  const clearSearch=installNameSearch(product,{t,model,send,onSelect(index,{name,server,alliance}){
    const own=index===undefined;
    const record=own?model.values:model.values.members[index];
    const changes={[own?'username':'name']:name,server,alliance};
    for(const [key,value] of Object.entries(changes)){
      record[key]=value;
      product.querySelector(own?`[data-value="${key}"]`:`[data-member="${index}"][data-member-field="${key}"]`).value=value;
    }
    model.editRequestId='';
    model.issues=validate(model.values).filter(i=>model.issues.some(old=>old.field===i.field));
    if(!model.issues.length){model.error='';product.querySelector('.ww-live-error')?.remove();}
    for(const field of product.querySelectorAll('[aria-invalid=true]'))field.removeAttribute('aria-invalid');
    for(const error of product.querySelectorAll('.ww-field-error:not([id])'))error.remove();
    showFieldIssues();showServerIssue();refreshReviewValues();persist();
  }});
  function membersFields(){
    const rows=model.values.members.map((m,i)=>`<fieldset class="ww-member">
      <legend>${i+1}</legend>
      ${nameField({t,esc,id,value:m.name,index:i})}
      ${[['server','memberServer'],['alliance','memberAlliance']].map(([key,label])=>`<div class="ww-field">
        <label for="${id(key+i)}">${esc(t(label))} <span>${esc(t('optional'))}</span></label>
        <input id="${id(key+i)}" type="text" data-member="${i}" data-member-field="${key}" value="${esc(m[key])}" ${key==='server'?'inputmode="numeric" dir="ltr" maxlength="6"':'maxlength="200" dir="auto"'}>
      </div>`).join('')}
      <button type="button" class="ww-revisit" data-remove-member="${i}">${esc(t('removePlayer'))}</button>
    </fieldset>`).join('');
    return `<section class="ww-full ww-group-members"><h2>${esc(t('groupMembers'))}</h2><p>${esc(t('groupMembersSectionIntro'))}</p>${rows}<button class="ww-button ww-secondary" type="button" data-action="add-member" ${model.values.members.length>=40?'disabled':''}>${esc(t('addPlayer'))}</button></section>`;
  }
  function allianceField(key='preferredAlliance',label='alliancePreferenceQuestion'){
    const preferred=key==='preferredAlliance';
    const current=model.values[key]||'';
    const options=[['',t('selectReferralAlliance')],...alliancePreferences.map(([value])=>[value,preferenceLabel(value,model.lang)])];
    const legacy=current&&!options.some(([value])=>value===current)?`<option value="${esc(current)}" selected hidden disabled>${esc(preferenceLabel(current,model.lang))}</option>`:'';
    return `<div class="ww-field ww-full ${preferred?'ww-alliance-preference':''}"><label for="${id(key)}">${esc(t(label))} <span>${esc(t('optional'))}</span></label><select id="${id(key)}" data-value="${key}" name="${preferred?'preferred1616Alliance':key}" ${preferred?`aria-describedby="${id('preference-note')}"`:''}>${legacy}${options.map(([value,label])=>`<option value="${esc(value)}" ${value===current?'selected':''}>${esc(label)}</option>`).join('')}</select>${preferred?`<small id="${id('preference-note')}">${esc(t('alliancePreferenceDisclaimer'))}</small>`:''}</div>`;
  }
  function serverField(){return `<div class="ww-field ww-full"><label for="${id('server')}">${esc(t('currentServer'))} <span class="ww-required">*</span></label><input id="${id('server')}" data-value="server" type="text" inputmode="numeric" dir="ltr" maxlength="6" value="${esc(model.values.server)}" placeholder="${esc(t('currentServerPlaceholder'))}" aria-required="true" aria-describedby="${id('server-hint')} ${id('server-error')}"><small id="${id('server-hint')}">${esc(t('currentServerHint'))}</small><small id="${id('server-error')}" class="ww-field-error" aria-live="polite" hidden></small></div>`;}
  function heroField(){return `<div class="ww-field ww-full ww-hero-priority"><div class="ww-power-label"><label for="${id('hero')}">${esc(t('totalHeroPower'))} <span class="ww-required">*</span></label><button type="button" class="ww-help-button" data-action="help" aria-expanded="${model.help}" aria-controls="${id('help')}">${icon('circle-help')}${esc(t('howToFind'))}</button></div><div class="ww-accuracy-warning" id="${id('hero-accuracy')}" role="note">${icon('triangle-alert')}<div><strong>${esc(t('heroAccuracyTitle'))}</strong><p>${esc(t('heroAccuracyBody'))}</p></div></div><input id="${id('hero')}" data-value="hero" type="text" inputmode="numeric" dir="ltr" placeholder="000,000,000" autocomplete="off" spellcheck="false" value="${esc(model.values.hero)}" aria-describedby="${id('hero-accuracy')} ${id('hero-hint')} ${id('hero-format')} ${id('hero-error')}" aria-required="true" aria-invalid="${model.heroError}"><small id="${id('hero-hint')}">${esc(t('heroPowerHelp'))}</small><small id="${id('hero-format')}">${esc(t('heroFormat'))}</small><p class="ww-hero-error" id="${id('hero-error')}" role="alert" ${model.heroError?'':'hidden'}>${esc(t('heroFullError'))}</p>${guide()}</div>`;}
  function reviewControl(key,label){
    if(key==='server')return serverField();
    if(key==='hero')return heroField();
    if(key==='preferredAlliance'||key==='referrerAlliance')return allianceField(key,label);
    if(key==='withGroup')return `<fieldset class="ww-seat"><legend>${esc(t('transferWithGroup'))}</legend><div class="ww-seat-options">${choice('withGroup',[['yes','yes'],['no','no'],['unsure','unsure']])}</div></fieldset>`;
    if(key==='members')return membersFields();
    if(key==='comments')return `<div class="ww-field"><label for="${id(key)}">${esc(t(label))} <span>${esc(t('optional'))}</span></label><textarea id="${id(key)}" data-value="${key}">${esc(model.values[key])}</textarea></div>`;
    return input(key,label,key==='profession'?t('professionExample'):key==='kills'?t('killsExample'):'',!['expected','referrer','discordHandle','groupName'].includes(key),'text',true);
  }
  function reviewValue(key){
    if(key==='withGroup')return t(model.values.withGroup);
    if(key==='members')return model.values.members.map(m=>[m.name,m.alliance,m.server].filter(Boolean).join(' · ')).join('\n')||t('notProvided');
    return (['preferredAlliance','referrerAlliance'].includes(key)?preferenceLabel(model.values[key],model.lang):model.values[key])||t('notProvided');
  }
  function questionsField(){return `<section class="ww-questions ww-field ww-full"><label for="${id('comments')}">${esc(t('questionsTitle'))} <span>${esc(t('optional'))}</span></label><small id="${id('questions-hint')}">${esc(t('questionsHint'))}</small><textarea id="${id('comments')}" data-value="comments" rows="5" maxlength="10000" aria-describedby="${id('questions-hint')}" placeholder="${esc(t('questionsPlaceholder'))}">${esc(model.values.comments)}</textarea></section>`;}
  function reviewFields(){
    const rows=[['hero','totalHeroPower'],['username','username'],['alliance','allianceTag'],['server','currentServer'],['discordHandle','discordHandle'],['profession','professionLevel'],['kills','killCount'],['withGroup','transferWithGroup'],...(model.values.withGroup==='yes'?[['groupName','transferGroupNameShort'],['expected','expectedAdditionalPlayers'],['members','groupMembers']]:[]),['preferredAlliance','alliancePreferenceReview'],['referrer','referrerUsername'],['referrerAlliance','referrerAlliance']];
    return `<div class="ww-review-editable">${rows.map(([key,label])=>`<details class="ww-review-answer" data-review-key="${key}"><summary><span class="ww-review-question">${esc(t(label))}</span><strong data-review-value="${key}">${esc(reviewValue(key))}</strong><span class="ww-review-edit-label">${esc(t('edit'))}</span></summary><div class="ww-review-editor">${reviewControl(key,label)}</div></details>`).join('')}</div>${questionsField()}`;
  }
  function refreshReviewValues(){
    for(const value of product.querySelectorAll('[data-review-value]'))value.textContent=reviewValue(value.dataset.reviewValue);
  }
  function fields(){
    if(model.step===0)return `<div class="ww-fields">${serverField()}${input('username','username','',true,'text',true)}${input('alliance','allianceTag','',true,'text',true)}${input('discordHandle','discordHandle','',false,'text',true)}<div class="ww-accuracy-warning ww-identity-notice ww-full" id="${id('identity-notice')}" role="note">${icon('triangle-alert')}<div><strong>${esc(t('identityNoticeTitle'))}</strong><p>${esc(t('identityNoticeBody'))}</p><p class="ww-editing-code">${esc(t('editingCodeNote'))}</p><p class="ww-identity-risk">${esc(t('identityNoticeRisk'))}</p></div></div></div>`;
    if(model.step===1)return `<div class="ww-fields">${heroField()}${input('profession','professionLevel',t('professionExample'))}${input('kills','killCount',t('killsExample'))}</div>`;
    if(model.step===2)return `<div class="ww-fields"><fieldset class="ww-seat ww-full"><legend>${esc(t('transferWithGroup'))}</legend><div class="ww-seat-options">${choice('withGroup',[['yes','yes'],['no','no'],['unsure','unsure']])}</div></fieldset>${model.values.withGroup==='yes'?input('groupName','transferGroupNameShort','',false,'text',true)+input('expected','expectedAdditionalPlayers','',false,'text',true)+`<p class="ww-full ww-intro">${esc(t('transferGroupNameHelp'))}</p>${membersFields()}`:''}</div>`;
    if(model.step===3)return `<div class="ww-fields">${allianceField()}${input('referrer','friendReferralQuestion','',false,'text',true)}${allianceField('referrerAlliance','referrerAlliance')}${questionsField()}</div>`;
    return reviewFields();
  }
  function formScreen(){return `<main class="ww-main"><p class="ww-kicker">${esc(t('stepOfFive').replace('{step}',model.step+1))}</p><h1 class="ww-title" tabindex="-1">${esc(t(stepKeys[model.step]))}</h1><p class="ww-intro">${esc(t(['infoIntro','statsIntro','transferGroupIntro','additionalIntro','reviewIntro'][model.step]))}</p>${model.step===4?`<p class="ww-editing-code ww-editing-reminder">${esc(t('editingCodeNote'))}</p>`:''}${fields()}${notice()}<div class="ww-actions"><button class="ww-button ww-secondary" type="button" data-action="back" ${model.step===0?'disabled':''}>${esc(t('back'))}</button><button class="ww-button" type="button" data-action="next" ${model.busy?'disabled':''}>${esc(t(model.busy?'working':model.step===4?(model.editing?'saveChanges':'submitApplication'):'continue'))}</button></div><button class="ww-revisit" type="button" data-action="intro">${esc(t('revisitIntro'))}</button></main>`;}
  function render(){
    clearSearch();
    const openAnswers=[...product.querySelectorAll('.ww-review-answer[open]')].map(el=>el.dataset.reviewKey);
    document.documentElement.lang=model.lang;document.documentElement.dir=model.lang==='ar'?'rtl':'ltr';product.lang=model.lang;product.dir=model.lang==='ar'?'rtl':'ltr';product.dataset.screen=model.mode==='receipt'?'receipt':model.preScreen?'intro':'form';product.dataset.step=String(model.step);
    product.style.setProperty('--ww-gap',model.gap+'px');product.style.setProperty('--ww-radius',model.radius+'px');
    product.innerHTML=`<header class="ww-header"><a class="ww-brand" href="./"><span class="ww-brand-emblem">${icon('star')}</span>Join 1616</a><div class="ww-header-tools"><a class="ww-status-link" href="application.html?mode=lookup&lang=${model.lang}">${esc(t('statusLink'))}</a><span class="ww-season">${esc(t('season'))}</span><details class="ww-language-picker"><summary aria-label="${esc(t('stepLanguage'))}: ${esc(languages.find(([code])=>code===model.lang)?.[1]||'English')}"><span>${esc(languages.find(([code])=>code===model.lang)?.[1]||'English')}</span><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></summary><div class="ww-language-options" aria-label="${esc(t('stepLanguage'))}">${languages.map(([code,label])=>`<button type="button" data-language="${code}" aria-label="${esc(label)}" lang="${code}" dir="${code==='ar'?'rtl':'ltr'}" aria-pressed="${code===model.lang}"><span>${label}</span><span aria-hidden="true">${code===model.lang?'✓':''}</span></button>`).join('')}</div></details></div></header>${model.mode!=='receipt'?'<div class="ww-panorama-art" aria-hidden="true"><img src="season5/assets/panoramic-saloon.png" alt="" width="2172" height="724" fetchpriority="high"></div>':''}${model.progress!=='horseshoe'?progressNav():''}${model.design==='express'?`<div class="ww-ticket-banner"><div><p class="ww-route-sub">${esc(t('season'))}</p><div class="ww-route-title">${esc(t('expressTitle'))}</div></div><div class="ww-ticket-destination">${icon('train-front')}1616</div></div>`:''}<div class="ww-layout"><aside class="ww-aside"><div class="ww-aside-copy"><div class="ww-aside-heading">${esc(t('frontierTitle'))}</div><p class="ww-aside-caption">${esc(t('welcome'))}</p></div>${model.progress==='horseshoe'?progressNav():''}<div class="ww-aside-bottom"><div class="ww-sun">${icon('sun')}</div>${esc(t('trailNote'))}</div></aside>${model.mode==='lookup'?lookupScreen():model.mode==='receipt'?receiptScreen():model.mode==='status'?statusScreen():model.preScreen?introScreen():formScreen()}<aside class="ww-companion"><div class="ww-pinned-note"><div class="ww-note-icon">${icon('compass')}</div><h2 class="ww-note-title">${esc(t('noteTitle'))}</h2><p>${esc(t('trailNote'))}</p><p class="ww-signoff">Join 1616</p></div><div class="ww-companion-star">${icon('sparkles')}${icon('star')}${icon('sparkles')}</div></aside></div>`;
    if(globalThis.lucide)lucide.createIcons({attrs:{width:20,height:20}});
    for(const key of openAnswers){const answer=product.querySelector(`[data-review-key="${key}"]`);if(answer)answer.open=true;}
    showFieldIssues();
    showServerIssue();
    if(model.mode==='status')showApplicationStatus(model.applicationStatus,model.lang);
    positionProgress();
    model.animate=false;
  }
  function persist(){try{if(model.mode==='form')saveDraft(localStorage,model);}catch{}}
  function errorText(code){return t({conflict:'conflict',season_closed:'seasonClosed',verification:'verification',rate_limit:'rateLimit',invalid:'checkFields',unavailable:model.mode==='lookup'?'lookupFailed':'submitFailed'}[code]||'submitFailed');}
  async function send(payload){return sendPublicIntake(config.endpoint,config.sitekey,{...payload,transferWindow:5,language:model.lang},config.gatewayKey,uiCopy[model.lang]);}
  function notice(){return model.error?`<p class="ww-live-error" role="alert">${esc(model.error)}</p>`:'';}
  function lookupScreen(){return `<main class="ww-main"><p class="ww-kicker">${esc(t('season'))}</p><h1 class="ww-title" tabindex="-1">${esc(t('lookupTitle'))}</h1><p class="ww-intro">${esc(t('lookupIntro'))}</p><form data-lookup-form><div class="ww-field"><label for="editing-code">${esc(t('confirmationCodeLabel'))}</label><input id="editing-code" data-code type="text" dir="ltr" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="40" placeholder="S5-1610-2911-04726" value="${esc(model.lookupCode||'')}" required></div>${notice()}<div class="ww-actions"><button class="ww-button" type="submit" ${model.busy?'disabled':''}>${esc(t(model.busy?'working':'openApplication'))}</button></div></form><a class="ww-revisit" href="application.html?lang=${model.lang}">${esc(t('newApplication'))}</a></main>`;}
  function receiptScreen(){return renderReceipt({lang:model.lang,code:model.confirmationCode,editing:model.editing,copied:model.copied,t});}
  function statusScreen(){return `<main class="ww-main"><h1 class="ww-title" tabindex="-1">${esc(t('lookupTitle'))}</h1><p class="ww-intro">${esc(model.values.username)}</p><div id="application-status-summary"></div><p class="ww-code-reference"><bdi>${esc(model.confirmationCode)}</bdi></p><div class="ww-actions"><button class="ww-button" type="button" data-action="edit">${esc(t('editApplication'))}</button><a class="ww-button ww-secondary" href="./">${esc(t('home'))}</a></div></main>`;}
  async function openApplication(){
    if(model.busy)return;
    const code=String(model.lookupCode||'').trim().toUpperCase().replace(/\s/g,'');
    if(!CODE.test(code)){model.error=t(code.startsWith('1616-')?'seasonClosed':'lookupFailed');render();return;}
    model.busy=true;model.error='';render();
    try{
      const result=await send({requestType:'application.lookup',confirmationCode:code});
      if(!result.application?.applicationId||result.application.applicationSeason!==5)throw {code:'unavailable'};
      model.values=valuesFrom(result.application);model.applicationId=result.application.applicationId;
      model.confirmationCode=code;model.editRevision=result.editRevision;model.editing=true;model.editRequestId='';
      model.applicationStatus=result.applicationStatus;model.mode='status';model.preScreen=false;
    }catch(error){model.error=errorText(error.code);}
    finally{model.busy=false;render();product.querySelector('h1')?.focus({preventScroll:true});}
  }
  async function submitApplication(){
    if(model.busy||!requireAcknowledgement())return;
    const issues=validate(model.values);if(issues.length){showIssues(issues);return;}
    model.applicationId ||= 'APP-'+crypto.randomUUID().toUpperCase();
    model.submissionToken ||= crypto.randomUUID().replace(/-/g,'');
    if(model.editing)model.editRequestId ||= crypto.randomUUID();
    persist();model.busy=true;model.error='';render();
    try{
      const result=await send(payloadFor(model));
      if(!CODE.test(result.confirmationCode||''))throw {code:'unavailable'};
      model.confirmationCode=result.confirmationCode;model.editRevision=result.editRevision||0;model.editRequestId='';
       window.frontierAnalytics?.track(model.editing?'application_edit':'application_submitted',{language:model.lang});
      model.mode='receipt';model.copied=false;
      try{localStorage.removeItem(DRAFT_KEY);sessionStorage.setItem('join1616-S5-receipt',JSON.stringify({code:model.confirmationCode,lang:model.lang,editing:model.editing}));history.replaceState(null,'','application.html?receipt=1&lang='+model.lang);}catch{}
    }catch(error){model.error=errorText(error.code);}
    finally{model.busy=false;render();if(model.mode==='receipt')product.querySelector('h1')?.focus({preventScroll:true});}
  }
  function showIssues(issues){
    model.issues=issues;if(model.step!==4)model.step=issues[0].step;model.error=t('checkFields');render();
    const field=product.querySelector(`[data-value="${issues[0].field}"]`)||(issues[0].field==='members'?product.querySelector(`[data-member="${issues[0].index??0}"][data-member-field="${issues[0].memberField||'name'}"]`):null);
    const answer=field?.closest('details');if(answer)answer.open=true;
    field?.focus();
  }
  function showFieldIssues(){
    for(const issue of model.issues||[]){
      if(issue.field==='server')continue;
      if(issue.field==='members'){const group=product.querySelector('.ww-group-members');if(group){const answer=group.closest('details');if(answer)answer.open=true;const note=document.createElement('small');note.className='ww-field-error';note.textContent=t(issue.key);
        const input=group.querySelector(`[data-member="${issue.index??0}"][data-member-field="${issue.memberField||'name'}"]`);
        if(input){input.setAttribute('aria-invalid','true');input.closest('.ww-field').append(note);}else group.prepend(note);}continue;}
      const field=product.querySelector(`[data-value="${issue.field}"]`);
      if(field){const answer=field.closest('details');if(answer)answer.open=true;field.setAttribute('aria-invalid','true');const note=document.createElement('small');note.className='ww-field-error';note.textContent=t(issue.key);field.after(note);}
    }
  }
  function showServerIssue(){
    const field=product.querySelector('[data-value="server"]'),note=product.querySelector(`#${id('server-error')}`);
    if(!field||!note)return;
    const issue=validate(model.values).find(x=>x.field==='server'&&x.key==='currentServerDestination')||(model.issues||[]).find(x=>x.field==='server');
    field.setAttribute('aria-invalid',String(Boolean(issue)));
    note.textContent=issue?t(issue.key):'';note.hidden=!issue;
  }
  document.addEventListener('click',event=>{
    const picker=product.querySelector('.ww-language-picker');
    if(picker?.open&&!picker.contains(event.target))picker.open=false;
  });
  product.addEventListener('keydown',event=>{
    const picker=event.target.closest('.ww-language-picker');
    if(!picker)return;
    if(event.key==='Escape'){event.preventDefault();picker.open=false;picker.querySelector('summary').focus();}
    else if(['ArrowDown','ArrowUp','Home','End'].includes(event.key)){
      event.preventDefault();picker.open=true;
      const options=[...picker.querySelectorAll('[data-language]')],index=options.indexOf(document.activeElement);
      const next=event.key==='Home'?0:event.key==='End'?options.length-1:event.key==='ArrowDown'?(index+1)%options.length:(index<0?options.length-1:(index-1+options.length)%options.length);
      options[next]?.focus();
    }
  });
  product.addEventListener('submit',event=>{if(event.target.matches('[data-lookup-form]')){event.preventDefault();model.lookupCode=product.querySelector('[data-code]').value;openApplication();}});
  product.addEventListener('click',async event=>{
    const button=event.target.closest('button');if(!button||!product.contains(button)||model.busy)return;
    const action=button.dataset.action;
    if(button.dataset.language){window.frontierAnalytics?.track('language_selected',{language:button.dataset.language});model.lang=button.dataset.language;persist();render();product.querySelector('.ww-language-picker summary')?.focus({preventScroll:true});return;}
    if(action==='copy-code'){
      try{await navigator.clipboard.writeText(model.confirmationCode);model.copied=true;render();product.querySelector('[data-action=copy-code]')?.focus();}catch{const code=product.querySelector('.ww-receipt-code');if(code){code.focus();const range=document.createRange();range.selectNodeContents(code);const selection=window.getSelection();selection.removeAllRanges();selection.addRange(range);product.querySelector('.ww-receipt-feedback').textContent=(receiptCopy[model.lang]||receiptCopy.en).copyFallback;}}return;
    }
    if(action==='lookup'){model.mode='lookup';model.lookupCode=model.confirmationCode||'';model.error='';render();return;}
    if(action==='edit'){model.mode='form';model.step=0;model.preScreen=model.acknowledgementVersion!==ACKNOWLEDGEMENT_VERSION;persist();render();return;}
    if(action==='add-member'||button.dataset.removeMember!==undefined){
      const members=model.values.members;
      const add=action==='add-member',index=add?members.length:Number(button.dataset.removeMember);
      if(add&&index<40)members.push({name:'',alliance:'',server:''});
      else if(!add)members.splice(index,1);
      model.editRequestId='';model.issues=[];model.error='';persist();render();
      const next=product.querySelector(`[data-member="${index}"][data-member-field="name"]`)||product.querySelector('[data-action="add-member"]');
      next?.focus();next?.scrollIntoView({block:'nearest'});return;
    }
    model.previous=model.preScreen?0:model.step+1;model.error='';model.issues=[];
    if(action==='start'){if(!requireAcknowledgement())return;if(!model.editing)window.frontierAnalytics?.track('application_start',{language:model.lang});model.preScreen=false;model.step=0;}
    else if(action==='intro'){model.preScreen=true;}
    else if(button.dataset.step!==undefined){
      const target=Number(button.dataset.step),issues=validate(model.values).filter(x=>x.step<target);
      if(target>model.step&&issues.length){showIssues(issues);return;}model.step=target;
    }
    else if(action==='help')model.help=!model.help;
    else if(action==='help-profession')model.professionHelp=!model.professionHelp;
    else if(action==='help-kills')model.killsHelp=!model.killsHelp;
    else if(action==='back')model.step=Math.max(0,model.step-1);
    else if(action==='next'){
      const issues=validate(model.values).filter(x=>model.step===4||x.step===model.step);
      if(issues.length){showIssues(issues);return;}
      if(model.step<4)model.step++;else{await submitApplication();return;}
    }else return;
    model.animate=model.previous!==(model.preScreen?0:model.step+1);persist();render();
    if(['next','back','start'].includes(action))product.querySelector('h1')?.focus();
  });
  product.addEventListener('input',event=>{
    const field=event.target;
    if(model.busy)return;
    if(field.matches('[data-code]')){model.lookupCode=field.value;return;}
    if(field.dataset.member!==undefined){model.values.members[Number(field.dataset.member)][field.dataset.memberField]=field.value;model.editRequestId='';refreshReviewValues();persist();return;}
    model.editRequestId='';
    if(field.dataset.value==='hero'){
      const raw=normalizeHeroDigits(field.value);
      const digitsBefore=normalizeHeroDigits(field.value.slice(0,field.selectionStart??field.value.length)).replace(/[^0-9]/g,'').length;
      const formatted=formatHeroPower(raw);
      if(formatted!==null){
        field.value=formatted;
        let cursor=0,seen=0;
        while(cursor<formatted.length&&seen<digitsBefore){if(/[0-9]/.test(formatted[cursor]))seen++;cursor++;}
        field.setSelectionRange(cursor,cursor);
      }
      model.values.hero=field.value;
      model.heroError=raw.trim()!==''&&!isValidHero(field.value);
      field.setAttribute('aria-invalid',String(model.heroError));
      product.querySelector('.ww-hero-error').hidden=!model.heroError;
    }else if(field.dataset.value)model.values[field.dataset.value]=field.value;
    if(field.dataset.value==='server'){model.issues=(model.issues||[]).filter(x=>x.field!=='server');showServerIssue();}
    refreshReviewValues();
    persist();
  });
  product.addEventListener('change',event=>{
    if(event.target.matches('[data-acknowledgement]')){
      model.acknowledgementVersion=event.target.checked?ACKNOWLEDGEMENT_VERSION:'';
      model.acknowledgementError=false;
      const error=product.querySelector('#'+id('ack-error'));if(error)error.hidden=true;
      persist();return;
    }
    if(event.target.dataset.action==='language'){model.lang=event.target.value;persist();render();}
    else if(event.target.dataset.value==='withGroup'){model.values.withGroup=event.target.value;model.editRequestId='';model.issues=[];model.error='';persist();render();product.querySelector('[data-value=withGroup]:checked')?.focus({preventScroll:true});}
    else if(event.target.dataset.value){model.values[event.target.dataset.value]=event.target.value;model.editRequestId='';refreshReviewValues();persist();}
  });
  render();
  const motionResize=new ResizeObserver(()=>positionProgress(false));motionResize.observe(product);
  if(document.fonts)document.fonts.ready.then(()=>positionProgress(false));
});
})();

