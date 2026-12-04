// Localized strings use the language order defined in locale.js.
const ingredientNames = {
  "Spaghetti": ["스파게티", "Spaghetti", "スパゲッティ", "Spaghetti", "Espaguetis", "Spaghettis", "Espaguete"],
  "Crushed tomatoes": ["으깬 토마토", "Crushed tomatoes", "カットトマト", "Gehackte Tomaten", "Tomate triturado", "Tomates concassées", "Tomate triturado"],
  "Garlic": ["마늘", "Garlic", "にんにく", "Knoblauch", "Ajo", "Ail", "Alho"],
  "Olive oil": ["올리브유", "Olive oil", "オリーブオイル", "Olivenöl", "Aceite de oliva", "Huile d’olive", "Azeite"],
  "Basil": ["바질", "Basil", "バジル", "Basilikum", "Albahaca", "Basilic", "Manjericão"],
  "Arborio rice": ["리소토 쌀", "Arborio rice", "リゾット米", "Risottoreis", "Arroz arborio", "Riz arborio", "Arroz arbóreo"],
  "Button mushrooms": ["양송이버섯", "Button mushrooms", "マッシュルーム", "Champignons", "Champiñones", "Champignons de Paris", "Cogumelos"],
  "Onion": ["양파", "Onion", "玉ねぎ", "Zwiebel", "Cebolla", "Oignon", "Cebola"],
  "Vegetable stock": ["채소 육수", "Vegetable stock", "野菜スープ", "Gemüsebrühe", "Caldo de verduras", "Bouillon de légumes", "Caldo de legumes"],
  "Butter": ["버터", "Butter", "バター", "Butter", "Mantequilla", "Beurre", "Manteiga"],
  "Parmesan": ["파르메산 치즈", "Parmesan", "パルメザンチーズ", "Parmesan", "Parmesano", "Parmesan", "Parmesão"],
  "Cooked rice": ["지은 밥", "Cooked rice", "ご飯", "Gekochter Reis", "Arroz cocido", "Riz cuit", "Arroz cozido"],
  "Carrot": ["당근", "Carrot", "にんじん", "Möhre", "Zanahoria", "Carotte", "Cenoura"],
  "Spinach": ["시금치", "Spinach", "ほうれん草", "Spinat", "Espinacas", "Épinards", "Espinafre"],
  "Eggs": ["달걀", "Eggs", "卵", "Eier", "Huevos", "Œufs", "Ovos"],
  "Gochujang": ["고추장", "Gochujang", "コチュジャン", "Gochujang", "Gochujang", "Gochujang", "Gochujang"],
  "Sesame oil": ["참기름", "Sesame oil", "ごま油", "Sesamöl", "Aceite de sésamo", "Huile de sésame", "Óleo de sésamo"],
  "Ripe kimchi": ["잘 익은 김치", "Ripe kimchi", "熟成キムチ", "Reifes Kimchi", "Kimchi maduro", "Kimchi fermenté", "Kimchi fermentado"],
  "Scallion": ["대파", "Scallion", "ねぎ", "Frühlingszwiebel", "Cebolleta", "Oignon nouveau", "Cebolinha"],
  "Cooking oil": ["식용유", "Cooking oil", "植物油", "Pflanzenöl", "Aceite vegetal", "Huile végétale", "Óleo vegetal"],
  "Roasted seaweed": ["김", "Roasted seaweed", "焼きのり", "Gerösteter Seetang", "Alga tostada", "Algue grillée", "Alga tostada"],
  "Pork loin cutlets": ["돼지 등심 스테이크", "Pork loin cutlets", "豚ロース", "Schweinelende", "Filetes de lomo de cerdo", "Tranches de longe de porc", "Bifes de lombo de porco"],
  "Flour": ["밀가루", "Flour", "小麦粉", "Mehl", "Harina", "Farine", "Farinha"],
  "Panko": ["빵가루", "Panko", "パン粉", "Panko", "Panko", "Chapelure panko", "Panko"],
  "Frying oil": ["튀김용 기름", "Frying oil", "揚げ油", "Bratöl", "Aceite para freír", "Huile de friture", "Óleo para fritar"],
  "Cabbage": ["양배추", "Cabbage", "キャベツ", "Weißkohl", "Col", "Chou", "Repolho"],
  "Tonkatsu sauce": ["돈까스 소스", "Tonkatsu sauce", "とんかつソース", "Tonkatsu-Sauce", "Salsa tonkatsu", "Sauce tonkatsu", "Molho tonkatsu"],
  "Precooked udon": ["익힌 우동면", "Precooked udon", "ゆでうどん", "Vorgegarte Udon", "Udon precocido", "Udon précuites", "Udon pré-cozido"],
  "Dashi broth": ["다시 육수", "Dashi broth", "だし", "Dashi-Brühe", "Caldo dashi", "Bouillon dashi", "Caldo dashi"],
  "Soy sauce": ["간장", "Soy sauce", "しょうゆ", "Sojasauce", "Salsa de soja", "Sauce soja", "Molho de soja"],
  "Mirin": ["미림", "Mirin", "みりん", "Mirin", "Mirin", "Mirin", "Mirin"],
  "Small tortillas": ["작은 토르티야", "Small tortillas", "小さなトルティーヤ", "Kleine Tortillas", "Tortillas pequeñas", "Petites tortillas", "Tortilhas pequenas"],
  "Cooked black beans": ["익힌 검은콩", "Cooked black beans", "ゆでた黒豆", "Gekochte schwarze Bohnen", "Frijoles negros cocidos", "Haricots noirs cuits", "Feijão-preto cozido"],
  "Tomatoes": ["토마토", "Tomatoes", "トマト", "Tomaten", "Tomates", "Tomates", "Tomates"],
  "Limes": ["라임", "Limes", "ライム", "Limetten", "Limas", "Citrons verts", "Limas"],
  "Ground cumin": ["쿠민 가루", "Ground cumin", "クミンパウダー", "Gemahlener Kreuzkümmel", "Comino molido", "Cumin moulu", "Cominho em pó"],
  "Medium tortillas": ["중간 크기 토르티야", "Medium tortillas", "中サイズのトルティーヤ", "Mittelgroße Tortillas", "Tortillas medianas", "Tortillas moyennes", "Tortilhas médias"],
  "Melting cheese": ["녹는 치즈", "Melting cheese", "溶けるチーズ", "Gut schmelzender Käse", "Queso para fundir", "Fromage à fondre", "Queijo para derreter"],
  "Bell pepper": ["파프리카", "Bell pepper", "パプリカ", "Paprikaschote", "Pimiento", "Poivron", "Pimentão"],
  "Dry red lentils": ["마른 레드렌틸", "Dry red lentils", "乾燥赤レンズ豆", "Rote Linsen, trocken", "Lentejas rojas secas", "Lentilles corail sèches", "Lentilhas vermelhas secas"],
  "Ground turmeric": ["강황 가루", "Ground turmeric", "ターメリック", "Gemahlene Kurkuma", "Cúrcuma molida", "Curcuma moulu", "Cúrcuma em pó"],
  "Water": ["물", "Water", "水", "Wasser", "Agua", "Eau", "Água"],
  "Cooked chickpeas": ["익힌 병아리콩", "Cooked chickpeas", "ゆでひよこ豆", "Gekochte Kichererbsen", "Garbanzos cocidos", "Pois chiches cuits", "Grão-de-bico cozido"],
  "Garam masala": ["가람 마살라", "Garam masala", "ガラムマサラ", "Garam Masala", "Garam masala", "Garam masala", "Garam masala"],
  "Ginger": ["생강", "Ginger", "しょうが", "Ingwer", "Jengibre", "Gingembre", "Gengibre"],
  "Lemon juice": ["레몬즙", "Lemon juice", "レモン汁", "Zitronensaft", "Zumo de limón", "Jus de citron", "Sumo de limão"],
  "Frozen peas": ["냉동 완두콩", "Frozen peas", "冷凍グリーンピース", "Tiefkühlerbsen", "Guisantes congelados", "Petits pois surgelés", "Ervilhas congeladas"],
  "Potatoes": ["감자", "Potatoes", "じゃがいも", "Kartoffeln", "Patatas", "Pommes de terre", "Batatas"],
  "Bread": ["빵", "Bread", "パン", "Brot", "Pan", "Pain", "Pão"],
  "Milk": ["우유", "Milk", "牛乳", "Milch", "Leche", "Lait", "Leite"],
  "Honey": ["꿀", "Honey", "はちみつ", "Honig", "Miel", "Miel", "Mel"],
  "Vinegar": ["식초", "Vinegar", "酢", "Essig", "Vinagre", "Vinaigre", "Vinagre"],
  "Penne": ["펜네", "Penne", "ペンネ", "Penne", "Penne", "Penne", "Penne"],
  "Basil pesto": ["바질 페스토", "Basil pesto", "バジルペースト", "Basilikumpesto", "Pesto de albahaca", "Pesto au basilic", "Pesto de manjericão"],
  "Shrimp": ["껍질 벗긴 새우", "Shrimp", "むきえび", "Geschälte Garnelen", "Gambas peladas", "Crevettes décortiquées", "Camarões descascados"],
  "Chili flakes": ["말린 고추 조각", "Chili flakes", "唐辛子フレーク", "Chiliflocken", "Chile en copos", "Flocons de piment", "Pimenta em flocos"],
  "Parsley": ["파슬리", "Parsley", "パセリ", "Petersilie", "Perejil", "Persil", "Salsa"],
  "Yakisoba noodles": ["익힌 야키소바 면", "Yakisoba noodles", "蒸し中華麺", "Vorgegarte Yakisoba-Nudeln", "Fideos yakisoba precocidos", "Nouilles yakisoba précuites", "Massa yakisoba pré-cozida"],
  "Yakisoba sauce": ["야키소바 소스", "Yakisoba sauce", "焼きそばソース", "Yakisoba-Sauce", "Salsa yakisoba", "Sauce yakisoba", "Molho yakisoba"],
  "Rice cakes": ["떡볶이용 쌀떡", "Rice cakes", "トッポッキ用の餅", "Koreanische Reiskuchen", "Pastelitos de arroz coreanos", "Bâtonnets de riz coréens", "Bolinhos de arroz coreanos"],
  "Sugar": ["설탕", "Sugar", "砂糖", "Zucker", "Azúcar", "Sucre", "Açúcar"],
  "Kale": ["케일", "Kale", "ケール", "Grünkohl", "Col rizada", "Chou kale", "Couve"],
  "Chourico": ["익힌 포르투갈식 소시지", "Chourico", "加熱済みチョリソ", "Gegarte Chouriço", "Chorizo portugués cocido", "Chouriço cuit", "Chouriço cozido"]
};

