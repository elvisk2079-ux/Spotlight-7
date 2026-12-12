// TITLE: Types of Media
// EYEBROW: Spotlight 7 · стр. 36 · 4a · упр. 2 · Types of Media
// SUB: 20 слов о СМИ – local news, daily horoscopes, interviews, weather reports, cartoon strips, advertisements, documentaries… Карточки с озвучкой и много заданий.
// BOARD: Твои слова
const META = { ls: "s7-p36-media" };
const P = [
  { id: "media", phrase: "media", ru: "СМИ (средства массовой информации)" },
  { id: "provide", phrase: "provide us with", ru: "давать нам, обеспечивать нас", past: "provided us with" },
  { id: "newspaper", phrase: "newspaper", ru: "газета" },
  { id: "magazine", phrase: "magazine", ru: "журнал" },
  { id: "local", phrase: "local news", ru: "местные новости" },
  { id: "national", phrase: "national news", ru: "новости страны" },
  { id: "international", phrase: "international news", ru: "международные новости" },
  { id: "daily", phrase: "daily", ru: "ежедневный" },
  { id: "horoscope", phrase: "horoscope", ru: "гороскоп" },
  { id: "interview", phrase: "interview", ru: "интервью" },
  { id: "weather", phrase: "weather report", ru: "прогноз погоды" },
  { id: "article", phrase: "article", ru: "статья" },
  { id: "music", phrase: "music", ru: "музыка" },
  { id: "tvguide", phrase: "TV guide", ru: "телепрограмма" },
  { id: "cartoon", phrase: "cartoon strip", ru: "комикс" },
  { id: "chat", phrase: "chat show", ru: "ток-шоу" },
  { id: "advert", phrase: "advertisement", ru: "реклама, объявление" },
  { id: "gossip", phrase: "celebrity gossip", ru: "сплетни о знаменитостях" },
  { id: "advice", phrase: "fashion and beauty advice", ru: "советы о моде и красоте" },
  { id: "documentary", phrase: "documentary", ru: "документальный фильм" }
];
const DRILLS = [
  { type: "match", title: "Найди пару", short: "Пары", instr: "Нажми на английское слово, потом на его перевод." },
  { type: "ru2en", title: "Выбери английское слово", short: "Рус → Англ", instr: "Прочитай по-русски и нажми на английское слово." },
  { type: "en2ru", title: "Выбери перевод", short: "Англ → Рус", instr: "Прочитай английское слово и нажми на перевод." },
  { type: "listen", title: "Послушай и выбери перевод", short: "Слушаем", instr: "Нажми 🔊, послушай слово и выбери перевод. Если не понял на слух — нажми «показать слово»." },
  { type: "letters", title: "Собери слово из букв", short: "Буквы", instr: "Нажимай на буквы по порядку, чтобы получилось английское слово.",
    ids: ["media", "newspaper", "magazine", "daily", "horoscope", "interview", "article", "music", "advert", "documentary"] },
  { type: "gaps", title: "Где это есть? TV, radio, newspaper или Internet", short: "Где?", instr: "Выбери, где это обычно бывает. Перевод подскажет.",
    items: [
      { id: "tvguide", t: "Телепрограмма есть в газете. — You can find a TV guide in a {{*newspaper|radio|chat show}}." },
      { id: "weather", t: "Прогноз погоды бывает по радио. — You can hear a weather report on the {{*radio|magazine|cartoon strip}}." },
      { id: "cartoon", t: "Комиксы печатают в журналах. — Cartoon strips are in {{*magazines|radio|music}}." },
      { id: "chat", t: "Ток-шоу показывают по телевизору. — You can watch chat shows on {{*TV|newspapers|horoscopes}}." },
      { id: "documentary", t: "Документальные фильмы показывают по ТВ. — Documentaries are on {{*TV|newspapers|horoscopes}}." },
      { id: "music", t: "Музыку слушают по радио. — You listen to music on the {{*radio|newspaper|TV guide}}." },
      { id: "media", t: "Телевидение, радио и интернет — это СМИ. — TV, radio and the Internet are types of {{*media|music|advice}}." },
      { id: "provide", t: "Газеты дают нам новости. — Newspapers provide us {{*with|for|at}} news." }
    ] },
  { type: "gaps", title: "Вставь слово", short: "Предложения", instr: "Прочитай перевод и выбери слово для пропуска.",
    items: [
      { id: "newspaper", t: "Папа читает газету. — Dad reads a {{*newspaper|music|horoscope}}." },
      { id: "magazine", t: "Это журнал о моде. — It's a fashion {{*magazine|weather|interview}}." },
      { id: "local", t: "Я смотрю местные новости. — I watch {{*local|daily|cartoon}} news." },
      { id: "national", t: "Новости страны в 9 часов. — The {{*national|local|daily}} news is at 9 o'clock." },
      { id: "international", t: "Международные новости о разных странах. — {{*International|Local|Daily}} news is about different countries." },
      { id: "daily", t: "Это ежедневная газета. — It's a {{*daily|local|chat}} newspaper." },
      { id: "horoscope", t: "Мама читает свой гороскоп. — Mum reads her {{*horoscope|documentary|interview}}." },
      { id: "interview", t: "Я читал интервью с певцом. — I read an {{*interview|article|advertisement}} with a singer." },
      { id: "weather", t: "Прогноз погоды говорит: дождь. — The weather {{*report|guide|strip}} says: rain." },
      { id: "article", t: "Это интересная статья. — It's an interesting {{*article|music|weather}}." },
      { id: "tvguide", t: "Посмотри в телепрограмме. — Look in the TV {{*guide|show|strip}}." },
      { id: "cartoon", t: "Я люблю комиксы. — I like cartoon {{*strips|guides|shows}}." },
      { id: "chat", t: "Ток-шоу идёт вечером. — The chat {{*show|guide|report}} is on in the evening." },
      { id: "advert", t: "По ТВ слишком много рекламы. — There are too many {{*advertisements|documentaries|interviews}} on TV." },
      { id: "gossip", t: "Я не люблю сплетни о звёздах. — I don't like celebrity {{*gossip|advice|guide}}." },
      { id: "advice", t: "В журнале есть советы о моде. — The magazine has fashion and beauty {{*advice|gossip|news}}." },
      { id: "documentary", t: "Я смотрел фильм о дельфинах. — I watched a {{*documentary|horoscope|cartoon strip}} about dolphins." }
    ] },
  { type: "write", title: "Напиши по-английски", short: "Пишем", instr: "Напиши английское слово. Если забыл — вернись к карточкам." }
];
