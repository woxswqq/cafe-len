export type MenuCategoryId =
  | 'salads'
  | 'starters'
  | 'soups'
  | 'mains'
  | 'desserts'
  | 'drinks';

export interface MenuCategory {
  id: MenuCategoryId;
  label: string;
  subtitle: string;
}

export interface MenuItem {
  id: string;
  category: MenuCategoryId;
  name: string;
  description: string;
  weight: string;
  priceRub: number;
  isSignature?: boolean;
  highlightNote?: string;
  ingredients: string;
  pairing: {
    label: string;
    targetCategory: MenuCategoryId;
  };
}

export interface MusicEvent {
  id: string;
  dayShort: string;
  dayFull: string;
  dateLabel: string;
  time: string;
  artist: string;
  genre: string;
  description: string;
  vibeNote: string;
}

export const CAFE_ASSETS = {
  logo: './images/logo.png',
  heroPavilion: './images/hero-pavilion.png',
  foodBrisketRibs: './images/brisket-ribs.jpg',
  foodBurgerRamen: './images/burger-ramen.jpg',
  drinksCocktailsBerry: './images/cocktails-berry.jpg',
  musicEvening: './images/live-music.jpg',
} as const;

export const CAFE_PROFILE = {
  name: 'Лён',
  tagline: 'еда / люди / музыка',
  addressShort: 'Фатьяновский парк, Вязники',
  addressFull: 'Владимирская область, Вязники, Фатьяновский парк',
  mapUrl:
    'https://yandex.ru/maps/?text=%D0%92%D0%BB%D0%B0%D0%B4%D0%B8%D0%BC%D0%B8%D1%80%D1%81%D0%BA%D0%B0%D1%8F%20%D0%BE%D0%B1%D0%BB%D0%B0%D1%81%D1%82%D1%8C%2C%20%D0%92%D1%8F%D0%B7%D0%BD%D0%B8%D0%BA%D0%B8%2C%20%D0%A4%D0%B0%D1%82%D1%8C%D1%8F%D0%BD%D0%BE%D0%B2%D1%81%D0%BA%D0%B8%D0%B9%20%D0%BF%D0%B0%D1%80%D0%BA',
  hoursSummary: 'Вт–Чт, Вс 12–22 · Пт–Сб 12–23 · Пн — выходной',
  hoursWeekdays: '12:00–22:00',
  hoursWeekend: '12:00–23:00',
  whatsappBookingUrl:
    'https://wa.me/79961995433?text=%D0%97%D0%B4%D1%80%D0%B0%D0%B2%D1%81%D1%82%D0%B2%D1%83%D0%B9%D1%82%D0%B5!%20%D0%A5%D0%BE%D1%87%D1%83%20%D0%B7%D0%B0%D0%B1%D1%80%D0%BE%D0%BD%D0%B8%D1%80%D0%BE%D0%B2%D0%B0%D1%82%D1%8C%20%D1%81%D1%82%D0%BE%D0%BB%D0%B8%D0%BA%20%D0%B2%20%D0%BA%D0%B0%D1%84%D0%B5%20%C2%AB%D0%9B%D1%91%D0%BD%C2%BB.',
  phoneDisplay: '+7 (996) 199-54-33',
  phoneHref: 'tel:+79961995433',
  musicScheduleSummary: 'Вечера по афише · Живая музыка и дегустации',
} as const;

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: 'salads',
    label: 'Салаты',
    subtitle: 'Свежая зелень, сезонные овощи и тёплое мясо из смокера',
  },
  {
    id: 'starters',
    label: 'Закуски',
    subtitle: 'К компании, к бокалу и на общий деревянный стол',
  },
  {
    id: 'soups',
    label: 'Супы',
    subtitle: 'Наваристый рамен на долгом бульоне и сезонные супы',
  },
  {
    id: 'mains',
    label: 'Основные блюда',
    subtitle: 'Томлёное мясо на дубовых дровах, рёбра барбекю и бургеры',
  },
  {
    id: 'desserts',
    label: 'Десерты',
    subtitle: 'Тёплая выпечка, местные ягоды и крем на сливках',
  },
  {
    id: 'drinks',
    label: 'Напитки',
    subtitle: 'Авторские коктейли, спешелти-кофе и лимонады из местных ягод',
  },
];