// Ingredient rows contain the name key, quantity, unit and illustrative EUR cost for the base yield.
const recipes = [
  {
    id: "pomodoro", country: "IT", time: 25, serves: 2,
    name: ["토마토 스파게티", "Spaghetti al pomodoro", "トマトスパゲッティ", "Spaghetti al pomodoro", "Espaguetis con tomate", "Spaghettis à la tomate", "Espaguete ao molho de tomate"],
    intro: ["마늘 향을 낸 오일에 토마토를 졸여요. 마지막 바질 한 잎이 접시 가득 향을 더해요.", "Garlic sizzles in olive oil before the tomatoes go in. Tear fresh basil over the finished spaghetti so its scent hits the table first.", "にんにくの香りを移したオイルでトマトを煮詰め、仕上げにバジルを散らします。", "Tomaten köcheln in Knoblauchöl, frisches Basilikum rundet die Sauce ab.", "El tomate se cocina en aceite con ajo y se termina con albahaca fresca.", "Les tomates mijotent dans une huile parfumée à l’ail, puis on ajoute du basilic frais.", "O tomate apura no azeite com alho e recebe manjericão fresco no final."],
    company: ["둘이서 보내는 저녁", "Dinner for two", "二人で囲む夕食に", "Für ein Abendessen zu zweit", "Para una cena en pareja", "Pour un dîner à deux", "Para um jantar a dois"],
    ingredients: [
      ["Spaghetti",200,"g",0.6],
      ["Crushed tomatoes",400,"g",1.1],
      ["Garlic",2,"clove",0.15],
      ["Olive oil",2,"tbsp",0.45],
      ["Basil",6,"leaf",0.4]
    ],
    steps: [
      ["소금을 넣은 끓는 물에 면을 봉지에 적힌 시간보다 1분 짧게 삶고 면수를 한 컵 남겨요.", "Cook the spaghetti in salted water for one minute less than the packet suggests. Reserve a mug of cooking water.", "塩を加えた湯で表示より1分短くゆで、ゆで汁を取っておきます。", "Nudeln in Salzwasser eine Minute kürzer als angegeben kochen. Etwas Kochwasser aufheben.", "Cuece la pasta en agua con sal un minuto menos de lo indicado. Reserva agua de cocción.", "Faites cuire les pâtes dans l’eau salée une minute de moins que prévu. Réservez de l’eau de cuisson.", "Cozinhe a massa em água salgada por um minuto a menos que o indicado. Reserve um pouco da água."],
      ["팬에 오일과 편으로 썬 마늘을 넣고 약불에서 향을 내요. 토마토를 넣고 중약불에서 12분간 졸여요.", "Warm the sliced garlic in the oil over low heat. Add the tomatoes and simmer gently for 12 minutes.", "薄切りのにんにくをオイルで温め、トマトを加えて弱火で12分煮ます。", "Knoblauchscheiben im Öl erwärmen, Tomaten dazugeben und 12 Minuten köcheln lassen.", "Calienta el ajo laminado en el aceite, añade el tomate y cocina 12 minutos a fuego suave.", "Chauffez l’ail émincé dans l’huile, ajoutez les tomates et laissez mijoter 12 minutes.", "Aqueça as fatias de alho no azeite, junte o tomate e cozinhe em fogo baixo por 12 minutos."],
      ["면을 소스에 넣고 면수를 조금씩 더해 1분간 섞어요. 불을 끄고 바질을 찢어 올려요.", "Toss the spaghetti in the sauce for a minute, loosening with a splash of cooking water. Tear the basil over it off the heat.", "麺とゆで汁少々を加えて1分絡め、火を止めてバジルをちぎってのせます。", "Nudeln mit etwas Kochwasser eine Minute in der Sauce schwenken. Vom Herd nehmen und Basilikum darüberzupfen.", "Mezcla la pasta con la salsa y un poco del agua durante un minuto. Apaga el fuego y añade la albahaca.", "Mélangez les pâtes à la sauce une minute avec un peu d’eau de cuisson. Hors du feu, ajoutez le basilic.", "Misture a massa com o molho e um pouco da água por um minuto. Desligue o fogo e junte o manjericão."]
    ],
    related: ["risotto", "tomato-egg", "pesto"]
  },
  {
    id: "risotto", country: "IT", time: 35, serves: 2,
    name: ["버섯 리소토", "Mushroom risotto", "きのこのリゾット", "Pilzrisotto", "Risotto de champiñones", "Risotto aux champignons", "Risoto de cogumelos"],
    intro: ["노릇하게 구운 버섯과 쌀을 따뜻한 육수로 천천히 익혀요. 숟가락으로 뜨면 부드럽게 흘러내리는 정도가 좋아요.", "Brown the mushrooms first for their nutty edges. The rice turns silky as you stir in ladlefuls of warm stock.", "きのこを先にこんがり焼き、温かいスープで米を少しずつ煮ます。", "Gebräunte Pilze treffen auf cremigen Reis, der die warme Brühe langsam aufnimmt.", "El arroz absorbe el caldo poco a poco y queda cremoso con los champiñones dorados.", "Les champignons dorés parfument le riz qui absorbe le bouillon peu à peu.", "O arroz absorve o caldo aos poucos e fica cremoso com os cogumelos dourados."],
    company: ["천천히 요리할 친구와", "A friend who loves to cook", "料理好きな友達と", "Mit jemandem, der gerne kocht", "Con alguien que disfrute cocinar", "Avec un ami qui aime cuisiner", "Com quem gosta de cozinhar"],
    ingredients: [
      ["Arborio rice",160,"g",0.75],
      ["Button mushrooms",200,"g",1.5],
      ["Onion",1,"each",0.3],
      ["Vegetable stock",650,"ml",0.4],
      ["Butter",25,"g",0.3],
      ["Parmesan",25,"g",0.65]
    ],
    steps: [
      ["육수는 작은 냄비에 데워요. 넓은 팬에 버터 절반을 녹여 얇게 썬 버섯을 노릇하게 볶고 따로 덜어요.", "Keep the stock warm. Brown the sliced mushrooms in half the butter in a wide pan, then set them aside.", "スープを温め、半量のバターで薄切りのきのこを焼いて取り出します。", "Brühe warm halten. Pilzscheiben in der Hälfte der Butter bräunen und herausnehmen.", "Mantén caliente el caldo. Dora los champiñones laminados en la mitad de la mantequilla y resérvalos.", "Gardez le bouillon chaud. Faites dorer les champignons émincés dans la moitié du beurre et réservez.", "Mantenha o caldo quente. Doure os cogumelos fatiados em metade da manteiga e reserve."],
      ["남은 버터에 다진 양파를 부드럽게 볶고 쌀을 넣어 1분간 섞어요. 육수를 한 국자씩 넣고 흡수될 때마다 보충해요.", "Soften the chopped onion in the remaining butter. Stir in the rice for a minute, then add warm stock a ladle at a time as it is absorbed.", "残りのバターで玉ねぎを炒め、米を1分炒めます。スープをお玉1杯ずつ加えます。", "Zwiebel in der restlichen Butter dünsten, Reis eine Minute mitrühren. Brühe nach und nach angießen.", "Sofríe la cebolla en el resto de la mantequilla. Añade el arroz un minuto y luego el caldo, cucharón a cucharón.", "Faites revenir l’oignon dans le beurre restant, puis le riz une minute. Incorporez le bouillon louche par louche.", "Refogue a cebola na manteiga restante. Mexa o arroz por um minuto e acrescente o caldo, uma concha de cada vez."],
      ["18~22분 뒤 쌀에 약간의 씹는 맛이 남으면 버섯과 간 치즈를 섞어요. 육수를 조금 더 넣어 농도를 맞춰요.", "After 18–22 minutes, taste for a slight bite. Fold in the mushrooms and grated cheese, adding stock until the rice flows gently.", "18〜22分で米に少し芯が残ったら、きのことチーズを混ぜてスープで濃さを整えます。", "Nach 18–22 Minuten, wenn der Reis noch Biss hat, Pilze und Käse unterheben. Mit Brühe lockern.", "Tras 18–22 minutos, cuando el arroz esté al dente, incorpora los champiñones y el queso. Ajusta con caldo.", "Après 18 à 22 minutes, quand le riz est encore ferme, incorporez champignons et fromage. Détendez avec du bouillon.", "Após 18 a 22 minutos, com o arroz ainda firme, misture os cogumelos e o queijo. Ajuste com mais caldo."]
    ],
    related: ["pomodoro", "dal", "rosti"]
  },
  {
    id: "bibimbap", country: "KR", time: 25, serves: 2,
    name: ["비빔밥", "Bibimbap", "ビビンバ", "Bibimbap", "Bibimbap", "Bibimbap", "Bibimbap"],
    intro: ["알록달록한 채소를 밥 위에 나누어 담아요. 고추장을 조금씩 넣어 내 입맛에 맞게 비비는 재미가 있어요.", "Arrange the vegetables in little piles over warm rice. Add gochujang a little at a time and mix your own perfect bite.", "ご飯に彩りよく野菜をのせ、コチュジャンを好みの量だけ混ぜます。", "Buntes Gemüse auf Reis lässt sich am Tisch mit Gochujang nach Geschmack mischen.", "Cada persona mezcla el arroz y las verduras con la cantidad de gochujang que le guste.", "Chacun mélange le riz et les légumes avec la quantité de gochujang qui lui plaît.", "Cada pessoa mistura o arroz e os legumes com a quantidade de gochujang que preferir."],
    company: ["각자 취향이 다른 가족과", "Family with different tastes", "好みが違う家族と", "Für die ganze Familie", "Para toda la familia", "En famille", "Para toda a família"],
    ingredients: [
      ["Cooked rice",400,"g",0.65],
      ["Carrot",1,"each",0.25],
      ["Spinach",100,"g",0.75],
      ["Eggs",2,"each",0.8],
      ["Gochujang",1,"tbsp",0.25],
      ["Sesame oil",1,"tbsp",0.25]
    ],
    steps: [
      ["당근을 채 썰어요. 참기름을 조금 두른 팬에 당근과 시금치를 각각 볶아 덜어요.", "Cut the carrot into thin strips. Sauté the carrot and spinach separately in a little sesame oil.", "にんじんを細切りにし、ごま油少々でにんじんとほうれん草を別々に炒めます。", "Möhre in Streifen schneiden. Möhre und Spinat getrennt in etwas Sesamöl anbraten.", "Corta la zanahoria en tiras. Saltéala y luego saltea las espinacas por separado con aceite de sésamo.", "Taillez la carotte en bâtonnets. Faites sauter séparément la carotte et les épinards dans un peu d’huile de sésame.", "Corte a cenoura em tiras. Salteie a cenoura e o espinafre separadamente em um pouco de óleo de sésamo."],
      ["같은 팬에서 달걀을 부쳐요. 따뜻한 밥을 그릇에 나누어 담고 채소와 달걀을 올려요.", "Fry the eggs in the same pan. Divide the warm rice between bowls and top with the vegetables and eggs.", "同じフライパンで目玉焼きを作り、温かいご飯に野菜と卵をのせます。", "Spiegeleier in derselben Pfanne braten. Warmen Reis mit Gemüse und Eiern belegen.", "Fríe los huevos en la misma sartén. Reparte el arroz caliente y añade las verduras y los huevos.", "Faites cuire les œufs au plat dans la même poêle. Disposez les légumes et les œufs sur le riz chaud.", "Frite os ovos na mesma frigideira. Distribua os legumes e os ovos sobre o arroz quente."],
      ["고추장에 남은 참기름과 물을 조금 섞어요. 식탁에서 각자 소스를 덜어 밥과 비벼요.", "Loosen the gochujang with the remaining sesame oil and a splash of water. Let everyone mix the sauce into their own bowl.", "コチュジャンを残りのごま油と少量の水でのばし、食べる直前に混ぜます。", "Gochujang mit dem restlichen Sesamöl und etwas Wasser verrühren. Am Tisch untermischen.", "Diluye el gochujang con el resto del aceite y un poco de agua. Mezcla al servir.", "Délayez le gochujang avec le reste d’huile de sésame et un peu d’eau. Mélangez à table.", "Dilua o gochujang no restante do óleo de sésamo e um pouco de água. Misture na hora de servir."]
    ],
    related: ["kimchi-rice", "egg-rice", "tteokbokki"]
  },
  {
    id: "kimchi-rice", country: "KR", time: 15, serves: 1,
    name: ["김치볶음밥", "Kimchi fried rice", "キムチチャーハン", "Kimchi-Bratreis", "Arroz frito con kimchi", "Riz sauté au kimchi", "Arroz frito com kimchi"],
    intro: ["잘 익은 김치가 팬에서 달큰해질 때 밥을 넣어요. 마지막에 바닥을 살짝 눌리면 바삭한 한 숟갈이 생겨요.", "Let the kimchi sweeten in the hot pan before adding rice. Leave it alone for a moment at the end for a crisp layer underneath.", "熟成キムチを炒め、ご飯の底を少し焼きつけて香ばしく仕上げます。", "Reifes Kimchi und eine knusprige Reiskruste geben dieser schnellen Pfanne Würze.", "El kimchi maduro y el fondo de arroz crujiente le dan mucho sabor.", "Le kimchi bien fermenté et une fine croûte de riz donnent du caractère à cette poêlée.", "O kimchi fermentado e a camada de arroz crocante dão sabor a este prato rápido."],
    company: ["혼자 즐기는 점심", "A solo lunch", "一人のお昼に", "Zum Mittagessen allein", "Para comer a solas", "Pour un déjeuner en solo", "Para um almoço a sós"],
    ingredients: [
      ["Cooked rice",200,"g",0.32],
      ["Ripe kimchi",90,"g",0.9],
      ["Scallion",1,"each",0.18],
      ["Cooking oil",2,"tsp",0.08],
      ["Sesame oil",1,"tsp",0.09],
      ["Roasted seaweed",1,"sheet",0.2]
    ],
    steps: [
      ["김치는 잘게 썰고 대파는 송송 썰어요. 팬에 식용유와 대파를 넣고 향이 날 때까지 볶아요.", "Chop the kimchi and slice the scallion. Heat the scallion in the oil until fragrant.", "キムチとねぎを刻み、ねぎを油で香りが立つまで炒めます。", "Kimchi und Frühlingszwiebel klein schneiden. Zwiebel im Öl andünsten.", "Pica el kimchi y la cebolleta. Sofríe la cebolleta en el aceite.", "Hachez le kimchi et l’oignon nouveau. Faites revenir ce dernier dans l’huile.", "Pique o kimchi e a cebolinha. Refogue a cebolinha no óleo."],
      ["김치를 넣어 3분간 볶다가 밥과 김칫국물 약간을 넣어요. 주걱으로 밥알을 풀어가며 볶아요.", "Fry the kimchi for three minutes. Add rice and a splash of kimchi juice, breaking up any clumps.", "キムチを3分炒め、ご飯とキムチの汁少々を加えてほぐします。", "Kimchi drei Minuten braten. Reis und etwas Kimchisaft zugeben und Klumpen lösen.", "Saltea el kimchi tres minutos. Añade el arroz y un poco de su jugo, separando los granos.", "Faites sauter le kimchi trois minutes. Ajoutez le riz et un peu de jus de kimchi en séparant les grains.", "Salteie o kimchi por três minutos. Junte o arroz e um pouco do líquido do kimchi, soltando os grãos."],
      ["밥이 속까지 뜨거워지면 얇게 펴서 잠시 눌려요. 참기름을 두르고 김을 부숴 올려요.", "Once piping hot throughout, spread the rice out and let the bottom crisp briefly. Finish with sesame oil and crumbled seaweed.", "全体が熱くなったら平らに広げて少し焼き、ごま油とのりをかけます。", "Den heißen Reis flach drücken und kurz anrösten. Mit Sesamöl und zerbröseltem Seetang servieren.", "Cuando esté bien caliente, aplana el arroz y deja dorar el fondo. Termina con aceite de sésamo y alga desmenuzada.", "Quand le riz est bien chaud, tassez-le et laissez dorer le fond. Ajoutez l’huile de sésame et l’algue émiettée.", "Quando estiver bem quente, pressione o arroz e deixe dourar por baixo. Finalize com óleo de sésamo e alga esfarelada."]
    ],
    related: ["egg-rice", "bibimbap", "tteokbokki"]
  },
  {
    id: "tonkatsu", country: "JP", time: 30, serves: 2,
    name: ["돈까스", "Tonkatsu", "とんかつ", "Tonkatsu", "Tonkatsu de cerdo", "Tonkatsu de porc", "Tonkatsu de porco"],
    intro: ["두툼한 돼지고기에 굵은 빵가루를 입혀 바삭하게 튀겨요. 얇게 썬 양배추를 곁들이면 한 접시가 완성돼요.", "Coarse panko makes a crisp shell around the pork. A mound of finely shredded cabbage adds a cool crunch alongside.", "サクサクのパン粉をまとった豚ロースに、千切りキャベツを添えます。", "Grobe Pankobrösel umhüllen das Schweinefleisch, fein geschnittener Kohl sorgt für Frische.", "El panko crujiente envuelve el lomo de cerdo. La col en tiras le da frescura.", "Le panko forme une croûte croustillante autour du porc. Le chou émincé apporte de la fraîcheur.", "O panko forma uma crosta crocante no lombo de porco. O repolho fatiado dá frescor."],
    company: ["바삭한 걸 좋아하는 친구와", "A crunch-loving friend", "揚げ物好きな友達と", "Mit Fans von knusprigem Essen", "Con amantes del crujiente", "Avec les amateurs de croustillant", "Com quem adora crocância"],
    ingredients: [
      ["Pork loin cutlets",300,"g",3.6],
      ["Flour",20,"g",0.04],
      ["Eggs",1,"each",0.4],
      ["Panko",60,"g",0.45],
      ["Frying oil",150,"ml",0.45],
      ["Cabbage",150,"g",0.35],
      ["Tonkatsu sauce",2,"tbsp",0.28]
    ],
    steps: [
      ["고기를 약 1.5cm 두께로 두드리고 소금으로 간해요. 밀가루, 푼 달걀, 빵가루 순서로 입혀요.", "Pound the cutlets to about 1.5 cm thick and salt lightly. Coat in flour, beaten egg, then panko.", "豚肉を約1.5cmの厚さにたたき、塩をして小麦粉、溶き卵、パン粉の順につけます。", "Fleisch auf etwa 1,5 cm klopfen, salzen und erst in Mehl, dann in Ei und Panko wenden.", "Aplana el cerdo a 1,5 cm, sazona y pásalo por harina, huevo batido y panko.", "Aplatissez le porc à 1,5 cm, salez et passez-le dans la farine, l’œuf battu puis le panko.", "Bata o porco até ficar com 1,5 cm, tempere e passe pela farinha, pelo ovo batido e pelo panko."],
      ["깊은 팬에 기름을 데워 고기를 한 겹으로 넣고 양면이 노릇해질 때까지 뒤집어 튀겨요. 중심 온도는 63°C 이상으로 익혀요.", "Heat the oil in a deep pan. Shallow-fry in a single layer, turning until golden and the center reaches at least 63°C (145°F).", "深めのフライパンで両面をこんがり揚げ、中心が63°C以上になるまで火を通します。", "In einer tiefen Pfanne auf beiden Seiten goldbraun braten. Der Kern muss mindestens 63 °C erreichen.", "Fríe por ambos lados en una sartén honda hasta que se dore y el centro alcance al menos 63 °C.", "Faites dorer les deux faces dans une poêle profonde jusqu’à au moins 63 °C à cœur.", "Frite dos dois lados em uma frigideira funda até dourar e atingir pelo menos 63 °C no centro."],
      ["망에 올려 3분 이상 쉬게 한 뒤 썰어요. 채 썬 양배추와 소스를 곁들여요.", "Rest on a rack for at least three minutes before slicing. Serve with finely shredded cabbage and tonkatsu sauce.", "網で3分以上休ませ、切り分けてキャベツとソースを添えます。", "Mindestens drei Minuten auf einem Gitter ruhen lassen. Aufschneiden und mit Kohl und Sauce servieren.", "Deja reposar al menos tres minutos sobre una rejilla. Corta y sirve con col y salsa.", "Laissez reposer au moins trois minutes sur une grille. Tranchez et servez avec le chou et la sauce.", "Deixe repousar pelo menos três minutos sobre uma grade. Fatie e sirva com o repolho e o molho."]
    ],
    related: ["udon", "quesadilla", "yakisoba"]
  },
  {
    id: "udon", country: "JP", time: 15, serves: 1,
    name: ["가케우동", "Kake udon", "かけうどん", "Kake-Udon", "Udon en caldo dashi", "Udon au bouillon dashi", "Udon em caldo dashi"],
    intro: ["맑은 다시 국물에 통통한 면을 담아요. 잘게 썬 파만 올려도 따끈한 한 그릇이 돼요.", "Thick, springy noodles meet a clear dashi broth. A scatter of sliced scallions is all this comforting bowl needs.", "だしのきいたつゆに太いうどんを入れ、刻みねぎを散らします。", "Dicke Udon-Nudeln, klare Dashi-Brühe und ein paar Frühlingszwiebeln ergeben eine wärmende Schüssel.", "Los fideos gruesos se sirven en caldo dashi con cebolleta fresca.", "Des nouilles épaisses plongent dans un bouillon dashi clair, relevé d’oignon nouveau.", "A massa espessa é servida em caldo dashi com cebolinha fresca."],
    company: ["조용히 혼자 먹는 저녁", "A quiet night in", "静かな一人の夕食に", "Für einen ruhigen Abend allein", "Para una noche tranquila", "Pour une soirée tranquille", "Para uma noite tranquila"],
    ingredients: [
      ["Precooked udon",200,"g",1],
      ["Dashi broth",350,"ml",0.5],
      ["Soy sauce",2,"tsp",0.1],
      ["Mirin",2,"tsp",0.18],
      ["Scallion",1,"each",0.18]
    ],
    steps: [
      ["냄비에 다시 육수와 간장, 미림을 넣고 3분 정도 끓여요.", "Bring the dashi, soy sauce and mirin to a simmer for about three minutes.", "だし、しょうゆ、みりんを鍋に入れて3分ほど煮ます。", "Dashi mit Sojasauce und Mirin drei Minuten köcheln lassen.", "Cuece el dashi con la soja y el mirin a fuego suave durante tres minutos.", "Faites frémir le dashi, la sauce soja et le mirin trois minutes.", "Cozinhe o dashi com o molho de soja e o mirin por três minutos em fogo baixo."],
      ["다른 냄비에서 포장 안내에 맞춰 우동면을 데우고 물기를 빼요.", "In a separate pot, heat the udon according to the packet and drain well.", "別の鍋でうどんを表示どおりに温め、湯を切ります。", "Udon in einem separaten Topf nach Packungsangabe erhitzen und abgießen.", "Calienta los udon aparte según el envase y escúrrelos.", "Réchauffez les udon à part selon le paquet, puis égouttez-les.", "Aqueça o udon numa panela separada conforme a embalagem e escorra."],
      ["따뜻한 그릇에 면을 넣고 뜨거운 국물을 부어요. 얇게 썬 대파를 얹어요.", "Slip the noodles into a warm bowl, pour over the hot broth and top with thinly sliced scallion.", "温めた器にうどんを入れ、熱いつゆを注ぎ、ねぎをのせます。", "Nudeln in eine warme Schüssel geben, Brühe angießen und geschnittene Frühlingszwiebel darüberstreuen.", "Pon los fideos en un cuenco caliente, añade el caldo y la cebolleta cortada.", "Déposez les nouilles dans un bol chaud, versez le bouillon et ajoutez l’oignon nouveau émincé.", "Coloque a massa em uma tigela aquecida, cubra com o caldo e finalize com a cebolinha."]
    ],
    related: ["tonkatsu", "pomodoro", "yakisoba"]
  },
  {
    id: "tacos", country: "MX", time: 20, serves: 4,
    name: ["검은콩 타코", "Black bean tacos", "黒豆のタコス", "Schwarze-Bohnen-Tacos", "Tacos de frijoles negros", "Tacos aux haricots noirs", "Tacos de feijão-preto"],
    intro: ["따뜻한 토르티야에 으깬 콩과 토마토를 담아요. 라임을 짜서 각자 손으로 완성하는 타코예요.", "Set warm tortillas, spiced beans and chopped tomato on the table. A squeeze of lime brings each little taco together.", "温かいトルティーヤに豆とトマトをのせ、ライムを搾って食べます。", "Warme Tortillas werden am Tisch mit würzigen Bohnen, Tomaten und Limette gefüllt.", "Lleva las tortillas calientes, los frijoles y el tomate a la mesa para que cada cual arme sus tacos.", "À table, chacun garnit ses tortillas de haricots épicés, de tomate et de citron vert.", "Cada pessoa recheia as tortilhas quentes com feijão temperado, tomate e lima."],
    company: ["여럿이 모이는 저녁", "A table full of friends", "友達が集まる夕食に", "Für eine Runde mit Freunden", "Para una mesa de amigos", "Pour une tablée d’amis", "Para um jantar entre amigos"],
    ingredients: [
      ["Small tortillas",12,"each",2.1],
      ["Cooked black beans",500,"g",1.7],
      ["Tomatoes",2,"each",0.9],
      ["Limes",2,"each",0.7],
      ["Ground cumin",2,"tsp",0.15],
      ["Cooking oil",1,"tbsp",0.1]
    ],
    steps: [
      ["팬에 기름과 쿠민을 잠깐 데워요. 콩과 물을 조금 넣어 6분간 끓이고 절반 정도 으깨요.", "Warm the cumin in the oil. Add beans and a splash of water, simmer for six minutes, then mash about half.", "油でクミンを温め、豆と少量の水を加えて6分煮て半分ほどつぶします。", "Kreuzkümmel im Öl erwärmen. Bohnen mit etwas Wasser sechs Minuten köcheln lassen und zur Hälfte zerdrücken.", "Calienta el comino en aceite. Añade los frijoles y un poco de agua, cuece seis minutos y aplasta la mitad.", "Chauffez le cumin dans l’huile. Ajoutez les haricots et un peu d’eau, laissez mijoter six minutes puis écrasez-en la moitié.", "Aqueça o cominho no óleo. Junte o feijão e um pouco de água, cozinhe seis minutos e amasse metade."],
      ["마른 팬에 토르티야를 앞뒤로 데워 천으로 감싸 둬요. 토마토는 잘게 썰고 라임은 조각내요.", "Warm both sides of the tortillas in a dry pan and wrap in a towel. Dice the tomatoes and cut the limes into wedges.", "乾いたフライパンで皮を温めて布で包み、トマトとライムを切ります。", "Tortillas in einer trockenen Pfanne erwärmen und in ein Tuch wickeln. Tomaten würfeln, Limetten schneiden.", "Calienta las tortillas en seco y envuélvelas en un paño. Pica el tomate y corta las limas.", "Réchauffez les tortillas à sec et enveloppez-les dans un linge. Coupez les tomates en dés et les citrons verts en quartiers.", "Aqueça as tortilhas em uma frigideira seca e embrulhe num pano. Pique os tomates e corte as limas."],
      ["토르티야에 콩과 토마토를 담고 먹기 직전에 라임을 짜요.", "Spoon beans and tomato into each tortilla and squeeze lime over just before eating.", "皮に豆とトマトをのせ、食べる直前にライムを搾ります。", "Tortillas mit Bohnen und Tomaten füllen. Kurz vor dem Essen Limette darüberpressen.", "Rellena con frijoles y tomate. Exprime la lima al servir.", "Garnissez de haricots et de tomates. Pressez le citron vert juste avant de servir.", "Recheie com o feijão e os tomates. Esprema a lima na hora de servir."]
    ],
    related: ["quesadilla", "chana", "gambas"]
  },
  {
    id: "quesadilla", country: "MX", time: 15, serves: 2,
    name: ["치즈 케사디야", "Cheese quesadillas", "チーズのケサディーヤ", "Käse-Quesadillas", "Quesadillas de queso", "Quesadillas au fromage", "Quesadilhas de queijo"],
    intro: ["토르티야 사이로 치즈와 파프리카를 넣어 노릇하게 구워요. 반으로 갈라 따뜻할 때 나눠 먹어요.", "Toast tortillas around a filling of sweet peppers and melting cheese. Cut them into wedges while they are still warm.", "チーズとパプリカをトルティーヤで包み、熱々のうちに切り分けます。", "Paprika und geschmolzener Käse stecken in knusprig gerösteten Tortillas.", "La tortilla tostada encierra queso fundido y pimiento dulce.", "Les tortillas dorées cachent du fromage fondu et du poivron tendre.", "As tortilhas douradas escondem queijo derretido e pimentão macio."],
    company: ["친구와 나누는 간식", "A snack with a friend", "友達と分けるおやつに", "Als Snack mit Freunden", "Para merendar en compañía", "Pour un en-cas entre amis", "Para um lanche com amigos"],
    ingredients: [
      ["Medium tortillas",4,"each",1.1],
      ["Melting cheese",140,"g",1.6],
      ["Bell pepper",1,"each",0.8],
      ["Cooking oil",2,"tsp",0.08]
    ],
    steps: [
      ["파프리카를 가늘게 썰어 기름을 살짝 두른 팬에서 부드러워질 때까지 볶아요.", "Slice the pepper thinly and sauté in a little oil until tender.", "パプリカを薄切りにし、少量の油で柔らかくなるまで炒めます。", "Paprika in Streifen schneiden und in wenig Öl weich braten.", "Corta el pimiento en tiras y saltéalo con un poco de aceite hasta ablandarlo.", "Émincez le poivron et faites-le revenir dans un peu d’huile jusqu’à ce qu’il soit tendre.", "Corte o pimentão em tiras e salteie em um pouco de óleo até amaciar."],
      ["각 토르티야의 절반에 간 치즈와 파프리카를 얹어 반달 모양으로 접어요.", "Cover half of each tortilla with grated cheese and peppers, then fold it into a half-moon.", "皮の半分にチーズとパプリカをのせ、半月形に折ります。", "Je eine Tortillahälfte mit geriebenem Käse und Paprika belegen und zusammenklappen.", "Pon queso rallado y pimiento en una mitad de cada tortilla y dóblala.", "Garnissez la moitié de chaque tortilla de fromage râpé et de poivron, puis repliez.", "Recheie metade de cada tortilha com queijo ralado e pimentão e dobre."],
      ["팬에서 중약불로 앞뒤를 2~3분씩 구워요. 치즈가 녹으면 꺼내 삼각형으로 잘라요.", "Toast over medium-low heat for two to three minutes per side. When the cheese melts, cut into wedges.", "弱めの中火で片面2〜3分ずつ焼き、チーズが溶けたら三角に切ります。", "Je Seite 2–3 Minuten bei mittlerer bis kleiner Hitze rösten. Wenn der Käse schmilzt, in Stücke schneiden.", "Dora dos o tres minutos por lado a fuego medio-bajo. Cuando se funda el queso, corta en triángulos.", "Faites dorer deux à trois minutes par face à feu moyen-doux. Coupez en triangles dès que le fromage fond.", "Doure por dois a três minutos de cada lado em fogo médio-baixo. Quando o queijo derreter, corte em triângulos."]
    ],
    related: ["tacos", "tonkatsu", "tortilla"]
  },
  {
    id: "dal", country: "IN", time: 30, serves: 4,
    name: ["레드렌틸 달", "Red lentil dal", "赤レンズ豆のダール", "Rotes Linsen-Dal", "Dal de lentejas rojas", "Dal de lentilles corail", "Dal de lentilhas vermelhas"],
    intro: ["빨간 렌틸콩은 익으면서 풀어져 걸쭉한 한 냄비가 돼요. 향신료를 기름에 먼저 볶아 풍미를 살려요.", "Red lentils break down into a soft, spoonable pot. Blooming the spices in oil gives the dal its warm fragrance.", "赤レンズ豆をとろりと煮込み、油で温めたスパイスで香りをつけます。", "Rote Linsen zerfallen beim Garen und nehmen den Duft der angerösteten Gewürze auf.", "Las lentejas se deshacen al cocer y absorben el aroma de las especias tostadas.", "Les lentilles corail se défont à la cuisson et s’imprègnent d’épices torréfiées.", "As lentilhas ficam cremosas e absorvem o aroma das especiarias aquecidas no óleo."],
    company: ["가족과 나누는 한 냄비", "A family supper", "家族で鍋を囲んで", "Für ein Familienessen", "Para compartir en familia", "À partager en famille", "Para partilhar em família"],
    ingredients: [
      ["Dry red lentils",280,"g",1.2],
      ["Onion",1,"each",0.3],
      ["Tomatoes",2,"each",0.9],
      ["Ground cumin",2,"tsp",0.15],
      ["Ground turmeric",1,"tsp",0.1],
      ["Cooking oil",2,"tbsp",0.2],
      ["Water",950,"ml",0]
    ],
    steps: [
      ["렌틸을 씻어 물기를 빼요. 냄비에 기름을 두르고 잘게 썬 양파를 5분간 볶아요.", "Rinse and drain the lentils. Soften the chopped onion in oil in a pot for five minutes.", "豆を洗って水を切ります。鍋に油を熱し、刻んだ玉ねぎを5分炒めます。", "Linsen abspülen und abtropfen lassen. Gehackte Zwiebel fünf Minuten in Öl dünsten.", "Lava las lentejas y escúrrelas. Sofríe la cebolla picada en aceite cinco minutos.", "Rincez et égouttez les lentilles. Faites revenir l’oignon haché cinq minutes dans l’huile.", "Lave e escorra as lentilhas. Refogue a cebola picada no óleo por cinco minutos."],
      ["쿠민과 강황을 넣고 잠깐 볶은 뒤 잘게 썬 토마토를 넣어 부드러워질 때까지 익혀요.", "Stir in the cumin and turmeric briefly, then add the chopped tomatoes and let them soften.", "クミンとターメリックをさっと炒め、刻んだトマトを加えて柔らかくします。", "Kreuzkümmel und Kurkuma kurz mitrösten. Gewürfelte Tomaten dazugeben und weich dünsten.", "Añade comino y cúrcuma, remueve un momento y cocina el tomate picado hasta que esté blando.", "Ajoutez le cumin et le curcuma, remuez puis faites fondre les tomates hachées.", "Junte o cominho e a cúrcuma, mexa brevemente e cozinhe o tomate picado até amolecer."],
      ["렌틸과 물을 넣고 약불에서 15~20분 끓여요. 콩이 풀어지면 물과 소금으로 농도와 간을 맞춰요.", "Add the lentils and water. Simmer for 15–20 minutes until soft, then adjust the thickness with water and season to taste.", "豆と水を加え15〜20分煮込み、塩と水で味と濃さを整えます。", "Linsen und Wasser zugeben, 15–20 Minuten weich köcheln. Mit Salz und Wasser abschmecken.", "Agrega las lentejas y el agua. Cuece entre 15 y 20 minutos y ajusta con agua y sal.", "Ajoutez les lentilles et l’eau. Laissez mijoter 15 à 20 minutes, puis ajustez avec de l’eau et du sel.", "Junte as lentilhas e a água. Cozinhe por 15 a 20 minutos e ajuste com água e sal."]
    ],
    related: ["chana", "tacos", "caldo-verde"]
  },
  {
    id: "chana", country: "IN", time: 30, serves: 2,
    name: ["차나 마살라", "Chana masala", "チャナマサラ", "Chana Masala", "Chana masala", "Chana masala", "Chana masala"],
    intro: ["토마토 소스 속에서 병아리콩이 향신료 맛을 듬뿍 머금어요. 마지막 레몬즙으로 산뜻하게 마무리해요.", "Chickpeas soak up a spiced tomato sauce as they simmer. A last squeeze of lemon brightens every spoonful.", "ひよこ豆をトマトとスパイスで煮て、レモンでさっぱり仕上げます。", "Kichererbsen köcheln in würziger Tomatensauce und bekommen zum Schluss etwas Zitrone.", "Los garbanzos se cuecen en tomate especiado y se terminan con limón.", "Les pois chiches mijotent dans une sauce tomate épicée, relevée de citron.", "O grão-de-bico cozinha num molho de tomate com especiarias e recebe limão no final."],
    company: ["채소 요리를 좋아하는 친구와", "Friends who love plant-based food", "野菜料理好きな友達と", "Mit Freunden, die pflanzlich essen", "Con amantes de la cocina vegetal", "Avec des amis amateurs de cuisine végétale", "Com amigos que gostam de cozinha vegetal"],
    ingredients: [
      ["Cooked chickpeas",400,"g",1.4],
      ["Crushed tomatoes",300,"g",0.85],
      ["Onion",1,"each",0.3],
      ["Garam masala",2,"tsp",0.25],
      ["Ginger",10,"g",0.1],
      ["Cooking oil",1,"tbsp",0.1],
      ["Lemon juice",1,"tbsp",0.12]
    ],
    steps: [
      ["팬에 기름을 두르고 다진 양파를 노릇하게 볶아요. 간 생강과 가람 마살라를 넣고 향이 날 때까지 저어요.", "Brown the chopped onion in the oil. Stir in grated ginger and garam masala until fragrant.", "油で刻んだ玉ねぎを炒め、おろししょうがとガラムマサラを加えます。", "Zwiebel in Öl bräunen, geriebenen Ingwer und Garam Masala kurz mitrösten.", "Dora la cebolla picada en aceite. Añade el jengibre rallado y el garam masala.", "Faites dorer l’oignon haché dans l’huile. Ajoutez le gingembre râpé et le garam masala.", "Doure a cebola picada no óleo. Junte o gengibre ralado e o garam masala."],
      ["토마토와 병아리콩을 넣고 자작해지도록 물을 조금 부어요. 약불에서 15분간 끓여요.", "Add tomatoes, chickpeas and a splash of water. Simmer gently for 15 minutes.", "トマト、ひよこ豆、水少々を加え、弱火で15分煮ます。", "Tomaten, Kichererbsen und etwas Wasser zugeben und 15 Minuten köcheln lassen.", "Añade el tomate, los garbanzos y un poco de agua. Cocina 15 minutos a fuego suave.", "Ajoutez tomates, pois chiches et un peu d’eau. Laissez mijoter 15 minutes.", "Junte o tomate, o grão-de-bico e um pouco de água. Cozinhe em fogo baixo por 15 minutos."],
      ["콩 일부를 숟가락으로 으깨 소스를 걸쭉하게 만들어요. 소금과 레몬즙으로 마무리해요.", "Crush a few chickpeas with a spoon to thicken the sauce. Finish with salt and lemon juice.", "豆の一部をつぶしてとろみをつけ、塩とレモン汁で味を整えます。", "Einige Kichererbsen in der Sauce zerdrücken. Mit Salz und Zitronensaft abschmecken.", "Aplasta unos garbanzos para espesar y termina con sal y zumo de limón.", "Écrasez quelques pois chiches pour épaissir la sauce et terminez avec du sel et du jus de citron.", "Amasse alguns grãos para engrossar. Finalize com sal e sumo de limão."]
    ],
    related: ["dal", "tacos", "shakshuka"]
  },
  {
    id: "tomato-egg", country: "CN", time: 15, serves: 2,
    name: ["토마토 달걀볶음", "Tomato & egg stir-fry", "トマトと卵の炒め物", "Tomaten mit Rührei", "Salteado de tomate y huevo", "Œufs sautés à la tomate", "Tomate salteado com ovos"],
    intro: ["부드러운 달걀에 토마토의 새콤한 국물이 스며들어요. 흰밥 한 그릇 위에 얹어 먹기 좋아요.", "Soft folds of egg catch the sweet-tart tomato juices. Spoon the stir-fry over a bowl of plain rice if you have some handy.", "ふんわりした卵にトマトの汁を絡めます。温かいご飯にも合います。", "Weiches Rührei nimmt den süßsäuerlichen Tomatensaft auf und passt gut zu Reis.", "El huevo tierno absorbe el jugo agridulce del tomate. Queda bien con arroz.", "Les œufs moelleux s’imprègnent du jus de tomate. Servez avec du riz si vous le souhaitez.", "Os ovos macios absorvem o sumo do tomate e combinam bem com arroz."],
    company: ["부담 없는 둘만의 점심", "An easy lunch for two", "二人の気軽なお昼に", "Für ein schnelles Mittagessen zu zweit", "Para un almuerzo entre dos", "Pour un déjeuner à deux", "Para um almoço a dois"],
    ingredients: [
      ["Eggs",4,"each",1.6],
      ["Tomatoes",3,"each",1.35],
      ["Scallion",1,"each",0.18],
      ["Cooking oil",1,"tbsp",0.1]
    ],
    steps: [
      ["달걀에 소금을 조금 넣고 풀어요. 기름을 두른 팬에서 크게 저어 막 익으면 덜어 둬요.", "Beat the eggs with a pinch of salt. Gently scramble in an oiled pan and remove as soon as set.", "卵を塩少々と溶き、油をひいたフライパンでふんわり炒めて取り出します。", "Eier mit Salz verquirlen, in Öl sanft stocken lassen und herausnehmen.", "Bate los huevos con sal, revuélvelos suavemente en aceite y retira cuando cuajen.", "Battez les œufs avec du sel. Brouillez-les doucement dans l’huile puis réservez.", "Bata os ovos com sal, mexa delicadamente no óleo e retire assim que firmarem."],
      ["토마토를 큼직하게 썰어 같은 팬에 넣어요. 물을 한 숟갈 더해 즙이 나오도록 볶아요.", "Cut the tomatoes into wedges. Cook in the same pan with a spoonful of water until juicy.", "トマトをくし形に切り、水を少し加えて同じフライパンで汁が出るまで炒めます。", "Tomatenspalten in derselben Pfanne mit einem Löffel Wasser saftig garen.", "Corta los tomates en gajos y cocínalos en la sartén con una cucharada de agua hasta que suelten jugo.", "Faites cuire les quartiers de tomate dans la même poêle avec un peu d’eau jusqu’à ce qu’ils rendent leur jus.", "Corte os tomates em gomos e cozinhe na mesma frigideira com um pouco de água até soltarem o sumo."],
      ["달걀을 다시 넣고 조심스럽게 섞어요. 파를 썰어 올리고 바로 먹어요.", "Return the eggs and fold them gently through the tomato. Scatter sliced scallion on top and serve immediately.", "卵を戻してやさしく混ぜ、刻んだねぎをのせてすぐに食べます。", "Eier vorsichtig unterheben, geschnittene Frühlingszwiebel darüberstreuen und sofort servieren.", "Incorpora el huevo con cuidado, añade cebolleta picada y sirve enseguida.", "Incorporez délicatement les œufs, parsemez d’oignon nouveau et servez aussitôt.", "Junte os ovos delicadamente, salpique a cebolinha cortada e sirva logo."]
    ],
    related: ["egg-rice", "bibimbap", "shakshuka"]
  },
  {
    id: "egg-rice", country: "CN", time: 15, serves: 1,
    name: ["달걀볶음밥", "Egg fried rice", "卵チャーハン", "Eierbratreis", "Arroz frito con huevo", "Riz sauté aux œufs", "Arroz frito com ovo"],
    intro: ["뜨거운 팬에서 밥알을 하나씩 풀어 달걀과 채소를 섞어요. 한 팬으로 끝나는 고슬고슬한 한 끼예요.", "Break the rice apart in a hot pan, then fold in egg and peas. Everything comes together in one pan with distinct, fluffy grains.", "熱いフライパンでご飯をほぐし、卵と野菜を合わせます。", "In der heißen Pfanne werden Reis, Ei und Gemüse zu einem lockeren Bratreis.", "En una sartén caliente, el arroz queda suelto y se mezcla con el huevo y las verduras.", "Dans une poêle bien chaude, les grains de riz se séparent et se mêlent aux œufs et aux légumes.", "Na frigideira bem quente, os grãos de arroz se soltam e se misturam ao ovo e aos legumes."],
    company: ["빨리 차리는 혼밥", "A quick solo meal", "さっと作る一人ごはんに", "Für eine schnelle Mahlzeit allein", "Para una comida rápida a solas", "Pour un repas rapide en solo", "Para uma refeição rápida a sós"],
    ingredients: [
      ["Cooked rice",200,"g",0.32],
      ["Eggs",1,"each",0.4],
      ["Frozen peas",40,"g",0.15],
      ["Carrot",40,"g",0.08],
      ["Soy sauce",1,"tsp",0.05],
      ["Cooking oil",2,"tsp",0.08]
    ],
    steps: [
      ["당근을 작게 썰어요. 팬에 기름을 두르고 푼 달걀을 볶아 따로 덜어요.", "Dice the carrot finely. Scramble the beaten egg in a little oil and set aside.", "にんじんを小さく切ります。溶き卵を少量の油で炒めて取り出します。", "Möhre klein würfeln. Ei verquirlen, in etwas Öl stocken lassen und herausnehmen.", "Corta la zanahoria en dados. Revuelve el huevo batido en un poco de aceite y reserva.", "Coupez la carotte en dés. Brouillez l’œuf battu dans un peu d’huile et réservez.", "Corte a cenoura em cubos. Mexa o ovo batido em um pouco de óleo e reserve."],
      ["같은 팬에서 당근과 완두콩을 볶아 익혀요. 밥을 넣고 덩어리를 풀며 전체가 뜨거워질 때까지 볶아요.", "Cook the carrot and peas in the same pan. Add the rice, break up clumps and stir-fry until piping hot throughout.", "同じフライパンでにんじんと豆を炒め、ご飯を加えてほぐし、全体が熱くなるまで炒めます。", "Möhre und Erbsen gar braten. Reis zugeben, Klumpen lösen und alles gut durcherhitzen.", "Cocina la zanahoria y los guisantes, añade el arroz y separa los granos hasta que esté bien caliente.", "Faites cuire la carotte et les petits pois. Ajoutez le riz, séparez les grains et réchauffez à cœur.", "Cozinhe a cenoura e as ervilhas, junte o arroz e solte os grãos até ficar bem quente."],
      ["팬 가장자리로 간장을 두르고 달걀을 다시 넣어 골고루 섞어요.", "Drizzle soy sauce around the edge of the pan. Return the egg, toss well and serve.", "鍋肌からしょうゆを回し入れ、卵を戻して混ぜます。", "Sojasauce am Pfannenrand zugießen und das Ei unterheben.", "Vierte la soja por el borde de la sartén, devuelve el huevo y mezcla.", "Versez la sauce soja sur le bord de la poêle, remettez l’œuf et mélangez.", "Despeje o molho de soja pela borda da frigideira, volte a juntar o ovo e misture."]
    ],
    related: ["kimchi-rice", "tomato-egg", "yakisoba"]
  },
  {
    id: "shakshuka", country: "TN", time: 30, serves: 2,
    name: ["샥슈카", "Shakshuka", "シャクシュカ", "Schakschuka", "Shakshuka", "Chakchouka", "Shakshuka"],
    intro: ["토마토와 피망을 졸여 만든 소스 속에서 달걀을 익혀요.", "Eggs set gently in a cumin-scented tomato and pepper sauce.", "クミンが香るトマトとパプリカのソースで卵を蒸し煮に。", "Eier garen in einer würzigen Tomaten-Paprika-Sauce mit Kreuzkümmel.", "Los huevos se cuajan en salsa de tomate y pimiento con comino.", "Les œufs cuisent dans une sauce tomate et poivron au cumin.", "Os ovos cozinham num molho de tomate e pimentão com cominho."],
    company: ["늦은 주말 아침을 함께", "A slow weekend brunch", "週末のブランチに", "Zum gemütlichen Wochenendbrunch", "Para un brunch de fin de semana", "Pour un brunch du week-end", "Para um brunch de fim de semana"],
    ingredients: [
      ["Eggs",4,"each",1.6],
      ["Crushed tomatoes",400,"g",1.1],
      ["Bell pepper",1,"each",0.8],
      ["Onion",1,"each",0.3],
      ["Ground cumin",1,"tsp",0.08],
      ["Olive oil",1,"tbsp",0.22]
    ],
    steps: [
      ["양파와 피망을 썰어 오일에 6분 볶아요.", "Dice the onion and pepper, then soften in oil for 6 minutes.", "玉ねぎとパプリカを刻み、油で6分炒めます。", "Zwiebel und Paprika würfeln und 6 Minuten im Öl dünsten.", "Pica la cebolla y el pimiento y sofríe 6 minutos en aceite.", "Coupez l’oignon et le poivron en dés et faites-les revenir 6 minutes dans l’huile.", "Pique a cebola e o pimentão e refogue no azeite por 6 minutos."],
      ["쿠민과 토마토를 넣고 중약불에서 12분 졸여요.", "Add the cumin and tomatoes and simmer for 12 minutes.", "クミンとトマトを加え、12分煮詰めます。", "Kreuzkümmel und Tomaten zugeben und 12 Minuten köcheln.", "Añade comino y tomate y cocina 12 minutos a fuego suave.", "Ajoutez le cumin et les tomates et laissez mijoter 12 minutes.", "Junte cominho e tomate e cozinhe em fogo baixo por 12 minutos."],
      ["소스에 홈을 내 달걀을 깨 넣고 뚜껑을 덮어 원하는 익힘까지 익혀요.", "Make wells in the sauce, crack in the eggs and cover until set to your liking.", "ソースにくぼみを作って卵を割り入れ、ふたをして好みの硬さまで煮ます。", "Mulden formen, Eier hineinschlagen und zugedeckt nach Wunsch stocken lassen.", "Haz huecos, casca los huevos y tapa hasta que cuajen a tu gusto.", "Creusez des puits, cassez-y les œufs et couvrez jusqu’à la cuisson souhaitée.", "Faça covas no molho, quebre os ovos nelas e tampe até atingirem o ponto desejado."]
    ],
    related: ["tomato-egg", "chana", "tortilla"]
  },
  {
    id: "tortilla", country: "ES", time: 40, serves: 3,
    name: ["스페인식 감자 오믈렛", "Spanish potato tortilla", "スペイン風オムレツ", "Spanische Kartoffeltortilla", "Tortilla de patatas", "Tortilla de pommes de terre", "Tortilha de batata"],
    intro: ["얇게 썬 감자와 양파를 달걀로 도톰하게 감싸요.", "Thin potato slices and sweet onions make a thick, sliceable omelette.", "薄切りのじゃがいもと玉ねぎを卵で厚く焼きます。", "Kartoffelscheiben und Zwiebeln machen dieses Omelett schön saftig.", "La patata tierna y la cebolla dan cuerpo a esta tortilla.", "De fines pommes de terre et des oignons doux garnissent cette omelette épaisse.", "Batatas finas e cebola macia dão corpo a esta tortilha."],
    company: ["소풍에 함께 가는 사람과", "With your picnic crew", "ピクニックの仲間と", "Für ein Picknick mit Freunden", "Para compartir de pícnic", "Pour un pique-nique entre amis", "Para partilhar num piquenique"],
    ingredients: [
      ["Potatoes",500,"g",0.9],
      ["Eggs",5,"each",2],
      ["Onion",1,"each",0.3],
      ["Olive oil",4,"tbsp",0.9]
    ],
    steps: [
      ["팬에 오일을 두르고 얇게 썬 감자와 양파를 약불에 18분 익혀요.", "Soften thinly sliced potatoes and onion in oil over low heat for 18 minutes.", "薄切りのじゃがいもと玉ねぎを油で弱火で18分煮ます。", "Kartoffel- und Zwiebelscheiben bei kleiner Hitze 18 Minuten im Öl garen.", "Cocina las patatas y la cebolla laminadas en aceite a fuego bajo 18 minutos.", "Faites cuire les rondelles de pomme de terre et l’oignon émincé dans l’huile 18 minutes à feu doux.", "Cozinhe as batatas e a cebola em fatias finas no azeite por 18 minutos em fogo baixo."],
      ["기름을 빼고 소금 간한 달걀물에 섞어 팬에 다시 부어요.", "Drain, fold into beaten salted eggs and return to the pan.", "油を切り、塩を加えた溶き卵と混ぜてフライパンに戻します。", "Abtropfen lassen, mit gesalzenen verquirlten Eiern mischen und zurück in die Pfanne geben.", "Escurre, mezcla con los huevos batidos con sal y devuelve a la sartén.", "Égouttez, mélangez aux œufs battus salés et remettez dans la poêle.", "Escorra, misture aos ovos batidos com sal e volte à frigideira."],
      ["약불로 바닥이 굳으면 접시를 이용해 뒤집고 반대쪽도 익혀요.", "Cook gently until the base sets. Invert onto a plate, slide back in and cook the other side.", "底が固まったら皿を使って返し、裏面も焼きます。", "Bei kleiner Hitze stocken lassen, mithilfe eines Tellers wenden und zu Ende garen.", "Cuaja a fuego bajo, da la vuelta con un plato y cocina el otro lado.", "Cuisez à feu doux, retournez à l’aide d’une assiette et faites cuire l’autre face.", "Cozinhe em fogo baixo, vire com a ajuda de um prato e cozinhe o outro lado."]
    ],
    related: ["rosti", "shakshuka", "quesadilla"]
  },
  {
    id: "french-toast", country: "FR", time: 15, serves: 2,
    name: ["프렌치토스트", "French toast", "フレンチトースト", "Arme Ritter", "Tostadas francesas", "Pain perdu", "Rabanadas na frigideira"],
    intro: ["달걀물에 적신 빵을 버터에 구워 겉은 노릇하고 속은 촉촉해요.", "Egg-soaked bread turns golden in butter while the middle stays soft.", "卵液を含ませたパンをバターでこんがり焼きます。", "In Eiermilch getränktes Brot wird in Butter goldbraun.", "El pan empapado en huevo se dora en mantequilla y queda tierno por dentro.", "Le pain imbibé de lait et d’œuf dore au beurre et reste moelleux à cœur.", "O pão embebido em leite e ovo doura na manteiga e fica macio por dentro."],
    company: ["달콤한 아침을 둘이서", "Breakfast for two", "二人で楽しむ朝食に", "Zum Frühstück zu zweit", "Para desayunar en pareja", "Pour un petit-déjeuner à deux", "Para um pequeno-almoço a dois"],
    ingredients: [
      ["Bread",4,"slice",0.8],
      ["Eggs",2,"each",0.8],
      ["Milk",100,"ml",0.15],
      ["Butter",15,"g",0.18],
      ["Honey",1,"tbsp",0.22]
    ],
    steps: [
      ["달걀과 우유를 넓은 그릇에 풀어요.", "Whisk the eggs and milk in a shallow bowl.", "浅い器に卵と牛乳を混ぜます。", "Eier und Milch in einer flachen Schale verquirlen.", "Bate los huevos y la leche en una fuente baja.", "Battez les œufs et le lait dans un plat creux.", "Bata os ovos com o leite num prato fundo."],
      ["빵의 양면을 적셔 버터를 녹인 팬에 올려요.", "Dip both sides of the bread and place in a buttered pan.", "パンの両面を浸し、バターを溶かしたフライパンに入れます。", "Brot beidseitig eintauchen und in die gebutterte Pfanne legen.", "Empapa el pan por ambos lados y ponlo en una sartén con mantequilla.", "Trempez les deux faces du pain puis posez-le dans une poêle beurrée.", "Molhe os dois lados do pão e coloque numa frigideira com manteiga."],
      ["중약불로 양면이 노릇하고 속까지 익도록 구워 꿀을 뿌려요.", "Cook over medium-low heat until golden and set through, then drizzle with honey.", "弱めの中火で中まで焼き、はちみつをかけます。", "Bei mäßiger Hitze goldbraun durchgaren und mit Honig beträufeln.", "Dora a fuego medio-bajo hasta que el centro esté hecho y añade miel.", "Faites dorer à feu moyen-doux jusqu’à cuisson à cœur et nappez de miel.", "Doure em fogo médio-baixo até cozinhar por dentro e regue com mel."]
    ],
    related: ["crepes", "bruschetta", "tortilla"]
  },
  {
    id: "rosti", country: "CH", time: 30, serves: 2,
    name: ["감자 뢰스티", "Potato rösti", "じゃがいものロスティ", "Kartoffelrösti", "Rösti de patata", "Rösti de pommes de terre", "Rösti de batata"],
    intro: ["채 친 감자를 팬에서 한 장으로 눌러 바삭하게 구워요.", "Shredded potato crisps into one golden cake in the pan.", "細切りのじゃがいもを丸くまとめて香ばしく焼きます。", "Geraspelte Kartoffeln braten als goldgelber Fladen in der Pfanne.", "La patata rallada forma una torta dorada y crujiente.", "Les pommes de terre râpées forment une galette dorée et croustillante.", "A batata ralada forma um disco dourado e crocante."],
    company: ["브런치를 좋아하는 친구와", "With a brunch-loving friend", "ブランチ好きの友達と", "Mit einem Brunch-Fan", "Con quien disfrute del brunch", "Avec un amateur de brunch", "Com quem gosta de brunch"],
    ingredients: [
      ["Potatoes",500,"g",0.9],
      ["Butter",25,"g",0.3],
      ["Cooking oil",1,"tbsp",0.1]
    ],
    steps: [
      ["감자를 굵게 갈아 면포에 싸서 물기를 꼭 짜고 소금 간해요.", "Coarsely grate the potatoes, squeeze dry in a towel and salt lightly.", "じゃがいもを粗くおろし、布で水分を絞って塩を加えます。", "Kartoffeln grob reiben, in einem Tuch ausdrücken und leicht salzen.", "Ralla las patatas, exprímelas en un paño y añade sal.", "Râpez grossièrement les pommes de terre, essorez-les dans un linge et salez.", "Rale as batatas, esprema num pano e tempere com sal."],
      ["팬에 오일과 버터 반을 데워 감자를 얇은 원으로 눌러요.", "Heat oil and half the butter, then press the potatoes into a thin round.", "油とバター半量を温め、じゃがいもを薄い円形に押し広げます。", "Öl und die Hälfte der Butter erhitzen, Kartoffeln als flachen Kreis andrücken.", "Calienta el aceite y la mitad de la mantequilla. Aplasta la patata en un disco fino.", "Chauffez l’huile et la moitié du beurre, puis tassez les pommes de terre en disque fin.", "Aqueça o óleo e metade da manteiga e pressione a batata até formar um disco fino."],
      ["중약불에서 10분 구워 접시로 뒤집고 남은 버터에 8~10분 더 익혀요.", "Cook 10 minutes over medium-low heat, flip with a plate and cook 8–10 minutes in the remaining butter.", "弱めの中火で10分焼き、皿で返して残りのバターでさらに8〜10分焼きます。", "10 Minuten bei mäßiger Hitze braten, mit einem Teller wenden und in der restlichen Butter 8–10 Minuten fertig garen.", "Dora 10 minutos a fuego medio-bajo, gira con un plato y cocina otros 8–10 minutos con la mantequilla restante.", "Cuisez 10 minutes à feu moyen-doux. Retournez avec une assiette et cuisez encore 8 à 10 minutes dans le reste de beurre.", "Cozinhe 10 minutos em fogo médio-baixo, vire com um prato e cozinhe mais 8 a 10 minutos na manteiga restante."]
    ],
    related: ["tortilla", "tonkatsu", "quesadilla"]
  },
  {
    id: "panzanella", country: "IT", time: 20, serves: 2,
    name: ["판차넬라", "Panzanella", "パンツァネッラ", "Panzanella", "Panzanella", "Panzanella", "Panzanella"],
    intro: ["빵이 토마토즙을 머금는 이탈리아식 샐러드예요.", "Toasted bread soaks up the tomato juices in this Italian salad.", "パンにトマトの果汁を含ませたイタリアのサラダです。", "Geröstetes Brot saugt in diesem italienischen Salat den Tomatensaft auf.", "El pan tostado absorbe el jugo del tomate en esta ensalada italiana.", "Dans cette salade italienne, le pain grillé s’imprègne du jus des tomates.", "Nesta salada italiana, o pão torrado absorve o sumo do tomate."],
    company: ["가벼운 점심을 둘이서", "A light lunch for two", "二人の軽い昼食に", "Zum leichten Mittagessen zu zweit", "Para un almuerzo ligero en pareja", "Pour un déjeuner léger à deux", "Para um almoço leve a dois"],
    ingredients: [
      ["Bread",3,"slice",0.6],
      ["Tomatoes",3,"each",1.35],
      ["Onion",0.5,"each",0.15],
      ["Basil",8,"leaf",0.5],
      ["Olive oil",2,"tbsp",0.45],
      ["Vinegar",1,"tbsp",0.1]
    ],
    steps: [
      ["빵을 깍둑썰기해 마른 팬에 바삭하게 구워요.", "Cube the bread and toast it in a dry pan.", "パンを角切りにして乾いたフライパンで焼きます。", "Brot würfeln und in einer trockenen Pfanne rösten.", "Corta el pan en dados y tuéstalo en una sartén seca.", "Coupez le pain en dés et grillez-le à sec.", "Corte o pão em cubos e torre numa frigideira seca."],
      ["토마토는 큼직하게, 양파는 얇게 썰어 소금과 섞어요.", "Chop the tomatoes, thinly slice the onion and toss with salt.", "トマトは大きめに、玉ねぎは薄く切り、塩を混ぜます。", "Tomaten würfeln, Zwiebel dünn schneiden und leicht salzen.", "Trocea los tomates, corta la cebolla fina y mezcla con sal.", "Coupez les tomates, émincez l’oignon et salez.", "Corte os tomates, fatie a cebola finamente e tempere com sal."],
      ["빵, 오일, 식초, 바질을 넣어 버무린 뒤 10분 두어요.", "Toss with bread, oil, vinegar and basil. Rest for 10 minutes.", "パン、油、酢、バジルを和えて10分置きます。", "Mit Brot, Öl, Essig und Basilikum mischen und 10 Minuten ziehen lassen.", "Mezcla con el pan, el aceite, el vinagre y la albahaca. Deja reposar 10 minutos.", "Mélangez avec le pain, l’huile, le vinaigre et le basilic. Laissez reposer 10 minutes.", "Misture o pão, o azeite, o vinagre e o manjericão. Deixe repousar 10 minutos."]
    ],
    related: ["bruschetta", "pesto", "gambas"]
  },
  {
    id: "bruschetta", country: "IT", time: 15, serves: 2,
    name: ["토마토 브루스케타", "Tomato bruschetta", "トマトのブルスケッタ", "Tomatenbruschetta", "Bruschetta de tomate", "Bruschetta à la tomate", "Bruschetta de tomate"],
    intro: ["마늘을 문지른 토스트 위에 토마토와 바질을 얹어요.", "Garlic-rubbed toast carries a fresh tomato and basil topping.", "にんにくをこすったトーストにトマトとバジルをのせます。", "Geröstetes Knoblauchbrot trägt frische Tomaten und Basilikum.", "El pan tostado con ajo se cubre de tomate fresco y albahaca.", "La tomate fraîche et le basilic garnissent du pain grillé frotté à l’ail.", "Pão torrado esfregado com alho recebe tomate fresco e manjericão."],
    company: ["식사 전 친구들과", "An appetizer with friends", "友達との前菜に", "Als Vorspeise mit Freunden", "Para picar con amigos", "À l’apéritif entre amis", "Para petiscar com amigos"],
    ingredients: [
      ["Bread",4,"slice",0.8],
      ["Tomatoes",2,"each",0.9],
      ["Garlic",1,"clove",0.08],
      ["Olive oil",2,"tbsp",0.45],
      ["Basil",6,"leaf",0.4]
    ],
    steps: [
      ["토마토를 잘게 썰어 바질, 오일, 소금과 버무려요.", "Dice the tomatoes and mix with basil, oil and salt.", "トマトを刻み、バジル、オイル、塩と混ぜます。", "Tomaten würfeln, mit Basilikum, Öl und Salz mischen.", "Pica el tomate y mezcla con albahaca, aceite y sal.", "Coupez les tomates en dés et mélangez au basilic, à l’huile et au sel.", "Pique o tomate e misture com manjericão, azeite e sal."],
      ["빵을 양면이 바삭해질 때까지 구워요.", "Toast the bread on both sides until crisp.", "パンの両面をカリッと焼きます。", "Brot beidseitig knusprig rösten.", "Tuesta el pan por ambos lados.", "Grillez le pain des deux côtés.", "Torre o pão dos dois lados."],
      ["따뜻한 빵에 자른 마늘을 문지르고 토마토를 올려 바로 먹어요.", "Rub warm toast with cut garlic, spoon on the tomatoes and serve.", "温かいパンににんにくの切り口をこすり、トマトをのせます。", "Warmes Brot mit angeschnittenem Knoblauch einreiben, mit Tomaten belegen und servieren.", "Frota el pan con ajo cortado, reparte el tomate y sirve.", "Frottez le pain chaud avec l’ail coupé, garnissez de tomates et servez.", "Esfregue o alho cortado no pão quente, cubra com tomate e sirva."]
    ],
    related: ["panzanella", "french-toast", "pomodoro"]
  },
  {
    id: "pesto", country: "IT", time: 20, serves: 2,
    name: ["바질 페스토 펜네", "Pesto penne", "バジルペーストのペンネ", "Penne mit Basilikumpesto", "Penne al pesto", "Penne au pesto", "Penne ao pesto"],
    intro: ["펜네의 홈에 바질 페스토가 가득 묻어나는 간단한 파스타예요.", "The ridges of penne hold on to the bright basil sauce.", "ペンネの溝に香り豊かなバジルソースがよく絡みます。", "In den Rillen der Penne bleibt das duftende Basilikumpesto haften.", "Las estrías de los penne atrapan la salsa de albahaca.", "Les rainures des penne retiennent le pesto parfumé au basilic.", "As ranhuras do penne seguram o pesto de manjericão."],
    company: ["퇴근 후 둘만의 저녁", "Dinner for two after work", "仕事帰りの二人ごはん", "Für zwei nach Feierabend", "Para cenar en pareja después del trabajo", "Pour deux après le travail", "Para dois depois do trabalho"],
    ingredients: [
      ["Penne",200,"g",0.6],
      ["Basil pesto",65,"g",1.5],
      ["Parmesan",15,"g",0.39]
    ],
    steps: [
      ["펜네를 끓는 소금물에 봉지 안내대로 삶아요.", "Cook the penne in salted water as directed.", "ペンネを表示どおりに塩ゆでします。", "Penne nach Packungsangabe in Salzwasser kochen.", "Cuece los penne en agua con sal según el envase.", "Cuisez les penne dans l’eau salée selon le paquet.", "Cozinhe o penne em água salgada conforme a embalagem."],
      ["면수를 조금 남기고 면을 건져 따뜻한 그릇에 담아요.", "Reserve some cooking water, drain and transfer to a warm bowl.", "ゆで汁を少し取り、麺を温めた器に移します。", "Etwas Kochwasser aufheben, Nudeln abgießen und in eine warme Schüssel geben.", "Reserva agua de cocción, escurre y pasa la pasta a un cuenco caliente.", "Réservez de l’eau de cuisson, égouttez et versez dans un saladier chaud.", "Reserve água da cozedura, escorra e passe a massa para uma tigela quente."],
      ["불에서 내린 상태로 페스토와 면수를 섞어 버무리고 치즈를 갈아 올려요.", "Off the heat, toss with pesto and a splash of cooking water. Finish with grated cheese.", "火にかけずペーストとゆで汁を絡め、チーズをおろします。", "Abseits der Hitze mit Pesto und Kochwasser mischen. Käse darüberreiben.", "Fuera del fuego, mezcla con pesto y agua de cocción. Añade queso rallado.", "Hors du feu, mélangez avec le pesto et un peu d’eau de cuisson. Ajoutez le fromage râpé.", "Fora do fogo, misture com pesto e um pouco da água. Finalize com queijo ralado."]
    ],
    related: ["pomodoro", "risotto", "panzanella"]
  },
  {
    id: "gambas", country: "ES", time: 15, serves: 2,
    name: ["감바스 알 아히요", "Garlic shrimp", "えびのアヒージョ", "Garnelen in Knoblauchöl", "Gambas al ajillo", "Crevettes à l’ail", "Camarões ao alho"],
    intro: ["마늘과 고추로 향을 낸 올리브유에 새우를 익히는 타파스예요.", "Shrimp sizzle in garlic and chili oil in this Spanish tapa.", "にんにくと唐辛子のオイルでえびを煮るタパスです。", "Für diese Tapas garen Garnelen in Knoblauch-Chili-Öl.", "En esta tapa las gambas chisporrotean en aceite con ajo y guindilla.", "Les crevettes de cette tapa cuisent dans une huile à l’ail et au piment.", "Nesta tapa, os camarões cozinham em azeite com alho e pimenta."],
    company: ["작은 접시를 나눠 먹는 친구와", "With a tapas-loving friend", "小皿料理を分け合う友達と", "Für einen Tapasabend zu zweit", "Para tapear con amigos", "Pour des tapas entre amis", "Para petiscar entre amigos"],
    ingredients: [
      ["Shrimp",250,"g",3.9],
      ["Garlic",4,"clove",0.3],
      ["Olive oil",3,"tbsp",0.68],
      ["Chili flakes",0.5,"tsp",0.05],
      ["Parsley",5,"g",0.2]
    ],
    steps: [
      ["껍질을 벗긴 새우의 물기를 닦고 마늘은 얇게 썰어요.", "Pat the peeled shrimp dry and slice the garlic.", "むきえびの水分を拭き、にんにくは薄切りにします。", "Geschälte Garnelen trocken tupfen und Knoblauch in Scheiben schneiden.", "Seca las gambas peladas y lamina el ajo.", "Séchez les crevettes décortiquées et émincez l’ail.", "Seque os camarões descascados e fatie o alho."],
      ["팬에 오일, 마늘, 고춧가루를 넣고 약불에서 향을 내요.", "Warm oil, garlic and chili flakes over low heat until fragrant.", "オイル、にんにく、唐辛子を弱火で温めます。", "Öl, Knoblauch und Chiliflocken bei kleiner Hitze erwärmen.", "Calienta el aceite con el ajo y la guindilla a fuego bajo.", "Chauffez doucement l’huile, l’ail et les flocons de piment.", "Aqueça o azeite, o alho e a pimenta em fogo baixo."],
      ["새우를 넣고 뒤집어가며 속까지 불투명하게 익힌 뒤 파슬리를 뿌려요.", "Add the shrimp and turn until opaque throughout. Scatter parsley on top.", "えびを返しながら中まで火を通し、パセリを散らします。", "Garnelen unter Wenden garen, bis sie innen und außen undurchsichtig sind. Mit Petersilie bestreuen.", "Añade las gambas y dales la vuelta hasta que estén opacas por dentro. Termina con perejil.", "Ajoutez les crevettes et retournez-les jusqu’à ce qu’elles soient opaques à cœur. Parsemez de persil.", "Junte os camarões e vire até ficarem opacos por dentro. Finalize com salsa."]
    ],
    related: ["bruschetta", "udon", "pesto"]
  },
  {
    id: "yakisoba", country: "JP", time: 20, serves: 2,
    name: ["야키소바", "Vegetable yakisoba", "野菜焼きそば", "Gemüse-Yakisoba", "Yakisoba de verduras", "Yakisoba aux légumes", "Yakisoba de legumes"],
    intro: ["양배추와 당근을 볶은 팬에서 면에 달콤짭짤한 소스를 입혀요.", "Cabbage and carrots meet springy noodles in a sweet, savory sauce.", "キャベツとにんじんを炒め、麺に甘辛いソースを絡めます。", "Kohl, Möhren und Nudeln braten in einer süßwürzigen Sauce.", "La col y la zanahoria se saltean con fideos y salsa agridulce.", "Le chou et la carotte sautent avec les nouilles dans une sauce douce et salée.", "Repolho e cenoura são salteados com massa e um molho agridoce."],
    company: ["친구와 먹는 빠른 점심", "A quick lunch with a friend", "友達との手軽なお昼に", "Zum schnellen Mittag mit Freunden", "Para un almuerzo rápido con amigos", "Pour un déjeuner rapide entre amis", "Para um almoço rápido com amigos"],
    ingredients: [
      ["Yakisoba noodles",300,"g",1.5],
      ["Cabbage",150,"g",0.35],
      ["Carrot",1,"each",0.25],
      ["Yakisoba sauce",3,"tbsp",0.55],
      ["Cooking oil",1,"tbsp",0.1]
    ],
    steps: [
      ["당근을 가늘게 썰고 양배추는 한입 크기로 잘라요.", "Cut the carrot into strips and the cabbage into bite-size pieces.", "にんじんを細切り、キャベツをひと口大に切ります。", "Möhre in Streifen und Kohl in mundgerechte Stücke schneiden.", "Corta la zanahoria en tiras y la col en trozos.", "Taillez la carotte en bâtonnets et le chou en morceaux.", "Corte a cenoura em tiras e o repolho em pedaços."],
      ["기름을 두른 팬에서 채소를 볶고 익힌 면과 물 한 숟갈을 넣어 풀어요.", "Stir-fry the vegetables in oil. Add precooked noodles and a spoonful of water to loosen them.", "油で野菜を炒め、蒸し麺と水少々を加えてほぐします。", "Gemüse im Öl braten. Vorgegarte Nudeln und etwas Wasser zugeben und auflockern.", "Saltea las verduras en aceite. Añade los fideos precocidos y un poco de agua para separarlos.", "Faites sauter les légumes dans l’huile. Ajoutez les nouilles précuites et un peu d’eau pour les séparer.", "Salteie os legumes no óleo. Junte a massa pré-cozida e um pouco de água para soltar."],
      ["소스를 넣고 센 불로 골고루 버무려 뜨거울 때 먹어요.", "Add the sauce and toss over high heat. Serve hot.", "ソースを加えて強火で炒め合わせ、熱いうちにどうぞ。", "Sauce zugeben, bei starker Hitze schwenken und heiß servieren.", "Añade la salsa, mezcla a fuego alto y sirve caliente.", "Ajoutez la sauce, mélangez à feu vif et servez bien chaud.", "Junte o molho, mexa em fogo alto e sirva quente."]
    ],
    related: ["udon", "egg-rice", "tonkatsu"]
  },
  {
    id: "tteokbokki", country: "KR", time: 25, serves: 2,
    name: ["떡볶이", "Tteokbokki", "トッポッキ", "Tteokbokki", "Tteokbokki", "Tteokbokki", "Tteokbokki"],
    intro: ["쫄깃한 쌀떡을 달콤하고 매콤한 고추장 소스에 졸여요.", "Chewy rice cakes simmer in a sweet, spicy gochujang sauce.", "もちもちのトックを甘辛いコチュジャンだれで煮ます。", "Reiskuchen köcheln in einer süßscharfen Gochujangsauce.", "Los pastelitos de arroz se cuecen en salsa dulce y picante de gochujang.", "Les bâtonnets de riz mijotent dans une sauce sucrée et pimentée au gochujang.", "Os bolinhos de arroz cozinham num molho doce e picante de gochujang."],
    company: ["매운 간식을 좋아하는 친구와", "With a spicy-snack fan", "辛いおやつ好きの友達と", "Mit Fans scharfer Snacks", "Con quien disfrute del picante", "Avec un amateur de plats pimentés", "Com quem adora petiscos picantes"],
    ingredients: [
      ["Rice cakes",300,"g",1.8],
      ["Vegetable stock",400,"ml",0.26],
      ["Gochujang",2,"tbsp",0.5],
      ["Sugar",1,"tbsp",0.05],
      ["Soy sauce",1,"tsp",0.05],
      ["Scallion",1,"each",0.18]
    ],
    steps: [
      ["떡은 헹구고, 굳은 떡은 미지근한 물에 담가 부드럽게 해요.", "Rinse the rice cakes. Soak firm ones in lukewarm water to soften.", "トックを洗い、硬ければぬるま湯に浸します。", "Reiskuchen abspülen, harte Stücke in lauwarmem Wasser einweichen.", "Enjuaga los pastelitos de arroz y remójalos en agua tibia si están duros.", "Rincez les bâtonnets de riz et faites-les tremper dans l’eau tiède s’ils sont durs.", "Lave os bolinhos de arroz e deixe os mais firmes de molho em água morna."],
      ["육수에 고추장, 설탕, 간장을 풀어 끓여요.", "Dissolve gochujang, sugar and soy sauce in the broth and bring to a simmer.", "だしにコチュジャン、砂糖、しょうゆを溶かし煮立てます。", "Gochujang, Zucker und Sojasauce in der Brühe verrühren und aufkochen.", "Disuelve el gochujang, el azúcar y la soja en el caldo y lleva a hervor suave.", "Délayez le gochujang, le sucre et la sauce soja dans le bouillon, puis faites frémir.", "Dissolva o gochujang, o açúcar e o molho de soja no caldo e leve ao fogo."],
      ["떡을 넣고 저어가며 8~12분 졸인 뒤 썬 대파를 넣어요.", "Add the cakes and simmer, stirring, for 8–12 minutes until tender. Finish with sliced scallion.", "トックを加え8〜12分混ぜながら柔らかく煮て、ねぎを散らします。", "Reiskuchen unter Rühren 8–12 Minuten weich köcheln und mit Frühlingszwiebel bestreuen.", "Añade los pastelitos y remueve 8–12 minutos hasta que estén tiernos. Termina con cebolleta.", "Ajoutez les bâtonnets et laissez cuire 8 à 12 minutes en remuant. Parsemez d’oignon nouveau.", "Junte os bolinhos e mexa por 8 a 12 minutos até amaciarem. Finalize com cebolinha."]
    ],
    related: ["kimchi-rice", "yakisoba", "quesadilla"]
  },
  {
    id: "crepes", country: "FR", time: 30, serves: 2,
    name: ["레몬 슈거 크레프", "Lemon sugar crêpes", "レモンシュガークレープ", "Zitronen-Zucker-Crêpes", "Crepes de limón y azúcar", "Crêpes au citron et au sucre", "Crepes de limão e açúcar"],
    intro: ["얇은 크레프에 레몬즙과 설탕을 뿌려 따뜻할 때 접어 먹어요.", "Fold warm, thin crêpes around a sprinkle of sugar and fresh lemon juice.", "薄いクレープに砂糖とレモン汁をかけ、温かいうちに折ります。", "Warme, dünne Crêpes werden mit Zitronensaft und Zucker gefaltet.", "Dobla las crepes calientes con azúcar y unas gotas de limón.", "Pliez les crêpes encore chaudes avec un peu de sucre et de jus de citron.", "Dobre os crepes quentes com açúcar e umas gotas de limão."],
    company: ["오후 간식을 나눌 사람과", "With an afternoon snack buddy", "午後のおやつを一緒に", "Für eine süße Pause zu zweit", "Para compartir la merienda", "Pour un goûter à deux", "Para um lanche a dois"],
    ingredients: [
      ["Flour",100,"g",0.2],
      ["Milk",220,"ml",0.33],
      ["Eggs",1,"each",0.4],
      ["Butter",15,"g",0.18],
      ["Lemon juice",1,"tbsp",0.12],
      ["Sugar",2,"tsp",0.04]
    ],
    steps: [
      ["밀가루, 달걀, 우유를 매끈하게 섞어 10분 두어요.", "Whisk flour, egg and milk until smooth. Rest for 10 minutes.", "小麦粉、卵、牛乳をなめらかに混ぜ、10分休ませます。", "Mehl, Ei und Milch glatt rühren und 10 Minuten ruhen lassen.", "Bate la harina, el huevo y la leche y deja reposar 10 minutos.", "Fouettez farine, œuf et lait jusqu’à obtenir une pâte lisse. Laissez reposer 10 minutes.", "Bata a farinha, o ovo e o leite até ficar liso. Deixe repousar por 10 minutos."],
      ["버터를 바른 팬에 반죽을 조금 붓고 기울여 얇게 펴요.", "Butter a pan, pour in a little batter and tilt to spread it thinly.", "バターを塗ったフライパンに生地を少し入れ、傾けて薄く広げます。", "Pfanne buttern, wenig Teig hineingeben und dünn ausschwenken.", "Engrasa la sartén con mantequilla, vierte poca masa e inclina para extenderla.", "Beurrez la poêle, versez un peu de pâte et inclinez pour former une couche fine.", "Unte a frigideira com manteiga, despeje um pouco de massa e incline para espalhar."],
      ["가장자리가 들리면 뒤집어 익혀요. 남은 반죽도 구워 레몬즙과 설탕을 올려요.", "Flip when the edges lift and cook the other side. Repeat, then add lemon juice and sugar.", "縁が浮いたら返して裏も焼きます。残りも焼き、レモン汁と砂糖をかけます。", "Sobald sich der Rand löst, wenden und fertig backen. Wiederholen, mit Zitronensaft und Zucker servieren.", "Cuando se despeguen los bordes, gira y termina de cocinar. Repite y añade limón y azúcar.", "Retournez quand les bords se décollent et cuisez l’autre face. Recommencez, puis ajoutez citron et sucre.", "Quando as bordas soltarem, vire e cozinhe o outro lado. Repita e sirva com limão e açúcar."]
    ],
    related: ["french-toast", "rosti", "bruschetta"]
  },
  {
    id: "caldo-verde", country: "PT", time: 35, serves: 3,
    name: ["칼두 베르드", "Caldo verde", "カルド・ヴェルデ", "Caldo verde", "Caldo verde", "Caldo verde", "Caldo verde"],
    intro: ["부드러운 감자 국물에 채 썬 잎채소와 포르투갈식 소시지를 넣어요.", "Thin ribbons of greens and Portuguese sausage finish a creamy potato broth.", "なめらかなじゃがいものスープに細切りの青菜とソーセージを加えます。", "Feine Kohlstreifen und portugiesische Wurst ergänzen die sämige Kartoffelsuppe.", "Las tiras de col y el chorizo portugués completan un caldo cremoso de patata.", "Des lanières de chou et du chouriço garnissent un velouté de pommes de terre.", "A couve em tiras finas e o chouriço completam um caldo aveludado de batata."],
    company: ["가족과 따뜻한 저녁에", "For a cozy family dinner", "家族と温かい夕食に", "Für einen gemütlichen Familienabend", "Para una cena en familia", "Pour un dîner en famille", "Para um jantar em família"],
    ingredients: [
      ["Potatoes",450,"g",0.81],
      ["Kale",120,"g",0.9],
      ["Chourico",90,"g",1.25],
      ["Onion",1,"each",0.3],
      ["Olive oil",1,"tbsp",0.22],
      ["Water",850,"ml",0]
    ],
    steps: [
      ["냄비에 오일을 두르고 다진 양파를 볶아요. 깍둑썰기한 감자와 물을 넣어요.", "Soften chopped onion in oil, then add diced potatoes and water.", "油で玉ねぎを炒め、角切りのじゃがいもと水を加えます。", "Gehackte Zwiebel in Öl dünsten, Kartoffelwürfel und Wasser dazugeben.", "Sofríe la cebolla picada en aceite y añade las patatas en dados y el agua.", "Faites revenir l’oignon haché dans l’huile, ajoutez les dés de pomme de terre et l’eau.", "Refogue a cebola picada no azeite, junte as batatas em cubos e a água."],
      ["감자가 부드러워질 때까지 약 18분 끓인 뒤 으깨서 국물에 섞어요.", "Simmer for about 18 minutes until soft, then mash the potatoes into the broth.", "約18分煮て、柔らかくなったじゃがいもをつぶしてスープに混ぜます。", "Etwa 18 Minuten weich kochen, dann die Kartoffeln in der Brühe zerdrücken.", "Cuece unos 18 minutos hasta que las patatas estén tiernas y tritúralas en el caldo.", "Laissez mijoter environ 18 minutes puis écrasez les pommes de terre dans le bouillon.", "Cozinhe cerca de 18 minutos até a batata amaciar e triture no caldo."],
      ["케일은 가늘게, 익힌 소시지는 얇게 썰어 넣고 5~8분 더 끓여요.", "Add finely shredded kale and sliced cooked sausage. Simmer for 5–8 minutes.", "細切りのケールと薄切りの加熱済みソーセージを加え、5〜8分煮ます。", "Feine Kohlstreifen und gegarte Wurstscheiben zugeben, weitere 5–8 Minuten köcheln.", "Añade la col en tiras finas y el chorizo cocido en rodajas. Cuece 5–8 minutos más.", "Ajoutez le chou finement émincé et le chouriço cuit en rondelles. Laissez mijoter 5 à 8 minutes.", "Junte a couve em tiras finas e o chouriço cozido em rodelas. Deixe ferver mais 5 a 8 minutos."]
    ],
    related: ["dal", "udon", "rosti"]
  }
];
