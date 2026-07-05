// ------------------------------------------------------------------
// Данные извлечены из "Женские ароматы (Стартовое).docx" и
// "Мужские_ароматы_+_унисекс_Стартовое.docx"
// ------------------------------------------------------------------

const perfumes = [
  {
    id: 1,
    name: "Zarkoperfume Pink Molecule 090.09",
    image: "zarkoperfume-pink-molecule.png",
    transcription: "[зАркопэрфАм пинк мОлекюл]",
    translation: "розовая молекула",
    opening: "Аромат праздника!",
    adjectives: "Праздничный, газированный, освежающий, комплиментарный",
    taste: "Игристое шампанское, взбитые сливки и спелые абрикосы",
    effect: "С таким жизнерадостным ароматом комплименты сами притягиваются.",
    note: null,
  },
  {
    id: 2,
    name: "Byredo Bal d'Afrique",
    image: "byredo-bal-dafrique.png",
    transcription: "[байрЭдо бал дафрИк]",
    translation: "африканский бал",
    opening: "Самый узнаваемый аромат в коллекции Байредо!",
    adjectives: "Элегантный, классический, страстный, колоритный",
    taste: "Свежие цитрусы, терпкая черная смородина и женственный букет восточных белых цветов",
    effect: "Этот аромат создан, чтобы собирать сотни восторженных взглядов и комплиментов. Идеально подчеркнет женственность и классику в образе.",
    note: null,
  },
  {
    id: 3,
    name: "Byredo Mojave Ghost",
    image: "byredo-mojave-ghost.png",
    transcription: "[байрЭдо мохАви гОуст]",
    translation: "пустынный призрак",
    opening: "Аромат чистоты и ухоженности/ аромат отдыха в спа!",
    adjectives: "Нежный, мягкий, прозрачный, вуальный, эфемерный, таинственный",
    taste: "Экзотический фрукт саподилла, тонкая сладость медовой дыни (или груши в карамели)",
    effect: "Благодаря своему мягкому и чистому звучанию станет идеальным вариантом на каждый день, подчеркивая гармоничность в каждом образе.",
    note: "Саподилла, Амбретта",
  },
  {
    id: 4,
    name: "Jo Malone Blackberry & Bay",
    image: "jo-malone-blackberry-bay.png",
    transcription: "[джо малОн блЭкбэри эн бэй]",
    translation: "ежевика и лавр",
    opening: "Аромат ностальгии по детству!",
    adjectives: "Бодрящий, звонкий, ностальгический, природный, прохладный, зеленый, естественный",
    taste: "Душистый лавр, солнечный грейпфрут и сочные ягоды ежевики",
    effect: "Жизнерадостный аромат, вызывает улыбку и желание прогуляться по парку. Поможет быстрее проснуться с утра.",
    note: null,
  },
  {
    id: 5,
    name: "Jo Malone Wood Sage & Sea Salt",
    image: "jo-malone-wood-sage-sea-salt.png",
    transcription: "[вуд сэйдж энд си салт]",
    translation: "древесный шалфей и морская соль",
    opening: "Самый продаваемый аромат бренда/ аромат отпуска на море",
    adjectives: "Расслабляющий, теплый, уютный, атмосферный, морской, солоноватый",
    taste: "Крупные кристаллы морской соли, душистый шалфей и спелый грейпфрут",
    effect: "Аромат, который расслабит даже в самый динамичный рабочий день. Коллеги попросят наносить его почаще.",
    note: null,
  },
  {
    id: 6,
    name: "Jo Malone Wild Bluebell",
    image: "jo-malone-wild-bluebell.png",
    transcription: "[джо малОн вайл блЮбел]",
    translation: "дикий колокольчик",
    opening: "Аромат английской весны!",
    adjectives: "Прозрачный, влажный, прохладный, хрустальный, туманный, зеленый, чистый",
    taste: "Изящные цветы колокольчика, зеленые листья и нежный персик с тонким акцентом росы",
    effect: "Дает эффект естественной чистоты и мягкий освежающий шлейф.",
    note: null,
  },
  {
    id: 7,
    name: "Kajal Almaz",
    image: "kajal-almaz.png",
    transcription: "[каджАл алмАз]",
    translation: "алмаз",
    opening: "Аромат, посвященный бриллиантам!",
    adjectives: "Переливающийся, сливочный, праздничный, обволакивающий, нежный",
    taste: "Сочная малина, черная смородина и мадагаскарская ваниль",
    effect: "Самый популярный аромат этого года, за которым охотятся многие. Шлейф для дорогого образа.",
    note: null,
  },
  {
    id: 8,
    name: "Ex Nihilo Blue Talisman",
    image: "ex-nihilo-blue-talisman.png",
    transcription: "[экс нИло блю талИсман]",
    translation: "синий талисман",
    opening: "Аромат-талисман!/ Одна из последних новинок бренда!",
    adjectives: "Освежающий, минеральный, прохладный, терпкий, звонкий, стильный, современный",
    taste: "Зеленая груша с остринкой имбиря и современная молекула акигалавуд",
    effect: "Один из тех ароматов, где хватает половины «пшика», чтобы наслаждаться им весь день.",
    note: "Акигалавуд, Амброфикс",
  },
  {
    id: 9,
    name: "Richard White Chocola",
    image: "richard-white-chocola.png",
    transcription: "[рИчард уайт чОкола]",
    translation: "белый шоколад",
    opening: "Аромат с редкой нотой белого шоколада!",
    adjectives: "Мягкий, теплый, обволакивающий, десертный",
    taste: "Белый шоколад, сливочная ваниль и цветы персика",
    effect: "Аромат про истинное удовольствие от парфюмерии. Роскошный объемный шлейф, который хочется вдыхать постоянно.",
    note: null,
  },
  {
    id: 10,
    name: "HFC Devil's Intrigue",
    image: "hfc-devils-intrigue.png",
    transcription: "[эч эф си дЭвилс интрИг]",
    translation: "дьявольская интрига",
    opening: "Аромат с природным афродизиаком!",
    adjectives: "Притягательный, дурманящий, провокационный, соблазнительный, мягкий",
    taste: "Белый чай, цветы османтуса и бархатная ваниль",
    effect: "Аромат, который даже мужчины выбирают в подарок своим дамам. Аромат-афродизиак, заметно усиливающий интерес окружающих.",
    note: null,
  },
  {
    id: 11,
    name: "Tiziana Terenzi Cassiopea",
    image: "tiziana-terenzi-cassiopea.png",
    transcription: "[тициАна терЕнци кассиопЕя]",
    translation: "Кассиопея",
    opening: "Аромат первых свиданий!",
    adjectives: "Романтичный, флиртующий, таинственный, чарующий, космический",
    taste: "Спелая маракуя во взбитых сливках, горчинка листа черной смородины и звонкий лимон",
    effect: "Самый комплиментарный и женственный аромат, который подарит бесконечный поток комплиментов и кокетливое настроение.",
    note: null,
  },
  {
    id: 12,
    name: "Kilian Good Girl Gone Bad",
    image: "kilian-good-girl-gone-bad.png",
    transcription: "[кИлиан гуд гёрл ган бэд]",
    translation: "хорошая девочка становится плохой",
    opening: "Аромат нежности с теневой стороной/ Абсолютный хит бренда",
    adjectives: "Нежный, игривый, соблазнительный, воздушный, молочный",
    taste: "Природный афродизиак османтус, спелые персики и бергамот",
    effect: "Аромат, который узнают во всем мире и ценят за его уникальность.",
    note: null,
  },
  {
    id: 13,
    name: "Kilian Rolling in Love",
    image: "kilian-rolling-in-love.png",
    transcription: "[кИлиан рОлин ин лав]",
    translation: "укутанный в любовь",
    opening: "Аромат состояния влюбленности",
    adjectives: "Бархатный, воздушный, трепетный, чувственный, манящий, расслабляющий",
    taste: "Миндальное молочко, ваниль, малина",
    effect: "Аромат про мягкое очарование. Помогает расслабиться и вспомнить о себе даже после насыщенного дня.",
    note: "Амбретта, Лактоны",
  },
  {
    id: 14,
    name: "Orlov De Young Red",
    image: "orlov-de-young-red.png",
    transcription: "[орлОв дэ ян рэд]",
    translation: "молодой красный",
    opening: "Аромат красных бриллиантов!",
    adjectives: "Загадочный, глубокий, дорогой, переливистый, статусный",
    taste: "Розовый перец, красочная малина и ноты темной древесины",
    effect: "Дорогой глубокий шлейф и редкое сочетание нот — завершающий штрих в парадном образе.",
    note: null,
  },
  {
    id: 15,
    name: "Atelier Cologne Clementine California",
    image: "atelier-cologne-clementine-california.png",
    transcription: "[ательЕ колОнь клементИн калифОрниа]",
    translation: "калифорнийский клементин",
    opening: "Аромат летнего праздника/ судьбоносной встречи!",
    adjectives: "Звонкий, сочный, морской, искрящийся, живой, прохладный, зеленый, лучезарный, солнечный",
    taste: "Клементин, мандарин, листья базилика",
    effect: "Бодрит, освежает образ и мысли, помогает быстрее проснуться.",
    note: null,
  },
  {
    id: 16,
    name: "Tiziana Terenzi Kirke",
    image: "tiziana-terenzi-kirke.png",
    transcription: "[тициАна терЕнци кИрке]",
    translation: "Кирке",
    opening: "Самый известный и соблазнительный аромат в мире нишевой парфюмерии!",
    adjectives: "Яркий, сочный, колоритный, объемный, будоражащий, экзотичный",
    taste: "Маракуя, персик, груша, малина",
    effect: "Шлейф такого аромата гарантирует внимание окружающих и образ, будто Вы только что вернулись из отпуска.",
    note: null,
  },
  {
    id: 17,
    name: "Marc-Antoine Barrois Tilia",
    image: "marc-antoine-barrois-tilia.png",
    transcription: "[марк антуАн баруА тИлия]",
    translation: "Тилия",
    opening: "Аромат летнего тепла!",
    adjectives: "Богатый, душевный, глубокий, летний, беззаботный",
    taste: "Цветы липы, жасмин и древесные ноты",
    effect: "Уютный аромат, который запоминается своим душевным характером надолго. Притягивает искренние комплименты и улыбки.",
    note: null,
  },
  {
    id: 18,
    name: "Tom Ford Lost Cherry",
    image: "tom-ford-lost-cherry.png",
    transcription: "[том форд лост чЕри]",
    translation: "потерянная вишня",
    opening: "Вишня, о которой знают все!",
    adjectives: "Страстный, дерзкий, дразнящий, пьянящий, глубокий, томный",
    taste: "Красная вишня, терпкий ликер, горький миндаль",
    effect: "Вишня, за которой охотятся целенаправленно. Шлейф-магнит для взглядов и комплиментов, аромат с эффектом афродизиака.",
    note: null,
  },
  {
    id: 19,
    name: "Maison Francis Kurkdjian Baccarat 540",
    image: "mfk-baccarat-540.png",
    transcription: "[мэйзОн франсЫс куркджАн бакарА 540]",
    translation: "красный хрусталь 540",
    opening: "Аромат легенда!/ Аромат красного цвета!/ Аромат роскоши и богатства!",
    adjectives: "Дорогой, роскошный, пламенный, согревающий, карамельный, уютный",
    taste: "Дорогая пряность шафрана, сливочный жасмин и различные теплые смолы",
    effect: "Тот случай, когда главное украшение в образе — это парфюм.",
    note: "Шафран, Смолы",
  },
  {
    id: 20,
    name: "Ex Nihilo Fleur Narcotique",
    image: "ex-nihilo-fleur-narcotique.png",
    transcription: "[экс нихИло флёр наркотИк]",
    translation: "наркотический цветок",
    opening: "Самый узнаваемый аромат во всем мире!",
    adjectives: "Манящий, гипнотический, захватывающий, наркотический, дурманящий",
    taste: "Сочный личи и пушистый персик, восточные цветы жасмина и апельсина, бархатные пионы",
    effect: "Классика на современный лад — аромат, как стильное украшение образа.",
    note: null,
  },
  {
    id: 21,
    name: "Escentric Molecules Escentric 02",
    image: "escentric-02.png",
    transcription: "[эссЕнтрик мОлекюлс эссЕнтрик 02]",
    translation: "эксцентричная/ центральная 02",
    opening: "Аромат, который называют эликсиром любви!",
    adjectives: "Лаконичный, гармоничный, чистый, деликатный, привлекательный",
    taste: "Природный афродизиак амбра, бархатные цветы жасмина и ириса",
    effect: "Привлекает внимание своей расслабленностью и легкостью, притягивает комплименты.",
    note: "Амброксан, Изо Е Супер",
  },
  {
    id: 22,
    name: "Attar Collection Hayati",
    image: "attar-hayati.png",
    transcription: "[аттАр колЕкшн хаЯти]",
    translation: "жизнь",
    opening: "Аромат — заряд эмоций! / Самый низкокалорийный десерт!",
    adjectives: "Сладкий, вкусный, жизнерадостный, эмоциональный, сочный",
    taste: "Взбитые сливки, яркая малина, сливочное мороженое",
    effect: "Аромат, который вызывает улыбку на лице у всех, кто его услышит. Идеально сочетается с яркими образами.",
    note: null,
  },
  {
    id: 23,
    name: "Attar Collection Musk Kashmir",
    image: "attar-musk-kashmir.png",
    transcription: "[аттАр колЕкшн маск кашмИр]",
    translation: "мускус и кашемир",
    opening: "Аромат чистоты и ухоженности!",
    adjectives: "Аккуратный, чистый, пушистый, мягкий, уютный, фарфоровый",
    taste: "Белый мускус, белый перец, сандаловая древесина",
    effect: "Идеальный базовый аромат для тех, кто любит образ «с иголочки».",
    note: "Белый мускус, Кашемировое дерево",
  },
  {
    id: 24,
    name: "Chanel Chance Tender",
    image: "chanel-chance-tender.png",
    transcription: "[шанЭль шанс ё тендр]",
    translation: "шанс нежный",
    opening: "Чувство нежности, если бы оно было ароматом",
    adjectives: "Шелковый, мягкий, ласковый, чувственный, прохладный",
    taste: "Айва, солнечный грейпфрут и пудровый ирис",
    effect: "Аромат, который подчеркивает естественную нежность в женском образе, добавляет больше мягкости.",
    note: null,
  },
  {
    id: 25,
    name: "Creed Aventus",
    image: "creed-aventus.jpeg",
    transcription: "[крид авЕнтус]",
    translation: "Авентус",
    opening: "Классика вне времени!",
    adjectives: "Дерзкий, уверенный, харизматичный",
    taste: "Ананас, черная смородина, яблоко и древесные аккорды",
    effect: "Шлейф этого аромата будет притягивать внимание всех окружающих.",
    note: "Черная смородина, Береза",
  },
  {
    id: 26,
    name: "Creed Silver Mountain Water",
    image: "creed-silver-mountain-water.jpeg",
    transcription: "[крид сИльвер мАунтэйн воОте]",
    translation: "серебряная горная вода",
    opening: "Аромат, как восхождение в гору!",
    adjectives: "Элегантный, прозрачный, освежающий, летний, сочный",
    taste: "Расслабляющий зеленый чай с нотами бодрящего мандарина и черной смородины",
    effect: "Свежесть аромата идеально подойдет на весенне-летний сезон и подарит приятную прохладу в течение дня.",
    note: null,
  },
  {
    id: 27,
    name: "Escentric Molecules Black Edition",
    image: "escentric-black-edition.png",
    transcription: "[эссЭнтрик мОлекюлс блэк эдИшн]",
    translation: "черная версия",
    opening: "Самая редкая молекула!",
    adjectives: "Природный, влажный, свежий, уникальный, лаконичный",
    taste: "Сочный лайм, терпкий розовый перец и особая молекула ISO E SUPER",
    effect: "Аромат, который запоминается своим естественным и расслабляющим звучанием.",
    note: null,
  },
  {
    id: 28,
    name: "Ajmal Amber Wood",
    image: "ajmal-amber-wood.png",
    transcription: "[аджмАл Амбэр вуд]",
    translation: "амбра и древесина/ янтарный лес",
    opening: "Мужской аромат роскоши!",
    adjectives: "Дорогой, янтарный, глубокий, густой, многогранный",
    taste: "Душистая лаванда, хрустящее зеленое яблоко, теплые глубокие ноты древесины и специй",
    effect: "Аромат о дорогом мужском образе. Звучит роскошно и притягивает взгляды женщин.",
    note: null,
  },
  {
    id: 29,
    name: "Initio Side Effect",
    image: "initio-side-effect.png",
    transcription: "[инИсио сайд Эффект]",
    translation: "побочный эффект",
    opening: "Аромат, который сшибает с ног!",
    adjectives: "Роскошный, пьянящий, горячий, уютный, дразнящий",
    taste: "Ром, ваниль, вишневый табак и корица",
    effect: "Самый желанный побочный эффект любого аромата — это комплименты.",
    note: null,
  },
  {
    id: 30,
    name: "Initio Narcotic Delight",
    image: "initio-narcotic-delight.png",
    transcription: "[инИсио наркОтик дэлАйт]",
    translation: "наркотическое наслаждение",
    opening: "Аромат с эффектом экстази! / Последняя новинка бренда Инисио",
    adjectives: "Благородный, глубокий, наркотический, дурманящий, провокативный, дразнящий",
    taste: "Пьянящая вишня с бархатным коньяком и усиленная доза молекулы гедион",
    effect: "Новинка, которая идеально вписывается в осенне-зимний период. Греет снаружи и изнутри.",
    note: null,
  },
  {
    id: 31,
    name: "Essential Parfums Bois Imperial",
    image: "essential-bois-imperial.png",
    transcription: "[буА ампериАль]",
    translation: "эфирные духи императорский лес",
    opening: "Новый шедевр от создателя знаменитого Ганимед!",
    adjectives: "Стильный, запоминающийся, текстурный, современный, трендовый",
    taste: "Уникальная нота акигалавуд, свежая солоноватая древесина с насыщенным перцем и базилик",
    effect: "Подчеркнет стильный образ и позволит окружающим оценить Ваш парфюмерный вкус, идущий в ногу с трендами.",
    note: null,
  },
  {
    id: 32,
    name: "Nasomatto Black Afgano",
    image: "nasomatto-black-afgano.png",
    transcription: "[блэк афгАно]",
    translation: "черный афганец",
    opening: "Представитель глубокой ниши с провокационным компонентом!",
    adjectives: "Эксцентричный, экстравагантный, дерзкий, провокационный, смелый",
    taste: "Листья конопли, табак, уд, ладан, смолы",
    effect: "Сбивающий с ног шлейф и высокая стойкость, лучше начинать с половины пшика.",
    note: null,
  },
  {
    id: 33,
    name: "Marc-Antoine Barrois Ganymede",
    image: "marc-antoine-barrois-ganymede.png",
    transcription: "[марк антуАн баруА ганимИд]",
    translation: "Ганимед",
    opening: "Аромат вдохновленный тематикой космоса!",
    adjectives: "Космический, минеральный, озоновый, инопланетный, дорогой, роскошный",
    taste: "Шафран, замша, итальянский мандарин",
    effect: "Задал целое направление в мире парфюмерии. Считается эталоном минеральных ароматов.",
    note: "Бессмертник, Акигалавуд",
  },
  {
    id: 34,
    name: "Louis Vuitton L'Immensite",
    image: "lv-limmensite.png",
    transcription: "[лиманситЭ]",
    translation: "необъятность",
    opening: "Освежающий мужской аромат!",
    adjectives: "Яркий, эмоциональный, свободный, активный, звонкий",
    taste: "Сочные ноты грейпфрута, медовая горчинка имбиря и морские ноты",
    effect: "Сочетание свежести и стойкости в одном флаконе — идеальный вариант на летний период.",
    note: null,
  },
  {
    id: 35,
    name: "Roja Dove Apex",
    image: "roja-dove-apex.png",
    transcription: "[роджА дАв Эйпекс]",
    translation: "вершина",
    opening: "Аромат, вдохновленный изумрудами!",
    adjectives: "Глубокий, таинственный, освежающий, природный, первозданный, естественный",
    taste: "Тонизирующие ноты бергамота, хвойные яркие оттенки кипариса и бархатный кожаный аккорд",
    effect: "Аромат из сегмента глубокой ниши, о нем знают единицы, а восторг вызывает у всех, кто услышит.",
    note: null,
  },
  {
    id: 36,
    name: "Tom Ford Noir Extreme",
    image: "tom-ford-noir-extreme.png",
    transcription: "[нуАр экстрИм]",
    translation: "черный/ ночь (версия экстрим)",
    opening: "Аромат с редкой нотой индийского мороженого кульфи!",
    adjectives: "Бархатный, резонансный, многогранный, таинственный, роскошный",
    taste: "Экзотический кульфи, драгоценный шафран и бархатный жасмин",
    effect: "Аромат про роскошь и таинственность, дорогие компоненты и сбалансированное сочетание.",
    note: null,
  },
  {
    id: 37,
    name: "Tom Ford Tobacco Vanille",
    image: "tom-ford-tobacco-vanille.png",
    transcription: "[тобАко ванИль]",
    translation: "табак и ваниль",
    opening: "Аромат, который задал новый тренд!",
    adjectives: "Горячий, распаляющий, контрастный, дерзкий",
    taste: "Табак и ваниль, дополненные экзотическими пряностями и сладостью сухофруктов",
    effect: "Аромат-хит, который захватил внимание и уже который год является топом продаж.",
    note: null,
  },
  {
    id: 38,
    name: "Tom Ford Ombre Leather",
    image: "tom-ford-ombre-leather.png",
    transcription: "[том форд Омбрэ лЭзе]",
    translation: "янтарная кожа",
    opening: "Эталон кожаных ароматов!",
    adjectives: "Гладкий, дорогой, роскошный, сливочный, телесный",
    taste: "Ноты гладкой кожи, мягкий жасмин и теплая амбра",
    effect: "Аромат с характером, всегда выделится на фоне привычных трендов.",
    note: "Кора березы, Бессмертник",
  },
  {
    id: 39,
    name: "Initio Oud for Greatness",
    image: "initio-oud-for-greatness.png",
    transcription: "[инисио уд фо грЭйтнэс]",
    translation: "уд для величия",
    opening: "Аромат черного золота! / Аромат роскоши и богатства!",
    adjectives: "Роскошный, величественный, дорогой, изысканный, глубокий, дымный, темный",
    taste: "Драгоценный уд, душистая лаванда и терпкий шафран",
    effect: "Аромат ощущается дороже часов Rolex.",
    note: null,
  },
  {
    id: 40,
    name: "Creed Absolu Aventus",
    image: "creed-absolu-aventus.png",
    transcription: "[крид абсолЮ авентУс]",
    translation: "Абсолютный Авентус",
    opening: "Последняя новинка бренда Creed!",
    adjectives: "Сочный, объемный, эффектный, заявляющий, глубокий",
    taste: "Насыщенный грейпфрут, терпкость черной смородины и прохлада свежих пряностей",
    effect: "Новинка мирового бренда, которая есть только у единиц в коллекции. Комплименты идут бонусом.",
    note: null,
  },
  {
    id: 41,
    name: "Louis Vuitton Imagination",
    image: "lv-imagination.png",
    transcription: "[луИ уитОн имаджинЭйшн]",
    translation: "воображение",
    opening: "Морской бриз в черте города!",
    adjectives: "Свежий, зеленый, колкий, искрящийся, атмосферный",
    taste: "Яркий бергамот, свежий имбирь с чайными листьями",
    effect: "Даже самый жаркий день летом станет ощущаться полегче, как будто порыв свежего воздуха окатил с головы до пят.",
    note: null,
  },
];

