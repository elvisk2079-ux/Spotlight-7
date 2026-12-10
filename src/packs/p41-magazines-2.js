// TITLE: British Teenage Magazines · Part 2
// EYEBROW: Spotlight 7 · Culture Corner · стр. 41 · часть 2
// SUB: 13 слов из второй части текста – contain, instead of, for example, attractive, comfortable, that's why, in fact… Карточки с озвучкой и много заданий.
// BOARD: Твои слова
const META = { ls: "s7-p41-magazines-2" };
const P = [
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
  { type: "listen", title: "Послушай и выбери перевод", short: "Слушаем", instr: "Нажми 🔊, послушай слово и выбери перевод. Если не понял на слух — нажми «показать слово»." },
  { type: "letters", title: "Собери слово из букв", short: "Буквы", instr: "Нажимай на буквы по порядку, чтобы получилось английское слово.",
    ids: ["contain", "also", "attractive", "though", "discuss", "just"] },
  { type: "order", title: "Собери выражение из текста", short: "Выражения", instr: "Нажимай на слова по порядку, чтобы получилась фраза из текста.",
    items: [
      { id: "contain", q: "содержат много слов, которые используют только подростки", s: "contain a lot of language that only teenagers use" },
      { id: "insteadof", q: "«celeb» вместо «celebrity»", s: "celeb instead of celebrity" },
      { id: "attractive", q: "более привлекательными для подростков", s: "more attractive to teenagers" },
      { id: "solution", q: "найти решения проблем", s: "find solutions to problems" },
      { id: "comfortable", q: "им неловко обсуждать с родителями", s: "they don't feel comfortable discussing with their parents" },
      { id: "thatswhy", q: "Вот почему страницы с советами популярны.", s: "That's why the problem pages are popular" },
      { id: "just", q: "только ради страницы с советами", s: "just for the problem page" }
    ] },
  { type: "gaps", title: "Вставь слово", short: "Предложения", instr: "Прочитай перевод и выбери слово для пропуска.",
    items: [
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
  { type: "tf", title: "Верно или неверно? (по тексту)", short: "Верно?", instr: "Прочитай фразу по тексту и перевод. Так написано в тексте?",
    items: [
      { id: "contain", t: "Teen magazines contain teenage language. (В журналах есть слова, которые используют подростки.)", ok: true },
      { id: "insteadof", t: "They say 'dosh' instead of 'money'. (Они говорят «dosh» вместо «money».)", ok: true },
      { id: "attractive", t: "This makes the magazines less attractive. (Это делает журналы менее привлекательными.)", ok: false, fix: "This makes the magazines more attractive to teenagers." },
      { id: "page", t: "The problem pages are not popular. (Страницы с советами непопулярны.)", ok: false, fix: "The problem pages are very popular." },
      { id: "just", t: "Many teens buy them just for the problem page. (Многие покупают их только ради страницы с советами.)", ok: true },
      { id: "discuss", t: "Teens always discuss problems with their parents. (Подростки всегда обсуждают проблемы с родителями.)", ok: false, fix: "Teens don't feel comfortable discussing some problems with their parents." }
    ] },
  { type: "gaps", title: "Вторая форма глагола", short: "Глаголы", instr: "Выбери, как глагол звучит в прошедшем времени.",
    items: [
      { id: "contain", t: "contain (содержать) → {{*contained|containt|contain}}" },
      { id: "solution", t: "find (находить) → {{*found|finded|find}} (нашёл)" },
      { id: "comfortable", t: "feel (чувствовать) → {{*felt|feeled|feel}} (чувствовал)" },
      { id: "discuss", t: "discuss (обсуждать) → {{*discussed|discusst|discuss}} (обсуждал)" },
      { id: "just", t: "buy (покупать) → {{*bought|buyed|buy}} (купил)" }
    ] },
  { type: "write", title: "Напиши по-английски", short: "Пишем", instr: "Напиши английское слово. Если забыл — вернись к карточкам." }
];
