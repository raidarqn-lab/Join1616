'use strict';
// Nova Sapphire · Last War Season 5. The two collections have different
// aspect ratios and export formats, and share the same Wild West directory.
const frontier=(()=>{
  messages.west='Wild West · S5|Far West · S5|Lejano Oeste · T5|Velho Oeste · T5|Viễn Tây · Mùa 5|서부 개척 시대 · 시즌 5|Wilder Westen · S5'.split('|');
  messages.westHelp='The background is for preview only. The PNG and WebP keep the transparent edges.|Le fond sert uniquement à l’aperçu. Les fichiers PNG et WebP conservent la transparence.|El fondo solo se muestra en la vista previa. Los archivos PNG y WebP conservan la transparencia.|O fundo aparece apenas na prévia. O PNG e o WebP mantêm a transparência.|Nền chỉ dùng để xem trước. Tệp PNG và WebP vẫn giữ nền trong suốt.|배경은 미리보기에만 표시됩니다. PNG와 WebP는 투명 배경을 유지합니다.|Der Hintergrund dient nur zur Vorschau. PNG und WebP bleiben transparent.'.split('|');
  const sets=[
    ["s5-cutouts","Wild West · Transparent PNGs|Far West · PNG transparents|Lejano Oeste · PNG transparentes|Velho Oeste · PNGs transparentes|Viễn Tây · PNG trong suốt|서부 · 투명 PNG|Wilder Westen · Transparente PNGs",7.1,[
      ["trail-hat","foundation-021","Cowboy hat|Chapeau de cow-boy|Sombrero vaquero|Chapéu de caubói|Mũ cao bồi|카우보이 모자|Cowboyhut","feather cowboy hats cowgirl accessories",1254,1254],
      ["trail-saguaro","foundation-041","Blooming saguaro|Saguaro en fleur|Saguaro en flor|Saguaro em flor|Xương rồng trổ hoa|꽃핀 사와로|Blühender Saguaro","cactus cacti cactuses desert flower",1254,1254],
      ["trail-mustang","season5-169","Canyon mustang|Mustang du canyon|Mustang del cañón|Mustang do cânion|Ngựa hoang hẻm núi|협곡의 야생마|Canyon-Mustang","horse horses stallion saddle",1254,1254],
      ["trail-saloon","foundation-001","Frontier saloon|Saloon de la frontière|Salón fronterizo|Saloon da fronteira|Quán rượu biên giới|개척지 술집|Saloon am Grenzland","saloons tavern bar Western buildings",1254,1254],
      ["trail-factory","building-coffee-factory","Coffee Factory|Usine de café|Fábrica de café|Fábrica de café|Nhà máy cà phê|커피 공장|Kaffeefabrik","coffee buildings beans mill roaster grinder",1254,1254],
      ["trail-institute","building-caffeine-institute","Caffeine Institute|Institut de la caféine|Instituto de la cafeína|Instituto da Cafeína|Viện nghiên cứu caffeine|카페인 연구소|Koffeininstitut","coffee buildings research lab",1254,1254],
      ["trail-pear","foundation-044","Prickly pear|Figuier de Barbarie|Nopal|Figueira-da-índia|Xương rồng tai thỏ|백년초|Feigenkaktus","cactus cacti cactuses desert flower",1254,1254],
      ["trail-pony","season5-169","Sheriff’s pony|Poney du shérif|Poni del sheriff|Pônei do xerife|Ngựa con của cảnh sát trưởng|보안관의 조랑말|Pony des Sheriffs","horses horse pinto bridle cowboy",1254,1254],
      ["trail-high-hat","season5-160","High Noon hat|Chapeau du duel|Sombrero de duelo|Chapéu do duelo|Mũ đấu súng|결투 모자|Duellhut","cowboy hats cowgirl headgear",1254,1254],
      ["trail-saloon-doors","foundation-002","Swinging doors|Portes battantes|Puertas batientes|Portas de vaivém|Cửa lật quán rượu|살롱 문|Schwingtüren","saloon saloons entryway",1254,1254],
      ["trail-sheriff","foundation-005","Sheriff’s office|Bureau du shérif|Oficina del sheriff|Escritório do xerife|Văn phòng cảnh sát trưởng|보안관 사무소|Sheriffbüro","buildings jail sheriff office",1254,1254],
      ["trail-shop","building-crystalgold-shop","CrystalGold Shop|Boutique CrystalGold|Tienda de CrystalGold|Loja de CrystalGold|Cửa hàng CrystalGold|크리스탈 골드 상점|CrystalGold-Laden","building gold shop store",1254,1254],
      ["trail-star","foundation-024","Sheriff badge|Étoile du shérif|Estrella del sheriff|Estrela do xerife|Huy hiệu cảnh sát trưởng|보안관 배지|Sheriffstern","sheriff star",1254,1254],
      ["trail-pot","foundation-034","Cowboy coffee pot|Cafetière de cow-boy|Cafetera vaquera|Cafeteira de caubói|Ấm cà phê cao bồi|카우보이 커피포트|Cowboy-Kaffeekanne","pot tin mug cup cafe",1254,1254],
      ["trail-boots","foundation-022","Riding boots|Bottes d’équitation|Botas de montar|Botas de montaria|Ủng cưỡi ngựa|승마 부츠|Reitstiefel","spurs shoes cowboy boots",1254,1254],
      ["trail-lantern","foundation-031","Railway lantern|Lanterne de cheminot|Farol ferroviario|Lampião ferroviário|Đèn đường sắt|철도 랜턴|Eisenbahnlaterne","lamp railway lantern light",1254,1254],
      ["trail-wagon","foundation-015","Covered wagon|Chariot bâché|Carreta cubierta|Carroça coberta|Xe ngựa có mái che|포장마차|Planwagen","trade caravan wagon",1254,1254],
      ["trail-engine","foundation-011","Fortune locomotive|Locomotive Fortune|Locomotora Fortuna|Locomotiva Fortuna|Đầu tàu may mắn|행운의 기관차|Fortune-Lokomotive","steam train railway",1254,1254],
      ["trail-beans","season5-103","Coffee beans|Grains de café|Granos de café|Grãos de café|Hạt cà phê|커피 원두|Kaffeebohnen","cafe espresso beans sack coffee resource",1254,1254],
      ["trail-windmill","foundation-007","Prairie windmill|Éolienne de la prairie|Molino de la pradera|Moinho da pradaria|Cối xay gió thảo nguyên|초원의 풍차|Präriewindrad","prairie building turbine",1254,1254]
    ]],
    ["s5-prints","Wild West · Art prints|Far West · Illustrations|Lejano Oeste · Láminas|Velho Oeste · Ilustrações|Viễn Tây · Tranh in|서부 · 아트 프린트|Wilder Westen · Kunstdrucke",9.1,[
      ["west-monica","season5-142","Monica rides at dawn|Monica à l’aube|Monica al alba|Monica ao amanhecer|Monica lúc bình minh|새벽을 달리는 모니카|Monicas Morgenritt","horse horseback cowgirl rider train escort",1024,1536],
      ["west-fortune","season5-133","Fortune Express|L’express Fortune|Expreso Fortuna|Expresso Fortuna|Tàu tốc hành may mắn|행운의 급행열차|Fortune-Express","locomotive trade train whiskey barrels",1024,1536],
      ["west-spade","season5-141","King Spade’s bluff|Le bluff de King Spade|El farol de King Spade|O blefe de King Spade|Cú lừa của King Spade|킹 스페이드의 허세|King Spades Bluff","poker saloon cards CrystalGold",1024,1536],
      ["west-sheriff","season5-148","The last sheriff|Le dernier shérif|El último sheriff|O último xerife|Cảnh sát trưởng cuối cùng|마지막 보안관|Der letzte Sheriff","sheriff zombie spell",1024,1536],
      ["west-coffee","season5-174","Coffee before the rush|Café avant la ruée|Café antes del ajetreo|Café antes da correria|Cà phê trước giờ cao điểm|분주한 아침의 커피|Kaffee vor dem Ansturm","cowboy coffee saloon barista buildings",1024,1536],
      ["west-duel","season5-182","High Noon|Duel à midi|Duelo al mediodía|Duelo ao meio-dia|Đấu súng giữa trưa|정오의 결투|High Noon","duel gunslinger cowboy",1024,1536],
      ["west-coffee-row","building-coffee-factory","Coffee Row|Rue du café|Calle del Café|Rua do Café|Phố cà phê|커피 거리|Kaffeegasse","coffee factory caffeine institute buildings Wild West saloon town",1024,1536],
      ["west-protector","season5-152","Guardian of the pass|Gardien du col|Guardián del paso|Guardião da passagem|Người gác đèo|고개의 수호자|Wächter des Passes","Desert Protector giant",1024,1536],
      ["west-fiona","season5-144","Fiona at the rail yard|Fiona au dépôt|Fiona en la estación|Fiona na estação|Fiona ở ga tàu|기차역의 피오나|Fiona am Güterbahnhof","rocket launcher railway",1024,1536],
      ["west-bullion","season5-128","The midnight vault|Le coffre de minuit|La cámara de medianoche|O cofre da meia-noite|Kho tiền lúc nửa đêm|한밤의 금고|Tresor um Mitternacht","bank garrison vault",1024,1536],
      ["west-morrison","season5-146","Morrison over the mesas|Morrison survole les mesas|Morrison sobre las mesetas|Morrison sobre as mesas|Morrison trên cao nguyên|고원 위의 모리슨|Morrison über den Tafelbergen","pilot airplane",1024,1536],
      ["west-rooster","season5-151","Plague Rooster at sunrise|Coq de la peste à l’aube|Gallo de la plaga al alba|Galo da peste ao amanhecer|Gà trống dịch bệnh lúc bình minh|새벽의 역병 수탉|Pesthahn im Morgenlicht","plague rooster zombie",1024,1536],
      ["west-barrels","season5-135","Runaway barrels|Tonneaux en fuite|Barriles a la fuga|Barris em fuga|Thùng rượu lăn mất|굴러가는 술통|Fässer auf Abwegen","whiskey train cargo carriage",1024,1536],
      ["west-stetmann","season5-145","Stetmann’s workshop|L’atelier de Stetmann|El taller de Stetmann|A oficina de Stetmann|Xưởng của Stetmann|스테트먼의 작업실|Stetmanns Werkstatt","tech workshop",1024,1536],
      ["west-gold","season5-138","CrystalGold strike|Filon de CrystalGold|Veta de CrystalGold|Veio de CrystalGold|Mạch CrystalGold|크리스탈 골드 광맥|CrystalGold-Fund","prospecting puzzle",1024,1536],
      ["west-dancer","season5-147","The blue flame waltz|La valse des flammes bleues|El vals de la llama azul|A valsa da chama azul|Điệu van lửa xanh|푸른 불꽃의 왈츠|Walzer der blauen Flamme","dancer zombie",1024,1536],
      ["west-ringmaster","season5-190","The ringmaster arrives|L’arrivée de Monsieur Loyal|Llega el maestro de pista|Chega o mestre de pista|Ông bầu xuất hiện|단장의 등장|Auftritt des Zirkusdirektors","plague rampage bear",1024,1536],
      ["west-station","season5-134","Last stop in the wasteland|Terminus des terres désolées|Última parada del páramo|Última estação do deserto|Ga cuối miền hoang|황무지 종착역|Endstation im Ödland","train terminal station trade post buildings",1024,1536],
      ["west-wager","season5-175","The gunslinger’s wager|Le pari du pistolero|La apuesta del pistolero|A aposta do pistoleiro|Ván cược của tay súng|총잡이의 내기|Die Wette des Revolverhelden","saloon cowboy hat poker",1024,1536],
      ["west-rush","season5-169","Race to the trading post|Course au comptoir|Carrera al puesto comercial|Corrida até o entreposto|Đua tới trạm giao thương|교역소로의 질주|Wettlauf zum Handelsposten","horses rider lasso wagon trade post",1024,1536]
    ]]
  ];
  const ids=[],cutouts=new Set(),themes=[];
  for(const [theme,label,size,items] of sets){
    const transparent=theme==='s5-cutouts';
    themes.push(theme);
    messages[theme]=label.split('|');
    if(!transparent)prints.themes.unshift(theme);
    paintedLibrary.packs.set(theme,{cover:items[0][0],count:items.length,size,files:items.map(row=>row[0]+'.webp')});
    for(const [id,gameId,title,keywords,width,height] of items){
      ids.push(id);
      if(transparent)cutouts.add(id);
      messages[id]=title.split('|');
      prints.dimensions[id]=[width,height];
      const tags=['S5 Season 5 Wild West Western frontier Golden Wasteland gouache painted',gameId,keywords,
        transparent?'cutout transparent sticker icon object':'art print illustration scene'].join(' ');
      const library=transparent?paintedLibrary:prints;
      library.byId.set(id,{theme,tags});
    }
  }
  return {ids,themes,cutouts,covers:['trail-hat','trail-mustang','trail-saloon']};
})();
