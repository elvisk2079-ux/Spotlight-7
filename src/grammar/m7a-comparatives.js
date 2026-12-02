// TITLE: Comparatives & Superlatives
// EYEBROW: Spotlight 7 Grammar · Module 7
// SUB: taller, the tallest, more beautiful, as … as, the more… the better. Сначала карта, потом много тренировки — листай вниз.
// BOARD: Твои правила
// LEAD: Каждый правильный ответ — одна точка. Все точки зелёные — правило усвоено. Красная рамка — повтори это правило.
// HOME: index.html
// HUB: -er / the -est, more / the most, good – better – best, as … as, than
const META = { ls: "s7g-m7-comp", cards: false, boardLabel: "Правила", flow: true };
const P = [
  { id: "er", phrase: "tall → taller → the tallest", ru: "короткие: -er / the -est" },
  { id: "sp", phrase: "big → bigger, happy → happier", ru: "правописание" },
  { id: "more", phrase: "more / the most beautiful", ru: "длинные: more / the most" },
  { id: "irr", phrase: "good → better → best", ru: "исключения" },
  { id: "than", phrase: "taller than", ru: "than — чем" },
  { id: "as", phrase: "as big as / not as … as", ru: "такой же … как / не такой" },
  { id: "the", phrase: "the more…, the better", ru: "чем больше…, тем лучше" }
];
const DRILLS = [
  { type: "map", title: "Карта правил: Comparatives & Superlatives", short: "Карта", src: "maps/comparatives.jpg",
    instr: "Посмотри на карту: как образуются степени, исключения и полезные конструкции. Потом листай вниз." },

  { type: "gaps", part: "Часть 1. Формы", partSub: "-er / -est, more / most, исключения",
    title: "Впиши сравнительную степень", short: "-er / more",
    instr: "Напиши сравнительную степень. Короткие слова — с -er, длинные — с more. Не забудь про правописание!",
    items: [
      { id: "er", t: "tall → [[taller]]" },
      { id: "sp", t: "big → [[bigger]]" },
      { id: "sp", t: "happy → [[happier]]" },
      { id: "more", t: "beautiful → [[more beautiful]]" },
      { id: "irr", t: "good → [[better]]" },
      { id: "irr", t: "bad → [[worse]]" },
      { id: "sp", t: "nice → [[nicer]]" },
      { id: "more", t: "interesting → [[more interesting]]" },
      { id: "sp", t: "hot → [[hotter]]" },
      { id: "er", t: "fast → [[faster]]" },
      { id: "irr", t: "far → [[farther/further]]" },
      { id: "sp", t: "easy → [[easier]]" }
    ] },

  { type: "gaps", title: "Впиши превосходную степень", short: "the -est",
    instr: "Напиши превосходную степень вместе с the.",
    items: [
      { id: "er", t: "tall → [[the tallest]]" },
      { id: "sp", t: "big → [[the biggest]]" },
      { id: "sp", t: "funny → [[the funniest]]" },
      { id: "more", t: "expensive → [[the most expensive]]" },
      { id: "irr", t: "good → [[the best]]" },
      { id: "irr", t: "bad → [[the worst]]" },
      { id: "more", t: "famous → [[the most famous]]" },
      { id: "er", t: "cold → [[the coldest]]" }
    ] },

  { type: "gaps", part: "Часть 2. В предложениях", partSub: "than, the …est, as … as",
    title: "Кто круче?", short: "Сравни", keepOrder: true,
    instr: "Выбери правильную форму.",
    items: [
      { id: "than", t: "Ann is {{*taller|tallest|more tall}} than Kate." },
      { id: "more", t: "This is {{*the most interesting|the interestingest|more interesting}} book in the library." },
      { id: "irr", t: "He is {{*the best|the goodest|better}} player in the team." },
      { id: "than", t: "This city is {{*bigger|biger|more big}} than my town." },
      { id: "irr", t: "My cold is {{*worse|badder|worst}} today than yesterday." },
      { id: "sp", t: "Summer is {{*hotter|hoter|more hot}} than spring." },
      { id: "er", t: "Mount Everest is {{*the highest|the higher|highest}} mountain in the world." },
      { id: "more", t: "Maths is {{*more difficult|difficulter|most difficult}} than English for me." }
    ] },

  { type: "gaps", title: "as … as / not as … as", short: "as … as", keepOrder: true,
    instr: "as big as — такой же большой, как. not as big as — не такой большой, как. Прилагательное в обычной форме!",
    items: [
      { id: "as", t: "My room is as {{*big|bigger|biggest}} as yours." },
      { id: "as", t: "It's not as {{*cold|colder|coldest}} as yesterday." },
      { id: "as", t: "My bag is not as {{*heavy|heavier|heaviest}} as yours." },
      { id: "as", t: "Kate is {{*as|so|than}} clever as her sister." },
      { id: "as", t: "This film isn't as {{*good|better|best}} as the book." }
    ] },

  { type: "gaps", title: "Самые-самые звёзды", short: "История", keepOrder: true, layout: "text", pic: "🌟🎤", story: "The Star Quiz",
    instr: "Викторина о знаменитостях (как в учебнике, с. 66). Впиши правильную форму прилагательного в скобках.",
    items: [
      { id: "more", t: "Who is [[the most famous]] (famous) singer in your country?" },
      { id: "er", t: "Is your favourite actor [[older]] (old) or [[younger]] (young) than your dad?" },
      { id: "irr", t: "Which is [[the best]] (good) film you have ever seen?" },
      { id: "than", t: "In my opinion, football is [[more exciting]] (exciting) than tennis." },
      { id: "sp", t: "The [[funniest]] (funny) comedian I know is my uncle!" },
      { id: "the", t: "The [[more]] you practise, the [[better]] (good) you sing." }
    ] },

  { type: "tf", title: "Найди ошибку", short: "Ошибки",
    instr: "Верно или неверно? Если неверно — посмотри правильный вариант.",
    items: [
      { id: "more", t: "This book is more interesting than that one.", ok: true },
      { id: "irr", t: "She is the goodest student.", ok: false, fix: "She is the best student.", why: "good → the best" },
      { id: "sp", t: "My brother is biger than me.", ok: false, fix: "My brother is bigger than me.", why: "big → bigger" },
      { id: "than", t: "A car is faster that a bike.", ok: false, fix: "A car is faster than a bike.", why: "чем → than" },
      { id: "as", t: "My room is as big as yours.", ok: true },
      { id: "more", t: "It is the most beautifulest city.", ok: false, fix: "It is the most beautiful city.", why: "most + beautiful (без -est)" },
      { id: "the", t: "The more you read, the better you become.", ok: true }
    ] },

  { type: "translate", title: "Скажи по-английски", short: "Перевод",
    instr: "Скажи вслух, потом напиши. Проверка смотрит на степень сравнения.",
    items: [
      { id: "than", ru: "Мой брат выше меня.", en: "My brother is taller than me.", key: "taller than", hint: "taller than" },
      { id: "er", ru: "Это самая высокая гора.", en: "This is the highest mountain.", key: "the highest", hint: "the highest" },
      { id: "more", ru: "Это самый интересный фильм.", en: "This is the most interesting film.", key: "the most interesting", hint: "the most interesting" },
      { id: "irr", ru: "Он лучший игрок в команде.", en: "He is the best player in the team.", key: "the best player", hint: "the best" },
      { id: "as", ru: "Моя сумка не такая тяжёлая, как твоя.", en: "My bag is not as heavy as yours.", key: "(not|isn't) as heavy as", hint: "not as heavy as" },
      { id: "sp", ru: "Сегодня жарче, чем вчера.", en: "Today is hotter than yesterday.", key: "hotter than", hint: "hotter than" },
      { id: "the", ru: "Чем больше ты читаешь, тем лучше.", en: "The more you read, the better.", key: "the more you read,? the better", hint: "The more…, the better" }
    ] }
];
