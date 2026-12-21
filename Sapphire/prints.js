'use strict';
// The game ID connects a portrait or scene to its source in the game directory.
const prints=(()=>{
  const sets=[
    ["print-portraits","Heroes in colour|Héros en couleur|Héroes a color|Heróis em cores|Anh hùng sắc màu|영웅의 색|Helden in Farbe",3.4,[
      ["hero-art-01","hero-dva","DVA & Carlie",1024,1536],
      ["hero-art-02","hero-dva","DVA",1024,1536],
      ["hero-art-03","hero-violet","Violet",1024,1536],
      ["hero-art-04","hero-carlie","Carlie",1024,1536],
      ["hero-art-05","hero-monica","Monica",1024,1536],
      ["hero-art-06","hero-fiona","Fiona",1024,1536],
      ["hero-art-07","hero-schuyler","Schuyler",1024,1536],
      ["hero-art-08","hero-carlie","Carlie & Morrison",1024,1536],
      ["hero-art-09","hero-sarah","Sarah",1024,1536],
      ["hero-art-10","hero-murphy","Murphy",1024,1536]
    ]],
    ["print-second","Hero variations|Variations de héros|Variaciones de héroes|Variações de heróis|Phiên bản anh hùng|영웅의 또 다른 모습|Heldenvarianten",3.1,[
      ["hero-art-11","hero-tesla","Tesla & Stetmann",1024,1536],
      ["hero-art-12","hero-dva","DVA II",1024,1536],
      ["hero-art-13","hero-violet","Violet II",1024,1536],
      ["hero-art-14","hero-carlie","Carlie II",1024,1536],
      ["hero-art-15","hero-monica","Monica II",1024,1536],
      ["hero-art-16","hero-fiona","Fiona II",1024,1536],
      ["hero-art-17","hero-schuyler","Schuyler II",1024,1536],
      ["hero-art-18","hero-elsa","Elsa",1024,1536],
      ["hero-art-19","hero-sarah","Sarah II",1024,1536],
      ["hero-art-20","hero-murphy","Murphy II",1024,1536]
    ]],
    ["print-veterans","Frontline heroes|Héros du front|Héroes del frente|Heróis da linha de frente|Anh hùng tiền tuyến|최전선 영웅|Fronthelden",3.0,[
      ["hero-art-21","hero-tesla","Tesla",1024,1536],
      ["hero-art-22","hero-stetmann","Stetmann",1024,1536],
      ["hero-art-23","hero-morrison","Morrison",1024,1536],
      ["hero-art-24","hero-mason","Mason",1024,1536],
      ["hero-art-25","hero-venom","Venom",1024,1536],
      ["hero-art-26","hero-marshall","Marshall",1024,1536],
      ["hero-art-27","hero-adam","Adam",1024,1536],
      ["hero-art-28","hero-ambolt","Ambolt",1024,1536],
      ["hero-art-29","hero-braz","Braz",1024,1536],
      ["hero-art-30","hero-cage","Cage",1024,1536]
    ]],
    ["print-specialists","Specialists|Spécialistes|Especialistas|Especialistas|Chuyên gia|전문가|Spezialisten",3.0,[
      ["hero-art-31","hero-farhad","Farhad",1024,1536],
      ["hero-art-32","hero-gump","Gump",1024,1536],
      ["hero-art-33","hero-kane","Kane",1024,1536],
      ["hero-art-34","hero-loki","Loki",1024,1536],
      ["hero-art-35","hero-lucius","Lucius",1024,1536],
      ["hero-art-36","hero-maxwell","Maxwell",1024,1536],
      ["hero-art-37","hero-mcgregor","McGregor",1024,1536],
      ["hero-art-38","hero-richard","Richard",1024,1536],
      ["hero-art-39","hero-swift","Swift",1024,1536],
      ["hero-art-40","hero-williams","Williams",1024,1536]
    ]],
    ["print-undead","The outbreak|L’épidémie|El brote|O surto|Dịch bùng phát|대유행|Der Ausbruch",1.2,[
      ["scene-01","season5-151","Plague Rooster|Coq de la peste|Gallo de la peste|Galo da peste|Gà trống dịch bệnh|역병 수탉|Pesthahn",1024,1536],
      ["scene-02","season5-150","Doom Elite bear|Ours d’élite|Oso de élite|Urso de elite|Gấu tinh anh|정예 곰|Elitebär",1024,1536],
      ["scene-03","season5-147","Dancer Zombie|Zombie danseur|Zombi bailarín|Zumbi dançarino|Thây ma vũ công|춤추는 좀비|Tanzzombie",1024,1536],
      ["scene-04","season5-190","Plague Ringmaster|Monsieur Loyal de la peste|Maestro de la peste|Mestre da peste|Ông bầu dịch bệnh|역병 단장|Pestdirektor",1024,1536],
      ["scene-05","season5-148","Sheriff Zombie|Shérif zombie|Sheriff zombi|Xerife zumbi|Cảnh sát trưởng thây ma|좀비 보안관|Zombie-Sheriff",1024,1536],
      ["scene-06","event-code-boss","Code Boss|Boss de code|Jefe de código|Chefe de código|Trùm mật mã|코드 보스|Code-Boss",1024,1536],
      ["scene-07","building-zombie-powered-generator","Zombie generator|Générateur à zombie|Generador zombi|Gerador zumbi|Máy phát điện thây ma|좀비 발전기|Zombiegenerator",1024,1536],
      ["scene-08","decoration-103530000-jack-o-zombie","Jack-o’-Zombie|Zombie citrouille|Zombi calabaza|Zumbi abóbora|Thây ma bí ngô|호박 좀비|Kürbiszombie",1024,1536],
      ["scene-09","season5-181","Purge Action|Opération de purge|Operación de purga|Operação de expurgo|Chiến dịch thanh trừng|정화 작전|Säuberungsaktion",1024,1536],
      ["scene-10","event-zombie-siege","Siege snack break|Pause pizza du siège|Pizza en el asedio|Pizza no cerco|Ăn nhẹ lúc công thành|포위전 간식|Belagerungssnack",1024,1536]
    ]],
    ["print-landmarks","Landmark bases|Bases emblématiques|Bases emblemáticas|Bases emblemáticas|Căn cứ biểu tượng|대표 기지|Markante Basen",1.4,[
      ["scene-11","base-cryosteel-t-rex","Cryosteel T-Rex|T-Rex d’acier givré|T-Rex de crioacero|T-Rex de aço glacial|T-Rex thép băng|빙철 티렉스|Eisstahl-T-Rex",1024,1536],
      ["scene-12","base-meow-lody","Meow-lody|Miaoulodie|Miaulodía|Miaulodia|Giai điệu meo meo|냥로디|Miaulodie",1024,1536],
      ["scene-13","base-enchanted-fungus","Enchanted Fungus|Champignon enchanté|Hongo encantado|Cogumelo encantado|Nấm ma thuật|마법 버섯|Zauberpilz",1024,1536],
      ["scene-14","base-dr-gacha","Dr. Gacha|Dr Gacha|Dr. Gacha|Dr. Gacha|Tiến sĩ Gacha|닥터 가챠|Dr. Gacha",1024,1536],
      ["scene-15","base-icy-wyvern-castle","Icy Wyvern Castle|Château de la wyverne|Castillo del guiverno|Castelo do dragão de gelo|Lâu đài rồng băng|얼음 비룡 성|Eiswyvernburg",1024,1536],
      ["scene-16","base-supreme-dragon-city","Supreme Dragon City|Cité du dragon suprême|Ciudad del dragón supremo|Cidade do dragão supremo|Thành rồng tối cao|최강 용의 도시|Drachenstadt",1024,1536],
      ["scene-17","base-dual-propeller-base","Dual Propeller Base|Base à double hélice|Base de doble hélice|Base de hélice dupla|Căn cứ hai cánh quạt|쌍발 프로펠러 기지|Doppelrotorbasis",1024,1536],
      ["scene-18","base-spooky-rider","Spooky Rider|Motard fantôme|Piloto espectral|Piloto fantasma|Tay đua ma|유령 라이더|Geisterfahrer",1024,1536],
      ["scene-19","base-solar-temple","Solar Temple|Temple solaire|Templo solar|Templo solar|Đền mặt trời|태양 신전|Sonnentempel",1024,1536],
      ["scene-20","base-pumpkin-cauldron","Pumpkin Cauldron|Chaudron citrouille|Caldero de calabaza|Caldeirão de abóbora|Vạc bí ngô|호박 가마솥|Kürbiskessel",1024,1536]
    ]],
    ["print-west","Frontier life|Vie dans l’Ouest|Vida en el Oeste|Vida no Oeste|Cuộc sống miền Tây|서부의 일상|Leben im Westen",1.3,[
      ["scene-21","season5-136","Runaway trade wagon|Chariot en cavale|Carreta desbocada|Carroça desgovernada|Xe buôn mất lái|폭주하는 무역 마차|Durchgehender Wagen",1024,1536],
      ["scene-22","season5-162","Bank plunder|Pillage de banque|Saqueo bancario|Saque ao banco|Cướp ngân hàng|은행 약탈|Bankraub",1024,1536],
      ["scene-23","season5-138","Gold prospecting|Ruée vers l’or|Búsqueda de oro|Garimpo de ouro|Đãi vàng|사금 채취|Goldsuche",1024,1536],
      ["scene-24","season5-135","Whiskey carriage|Wagon de whisky|Vagón de whisky|Vagão de uísque|Toa rượu whisky|위스키 화물칸|Whiskywaggon",1024,1536],
      ["scene-25","season5-175","Gunslinger’s wager|Pari du pistolero|Apuesta del pistolero|Aposta do pistoleiro|Cược của tay súng|총잡이의 내기|Revolverheldenwette",1024,1536],
      ["scene-26","season5-105","Protector horn|Cor du protecteur|Cuerno del protector|Chifre do protetor|Tù và hộ vệ|수호자의 뿔피리|Beschützerhorn",1024,1536],
      ["scene-27","season5-195","Turkey parade float|Char du dindon|Carroza del pavo|Carro alegórico de peru|Xe diễu hành gà tây|칠면조 퍼레이드|Truthahnfestwagen",1024,1536],
      ["scene-28","season5-152","Desert Protector|Gardien du désert|Protector del desierto|Protetor do deserto|Hộ vệ sa mạc|사막 수호자|Wüstenwächter",1024,1536],
      ["scene-29","season5-134","Trade train terminal|Gare de marchandises|Terminal de comercio|Terminal de comércio|Ga tàu thương mại|무역 열차역|Güterbahnhof",1024,1536],
      ["scene-30","season5-160","Cowboy hat|Chapeau de cowboy|Sombrero de vaquero|Chapéu de caubói|Mũ cao bồi|카우보이 모자|Cowboyhut",1024,1536]
    ]],
    ["print-fleet","Fleet & aircraft|Véhicules et avions|Vehículos y aviones|Veículos e aviões|Xe và máy bay|차량과 항공기|Fuhrpark und Flugzeuge",1.7,[
      ["scene-31","event-street-rush","Street Rush|Course de rue|Carrera callejera|Corrida de rua|Đua phố|거리 질주|Straßenrennen",1024,1536],
      ["scene-32","building-recon-plane","Recon plane|Avion de reconnaissance|Avión de reconocimiento|Avião de reconhecimento|Máy bay trinh sát|정찰기|Aufklärer",1024,1536],
      ["scene-33","building-drone-center","Drone delivery|Livraison par drone|Entrega por dron|Entrega por drone|Drone giao hàng|드론 배송|Drohnenlieferung",1024,1536],
      ["scene-34","decoration-103501000-gold-tank","Gold Tank|Char doré|Tanque dorado|Tanque dourado|Xe tăng vàng|황금 전차|Goldpanzer",1024,1536],
      ["scene-35","decoration-103502000-golden-missile-vehicle","Golden missile truck|Camion lance-missiles doré|Camión lanzamisiles dorado|Caminhão de mísseis dourado|Xe tên lửa vàng|황금 미사일 차량|Goldener Raketenlaster",1024,1536],
      ["scene-36","decoration-103503000-gold-bomber","Gold Bomber|Bombardier doré|Bombardero dorado|Bombardeiro dourado|Máy bay ném bom vàng|황금 폭격기|Goldbomber",1024,1536],
      ["scene-37","decoration-103403000-silver-destroyer","Silver Destroyer|Destroyer argenté|Destructor plateado|Contratorpedeiro prateado|Tàu khu trục bạc|은빛 구축함|Silberzerstörer",1024,1536],
      ["scene-38","building-radar-vehicle","Radar vehicle|Véhicule radar|Vehículo radar|Veículo de radar|Xe radar|레이더 차량|Radarfahrzeug",1024,1536],
      ["scene-39","building-falcon-rescue-team","Falcon Rescue Team|Secours Faucon|Rescate Halcón|Resgate Falcão|Đội cứu hộ Ưng|매 구조대|Falkenrettung",1024,1536],
      ["scene-40","base-aerothrill","Aerothrill|Aérofrisson|Aeroemoción|Aeroaventura|Khí cầu kỳ thú|스릴 비행선|Luftschiff",1024,1536],
      ["scene-61","christmas-sleigh","Christmas Flight|Vol de Noël|Vuelo de Navidad|Voo de Natal|Chuyến bay Giáng sinh|크리스마스 비행|Weihnachtsflug",1774,887]
    ]],
    ["print-battles","Battlegrounds|Champs de bataille|Campos de batalla|Campos de batalha|Chiến trường|전장|Schlachtfelder",1.2,[
      ["scene-41","event-desert-storm","Desert Storm|Tempête du désert|Tormenta del desierto|Tempestade do deserto|Bão sa mạc|사막의 폭풍|Wüstensturm",1024,1536],
      ["scene-42","event-canyon-storm","Canyon Storm|Tempête du canyon|Tormenta del cañón|Tempestade do cânion|Bão hẻm núi|협곡의 폭풍|Canyonsturm",1024,1536],
      ["scene-43","event-marshals-guard","Marshall’s Guard|Garde de Marshall|Guardia de Marshall|Guarda de Marshall|Đội cận vệ Marshall|마샬의 경호대|Marshalls Garde",1024,1536],
      ["scene-44","event-alliance-donations","Alliance donations|Dons d’alliance|Donaciones de alianza|Doações da aliança|Quyên góp liên minh|연맹 기부|Allianzspenden",1024,1536],
      ["scene-45","event-meteorite","Meteorite scramble|Ruée vers la météorite|Carrera por el meteorito|Corrida pelo meteorito|Tranh giành thiên thạch|운석 쟁탈전|Meteoritenjagd",1024,1536],
      ["scene-46","building-arena","Arena showdown|Duel dans l’arène|Duelo en la arena|Duelo na arena|Đấu trường|아레나 결전|Arenaduell",1024,1536],
      ["scene-47","season5-165","Bank garrison|Garnison bancaire|Guarnición bancaria|Guarnição do banco|Đồn trú ngân hàng|은행 주둔|Bankwache",1024,1536],
      ["scene-48","gorilla-survival-training","Survival training|Entraînement de survie|Entrenamiento de supervivencia|Treino de sobrevivência|Huấn luyện sinh tồn|생존 훈련|Überlebenstraining",1024,1536],
      ["scene-49","season5-169","Train escort|Escorte du train|Escolta de tren|Escolta do trem|Hộ tống tàu|열차 호위|Zugeskorte",1024,1536],
      ["scene-50","season5-183","Warzone declaration|Déclaration de guerre|Declaración de guerra|Declaração de guerra|Tuyên chiến|전쟁 선포|Kriegserklärung",1024,1536]
    ]],
    ["print-gear","Gear & companions|Équipement et compagnons|Equipo y compañeros|Equipamento e companheiros|Trang bị và bạn đồng hành|장비와 동료|Ausrüstung und Begleiter",1.2,[
      ["scene-51","gorilla-baby","Banana rescue|Sauvetage de bananes|Rescate de plátanos|Resgate de bananas|Giải cứu chuối|바나나 구출|Bananenrettung",1024,1536],
      ["scene-52","gorilla-overlord","Gorilla Overlord|Gorille suprême|Gorila supremo|Gorila supremo|Khỉ đột bá chủ|고릴라 오버로드|Gorilla-Overlord",1024,1536],
      ["scene-53","inventory-hero-recruitment-ticket","Hero recruitment|Recrutement de héros|Reclutamiento de héroes|Recrutamento de heróis|Chiêu mộ anh hùng|영웅 모집|Heldenrekrutierung",1024,1536],
      ["scene-54","inventory-advanced-teleporter","Advanced teleporter|Téléporteur avancé|Teletransporte avanzado|Teleporte avançado|Dịch chuyển cao cấp|고급 순간이동|Fortgeschrittener Teleporter",1024,1536],
      ["scene-55","inventory-transfer-ticket","Transfer ticket|Billet de transfert|Boleto de traslado|Bilhete de transferência|Vé chuyển máy chủ|이전권|Transferticket",1024,1536],
      ["scene-56","inventory-hero-exp","Hero EXP|EXP de héros|EXP de héroe|EXP de herói|EXP anh hùng|영웅 경험치|Helden-EP",1024,1536],
      ["scene-57","inventory-drone-parts","Drone parts|Pièces de drone|Piezas de dron|Peças de drone|Linh kiện drone|드론 부품|Drohnenteile",1024,1536],
      ["scene-58","building-virus-research-institute","Virus research|Recherche virale|Estudio de virus|Pesquisa viral|Nghiên cứu vi rút|바이러스 연구|Virusforschung",1024,1536],
      ["scene-59","inventory-upgrade-ore","Upgrade ore|Minerai d’amélioration|Mineral de mejora|Minério de melhoria|Quặng nâng cấp|강화 광석|Aufwertungserz",1024,1536],
      ["scene-60","season5-191","Fiona’s launcher|Lance-missiles de Fiona|Lanzamisiles de Fiona|Lançador da Fiona|Bệ phóng của Fiona|피오나의 발사대|Fionas Raketenwerfer",1024,1536]
    ]]
  ];
  const muses=[],places=[],themes=[],dimensions={},byId=new Map(),byGame=new Map();
  for(const [theme,label,size,items] of sets){
    messages[theme]=label.split('|');
    themes.push(theme);
    paintedLibrary.packs.set(theme,{cover:items[0][0],size,count:items.length,files:items.map(row=>row[0]+'.webp')});
    for(const [id,gameId,title,width,height] of items){
      const hero=gameId.startsWith('hero-');
      const translated=title.split('|');
      messages[id]=translated.length===1?Object.keys(languages).map(()=>title):translated;
      dimensions[id]=[width,height];
      byId.set(id,{theme,tags:gameId+' '+label.split('|')[0]+' art print fashion graphic flat gouache '+(hero?'portrait hero':'scene landscape object')});
      if(!byGame.has(gameId))byGame.set(gameId,[]);
      byGame.get(gameId).push(id);
    }
  }
  // Mix themes, with the two versions of each hero separated in the gallery.
  // The fleet also contains a landscape print. Include longer sets in the rotation.
  for(let i=0;i<Math.max(...sets.map(set=>set[3].length));i++){
    for(const group of [0,2,3])if(sets[group][3][i])muses.push(sets[group][3][i][0]);
    for(const group of [5,6,4,7,8,9])if(sets[group][3][i])places.push(sets[group][3][i][0]);
  }
  muses.push(...sets[1][3].map(item=>item[0]));
  function feature(rows,ids){
    rows.unshift(...ids.map(id=>rows.splice(rows.indexOf(id),1)[0]));
  }
  byId.get('scene-61').tags+=' Christmas Celebration 2026 winter reindeer Santa Claus sleigh holiday';
  feature(places,['scene-61','scene-17','scene-11','scene-51']);
  feature(muses,['hero-art-02','hero-art-03','hero-art-10']);
  return {muses,places,themes,dimensions,byId,byGame};
})();