export const MENU_ITEMS: MenuItem[] = [
  // Салаты
  {
    id: 'salad-brisket-greens',
    category: 'salads',
    name: 'Тёплый салат с томлёным брискетом',
    description: 'Микс хрустящих листьев, печёный перец, маринованный красный лук и горчично-медовая заправка',
    weight: '260 г',
    priceRub: 690,
    isSignature: true,
    highlightNote: 'Выбор шефа',
    ingredients: 'Говяжья грудинка из смокера, романо, шпинат, сладкий перец гриль, красный лук, соус на зернистой горчице.',
    pairing: { label: 'Лимонад «Лесная облепиха и тимьян»', targetCategory: 'drinks' },
  },
  {
    id: 'salad-stracciatella',
    category: 'salads',
    name: 'Томаты с фермерской страчателлой и базиликом',
    description: 'Спелые розовые томаты, нежный сыр, масло холодного отжима и крошка обжаренного фундука',
    weight: '240 г',
    priceRub: 560,
    ingredients: 'Розовые томаты, страчателла, свежий зелёный базилик, оливковое масло, морская соль, дробленый фундук.',
    pairing: { label: 'Коктейль «Парковый спритц»', targetCategory: 'drinks' },
  },
  {
    id: 'salad-caesar-smoked',
    category: 'salads',
    name: 'Цезарь с копчёным цыплёнком на дубе',
    description: 'Хрустящий романо, соус с анчоусами, бриошь-крутоны и выдержанный пармезан',
    weight: '250 г',
    priceRub: 590,
    ingredients: 'Филе цыплёнка горячего копчения, салат романо, томаты черри, соус Цезарь, пармезан, гренки из бриоши.',
    pairing: { label: 'Фильтр-кофе дня', targetCategory: 'drinks' },
  },
  {
    id: 'salad-baked-beet',
    category: 'salads',
    name: 'Печёная свёкла с кремом из козьего сыра',
    description: 'Запечённая в фольге свёкла, пряная груша, тыквенные семечки и ягодный бальзамик',
    weight: '230 г',
    priceRub: 480,
    ingredients: 'Свёкла, козий сыр со сливками, сезонная груша, руккола, семечки тыквы, соус из чёрной смородины.',
    pairing: { label: 'Чай с вязниковской вишней и мятой', targetCategory: 'drinks' },
  },

  // Закуски
  {
    id: 'starter-brisket-pate',
    category: 'starters',
    name: 'Риет из томлёной говядины с тёплой бриошью',
    description: 'Нежные волокна мяса из смокера с пряным маслом, корнишонами и домашним вишнёвым чатни',
    weight: '210 г',
    priceRub: 540,
    isSignature: true,
    highlightNote: 'К вину и коктейлям',
    ingredients: 'Томлёная грудинка, сливочное масло, тимьян, поджаренная бриошь, корнишоны, чатни из вишни.',
    pairing: { label: 'Коктейль «Дубовый Олд Фэшн»', targetCategory: 'drinks' },
  },
  {
    id: 'starter-smoked-wings',
    category: 'starters',
    name: 'Крылья барбекю из смокера',
    description: 'Копчёные на дубовой щепе куриные крылья в тёмной медово-пряной глазури с соусом блю чиз',
    weight: '300 г',
    priceRub: 590,
    isSignature: true,
    highlightNote: 'На компанию',
    ingredients: 'Куриные крылья, соус барбекю на тёмном квасе, сельдерей, соус с сыром дорблю.',
    pairing: { label: 'Домашний лимонад «Брусника и розмарин»', targetCategory: 'drinks' },
  },
  {
    id: 'starter-fries-parmesan',
    category: 'starters',
    name: 'Хрустящий картофель с пармезаном и трюфельным айоли',
    description: 'Золотистые дольки, мелкий тёртый сыр, свежий розмарин и сливочно-чесночный соус',
    weight: '220 г',
    priceRub: 390,
    ingredients: 'Картофель, пармезан, розмарин, домашний трюфельный айоли, хлопья морской соли.',
    pairing: { label: 'Бургер с томлёным брискетом', targetCategory: 'mains' },
  },
  {
    id: 'starter-pickles-board',
    category: 'starters',
    name: 'Тарелка домашних солений и маринованного лука',
    description: 'Хрустящие огурцы, маринованные томаты, халапеньо и красный лук — идеальный баланс к жирному мясу',
    weight: '240 г',
    priceRub: 360,
    ingredients: 'Малосольные огурцы, маринованный красный лук, зелёный перец халапеньо, молодые томаты, укроп.',
    pairing: { label: 'Брискет на дубовых дровах', targetCategory: 'mains' },
  },

  // Супы
  {
    id: 'soup-ramen-signature',
    category: 'soups',
    name: 'Фирменный рамен с томлёной свининой',
    description: 'Густой 12-часовой бульон, пшеничная лапша, карамелизированная свиная грудинка, яйцо аджитама и нори',
    weight: '480 г',
    priceRub: 670,
    isSignature: true,
    highlightNote: 'Хит «Льна»',
    ingredients: 'Свиной бульон тонкоцу, пшеничная лапша, томлёная свинина чашу, маринованное яйцо, древесные грибы, зелёный лук, кунжутное масло.',
    pairing: { label: 'Лимонад «Лесная облепиха и тимьян»', targetCategory: 'drinks' },
  },
  {
    id: 'soup-ramen-brisket',
    category: 'soups',
    name: 'Пряный рамен с копчёным брискетом',
    description: 'Насыщенный говяжий бульон с лёгкой остротой чили-масла, ломтиками брискета и хрустящей кукурузой',
    weight: '480 г',
    priceRub: 720,
    isSignature: true,
    highlightNote: 'На дубовом дыме',
    ingredients: 'Говяжий бульон, копчёный брискет, лапша рамен, масло чили, яйцо всмятку, кинза, зелёный лук.',
    pairing: { label: 'Хрустящий картофель с трюфельным айоли', targetCategory: 'starters' },
  },
  {
    id: 'soup-forest-mushroom',
    category: 'soups',
    name: 'Крем-суп из белых и лесных грибов',
    description: 'Бархатный грибной суп со сливками, тимьяном и тёплой гренкой на закваске',
    weight: '340 г',
    priceRub: 490,
    ingredients: 'Белые грибы, шампиньоны, картофель, сливки 22%, тимьян, трюфельное масло, тартин.',
    pairing: { label: 'Томаты со страчателлой', targetCategory: 'salads' },
  },
  {
    id: 'soup-tomato-smoke',
    category: 'soups',
    name: 'Томатный суп с копчёной паприкой и страчателлой',
    description: 'Печёные томаты с ароматом дыма, щепотка копчёной паприки и прохладная сливочная страчателла',
    weight: '340 г',
    priceRub: 460,
    ingredients: 'Томаты пелати, печёный чеснок, копчёная паприка, страчателла, зелёное масло.',
    pairing: { label: 'Риет с тёплой бриошью', targetCategory: 'starters' },
  },

  // Основные блюда
  {
    id: 'main-oak-brisket',
    category: 'mains',
    name: 'Фирменный брискет на дубовых дровах',
    description: 'Мраморная говяжья грудинка 14-часового томления в смокере. Подаётся с маринованным луком, халапеньо и соусом барбекю',
    weight: '220 / 90 г',
    priceRub: 1190,
    isSignature: true,
    highlightNote: '14 часов на дубе',
    ingredients: 'Мраморная говядина Прайм, чёрный дроблёный перец, морская соль, дубовые дрова, соус BBQ, красный лук, огурцы.',
    pairing: { label: 'Коктейль «Дубовый Олд Фэшн»', targetCategory: 'drinks' },
  },
  {
    id: 'main-bbq-ribs',
    category: 'mains',
    name: 'Рёбра барбекю из смокера',
    description: 'Сочные свиные рёбра в глянцевой глазури из тёмной вишни и пряностей — мясо легко отделяется от кости',
    weight: '380 / 80 г',
    priceRub: 980,
    isSignature: true,
    highlightNote: '6 часов в смокере',
    ingredients: 'Свиные рёбра, вишнёво-пряная глазурь BBQ, свежий шнитт-лук, салат коул-слоу, маринованные огурцы.',
    pairing: { label: 'Домашний лимонад «Брусника и розмарин»', targetCategory: 'drinks' },
  },
  {
    id: 'main-brisket-burger',
    category: 'mains',
    name: 'Бургер «Лён» с брискетом и чеддером',
    description: 'Пышная поджаренная бриошь, рубленая говяжья котлета, рваный брискет, выдержанный чеддер и соус из копчёных томатов',
    weight: '360 г',
    priceRub: 760,
    isSignature: true,
    highlightNote: 'Выбор гостей',
    ingredients: 'Булочка бриошь, котлета из мраморной говядины, томлёный брискет, сыр чеддер, карамелизированный лук, маринованный огурец, дымный соус.',
    pairing: { label: 'Хрустящий картофель с пармезаном', targetCategory: 'starters' },
  },
  {
    id: 'main-smash-burger',
    category: 'mains',
    name: 'Двойной смэш-бургер с пряным соусом',
    description: 'Две тонкие прожаренные котлеты с хрустящей корочкой, двойной чеддер, маринованный огурец и сливочный соус',
    weight: '320 г',
    priceRub: 680,
    ingredients: 'Бриошь, две говяжьи котлеты, двойной чеддер, хрустящий салат айсберг, солёный огурец, фирменный соус.',
    pairing: { label: 'Лимонад «Лесная облепиха и тимьян»', targetCategory: 'drinks' },
  },
  {
    id: 'main-smoked-platter',
    category: 'mains',
    name: 'Большая доска из смокера на компанию',
    description: 'Брискет, полная лента рёбер барбекю, копчёные крылья, картофель, коул-слоу и три домашних соуса',
    weight: '1 150 г',
    priceRub: 2890,
    isSignature: true,
    highlightNote: 'На 2–3 гостей',
    ingredients: 'Говяжий брискет, свиные рёбра BBQ, копчёные крылья, запечённый картофель, коул-слоу, маринады, три соуса.',
    pairing: { label: 'Коктейль «Вязниковская вишня Сауэр»', targetCategory: 'drinks' },
  },

  // Десерты
  {
    id: 'dessert-cherry-pie',
    category: 'desserts',
    name: 'Тёплый пирог с вязниковской вишней и мороженым',
    description: 'Рассыпчатое песочное тесто, сочная местная вишня с щепоткой корицы и шарик ванильного пломбира',
    weight: '190 г',
    priceRub: 440,
    isSignature: true,
    highlightNote: 'Местная вишня',
    ingredients: 'Песочное тесто на сливочном масле, местная вишня, тростниковый сахар, ванильный пломбир, мята.',
    pairing: { label: 'Капучино или раф с облепихой', targetCategory: 'drinks' },
  },
  {
    id: 'dessert-basque-cheesecake',
    category: 'desserts',
    name: 'Обожжённый баскский чизкейк с ягодным соусом',
    description: 'Кремовая середина, карамельная корочка и прохладный соус из чёрной смородины и ежевики',
    weight: '170 г',
    priceRub: 460,
    isSignature: true,
    highlightNote: 'Выбор шефа',
    ingredients: 'Творожный сыр, жирные сливки, ваниль, соус из дикой ежевики и смородины.',
    pairing: { label: 'Воронка V60 (Эфиопия)', targetCategory: 'drinks' },
  },
  {
    id: 'dessert-honey-cake',
    category: 'desserts',
    name: 'Домашний медовик на гречишном мёде',
    description: 'Тонкие медовые коржи со сметанным кремом и лёгкой кислинкой солёной карамели',
    weight: '165 г',
    priceRub: 390,
    ingredients: 'Гречишный мёд, фермерская сметана, сливки, крошка медового бисквита.',
    pairing: { label: 'Чай с вязниковской вишней и мятой', targetCategory: 'drinks' },
  },

  // Напитки
  {
    id: 'drink-oak-old-fashioned',
    category: 'drinks',
    name: 'Коктейль «Дубовый Олд Фэшн»',
    description: 'Выдержанный бурбон, лёгкий дым дубовой щепы, биттер из обжаренных специй и обожжённая цедра апельсина',
    weight: '120 мл',
    priceRub: 620,
    isSignature: true,
    highlightNote: 'Авторский бар',
    ingredients: 'Бурбон, кленово-дубовый сироп, ангостура, прозрачная глыба льда, обожжённая апельсиновая цедра.',
    pairing: { label: 'Фирменный брискет на дубовых дровах', targetCategory: 'mains' },
  },
  {
    id: 'drink-cherry-sour',
    category: 'drinks',
    name: 'Коктейль «Вязниковская вишня Сауэр»',
    description: 'Джин, кордиал из местной вишни и миндаля, свежий лимон и шелковистая пена',
    weight: '150 мл',
    priceRub: 580,
    isSignature: true,
    highlightNote: 'Авторский бар',
    ingredients: 'Сухой джин, домашний вишнёвый кордиал, миндальный акцент, лимонный фреш.',
    pairing: { label: 'Рёбра барбекю из смокера', targetCategory: 'mains' },
  },
  {
    id: 'drink-park-spritz',
    category: 'drinks',
    name: 'Коктейль «Парковый спритц»',
    description: 'Игристое вино, настойка на луговых травах, сок грейпфрута и веточка свежего тимьяна',
    weight: '220 мл',
    priceRub: 540,
    ingredients: 'Сухое игристое, травяной аперитив, грейпфрут, содовая, свежий тимьян.',
    pairing: { label: 'Томаты с фермерской страчателлой', targetCategory: 'salads' },
  },
  {
    id: 'drink-berry-seabuckthorn',
    category: 'drinks',
    name: 'Лимонад «Лесная облепиха и тимьян»',
    description: 'Свежепротёртая местная облепиха, мёд, лимонный сок, газированная вода и ароматный тимьян',
    weight: '380 мл',
    priceRub: 340,
    isSignature: true,
    highlightNote: 'Местные ягоды',
    ingredients: 'Ягоды облепихи, цветочный мёд, лимон, газированная вода, свежий тимьян, лёд.',
    pairing: { label: 'Фирменный рамен с томлёной свининой', targetCategory: 'soups' },
  },
  {
    id: 'drink-berry-lingonberry',
    category: 'drinks',
    name: 'Лимонад «Брусника, ежевика и розмарин»',
    description: 'Освежающий кисло-сладкий ягодный лимонад на домашнем морсе из лесной брусники и ежевики',
    weight: '380 мл',
    priceRub: 340,
    isSignature: true,
    highlightNote: 'Местные ягоды',
    ingredients: 'Лесная брусника, ежевика, тростниковый сироп, апельсин, розмарин, содовая.',
    pairing: { label: 'Бургер «Лён» с брискетом', targetCategory: 'mains' },
  },
  {
    id: 'drink-specialty-coffee',
    category: 'drinks',
    name: 'Спешелти-кофе: капучино, флэт уайт или воронка V60',
    description: 'Свежая обжарка 100% арабики — на классическом, овсяном или кокосовом молоке, а также сезонный облепиховый раф',
    weight: '250 мл',
    priceRub: 290,
    ingredients: 'Зерно свежей обжарки (Бразилия / Эфиопия), молоко на выбор или фильтр-метод V60.',
    pairing: { label: 'Тёплый пирог с вязниковской вишней', targetCategory: 'desserts' },
  },
];

