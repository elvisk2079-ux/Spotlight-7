// TITLE: Order of Adjectives
// EYEBROW: Spotlight 7 Grammar · Module 3
// SUB: a lovely little old white cat — в каком порядке ставить прилагательные? Сначала карта с правилом, потом много тренировки — листай вниз.
// BOARD: Твои правила
// LEAD: Каждый правильный ответ — одна точка. Все точки зелёные — правило усвоено. Красная рамка — повтори это правило.
// HOME: index.html
// HUB: мнение → размер → возраст → форма → цвет → происхождение → материал
const META = { ls: "s7g-m3-adj-order", cards: false, boardLabel: "Правила", flow: true };
const P = [
  { id: "op", phrase: "nice, beautiful, kind", ru: "мнение — первым" },
  { id: "size", phrase: "big, small, tall", ru: "размер / рост" },
  { id: "age", phrase: "old, young, new", ru: "возраст" },
  { id: "col", phrase: "red, blue, dark", ru: "цвет" },
  { id: "orig", phrase: "Italian, Russian, French", ru: "происхождение" },
  { id: "mat", phrase: "wooden, silk, leather", ru: "материал — последним" },
  { id: "link", phrase: "She looks happy.", ru: "после be / look / smell" }
];
const DRILLS = [
  { type: "map", title: "Карта правил: Order of Adjectives", short: "Карта", src: "maps/order-of-adjectives.jpg",
    instr: "Посмотри на карту. Главное — блок 4: Opinion → Size → Age → Shape → Colour → Origin → Material → Noun." },

  { type: "mcq", title: "Какое слово первым?", short: "Первым",
    instr: "Выбери правильный порядок.",
    items: [
      { id: "op", q: "красивый старый мост", o: ["a beautiful old bridge", "an old beautiful bridge"], why: "мнение → возраст" },
      { id: "size", q: "маленький круглый стол", o: ["a small round table", "a round small table"], why: "размер → форма" },
      { id: "orig", q: "дорогая итальянская машина", o: ["an expensive Italian car", "an Italian expensive car"], why: "мнение → происхождение" },
      { id: "col", q: "милый белый кот", o: ["a lovely white cat", "a white lovely cat"], why: "мнение → цвет" },
      { id: "mat", q: "большой деревянный дом", o: ["a big wooden house", "a wooden big house"], why: "размер → материал" },
      { id: "age", q: "высокий молодой спортсмен", o: ["a tall young athlete", "a young tall athlete"], why: "рост → возраст" },
      { id: "mat", q: "синий шёлковый шарф", o: ["a blue silk scarf", "a silk blue scarf"], why: "цвет → материал" },
      { id: "orig", q: "старая русская деревянная кукла", o: ["an old Russian wooden doll", "a wooden old Russian doll", "a Russian old wooden doll"], why: "возраст → происхождение → материал" }
    ] },

  { type: "order", title: "Поставь прилагательные по порядку", short: "Порядок",
    instr: "Нажимай на слова в правильном порядке. Подсказка по-русски.",
    items: [
      { id: "op", q: "милая маленькая собачка", s: "a lovely little dog" },
      { id: "age", q: "большая старая книга", s: "a big old book" },
      { id: "col", q: "красивое длинное красное платье", s: "a beautiful long red dress" },
      { id: "orig", q: "новый японский телефон", s: "a new Japanese phone" },
      { id: "mat", q: "маленькая кожаная сумка", s: "a small leather bag" },
      { id: "size", q: "огромный круглый торт", s: "a huge round cake" },
      { id: "orig", q: "добрый пожилой французский учитель", s: "a kind elderly French teacher" }
    ] },

  { type: "gaps", title: "Упражнение из учебника", short: "Учебник", keepOrder: true,
    instr: "Как в учебнике (с. 29, упр. 5): опиши людей. Выбери правильный порядок.",
    items: [
      { id: "op", t: "Bob is {{*an excellent young American|a young excellent American|an American young excellent}} athlete." },
      { id: "orig", t: "Mr Brown is {{*a kind elderly French|a French kind elderly|an elderly French kind}} teacher." },
      { id: "age", t: "Sandy is {{*a patient middle-aged British|a British patient middle-aged|a middle-aged British patient}} colleague." },
      { id: "size", t: "Boris Schwartz is {{*a tall young German|a German tall young|a young German tall}} tennis player." }
    ] },

  { type: "gaps", title: "Странный магазин", short: "История", keepOrder: true, layout: "text", pic: "🛍️🦄", story: "The Strangest Shop in Town",
    instr: "В этом магазине продаются удивительные вещи. Выбери правильный порядок.",
    items: [
      { id: "op", t: "Yesterday I found {{*a funny little old|an old funny little|a little old funny}} shop in our street." },
      { id: "col", t: "In the window there was {{*a big pink plastic|a plastic pink big|a pink big plastic}} unicorn." },
      { id: "mat", t: "On the shelf I saw {{*a small round glass|a glass small round|a round glass small}} ball with snow inside." },
      { id: "orig", t: "The shop owner was wearing {{*a strange black Mexican|a Mexican black strange|a black strange Mexican}} hat." },
      { id: "age", t: "He sold me {{*a beautiful old wooden|a wooden old beautiful|an old wooden beautiful}} box for my mum." },
      { id: "link", t: "Mum was very happy. She looked {{*happy|happily}} all evening!" }
    ] },

  { type: "gaps", title: "Где стоит прилагательное?", short: "be / look", keepOrder: true,
    instr: "Прилагательное стоит перед существительным (a big room) или после be, look, smell, sound, feel, taste (The soup smells good).",
    items: [
      { id: "link", t: "The soup smells {{*good|well}}." },
      { id: "link", t: "She looks {{*tired|tiredly}} today." },
      { id: "link", t: "This music sounds {{*beautiful|beautifully}}." },
      { id: "link", t: "The cake tastes {{*delicious|deliciously}}." },
      { id: "col", t: "I've got {{*a new green|a green new}} bike." }
    ] },

  { type: "tf", title: "Найди ошибку", short: "Ошибки",
    instr: "Верно или неверно? Если неверно — посмотри правильный вариант.",
    items: [
      { id: "col", t: "She has got a red beautiful dress.", ok: false, fix: "She has got a beautiful red dress.", why: "мнение → цвет" },
      { id: "size", t: "We live in a big old house.", ok: true },
      { id: "mat", t: "I bought a leather black jacket.", ok: false, fix: "I bought a black leather jacket.", why: "цвет → материал" },
      { id: "orig", t: "He drives an Italian fast car.", ok: false, fix: "He drives a fast Italian car.", why: "мнение → происхождение" },
      { id: "op", t: "It's a lovely little café.", ok: true },
      { id: "age", t: "My granny has got a grey old cat.", ok: false, fix: "My granny has got an old grey cat.", why: "возраст → цвет" }
    ] },

  { type: "translate", title: "Скажи по-английски", short: "Перевод",
    instr: "Скажи вслух, потом напиши. Проверка смотрит на порядок прилагательных.",
    items: [
      { id: "op", ru: "красивая большая комната", en: "a beautiful big room", key: "beautiful big room", hint: "beautiful big room" },
      { id: "col", ru: "маленький белый котёнок", en: "a small white kitten", key: "(small|little) white kitten", hint: "small white kitten" },
      { id: "mat", ru: "старый деревянный стул", en: "an old wooden chair", key: "old wooden chair", hint: "old wooden chair" },
      { id: "orig", ru: "новая немецкая машина", en: "a new German car", key: "new german car", hint: "new German car" },
      { id: "size", ru: "высокий молодой мужчина", en: "a tall young man", key: "tall young man", hint: "tall young man" },
      { id: "age", ru: "милая пожилая женщина", en: "a nice elderly woman", key: "(nice|lovely|kind) (elderly|old) woman", hint: "nice elderly woman" }
    ] }
];
