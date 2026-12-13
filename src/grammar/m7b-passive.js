// TITLE: Passive Voice: is made, was built
// EYEBROW: Spotlight 7 Grammar · Module 7
// SUB: Страдательный залог: важно не кто сделал, а что сделали. The film was made in 2013. Правило, упражнение из учебника и много тренировки — листай вниз.
// BOARD: Твои правила
// LEAD: Каждый правильный ответ — одна точка. Все точки зелёные — правило усвоено. Красная рамка — повтори это правило.
// HOME: index.html
// HUB: am / is / are + V3, was / were + V3, by
const META = { ls: "s7g-m7-passive", cards: false, boardLabel: "Правила", flow: true };
const P = [
  { id: "pres", phrase: "is / are + V3", ru: "Present Simple Passive" },
  { id: "past", phrase: "was / were + V3", ru: "Past Simple Passive" },
  { id: "v3", phrase: "made, written, built", ru: "третья форма (V3)" },
  { id: "by", phrase: "by Tom / with a pencil", ru: "кем / чем сделано" },
  { id: "neg", phrase: "wasn't asked / Was it made…?", ru: "отрицание и вопрос" },
  { id: "act", phrase: "Tom wrote → was written by Tom", ru: "актив → пассив" }
];
const DRILLS = [
  { type: "map", title: "Карта правил: Passive Voice", short: "Карта", src: "maps/passive.jpg",
    instr: "Сначала внимательно посмотри на карту с правилом. Потом листай вниз и делай задания." },

  { type: "rule", title: "Запомни!", short: "Правило",
    instr: "Прочитай правило. В пассиве главное — что сделали, а не кто.",
    blocks: [
      { h: "Формула: to be + V3", lines: [
        ["The letters *are written* by Sam.", "Present Simple: am / is / are + V3"],
        ["The film *was made* by Universal Pictures.", "Past Simple: was / were + V3"],
        ["The streets *are covered* with snow.", "Улицы покрыты снегом."] ] },
      { h: "Актив → Пассив", lines: [
        ["Tom *wrote* a book. → The book *was written by* Tom.", "Том написал книгу. → Книга была написана Томом."],
        ["Pam *cooks* dinner. → Dinner *is cooked by* Pam.", ""] ] },
      { h: "by или with?", lines: [
        ["The town was ruined *by* a tsunami.", "by — кем / чем (кто сделал)"],
        ["The picture was drawn *with* a pencil.", "with — инструмент"] ] },
      { h: "Отрицание и вопрос", lines: [
        ["I *wasn't* asked. *Was* it *made* in Russia?", "not и вопрос — с was / were / is / are"] ] },
      { h: "Ловушка!", warn: true, lines: [
        ["✗ The film was make in 2013.  ✓ The film was *made*.", "только V3"],
        ["✗ The cakes was eaten.  ✓ The cakes *were* eaten.", "много → were / are"] ] }
    ] },

  { type: "gaps", part: "Часть 1. Формы", partSub: "V3 и to be",
    title: "Третья форма", short: "V3",
    instr: "Впиши третью форму глагола (V3).",
    items: [
      { id: "v3", t: "make → [[made]]" },
      { id: "v3", t: "write → [[written]]" },
      { id: "v3", t: "build → [[built]]" },
      { id: "v3", t: "show → [[shown/showed]]" },
      { id: "v3", t: "steal → [[stolen]]" },
      { id: "v3", t: "sell → [[sold]]" },
      { id: "v3", t: "speak → [[spoken]]" },
      { id: "v3", t: "grow → [[grown]]" },
      { id: "v3", t: "direct → [[directed]]" },
      { id: "v3", t: "invent → [[invented]]" }
    ] },

  { type: "gaps", title: "is / are или was / were?", short: "to be", keepOrder: true,
    instr: "Сейчас, всегда → is / are. В прошлом → was / were. Один предмет → is / was, много → are / were.",
    items: [
      { id: "pres", t: "English {{*is|are}} spoken all over the world." },
      { id: "pres", t: "These toys {{*are|is}} made in China." },
      { id: "past", t: "The Eiffel Tower {{*was|were}} built in 1889." },
      { id: "past", t: "Two windows {{*were|was}} broken last night." },
      { id: "pres", t: "Bread {{*is|are}} sold in this shop." },
      { id: "past", t: "America {{*was|were}} discovered by Columbus." },
      { id: "past", t: "The thieves {{*were|was}} caught by the police." },
      { id: "pres", t: "Cheese {{*is|are}} made from milk." }
    ] },

  { type: "gaps", part: "Часть 2. Как в учебнике", partSub: "Кино и театр (с. 69, упр. 6)",
    title: "Упражнение из учебника", short: "Учебник", keepOrder: true,
    instr: "Раскрой скобки: Present или Past Simple Passive. Впиши is / are / was / were + V3.",
    items: [
      { id: "pres", t: "Comedies [[are watched]] (watch) by millions of people." },
      { id: "pres", t: "\"Night at the Museum\" [[is shown]] (show) in many countries." },
      { id: "pres", t: "Shakespeare's plays [[are staged]] (stage) all over the world." },
      { id: "past", t: "\"Romeo and Juliet\" [[was made]] (make) in 2013." },
      { id: "by", t: "It [[was directed]] (direct) by Carlo Carlei." }
    ] },

  { type: "gaps", title: "Великие изобретения", short: "История", keepOrder: true, layout: "text", pic: "💡📞", story: "Great Inventions",
    instr: "Кто это изобрёл? Раскрой скобки в Past Simple Passive и выбери by или with.",
    items: [
      { id: "past", t: "The telephone [[was invented]] (invent) by Alexander Graham Bell in 1876." },
      { id: "past", t: "The first photos [[were taken]] (take) about 200 years ago." },
      { id: "by", t: "\"Harry Potter\" was written {{*by|with}} J. K. Rowling." },
      { id: "by", t: "This picture was painted {{*with|by}} a very thin brush." },
      { id: "past", t: "The first car [[was built]] (build) in Germany." },
      { id: "neg", t: "The pyramids [[weren't built/were not built]] (not / build) by aliens!" }
    ] },

  { type: "mcq", part: "Часть 3. Актив → Пассив", partSub: "Переделай предложение",
    title: "Переделай в пассив", short: "Актив → пассив",
    instr: "Выбери пассивный вариант предложения.",
    items: [
      { id: "act", q: "Tom wrote a book.", o: ["The book was written by Tom.", "The book wrote by Tom.", "The book is written by Tom yesterday."] },
      { id: "act", q: "Pam cooks dinner every day.", o: ["Dinner is cooked by Pam every day.", "Dinner was cook by Pam.", "Dinner cooked Pam every day."] },
      { id: "act", q: "Somebody stole my bike.", o: ["My bike was stolen.", "My bike stolen.", "My bike is steal."] },
      { id: "act", q: "People speak Spanish in Mexico.", o: ["Spanish is spoken in Mexico.", "Spanish was speak in Mexico.", "Spanish are spoken in Mexico."] },
      { id: "neg", q: "They didn't invite me.", o: ["I wasn't invited.", "I didn't invited.", "I weren't invited."] },
      { id: "neg", q: "Did Leonardo paint the Mona Lisa?", o: ["Was the Mona Lisa painted by Leonardo?", "Did the Mona Lisa painted by Leonardo?", "Was the Mona Lisa paint by Leonardo?"] }
    ] },

  { type: "tf", title: "Найди ошибку", short: "Ошибки",
    instr: "Верно или неверно? Если неверно — посмотри правильный вариант.",
    items: [
      { id: "v3", t: "The film was make in 2013.", ok: false, fix: "The film was made in 2013.", why: "make → made" },
      { id: "past", t: "The cakes was eaten.", ok: false, fix: "The cakes were eaten.", why: "много → were" },
      { id: "pres", t: "This car is made in Japan.", ok: true },
      { id: "by", t: "The house was built with my grandad.", ok: false, fix: "The house was built by my grandad.", why: "кем → by" },
      { id: "neg", t: "Was the window broken by Tom?", ok: true },
      { id: "pres", t: "English are spoken here.", ok: false, fix: "English is spoken here.", why: "English → is" }
    ] },

  { type: "translate", title: "Скажи по-английски", short: "Перевод",
    instr: "Скажи вслух, потом напиши. Проверка смотрит на to be + V3.",
    items: [
      { id: "past", ru: "Эта книга была написана в 1990 году.", en: "This book was written in 1990.", key: "was written", hint: "was written" },
      { id: "pres", ru: "Сыр делают из молока.", en: "Cheese is made from milk.", key: "is made", hint: "is made" },
      { id: "by", ru: "Окно разбил Том. (Окно было разбито Томом.)", en: "The window was broken by Tom.", key: "was broken by tom", hint: "was broken by Tom" },
      { id: "neg", ru: "Меня не пригласили.", en: "I wasn't invited.", key: "wasn't invited|was not invited", hint: "wasn't invited" },
      { id: "act", ru: "Эти игрушки сделаны в Китае.", en: "These toys are made in China.", key: "are made", hint: "are made" },
      { id: "v3", ru: "Мой велосипед украли.", en: "My bike was stolen.", key: "was stolen", hint: "was stolen" }
    ] }
];