export const MUSIC_EVENTS: MusicEvent[] = [
  {
    id: 'friday',
    dayShort: 'Пятница',
    dayFull: 'Пятница, акустический вечер',
    dateLabel: 'Каждую пятницу',
    time: '19:30',
    artist: 'Трио тёплого джаза и акустической гитары',
    genre: 'Акустический джаз / Соул',
    description:
      'Мягкое живое звучание гитары, контрабаса и вокала в центре зала. Музыка не перебивает разговор, а собирает вечер вокруг стола с рёбрами и коктейлями.',
    vibeNote: 'Вход свободный · Два отделения по 45 минут',
  },
  {
    id: 'saturday',
    dayShort: 'Суббота',
    dayFull: 'Суббота, живая сцена и винил',
    dateLabel: 'Каждую субботу',
    time: '20:00',
    artist: 'Локальные инди-музыканты и вечерний винил-сет',
    genre: 'Инди-акустика / Фанк на виниле',
    description:
      'Главный вечер недели в «Льне»: сначала живой акустический лайв, а после 21:30 — тёплая коллекция виниловых пластинок под гирляндами на террасе.',
    vibeNote: 'Вход свободный · Рекомендуем приходить к 19:00',
  },
  {
    id: 'sunday',
    dayShort: 'Воскресенье',
    dayFull: 'Воскресенье, камерная музыка и чай',
    dateLabel: 'Каждое воскресенье',
    time: '18:30',
    artist: 'Камерный фортепианный и струнный сет',
    genre: 'Неоклассика / Спокойный лаунж',
    description:
      'Неспешное завершение выходных в парке: тёплый рамен, ягодный пирог с кофе и живая инструментальная музыка в мягком вечернем свете.',
    vibeNote: 'Вход свободный · Уютно всей семьёй',
  },
];

export const PARK_WAYFINDING_STEPS = [
  {
    step: '01',
    title: 'Главный вход в Фатьяновский парк',
    detail: 'Зайдите в парк со стороны центральной лестницы и держитесь главной прогулочной аллеи.',
  },
  {
    step: '02',
    title: '4 минуты спокойным шагом по аллее',
    detail: 'Идите прямо вдоль фонарей и парковой зелени в сторону прогулочной площадки.',
  },
  {
    step: '03',
    title: 'Круглый деревянный павильон с гирляндами',
    detail: 'Узнаете «Лён» по круглой архитектуре из дерева, панорамным окнам и тёплым огонькам над террасой.',
  },
] as const;