// ------------------------------------------------------------------
// Генерация массива вопросов из перфюмов
// ------------------------------------------------------------------

const TITLES = {
  name: "Какое название у этих духов?",
  notes: "Какие ноты звучат в этом аромате?",
  taste: "Какие вкусные (гурманские) ноты здесь есть?",
  adjectives: "Какие прилагательные лучше всего описывают этот аромат?",
  effect: "Какой эффект производит этот аромат?",
  opening: "Каков продающий заход (старт) этого аромата?",
};

function imageFor(perfume) {
  return `images/${perfume.image}`;
}

function shuffle(array) {
  const a = array.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function pickDistractors(pool, excludeId, count, textKey = null) {
  let candidates = shuffle(pool.filter((p) => p.id !== excludeId));
  if (textKey) {
    const correctText = pool.find((p) => p.id === excludeId)?.[textKey];
    const seen = new Set(correctText ? [correctText] : []);
    candidates = candidates.filter((p) => {
      if (seen.has(p[textKey])) return false;
      seen.add(p[textKey]);
      return true;
    });
  }
  return candidates.slice(0, count);
}

function buildQuestions() {
  const list = [];
  let qid = 1;

  perfumes.forEach((p) => {
    // --- name ---
    const nameDistractors = pickDistractors(perfumes, p.id, 3);
    const nameOptions = shuffle([
      { ref: p, isCorrect: true },
      ...nameDistractors.map((d) => ({ ref: d, isCorrect: false })),
    ]);
    list.push({
      id: qid++,
      type: "name",
      title: TITLES.name,
      image: imageFor(p),
      perfumeName: null,
      options: nameOptions.map((o) => ({
        text: o.ref.name,
        transcription: o.ref.transcription,
        translation: o.ref.translation,
      })),
      correct: nameOptions.findIndex((o) => o.isCorrect),
    });

    // --- taste ---
    const tasteDistractors = pickDistractors(perfumes, p.id, 3);
    const tasteOptions = shuffle([
      { text: p.taste, isCorrect: true },
      ...tasteDistractors.map((d) => ({ text: d.taste, isCorrect: false })),
    ]);
    list.push({
      id: qid++,
      type: "taste",
      title: TITLES.taste,
      image: imageFor(p),
      perfumeName: p.name,
      perfumeTranscription: p.transcription,
      perfumeTranslation: p.translation,
      options: tasteOptions.map((o) => ({ text: o.text, transcription: "", translation: "" })),
      correct: tasteOptions.findIndex((o) => o.isCorrect),
    });

    // --- adjectives ---
    const adjDistractors = pickDistractors(perfumes, p.id, 3);
    const adjOptions = shuffle([
      { text: p.adjectives, isCorrect: true },
      ...adjDistractors.map((d) => ({ text: d.adjectives, isCorrect: false })),
    ]);
    list.push({
      id: qid++,
      type: "adjectives",
      title: TITLES.adjectives,
      image: imageFor(p),
      perfumeName: p.name,
      perfumeTranscription: p.transcription,
      perfumeTranslation: p.translation,
      options: adjOptions.map((o) => ({ text: o.text, transcription: "", translation: "" })),
      correct: adjOptions.findIndex((o) => o.isCorrect),
    });

    // --- effect ---
    const effectDistractors = pickDistractors(perfumes, p.id, 3);
    const effectOptions = shuffle([
      { text: p.effect, isCorrect: true },
      ...effectDistractors.map((d) => ({ text: d.effect, isCorrect: false })),
    ]);
    list.push({
      id: qid++,
      type: "effect",
      title: TITLES.effect,
      image: imageFor(p),
      perfumeName: p.name,
      perfumeTranscription: p.transcription,
      perfumeTranslation: p.translation,
      options: effectOptions.map((o) => ({ text: o.text, transcription: "", translation: "" })),
      correct: effectOptions.findIndex((o) => o.isCorrect),
    });

    // --- opening ---
    const openingDistractors = pickDistractors(perfumes, p.id, 3);
    const openingOptions = shuffle([
      { text: p.opening, isCorrect: true },
      ...openingDistractors.map((d) => ({ text: d.opening, isCorrect: false })),
    ]);
    list.push({
      id: qid++,
      type: "opening",
      title: TITLES.opening,
      image: imageFor(p),
      perfumeName: p.name,
      perfumeTranscription: p.transcription,
      perfumeTranslation: p.translation,
      options: openingOptions.map((o) => ({ text: o.text, transcription: "", translation: "" })),
      correct: openingOptions.findIndex((o) => o.isCorrect),
    });

    // --- notes (только для ароматов с известным набором нот; варианты подбираются
    //     с тем же числом нот, что и правильный ответ, чтобы не смешивать 2 и 3 пункта) ---
    if (p.note) {
      const itemCount = p.note.split(",").length;
      const notePool = perfumes.filter((x) => x.note && x.note.split(",").length === itemCount);
      const noteDistractors = pickDistractors(notePool, p.id, 3, "note");
      if (noteDistractors.length === 3) {
        const noteOptions = shuffle([
          { text: p.note, isCorrect: true },
          ...noteDistractors.map((d) => ({ text: d.note, isCorrect: false })),
        ]);
        list.push({
          id: qid++,
          type: "notes",
          title: TITLES.notes,
          image: imageFor(p),
          perfumeName: p.name,
          perfumeTranscription: p.transcription,
          perfumeTranslation: p.translation,
          options: noteOptions.map((o) => ({ text: o.text, transcription: "", translation: "" })),
          correct: noteOptions.findIndex((o) => o.isCorrect),
        });
      }
    }
  });

  return list;
}

const questions = buildQuestions();

// ------------------------------------------------------------------
// Логика викторины
// ------------------------------------------------------------------

let correctCount = 0;
let questionNumber = 0;
let answering = false;

const cardEl = document.getElementById("card");
const cardTitleEl = document.getElementById("cardTitle");
const cardImageEl = document.getElementById("cardImage");
const perfumeNameEl = document.getElementById("perfumeName");
const optionsEl = document.getElementById("options");
const correctCountEl = document.getElementById("correctCountEl");
const questionNumberEl = document.getElementById("questionNumberEl");

function getRandomQuestion() {
  return questions[Math.floor(Math.random() * questions.length)];
}

function showQuestion(question) {
  cardTitleEl.textContent = question.title;
  cardImageEl.src = question.image;
  cardImageEl.alt = question.type === "name" ? "Аромат" : question.perfumeName;

  perfumeNameEl.innerHTML = "";
  if (question.type !== "name") {
    const mainEl = document.createElement("div");
    mainEl.className = "card__perfume-main";
    mainEl.textContent = question.perfumeName;
    perfumeNameEl.appendChild(mainEl);

    const subParts = [
      question.perfumeTranscription,
      question.perfumeTranslation ? `(${question.perfumeTranslation})` : "",
    ].filter(Boolean);
    if (subParts.length) {
      const subEl = document.createElement("div");
      subEl.className = "card__perfume-sub";
      subEl.textContent = subParts.join(" ");
      perfumeNameEl.appendChild(subEl);
    }
  }

  optionsEl.innerHTML = "";
  question.options.forEach((opt, index) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "option";
    btn.dataset.index = String(index);

    const textEl = document.createElement("span");
    textEl.className = "option__text";
    textEl.textContent = opt.text;
    btn.appendChild(textEl);

    if (opt.transcription || opt.translation) {
      const subEl = document.createElement("span");
      subEl.className = "option__sub";
      const parts = [opt.transcription, opt.translation ? `(${opt.translation})` : ""].filter(Boolean);
      subEl.textContent = parts.join(" ");
      btn.appendChild(subEl);
    }

    btn.addEventListener("click", () => handleAnswer(index));
    optionsEl.appendChild(btn);
  });

  answering = false;
}

function handleAnswer(index) {
  if (answering) return;
  answering = true;

  const question = questions.currentQuestion;
  const buttons = optionsEl.querySelectorAll(".option");
  buttons.forEach((b) => b.classList.add("is-disabled"));

  const isCorrect = index === question.correct;
  if (isCorrect) {
    buttons[index].classList.add("is-correct");
    correctCount++;
    correctCountEl.textContent = String(correctCount);
  } else {
    buttons[index].classList.add("is-wrong");
    buttons[question.correct].classList.add("is-correct");
  }

  setTimeout(nextQuestion, 1000);
}

function nextQuestion() {
  cardEl.classList.add("is-hidden");
  setTimeout(() => {
    questionNumber++;
    questionNumberEl.textContent = `#${questionNumber}`;
    const question = getRandomQuestion();
    questions.currentQuestion = question;
    showQuestion(question);
    cardEl.classList.remove("is-hidden");
  }, 250);
}

// --- старт ---
questionNumber = 1;
questionNumberEl.textContent = `#${questionNumber}`;
const firstQuestion = getRandomQuestion();
questions.currentQuestion = firstQuestion;
showQuestion(firstQuestion);
