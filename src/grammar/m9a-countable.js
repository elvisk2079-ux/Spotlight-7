// TITLE: some, any, much, many, a few, a little
// EYEBROW: Spotlight 7 Grammar · Module 9
// SUB: Исчисляемые и неисчисляемые, сколько чего купить и a bottle of water. Сначала карта, потом много тренировки — листай вниз.
// BOARD: Твои правила
// LEAD: Каждый правильный ответ — одна точка. Все точки зелёные — правило усвоено. Красная рамка — повтори это правило.
// HOME: index.html
// HUB: countable / uncountable, some / any, much / many, a lot of, (a) few / (a) little, a bottle of…
const META = { ls: "s7g-m9-quant", cards: false, boardLabel: "Правила", flow: true };
const P = [
  { id: "cu", phrase: "apples / milk", ru: "исчисляемые и неисчисляемые" },
  { id: "some", phrase: "some / any", ru: "some — в утверждении, any — в вопросе и «не»" },
  { id: "many", phrase: "many / much", ru: "many — штуки, much — вещество" },
  { id: "lot", phrase: "a lot of / lots of", ru: "много (в утверждениях)" },
  { id: "few", phrase: "a few / a little", ru: "несколько / немного" },
  { id: "pack", phrase: "a bottle of, a loaf of", ru: "упаковки и порции" }
];
const DRILLS = [
  { type: "map", title: "Карта правил: Countable & Uncountable Nouns", short: "Карта", src: "maps/countable.jpg",
    instr: "Посмотри на карту: что можно посчитать, some / any, much / many, a lot of, (a) few / (a) little и упаковки. Потом листай вниз." },

  { type: "sort", part: "Часть 1. Можно посчитать?", partSub: "Исчисляемые и неисчисляемые",
    title: "Можно посчитать?", short: "Сортировка",
    instr: "Можно сказать «два …»? Тогда исчисляемое. Нельзя — неисчисляемое.",
    buckets: ["можно посчитать", "нельзя посчитать"],
    items: [
      { id: "cu", t: "apple", b: 0, why: "two apples" },
      { id: "cu", t: "milk", b: 1, why: "two milks ✗ → some milk" },
      { id: "cu", t: "egg", b: 0, why: "three eggs" },
      { id: "cu", t: "rice", b: 1, why: "some rice" },
      { id: "cu", t: "banana", b: 0, why: "two bananas" },
      { id: "cu", t: "butter", b: 1, why: "some butter" },
      { id: "cu", t: "money", b: 1, why: "some money (а вот coins — можно)" },
      { id: "cu", t: "lemon", b: 0, why: "a few lemons" },
      { id: "cu", t: "bread", b: 1, why: "a loaf of bread" },
      { id: "cu", t: "pen", b: 0, why: "many pens" }
    ] },

  { type: "gaps", part: "Часть 2. some, any, much, many, a lot of", partSub: "Сколько?",
    title: "some или any?", short: "some / any", keepOrder: true,
    instr: "some — в утверждениях и просьбах (Would you like some…?). any — в вопросах и отрицаниях.",
    items: [
      { id: "some", t: "We need {{*some|any}} bananas and some milk." },
      { id: "some", t: "Is there {{*any|some}} cheese in the fridge?" },
      { id: "some", t: "There isn't {{*any|some}} juice left." },
      { id: "some", t: "Would you like {{*some|any}} tea?" },
      { id: "some", t: "I've got {{*some|any}} good news!" },
      { id: "some", t: "Have you got {{*any|some}} brothers or sisters?" }
    ] },

  { type: "gaps", title: "much или many?", short: "much / many", keepOrder: true,
    instr: "many + то, что можно посчитать (pens, apples). much + то, что нельзя (Coke, time, money).",
    items: [
      { id: "many", t: "I haven't got {{*many|much}} pens." },
      { id: "many", t: "I don't drink {{*much|many}} Coke." },
      { id: "many", t: "How {{*much|many}} money have you got?" },
      { id: "many", t: "How {{*many|much}} apples do we need for the pie?" },
      { id: "many", t: "Is there {{*much|many}} tea in the pot?" },
      { id: "lot", t: "She has got {{*a lot of|much}} toys." },
      { id: "lot", t: "There's {{*lots of|many}} rice in the bowl." },
      { id: "many", t: "There weren't {{*many|much}} people at the party." }
    ] },

  { type: "gaps", title: "a few или a little?", short: "few / little", keepOrder: true,
    instr: "a few — несколько (штук). a little — немного (вещества, времени). few / little без a — мало.",
    items: [
      { id: "few", t: "We've got {{*a few|a little}} lemons. We can make a lemon pie." },
      { id: "few", t: "I need {{*a little|a few}} time to think." },
      { id: "few", t: "Can I have {{*a little|a few}} milk in my tea, please?" },
      { id: "few", t: "I've got {{*a few|a little}} friends in Moscow." },
      { id: "few", t: "You must be quick. You have {{*little|few}} time." },
      { id: "few", t: "We've got {{*few|little}} lemons. We need to buy some." }
    ] },

  { type: "mcq", part: "Часть 3. Упаковки и порции", partSub: "a bottle of water, a loaf of bread",
    title: "Что во что?", short: "Упаковки",
    instr: "Выбери правильную упаковку.",
    items: [
      { id: "pack", q: "🥖 a ___ of bread", o: ["loaf", "bottle", "bar"] },
      { id: "pack", q: "💧 a ___ of water", o: ["bottle", "slice", "loaf"] },
      { id: "pack", q: "🍫 a ___ of chocolate", o: ["bar", "cup", "carton"] },
      { id: "pack", q: "🧃 a ___ of juice", o: ["carton", "loaf", "slice"] },
      { id: "pack", q: "🧀 a ___ of cheese", o: ["slice", "bottle", "cup"] },
      { id: "pack", q: "☕ a ___ of tea", o: ["cup", "bar", "loaf"] },
      { id: "pack", q: "🍝 a ___ of pasta", o: ["packet", "glass", "slice"] },
      { id: "pack", q: "🍚 a ___ of rice", o: ["bowl", "bar", "loaf"] }
    ] },

  { type: "gaps", title: "Список покупок", short: "История", keepOrder: true, layout: "text", pic: "🛒📝", story: "The Crazy Shopping List",
    instr: "Папа пошёл в магазин со списком младшей сестры. Выбери правильное слово.",
    items: [
      { id: "pack", t: "Dad, please buy a {{*loaf|bottle}} of bread and two {{*bars|slices}} of chocolate." },
      { id: "many", t: "We don't need {{*much|many}} milk, but we need {{*many|much}} eggs — twelve!" },
      { id: "some", t: "And please get {{*some|any}} ice cream. We haven't got {{*any|some}} at home." },
      { id: "few", t: "Buy {{*a few|a little}} bananas for the monkey — I mean, for my brother!" },
      { id: "lot", t: "And {{*a lot of|much}} sweets. A LOT!" },
      { id: "cu", t: "Dad came home with two {{*cartons of juice|juices cartons}} and no sweets. Oh, Dad!" }
    ] },

  { type: "tf", title: "Найди ошибку", short: "Ошибки",
    instr: "Верно или неверно? Если неверно — посмотри правильный вариант.",
    items: [
      { id: "cu", t: "Can I have two butters?", ok: false, fix: "Can I have some butter?", why: "butter не считается" },
      { id: "many", t: "How much apples have you got?", ok: false, fix: "How many apples have you got?", why: "apples — считаем → many" },
      { id: "some", t: "Is there any milk?", ok: true },
      { id: "some", t: "I haven't got some money.", ok: false, fix: "I haven't got any money.", why: "отрицание → any" },
      { id: "few", t: "I need a little time.", ok: true },
      { id: "lot", t: "She has a lot of friends.", ok: true },
      { id: "few", t: "We've got a little eggs.", ok: false, fix: "We've got a few eggs.", why: "яйца считаем → a few" }
    ] },

  { type: "translate", title: "Скажи по-английски", short: "Перевод",
    instr: "Скажи вслух, потом напиши. Проверка смотрит на главное слово.",
    items: [
      { id: "some", ru: "Хочешь чаю?", en: "Would you like some tea?", key: "some tea", hint: "some tea" },
      { id: "many", ru: "Сколько яблок тебе нужно?", en: "How many apples do you need?", key: "how many apples", hint: "How many…?" },
      { id: "many", ru: "Сколько у тебя денег?", en: "How much money have you got?", key: "how much money", hint: "How much money…?" },
      { id: "few", ru: "У меня есть несколько друзей.", en: "I have a few friends.", key: "a few friends", hint: "a few" },
      { id: "pack", ru: "Купи, пожалуйста, бутылку воды.", en: "Please buy a bottle of water.", key: "a bottle of water", hint: "a bottle of water" },
      { id: "lot", ru: "У неё много игрушек.", en: "She has a lot of toys.", key: "a lot of toys|lots of toys", hint: "a lot of" },
      { id: "cu", ru: "Нам нужно немного масла.", en: "We need some butter.", key: "some butter|a little butter", hint: "some butter" }
    ] }
];
