// TITLE: British Teenage Magazines · All words
// EYEBROW: Spotlight 7 · Culture Corner · стр. 41 · повторение
// SUB: Все 25 слов из текста вместе – повторение после частей 1 и 2.
// BOARD: Все слова
const META = { ls: "s7-p41-magazines-all" };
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
  { id: "instead", phrase: "instead", ru: "вместо этого" },
  { id: "contain", phrase: "contain", ru: "содержать (в себе)", past: "contained" },
  { id: "insteadof", phrase: "instead of", ru: "вместо (чего-то)" },
  { id: "example", phrase: "for example", ru: "например" },
  { id: "also", phrase: "also", ru: "также, тоже" },
  { id: "attractive", phrase: "attractive", ru: "привлекательный, интересный" },
  { id: "though", phrase: "though", ru: "однако, всё же" },
  { id: "solution", phrase: "find a solution to a problem", ru: "найти решение проблемы", past: "found a solution" },
  { id: "comfortable", phrase: "feel comfortable", ru: "чувствовать себя спокойно, удобно", past: "felt comfortable" },
  { id: "discuss", phrase: "discuss", ru: "обсуждать", past: "discussed" },
  { id: "thatswhy", phrase: "that's why", ru: "вот почему, поэтому" },
  { id: "page", phrase: "problem page", ru: "страница с советами (о проблемах)" },
  { id: "infact", phrase: "in fact", ru: "на самом деле, фактически" },
  { id: "just", phrase: "just", ru: "только, просто" }
];
const DRILLS = [
  { type: "match", title: "Найди пару", short: "Пары", instr: "Нажми на английское слово, потом на его перевод." },
  { type: "ru2en", title: "Выбери английское слово", short: "Рус → Англ", instr: "Прочитай по-русски и нажми на английское слово." },
  { type: "en2ru", title: "Выбери перевод", short: "Англ → Рус", instr: "Прочитай английское слово и нажми на перевод." },
  { type: "listen", title: "Послушай и выбери перевод", short: "Слушаем", instr: "Нажми 🔊, послушай слово и выбери перевод." },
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
      { id: "instead", t: "Я не пошёл в кино. Вместо этого я читал. — I didn't go to the cinema. {{*Instead|Very|Popular}}, I read." },
      { id: "contain", t: "Эта коробка содержит книги. — This box {{*contains|discusses|finds}} books." },
      { id: "insteadof", t: "Я пью чай вместо кофе. — I drink tea instead {{*of|for|to}} coffee." },
      { id: "example", t: "Я люблю фрукты, например, яблоки. — I like fruit, for {{*example|fact|just}}, apples." },
      { id: "also", t: "Я тоже люблю пиццу. — I {{*also|just|though}} like pizza." },
      { id: "attractive", t: "Это привлекательное предложение. — It's an {{*attractive|comfortable|also}} offer." },
      { id: "though", t: "Это дорого. Однако мне нравится. — It's expensive. I like it, {{*though|also|just}}." },
      { id: "solution", t: "Мы нашли решение. — We found a {{*solution|problem|page}}." },
      { id: "comfortable", t: "Этот диван удобный. — This sofa is {{*comfortable|attractive|glossy}}." },
      { id: "discuss", t: "Давайте обсудим это. — Let's {{*discuss|contain|include}} it." },
      { id: "thatswhy", t: "Я устал, поэтому иду спать. — I'm tired. {{*That's why|In fact|For example}} I'm going to bed." },
      { id: "page", t: "Открой страницу 41. — Open {{*page|problem|solution}} 41." },
      { id: "infact", t: "На самом деле я не люблю шоколад. — {{*In fact|For example|That's why}}, I don't like chocolate." },
      { id: "just", t: "Мне только 12 лет. — I'm {{*just|also|though}} 12." }
    ] },
  { type: "write", title: "Напиши по-английски", short: "Пишем", instr: "Напиши английское слово." }
];
