// TITLE: Scorpion in Bunch of Grapes!
// EYEBROW: Spotlight 7 · стр. 36 · 4a · упр. 3 · текст B · News Stories
// SUB: 18 слов из текста про скорпиона – bunch of grapes, deadly, caused panic, inside, bought, while, husband, bravely, caught… Карточки с озвучкой и много заданий.
// BOARD: Твои слова
const META = { ls: "s7-p36-scorpion" };
const P = [
  { id: "scorpion", phrase: "scorpion", ru: "скорпион" },
  { id: "bunch", phrase: "a bunch of grapes", ru: "гроздь винограда" },
  { id: "deadly", phrase: "deadly", ru: "смертельно опасный" },
  { id: "found", phrase: "find", ru: "находить", past: "found" },
  { id: "table", phrase: "kitchen table", ru: "кухонный стол" },
  { id: "cause", phrase: "cause panic", ru: "вызвать панику", past: "caused panic" },
  { id: "think", phrase: "think", ru: "думать", past: "thought" },
  { id: "comeinto", phrase: "come into", ru: "попасть в, войти в", past: "came into" },
  { id: "inside", phrase: "inside", ru: "внутри" },
  { id: "bag", phrase: "bag", ru: "пакет, сумка" },
  { id: "buy", phrase: "buy", ru: "покупать", past: "bought" },
  { id: "while", phrase: "while", ru: "пока, в то время как" },
  { id: "rest", phrase: "the rest of the family", ru: "остальные члены семьи" },
  { id: "hide", phrase: "hide", ru: "прятаться", past: "hid (were hiding)" },
  { id: "husband", phrase: "husband", ru: "муж" },
  { id: "bravely", phrase: "bravely", ru: "храбро, смело" },
  { id: "catch", phrase: "catch", ru: "ловить, поймать", past: "caught" },
  { id: "beast", phrase: "beast", ru: "зверь, чудовище" }
];
const DRILLS = [
  { type: "match", title: "Найди пару", short: "Пары", instr: "Нажми на английское слово, потом на его перевод." },
  { type: "ru2en", title: "Выбери английское слово", short: "Рус → Англ", instr: "Прочитай по-русски и нажми на английское слово." },
  { type: "en2ru", title: "Выбери перевод", short: "Англ → Рус", instr: "Прочитай английское слово и нажми на перевод." },
  { type: "listen", title: "Послушай и выбери перевод", short: "Слушаем", instr: "Нажми 🔊, послушай слово и выбери перевод. Если не понял на слух — нажми «показать слово»." },
  { type: "letters", title: "Собери слово из букв", short: "Буквы", instr: "Нажимай на буквы по порядку, чтобы получилось английское слово.",
    ids: ["scorpion", "deadly", "found", "think", "inside", "bag", "buy", "while", "hide", "husband", "bravely", "catch", "beast"] },
  { type: "order", title: "Собери фразу из текста", short: "Фразы", instr: "Нажимай на слова по порядку, чтобы получилась фраза из текста.",
    items: [
      { id: "bunch", q: "скорпион в грозди винограда", s: "a scorpion in a bunch of grapes" },
      { id: "table", q: "найден на кухонном столе", s: "found on a kitchen table" },
      { id: "cause", q: "вызвал панику в семье", s: "caused panic for a family" },
      { id: "inside", q: "внутри пакета с виноградом", s: "inside a bag of grapes" },
      { id: "buy", q: "она купила в супермаркете", s: "she bought at the supermarket" },
      { id: "rest", q: "пока остальные прятались", s: "while the rest of the family were hiding" },
      { id: "catch", q: "её муж храбро поймал зверя", s: "her husband bravely caught the beast" }
    ] },
  { type: "gaps", title: "Вставь слово", short: "Предложения", instr: "Прочитай перевод и выбери слово для пропуска.",
    items: [
      { id: "scorpion", t: "Скорпион живёт в пустыне. — A {{*scorpion|husband|bag}} lives in the desert." },
      { id: "bunch", t: "Я купил гроздь винограда. — I bought a {{*bunch|bag|beast}} of grapes." },
      { id: "deadly", t: "Эта змея смертельно опасна. — This snake is {{*deadly|bravely|inside}}." },
      { id: "found", t: "Я нашёл ключи. — I {{*found|bought|caught}} my keys." },
      { id: "table", t: "Чашка на кухонном столе. — The cup is on the kitchen {{*table|bag|beast}}." },
      { id: "cause", t: "Мышь вызвала панику. — The mouse caused {{*panic|bag|beast}}." },
      { id: "think", t: "Я думаю, это кошка. — I {{*think|hide|catch}} it's a cat." },
      { id: "comeinto", t: "Птица залетела в комнату. — A bird came {{*into|from|off}} the room." },
      { id: "inside", t: "Внутри коробки игрушка. — There is a toy {{*inside|while|bravely}} the box." },
      { id: "bag", t: "Положи яблоки в пакет. — Put the apples in the {{*bag|beast|table}}." },
      { id: "buy", t: "Мама покупает хлеб. — Mum {{*buys|catches|hides}} bread." },
      { id: "while", t: "Я читал, пока он спал. — I read {{*while|inside|so}} he was sleeping." },
      { id: "rest", t: "Остальная семья была дома. — The {{*rest|bunch|beast}} of the family was at home." },
      { id: "hide", t: "Кот прячется под кроватью. — The cat {{*hides|buys|thinks}} under the bed." },
      { id: "husband", t: "Её муж — пилот. — Her {{*husband|scorpion|beast}} is a pilot." },
      { id: "bravely", t: "Пожарный храбро вошёл в дом. — The fireman {{*bravely|deadly|inside}} went into the house." },
      { id: "catch", t: "Поймай мяч! — {{*Catch|Hide|Buy}} the ball!" },
      { id: "beast", t: "Красавица и Чудовище. — Beauty and the {{*Beast|Bag|Husband}}." }
    ] },
  { type: "tf", title: "Верно или неверно? (по тексту)", short: "Верно?", instr: "Прочитай фразу и перевод. Так написано в тексте?",
    items: [
      { id: "table", t: "The scorpion was found on a kitchen table. (Скорпиона нашли на кухонном столе.)", ok: true },
      { id: "cause", t: "The scorpion caused panic. (Скорпион вызвал панику.)", ok: true },
      { id: "buy", t: "Michelle bought the grapes at the market. (Мишель купила виноград на рынке.)", ok: false, fix: "She bought the grapes at the supermarket." },
      { id: "rest", t: "The rest of the family were hiding. (Остальные члены семьи прятались.)", ok: true },
      { id: "catch", t: "Michelle caught the beast. (Мишель поймала зверя.)", ok: false, fix: "Mrs Smith's husband bravely caught the beast." }
    ] },
  { type: "gaps", title: "Вторая форма глагола", short: "Глаголы", instr: "Выбери, как глагол звучит в прошедшем времени.",
    items: [
      { id: "found", t: "find (находить) → {{*found|finded|find}} (нашли)" },
      { id: "cause", t: "cause (вызывать) → {{*caused|causet|cause}} (вызвал)" },
      { id: "think", t: "think (думать) → {{*thought|thinked|think}} (думала)" },
      { id: "comeinto", t: "come (приходить) → {{*came|comed|come}} (пришёл)" },
      { id: "buy", t: "buy (покупать) → {{*bought|buyed|buy}} (купила)" },
      { id: "hide", t: "hide (прятаться) → {{*hid|hided|hide}} (спрятались)" },
      { id: "catch", t: "catch (ловить) → {{*caught|catched|catch}} (поймал)" }
    ] },
  { type: "write", title: "Напиши по-английски", short: "Пишем", instr: "Напиши английское слово. Если забыл — вернись к карточкам." }
];
