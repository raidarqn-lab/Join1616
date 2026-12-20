'use strict';
// Each set contains its download size and the game catalogue IDs that inspired it.
// The label order matches languages in copy.js.
const paintedLibrary=(()=>{
  const sets=[
    ["art-zombies","Zombies & bosses|Zombies et boss|Zombis y jefes|Zumbis e chefes|Thây ma và trùm|좀비와 보스|Zombies und Bosse",4.4,[
      ["fun-plague-rooster","season5-151","Plague Rooster|Coq de la peste|Gallo de la peste|Galo da peste|Gà trống dịch bệnh|역병 수탉|Pesthahn","Plague Rooster chicken bird run plague rooster"],
      ["fun-doom-bear","season5-150","Doom Elite bear|Ours d’élite|Oso de élite|Urso de elite|Gấu tinh anh|정예 곰|Elitebär","Doom Elite bear bee honey mutant grizzly"],
      ["fun-dancer-zombie","season5-147","Dancer Zombie|Zombie danseur|Zombi bailarín|Zumbi dançarino|Thây ma vũ công|춤추는 좀비|Tanzzombie","Dancer Zombie disco afro music dance"],
      ["fun-plague-ringmaster","season5-190","Plague Ringmaster|Monsieur Loyal de la peste|Maestro de la peste|Mestre da peste|Ông bầu dịch bệnh|역병 단장|Pestdirektor","Plague Ringmaster Rampage circus hat rabbit zombie"],
      ["fun-sheriff-zombie","season5-148","Sheriff Zombie|Shérif zombie|Sheriff zombi|Xerife zumbi|Cảnh sát trưởng thây ma|좀비 보안관|Zombie-Sheriff","Sheriff Zombie lasso cowboy sheriff"],
      ["fun-code-boss","event-code-boss","Code Boss|Boss de code|Jefe de código|Chefe de código|Trùm mật mã|코드 보스|Code-Boss","Code Boss rubber duck muscle boss"],
      ["fun-jack-zombie","decoration-103530000-jack-o-zombie","Jack-o’-Zombie|Zombie citrouille|Zombi calabaza|Zumbi abóbora|Thây ma bí ngô|호박 좀비|Kürbiszombie","Jack-o'-Zombie · UR halloween pumpkin zombie"],
      ["fun-zombie-power","building-zombie-powered-generator","Zombie generator|Générateur à zombie|Generador zombi|Gerador zumbi|Máy phát điện thây ma|좀비 발전기|Zombiegenerator","Zombie-powered Generator wheel hamster treadmill electricity"],
      ["fun-purge-patrol","season5-181","Purge Action|Opération de purge|Operación de purga|Operação de expurgo|Chiến dịch thanh trừng|정화 작전|Säuberungsaktion","Purge Action virus vacuum hazmat"],
      ["fun-siege-snack","event-zombie-siege","Siege snack break|Pause pizza du siège|Pizza en el asedio|Pizza no cerco|Ăn nhẹ lúc công thành|포위전 간식|Belagerungssnack","Zombie Siege pizza helmet food break"]
    ]],
    ["art-animals","Animal allies|Alliés animaux|Aliados animales|Aliados animais|Đồng minh thú cưng|동물 동료|Tierische Verbündete",4.6,[
      ["fun-banana-rescue","gorilla-baby","Banana rescue|Sauvetage de bananes|Rescate de plátanos|Resgate de bananas|Giải cứu chuối|바나나 구출|Bananenrettung","Baby Gorilla gorilla baby bananas"],
      ["fun-sir-cheep","decoration-103430000-sir-cheep","Sir Cheep|Sire Piou|Don Pío|Sir Piu|Hiệp sĩ Chíp|병아리 기사|Ritter Pieps","Sir Cheep · SSR chick knight chicken"],
      ["fun-lucky-cat","decoration-103536000-lucky-cat","Lucky Cat|Chat porte-bonheur|Gato de la suerte|Gato da sorte|Mèo thần tài|행운의 고양이|Glückskatze","Lucky Cat · UR coins fish cat"],
      ["fun-turkey-pirate","decoration-103539000-turkey-swashbuckler","Turkey swashbuckler|Dindon pirate|Pavo pirata|Peru pirata|Gà tây hải tặc|해적 칠면조|Piratenputer","Turkey Swashbuckler · UR pirate turkey treasure"],
      ["fun-joyful-bunny","decoration-103521000-joyful-bunny","Joyful Bunny|Lapin joyeux|Conejo alegre|Coelho alegre|Thỏ vui vẻ|신나는 토끼|Fröhlicher Hase","Joyful Bunny · UR carrot rocket rabbit easter"],
      ["fun-lovely-bears","decoration-103518000-lovely-bears","Lovely Bears|Oursons adorables|Ositos tiernos|Ursinhos fofos|Đôi gấu đáng yêu|사랑스러운 곰들|Kuschelbären","Lovely Bears · UR teddy bear sled snow"],
      ["fun-flamingo-scout","decoration-103203000-flamingo-statue","Flamingo scout|Flamant éclaireur|Flamenco explorador|Flamingo batedor|Hồng hạc trinh sát|정찰 홍학|Späherflamingo","Flamingo Statue · General binoculars bird flamingo"],
      ["fun-jaguar-totem","building-jaguar-totem","Jaguar totem|Totem du jaguar|Tótem del jaguar|Totem de jaguar|Vật tổ báo đốm|재규어 토템|Jaguartotem","Jaguar Totem jungle panther cat"],
      ["fun-eagle-delivery","building-eagle-totem","Eagle delivery|Livraison par aigle|Entrega del águila|Entrega da águia|Đại bàng giao hàng|독수리 배달|Adlerpost","Eagle Totem bird mail package"],
      ["fun-egg-sentry","decoration-103542000-easter-egg-sentry","Easter Egg Sentry|Sentinelle de Pâques|Centinela de Pascua|Sentinela da Páscoa|Lính canh trứng Phục Sinh|부활절 달걀 보초|Ostereiwache","Easter Egg Sentry · UR dragon egg easter"]
    ]],
    ["art-bases","Base skins|Apparences de base|Aspectos de base|Visuais de base|Ngoại trang căn cứ|기지 스킨|Basis-Skins",4.8,[
      ["fun-cryo-rex","base-cryosteel-t-rex","Cryosteel T-Rex|T-Rex d’acier givré|T-Rex de crioacero|T-Rex de aço glacial|T-Rex thép băng|빙철 티렉스|Eisstahl-T-Rex","Cryosteel T-Rex dinosaur robot t rex"],
      ["fun-meow-lody","base-meow-lody","Meow-lody|Miaoulodie|Miaulodía|Miaulodia|Giai điệu meo meo|냥로디|Miaulodie","Meow-lody cat dj music speakers"],
      ["fun-fungus-fort","base-enchanted-fungus","Enchanted Fungus|Champignon enchanté|Hongo encantado|Cogumelo encantado|Nấm ma thuật|마법 버섯|Zauberpilz","Enchanted Fungus mushroom fortress"],
      ["fun-gacha-base","base-dr-gacha","Dr. Gacha|Dr Gacha|Dr. Gacha|Dr. Gacha|Tiến sĩ Gacha|닥터 가챠|Dr. Gacha","Dr. Gacha claw machine capsules"],
      ["fun-wyvern-keep","base-icy-wyvern-castle","Icy Wyvern Castle|Château de la wyverne|Castillo del guiverno|Castelo do dragão de gelo|Lâu đài rồng băng|얼음 비룡 성|Eiswyvernburg","Icy Wyvern Castle ice dragon castle"],
      ["fun-dragon-city","base-supreme-dragon-city","Supreme Dragon City|Cité du dragon suprême|Ciudad del dragón supremo|Cidade do dragão supremo|Thành rồng tối cao|최강 용의 도시|Drachenstadt","Supreme Dragon City dragon pagoda"],
      ["fun-pumpkin-pot","base-pumpkin-cauldron","Pumpkin Cauldron|Chaudron citrouille|Caldero de calabaza|Caldeirão de abóbora|Vạc bí ngô|호박 가마솥|Kürbiskessel","Pumpkin Cauldron halloween witch pumpkin"],
      ["fun-twin-rotor","base-dual-propeller-base","Dual Propeller Base|Base à double hélice|Base de doble hélice|Base de hélice dupla|Căn cứ hai cánh quạt|쌍발 프로펠러 기지|Doppelrotorbasis","Dual Propeller Base helicopter flying"],
      ["fun-spooky-rider","base-spooky-rider","Spooky Rider|Motard fantôme|Piloto espectral|Piloto fantasma|Tay đua ma|유령 라이더|Geisterfahrer","Spooky Rider halloween motorbike"],
      ["fun-sun-temple","base-solar-temple","Solar Temple|Temple solaire|Templo solar|Templo solar|Đền mặt trời|태양 신전|Sonnentempel","Solar Temple sun pyramid"]
    ]],
    ["art-frontier","Wild West|Far West|Lejano Oeste|Velho Oeste|Miền Viễn Tây|서부 시대|Wilder Westen",4.6,[
      ["fun-wagon-trouble","season5-136","Runaway trade wagon|Chariot en cavale|Carreta desbocada|Carroça desgovernada|Xe buôn mất lái|폭주하는 무역 마차|Durchgehender Wagen","Intercity trade wagon horse trade wagon"],
      ["fun-bank-break","season5-162","Bank plunder|Pillage de banque|Saqueo bancario|Saque ao banco|Cướp ngân hàng|은행 약탈|Bankraub","Bank plunder bank heist raccoon"],
      ["fun-bean-boss","season5-174","Barista on duty|Barista de service|Barista de turno|Barista de plantão|Pha chế trực ca|당번 바리스타|Barista im Dienst","Barista coffee raccoon"],
      ["fun-panning-gold","season5-138","Gold prospecting|Ruée vers l’or|Búsqueda de oro|Garimpo de ouro|Đãi vàng|사금 채취|Goldsuche","Gold Prospecting puzzle gold miner nugget"],
      ["fun-barrel-car","season5-135","Whiskey carriage|Wagon de whisky|Vagón de whisky|Vagão de uísque|Toa rượu whisky|위스키 화물칸|Whiskywaggon","Whiskey cargo carriage barrel alcohol train"],
      ["fun-poker-showdown","season5-175","Gunslinger’s wager|Pari du pistolero|Apuesta del pistolero|Aposta do pistoleiro|Cược của tay súng|총잡이의 내기|Revolverheldenwette","Gunslinger Wager cards armadillo poker"],
      ["fun-rally-horn","season5-105","Protector horn|Cor du protecteur|Cuerno del protector|Chifre do protetor|Tù và hộ vệ|수호자의 뿔피리|Beschützerhorn","Protector Horn horn rally"],
      ["fun-turkey-float","season5-195","Turkey parade float|Char du dindon|Carroza del pavo|Carro alegórico de peru|Xe diễu hành gà tây|칠면조 퍼레이드|Truthahnfestwagen","Turkey Parade Float parade festive turkey"],
      ["fun-desert-guardian","season5-152","Desert Protector|Gardien du désert|Protector del desierto|Protetor do deserto|Hộ vệ sa mạc|사막 수호자|Wüstenwächter","Desert Protector scorpion cactus"],
      ["fun-trade-terminal","season5-134","Trade train terminal|Gare de marchandises|Terminal de comercio|Terminal de comércio|Ga tàu thương mại|무역 열차역|Güterbahnhof","Trade train terminal train depot"]
    ]],
    ["art-vehicles","Vehicles|Véhicules|Vehículos|Veículos|Phương tiện|탈것|Fahrzeuge",4.8,[
      ["fun-street-rush","event-street-rush","Street Rush|Course de rue|Carrera callejera|Corrida de rua|Đua phố|거리 질주|Straßenrennen","Street Rush truck coins zombie"],
      ["fun-loop-scout","building-recon-plane","Recon plane|Avion de reconnaissance|Avión de reconocimiento|Avião de reconhecimento|Máy bay trinh sát|정찰기|Aufklärer","Recon Plane airplane pilot"],
      ["fun-drone-drop","building-drone-center","Drone delivery|Livraison par drone|Entrega por dron|Entrega por drone|Drone giao hàng|드론 배송|Drohnenlieferung","Drone Center gift present drone"],
      ["fun-gold-tank","decoration-103501000-gold-tank","Gold Tank|Char doré|Tanque dorado|Tanque dourado|Xe tăng vàng|황금 전차|Goldpanzer","Gold Tank · UR tank sunflower"],
      ["fun-rocket-hauler","decoration-103502000-golden-missile-vehicle","Golden missile truck|Camion lance-missiles doré|Camión lanzamisiles dorado|Caminhão de mísseis dourado|Xe tên lửa vàng|황금 미사일 차량|Goldener Raketenlaster","Golden Missile Vehicle · UR rocket buggy"],
      ["fun-gold-bomber","decoration-103503000-gold-bomber","Gold Bomber|Bombardier doré|Bombardero dorado|Bombardeiro dourado|Máy bay ném bom vàng|황금 폭격기|Goldbomber","Gold Bomber · UR parachute bomber"],
      ["fun-silver-destroyer","decoration-103403000-silver-destroyer","Silver Destroyer|Destroyer argenté|Destructor plateado|Contratorpedeiro prateado|Tàu khu trục bạc|은빛 구축함|Silberzerstörer","Silver Destroyer · SSR ship dolphin navy"],
      ["fun-radar-wheels","building-radar-vehicle","Radar vehicle|Véhicule radar|Vehículo radar|Veículo de radar|Xe radar|레이더 차량|Radarfahrzeug","Radar Vehicle jeep bird radar"],
      ["fun-falcon-rescue","building-falcon-rescue-team","Falcon Rescue Team|Secours Faucon|Rescate Halcón|Resgate Falcão|Đội cứu hộ Ưng|매 구조대|Falkenrettung","Falcon Rescue Team helicopter puppy dog rescue"],
      ["fun-air-show","base-aerothrill","Aerothrill|Aérofrisson|Aeroemoción|Aeroaventura|Khí cầu kỳ thú|스릴 비행선|Luftschiff","Aerothrill blimp airship"]
    ]],
    ["art-buildings","Base life|Vie à la base|Vida en la base|Vida na base|Đời sống căn cứ|기지 생활|Basisleben",4.5,[
      ["fun-build-crew","building-builders-hut","Builder’s Hut|Cabane du bâtisseur|Cabaña del constructor|Cabana do construtor|Lều thợ xây|건설자 오두막|Bauhütte","Builder's Hut builder construction"],
      ["fun-first-aid","building-hospital","Hospital rush|Urgence à l’hôpital|Urgencias del hospital|Emergência no hospital|Cấp cứu|응급 출동|Krankenhauseinsatz","Hospital medic bandages robot"],
      ["fun-tavern","building-tavern","Tavern recruit|Recrue de la taverne|Recluta de taberna|Recruta da taverna|Tân binh quán rượu|주점 신병|Tavernenrekrut","Tavern saloon recruit tickets"],
      ["fun-mine-cart","building-gold-mine","Gold Mine|Mine d’or|Mina de oro|Mina de ouro|Mỏ vàng|금광|Goldmine","Gold Mine mole mine gold"],
      ["fun-oil-well","building-oil-well","Oil strike|Puits de pétrole|Pozo de petróleo|Poço de petróleo|Giếng dầu|유전 발견|Ölfund","Oil Well oil duck"],
      ["fun-heat-furnace","building-high-heat-furnace","High-heat furnace|Haut-fourneau|Alto horno|Alto-forno|Lò nhiệt cao|고열 용광로|Hochofen","High-heat Furnace fire furnace"],
      ["fun-beacon","building-lighthouse","Lighthouse|Phare|Faro|Farol|Hải đăng|등대|Leuchtturm","Lighthouse seagull ocean island"],
      ["fun-field-harvest","building-farmland","Farmland|Champs|Cultivos|Plantação|Nông trại|농장|Ackerland","Farmland tractor corn chicken"],
      ["fun-flight-control","building-air-center","Air Center|Centre aérien|Centro aéreo|Centro aéreo|Trung tâm không quân|항공 센터|Flugzentrale","Air Center tower aircraft"],
      ["fun-wall-crew","building-wall","Wall repairs|Réparation du mur|Reparación del muro|Reparo da muralha|Sửa tường|성벽 수리|Mauerreparatur","Wall zombie brick defense"]
    ]],
    ["art-supplies","Supplies|Provisions|Suministros|Suprimentos|Tiếp tế|보급품|Vorräte",4.5,[
      ["fun-stamina","inventory-stamina-50","Stamina boost|Regain d’énergie|Energía extra|Impulso de energia|Tăng thể lực|체력 충전|Ausdauerschub","Stamina (50) energy lightning"],
      ["fun-diamonds","inventory-diamonds","Diamond stash|Réserve de diamants|Reserva de diamantes|Reserva de diamantes|Kho kim cương|다이아 보관함|Diamantenvorrat","Diamonds raccoon gems"],
      ["fun-hero-exp","inventory-hero-exp","Hero EXP|EXP de héros|EXP de héroe|EXP de herói|EXP anh hùng|영웅 경험치|Helden-EP","Hero EXP potion hero XP"],
      ["fun-teleport","inventory-advanced-teleporter","Advanced teleporter|Téléporteur avancé|Teletransporte avanzado|Teleporte avançado|Dịch chuyển cao cấp|고급 순간이동|Fortgeschrittener Teleporter","Advanced Teleporter portal teleport"],
      ["fun-transfer","inventory-transfer-ticket","Transfer ticket|Billet de transfert|Boleto de traslado|Bilhete de transferência|Vé chuyển máy chủ|이전권|Transferticket","Transfer Ticket suitcase transfer ticket"],
      ["fun-recruit-slip","inventory-hero-recruitment-ticket","Hero recruitment|Recrutement de héros|Reclutamiento de héroes|Recrutamento de heróis|Chiêu mộ anh hùng|영웅 모집|Heldenrekrutierung","Hero Recruitment Ticket envelope soldier"],
      ["fun-gold-bricks","inventory-bricks","Gold bricks|Lingots d’or|Lingotes de oro|Barras de ouro|Thỏi vàng|금괴|Goldbarren","Gold Bricks gold bars"],
      ["fun-rations","inventory-50k-food","Food supplies|Réserves de nourriture|Provisiones|Suprimentos de comida|Tiếp tế lương thực|식량 보급|Verpflegung","50k Food food chicken mouse"],
      ["fun-courage","inventory-courage-medal","Courage Medal|Médaille du courage|Medalla al valor|Medalha de coragem|Huy chương dũng cảm|용기 훈장|Tapferkeitsmedaille","Courage Medal dog corgi"],
      ["fun-speed-builder","inventory-1h-construction-speed-up","Construction speed-up|Accélération de construction|Aceleración de obra|Aceleração de construção|Tăng tốc xây dựng|건설 가속|Baubeschleunigung","1h Construction Speed-up clock speedup"]
    ]],
    ["art-decor","Decorations|Décorations|Decoraciones|Decorações|Đồ trang trí|장식물|Dekorationen",4.4,[
      ["fun-ferris","decoration-103507000-ferris-wheel","Ferris Wheel|Grande roue|Noria|Roda-gigante|Vòng đu quay|관람차|Riesenrad","Ferris Wheel · UR carnival ride"],
      ["fun-phonograph","decoration-103526000-fabulous-phonograph","Fabulous Phonograph|Phonographe fabuleux|Fonógrafo fabuloso|Fonógrafo fabuloso|Máy hát kỳ diệu|멋진 축음기|Wundergrammofon","Fabulous Phonograph · UR zombie music vinyl"],
      ["fun-cheese-house","decoration-103522000-cheese-manor","Cheese Manor|Manoir du fromage|Mansión de queso|Mansão de queijo|Trang viên phô mai|치즈 저택|Käsevilla","Cheese Manor · UR mouse house"],
      ["fun-ice-cream","decoration-103421000-delicious-ice-cream","Delicious Ice Cream|Glace délicieuse|Helado delicioso|Sorvete delicioso|Kem ngon|맛있는 아이스크림|Leckeres Eis","Delicious Ice Cream · SSR cone zombie dessert"],
      ["fun-snowman","decoration-103405000-christmas-snowman","Christmas Snowman|Bonhomme de neige|Muñeco de nieve|Boneco de neve|Người tuyết Giáng sinh|크리스마스 눈사람|Weihnachtsschneemann","Christmas Snowman · SSR snowball snow"],
      ["fun-moon-boat","decoration-103529000-moonlight-voyager","Moonlight Voyager|Voyageur lunaire|Viajero lunar|Viajante lunar|Du hành dưới trăng|달빛 여행자|Mondlichtreisender","Moonlight Voyager moon fishing bunny"],
      ["fun-pink-cabrio","decoration-103533000-rosy-cabriolet","Rosy Cabriolet|Cabriolet rose|Descapotable rosa|Conversível rosa|Xe mui trần hồng|분홍 오픈카|Rosa Cabrio","Rosy Cabriolet · UR pink car dog roses"],
      ["fun-dragon-dance","decoration-103517000-year-of-the-dragon","Year of the Dragon|Année du dragon|Año del dragón|Ano do dragão|Năm Thìn|용의 해|Jahr des Drachen","Year of the Dragon · UR lantern festival"],
      ["fun-star-watcher","decoration-103424000-star-watcher-telescope","Star-watcher Telescope|Télescope stellaire|Telescopio estelar|Telescópio estelar|Kính ngắm sao|별 관측 망원경|Sternteleskop","Star-watcher Telescope · SSR stars owl"],
      ["fun-soul-cauldron","decoration-103428000-soul-cauldron","Soul Cauldron|Chaudron des âmes|Caldero de almas|Caldeirão das almas|Vạc linh hồn|영혼 가마솥|Seelenkessel","Soul Cauldron · SSR halloween ghosts"]
    ]],
    ["art-lab","Tech & gear|Technologie et équipement|Tecnología y equipo|Tecnologia e equipamento|Công nghệ và trang bị|기술과 장비|Technik und Ausrüstung",4.5,[
      ["fun-spare-parts","inventory-drone-parts","Drone parts|Pièces de drone|Piezas de dron|Peças de drone|Linh kiện drone|드론 부품|Drohnenteile","Drone Parts toolbox drone"],
      ["fun-data-chip","inventory-gear-chip-ur","Data chip|Puce de données|Chip de datos|Chip de dados|Chip dữ liệu|데이터 칩|Datenchip","Data Chip (UR) robot microchip"],
      ["fun-blueprint","inventory-gear-blueprint-mr","Gear blueprint|Plan d’équipement|Plano de equipo|Projeto de equipamento|Bản vẽ trang bị|장비 설계도|Ausrüstungsplan","Gear Blueprint (MR) tank blueprint"],
      ["fun-repair-bot","building-drone-parts-workshop","Drone workshop|Atelier de drones|Taller de drones|Oficina de drones|Xưởng drone|드론 작업장|Drohnenwerkstatt","Drone Parts Workshop robot wrench"],
      ["fun-virus-lab","building-virus-research-institute","Virus research|Recherche virale|Estudio de virus|Pesquisa viral|Nghiên cứu vi rút|바이러스 연구|Virusforschung","Virus Research Institute virus flask"],
      ["fun-fungus-lab","building-fungus-institute","Fungus Institute|Institut des champignons|Instituto de hongos|Instituto de fungos|Viện nghiên cứu nấm|버섯 연구소|Pilzinstitut","Fungus Institute mushrooms microscope"],
      ["fun-crystal-works","building-crystal-factory","Crystal factory|Usine de cristaux|Fábrica de cristales|Fábrica de cristais|Nhà máy pha lê|수정 공장|Kristallfabrik","Crystal Factory amethyst crystals"],
      ["fun-upgrade-ore","inventory-upgrade-ore","Upgrade ore|Minerai d’amélioration|Mineral de mejora|Minério de melhoria|Quặng nâng cấp|강화 광석|Aufwertungserz","Upgrade Ore rock golem minerals"],
      ["fun-satellite","decoration-103556000-super-satellite","Super Satellite|Super satellite|Supersatélite|Supersatélite|Siêu vệ tinh|슈퍼 위성|Supersatellit","Super Satellite · UR alien UFO"],
      ["fun-reactive-armor","inventory-gear-armor-ur","Reactive armor|Blindage réactif|Blindaje reactivo|Blindagem reativa|Giáp phản ứng|반응 장갑|Reaktivpanzerung","Reactive Armor (UR) armor armour shield boxing"]
    ]],
    ["art-events","Alliance events|Événements d’alliance|Eventos de alianza|Eventos da aliança|Sự kiện liên minh|연맹 이벤트|Allianzevents",4.4,[
      ["fun-desert-storm","event-desert-storm","Desert Storm|Tempête du désert|Tormenta del desierto|Tempestade do deserto|Bão sa mạc|사막의 폭풍|Wüstensturm","Desert Storm sand tank DS"],
      ["fun-canyon-storm","event-canyon-storm","Canyon Storm|Tempête du canyon|Tormenta del cañón|Tempestade do cânion|Bão hẻm núi|협곡의 폭풍|Canyonsturm","Canyon Storm racing buggy CS"],
      ["fun-marshall-guard","event-marshals-guard","Marshall’s Guard|Garde de Marshall|Guardia de Marshall|Guarda de Marshall|Đội cận vệ Marshall|마샬의 경호대|Marshalls Garde","Marshall’s Guard Marshall marshal MG"],
      ["fun-alliance-gift","event-alliance-donations","Alliance donations|Dons d’alliance|Donaciones de alianza|Doações da aliança|Quyên góp liên minh|연맹 기부|Allianzspenden","Alliance Donations hands donations helping"],
      ["fun-meteor-dash","event-meteorite","Meteorite scramble|Ruée vers la météorite|Carrera por el meteorito|Corrida pelo meteorito|Tranh giành thiên thạch|운석 쟁탈전|Meteoritenjagd","Meteorite astronaut meteor ore"],
      ["fun-arena-bell","building-arena","Arena showdown|Duel dans l’arène|Duelo en la arena|Duelo na arena|Đấu trường|아레나 결전|Arenaduell","Arena boxing versus"],
      ["fun-bank-guard","season5-165","Bank garrison|Garnison bancaire|Guarnición bancaria|Guarnição do banco|Đồn trú ngân hàng|은행 주둔|Bankwache","Bank garrison bulldog dog bank"],
      ["fun-gorilla-gym","gorilla-survival-training","Survival training|Entraînement de survie|Entrenamiento de supervivencia|Treino de sobrevivência|Huấn luyện sinh tồn|생존 훈련|Überlebenstraining","Survival Training gorilla banana gym"],
      ["fun-train-escort","season5-169","Train escort|Escorte du train|Escolta de tren|Escolta do trem|Hộ tống tàu|열차 호위|Zugeskorte","Train escort conductor train railway"],
      ["fun-declaration","season5-183","Warzone declaration|Déclaration de guerre|Declaración de guerra|Declaração de guerra|Tuyên chiến|전쟁 선포|Kriegserklärung","Warzone Declaration warzone duel map flag"]
    ]]
  ];
  const byId=new Map(),byGame=new Map(),packs=new Map(),ids=[];
  for(const [theme,label,size,items] of sets){
    messages[theme]=label.split('|');
    packs.set(theme,{cover:items[0][0],size,count:items.length,files:items.map(item=>item[0]+'.webp')});
    for(const [id,gameId,title,tags] of items){
      messages[id]=title.split('|');
      byId.set(id,{theme,tags});
      byGame.set(gameId,id);
    }
  }
  // Alternate themes so all ten are visible on the first page.
  for(let i=0;i<Math.max(...sets.map(set=>set[3].length));i++){
    for(const [,,,items] of sets)if(items[i])ids.push(items[i][0]);
  }
  // Share WebPs between the gallery and downloads. Load full sets on demand.
  function packButton(theme,label){
    return '<button class="secondary" data-collection="'+theme+'" aria-label="'+label+' · '+t(theme)+'">'+icon('download')+
      '<span aria-live="polite">'+label+'</span></button>';
  }
  async function download(button){
    const theme=button.dataset.collection;
    const single=button.dataset.pngSave;
    if(button.disabled||!(single?groups.places.includes(single)||frontier.cutouts.has(single):packs.has(theme)))return;
    const status=button.querySelector('span'),label=status?.textContent;
    const files=single?[single+'.webp']:packs.get(theme).files;
    const ink=files[0].startsWith('scene-')&&(single||button.closest('#results')&&sceneInk==='novaInk');
    const png=ink||frontier.cutouts.has(single||packs.get(theme).cover);
    const suffix=ink?'-sapphire.png':'.png';
    let completed=0;
    button.disabled=true;
    if(status)status.textContent='0 / '+files.length;
    try{
      const zip=new JSZip();
      let blob;
      if(png){
        // Render one at a time to bound memory on mobile devices.
        const canvas=document.createElement('canvas');
        for(const file of files){
          const img=new Image();
          img.src=file;
          await img.decode();
          sapphire.renderImage(canvas,img,ink?'novaInk':'nova-colour');
          blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'));
          if(!blob)throw Error('PNG');
          if(!single)zip.file(file.replace('.webp',suffix),await blob.arrayBuffer());
          if(status)status.textContent=(++completed)+' / '+files.length;
        }
        canvas.width=canvas.height=1;
      }else{
        const bytes=await Promise.all(files.map(async file=>{
          const response=await fetch(file,{mode:'same-origin',redirect:'error'});
          if(!response.ok)throw Error(file);
          const data=await response.arrayBuffer();
          status.textContent=(++completed)+' / '+files.length;
          return data;
        }));
        files.forEach((name,i)=>zip.file(name,bytes[i]));
      }
      if(!single)blob=await zip.generateAsync({type:'blob',compression:'STORE'});
      const a=document.createElement('a');
      a.download=single?single+suffix:'nova-'+theme+(ink?'-sapphire':'')+'.zip';
      a.href=URL.createObjectURL(blob);
      document.body.append(a);
      a.click();
      a.remove();
      setTimeout(()=>URL.revokeObjectURL(a.href),60000);
      if(status)status.textContent=label;
    }catch{
      if(status)status.textContent=t('retry');
      else showDetails(single,ink?'novaInk':'nova-colour');
    }finally{
      button.disabled=false;
    }
  }
  return {ids,byId,byGame,packs,packButton,download};
})();
