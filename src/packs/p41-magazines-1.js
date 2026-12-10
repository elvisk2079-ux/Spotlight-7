// TITLE: British Teenage Magazines · Part 1
// EYEBROW: Spotlight 7 · Culture Corner · стр. 41 · часть 1
// SUB: 12 слов из первой части текста – about half of, glossy, cover, include, celebrity gossip, instead… Карточки с озвучкой и много заданий.
// BOARD: Твои слова
const META = { ls: "s7-p41-magazines-1" };
const P = [
  { id: "half", phrase: "about half of", ru: "примерно половина" },
  { id: "popular", phrase: "popular", ru: "популярный" },
  { id: "glossy", phrase: "glossy", ru: "глянцевый, блестящий" },
  { id: "colourful", phrase: "colourful", ru: "яркий, красочный" },
  { id: "cover", phrase: "cover", ru: "обложка" },
  { id: "include", phrase: "include", ru: "включать (в себя)", past: "included" },
  { id: "celebrity", phrase: "celebrity", ru: "знаменитость, звезда" },
  { id: "gossip", phrase: "gossip", ru: "сплетни, слухи" },
  { id: "reallife", phrase: "real life stories", ru: "истории из реальной жизни" },
  { id: "find", phrase: "find something interesting", ru: "считать что-то интересным", past: "found something interesting" },
  { id: "very", phrase: "very", ru: "очень" },
  { id: "instead", phrase: "instead", ru: "вместо этого" }
];
const DRILLS = [
  { type: "match", title: "Найди пару", short: "Пары", instr: "Нажми на английское слово, потом на его перевод." },
  { type: "ru2en", title: "Выбери английское слово", short: "Рус → Англ", instr: "Прочитай по-русски и нажми на английское слово." },
  { type: "en2ru", title: "Выбери перевод", short: "Англ → Рус", instr: "Прочитай английское слово и нажми на перевод." },
  { type: "listen", title: "Послушай и выбери перевод", short: "Слушаем", instr: "Нажми 🔊, послушай слово и выбери перевод. Если не понял на слух — нажми «показать слово»." },
  { type: "letters", title: "Собери слово из букв", short: "Буквы", instr: "Нажимай на буквы по порядку, чтобы получилось английское слово.",
    ids: ["popular", "glossy", "colourful", "cover", "include", "celebrity", "gossip", "very", "instead"] },
  { type: "order", title: "Собери выражение из текста", short: "Выражения", instr: "Нажимай на слова по порядку, чтобы получилась фраза из текста.",
    items: [
      { id: "half", q: "примерно половина британских подростков", s: "about half of British young people" },
      { id: "popular", q: "самые популярные журналы", s: "the most popular magazines" },
      { id: "cover", q: "глянцевые яркие обложки", s: "glossy colourful covers" },
      { id: "gossip", q: "сплетни о знаменитостях", s: "celebrity gossip" },
      { id: "reallife", q: "истории из реальной жизни", s: "real life stories" },
      { id: "find", q: "мальчикам эти журналы не очень интересны", s: "boys don't find these magazines very interesting" },
      { id: "instead", q: "Вместо этого они покупали музыкальные журналы.", s: "Instead they bought music magazines" }
    ] },
  { type: "gaps", title: "Вставь слово", short: "Предложения", instr: "Прочитай перевод и выбери слово для пропуска.",
    items: [
      { id: "half", t: "Примерно половина класса читает журналы. — About {{*half|cover|very}} of the class read magazines." },
      { id: "popular", t: "Эта песня очень популярна. — This song is very {{*popular|glossy|instead}}." },
      { id: "glossy", t: "У журнала глянцевая обложка. — The magazine has a {{*glossy|popular|real}} cover." },
      { id: "colourful", t: "Мне нравятся яркие картинки. — I like {{*colourful|half|gossip}} pictures." },
      { id: "cover", t: "На обложке звезда футбола. — There is a football star on the {{*cover|gossip|half}}." },
      { id: "include", t: "Журнал включает тесты и гороскопы. — The magazine {{*includes|finds|covers}} quizzes and horoscopes." },
      { id: "celebrity", t: "Она знаменитость. — She is a {{*celebrity|cover|gossip}}." },
      { id: "gossip", t: "Я не люблю сплетни. — I don't like {{*gossip|cover|celebrity}}." },
      { id: "reallife", t: "Я люблю истории из реальной жизни. — I like real {{*life|half|cover}} stories." },
      { id: "find", t: "Я считаю эту книгу интересной. — I {{*find|include|cover}} this book interesting." },
      { id: "very", t: "Этот текст очень интересный. — This text is {{*very|half|instead}} interesting." },
      { id: "instead", t: "Я не пошёл в кино. Вместо этого я читал. — I didn't go to the cinema. {{*Instead|Very|Popular}}, I read." }
    ] },
  { type: "tf", title: "Верно или неверно? (по тексту)", short: "Верно?", instr: "Прочитай фразу по тексту и перевод. Так написано в тексте?",
    items: [
      { id: "half", t: "About half of British teens read magazines. (Примерно половина британских подростков читает журналы.)", ok: true },
      { id: "glossy", t: "The magazines had glossy covers. (У журналов были глянцевые обложки.)", ok: true },
      { id: "find", t: "Boys find girls' magazines very interesting. (Мальчикам очень интересны журналы для девочек.)", ok: false, fix: "Boys don't usually find these magazines very interesting." },
      { id: "include", t: "The magazines included celebrity gossip. (Журналы включали сплетни о звёздах.)", ok: true },
      { id: "instead", t: "Instead, boys bought music magazines. (Вместо этого мальчики покупали музыкальные журналы.)", ok: true },
      { id: "colourful", t: "The covers were black and white. (Обложки были чёрно-белые.)", ok: false, fix: "The covers were glossy and colourful." }
    ] },
  { type: "write", title: "Напиши по-английски", short: "Пишем", instr: "Напиши английское слово. Если забыл — вернись к карточкам." }
];
