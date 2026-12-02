// TITLE: Present Perfect vs Past Simple
// EYEBROW: Spotlight 7 Grammar · Module 7
// SUB: «Я уже видел этот фильм» или «Я видел его вчера»? Сначала карта, потом много тренировки — листай вниз.
// BOARD: Твои правила
// LEAD: Каждый правильный ответ — одна точка. Все точки зелёные — правило усвоено. Красная рамка — повтори это правило.
// HOME: index.html
// HUB: have seen или saw? yesterday, ago, last → Past Simple; already, ever, for, since → Present Perfect
const META = { ls: "s7g-m7-pp-ps", cards: false, boardLabel: "Правила", flow: true };
const P = [
  { id: "ps", phrase: "I saw it yesterday.", ru: "Past Simple: точное время в прошлом" },
  { id: "pp", phrase: "I have already seen it.", ru: "Present Perfect: результат, без времени" },
  { id: "exp", phrase: "Have you ever…? — Yes, I went…", ru: "опыт → потом подробности" },
  { id: "fs", phrase: "for / since", ru: "в течение / с (момента)" },
  { id: "mark", phrase: "yesterday, ago, last ≠ already, yet", ru: "слова-маркеры" }
];
const DRILLS = [
  { type: "map", title: "Карта правил: Present Perfect vs Past Simple", short: "Карта", src: "maps/pp-vs-ps.jpg",
    instr: "Посмотри на карту: в чём разница, слова-маркеры и примеры парами. Потом листай вниз." },

  { type: "sort", part: "Часть 1. Маркеры", partSub: "По словам-подсказкам",
    title: "Какое время?", short: "Сортировка",
    instr: "Посмотри на слово-подсказку. Какое время нужно?",
    buckets: ["Past Simple", "Present Perfect"],
    items: [
      { id: "mark", t: "yesterday", b: 0, why: "точное время в прошлом" },
      { id: "mark", t: "already", b: 1, why: "уже — результат" },
      { id: "mark", t: "two days ago", b: 0, why: "ago — назад" },
      { id: "mark", t: "ever / never", b: 1, why: "опыт" },
      { id: "mark", t: "last summer", b: 0, why: "last — прошлый" },
      { id: "mark", t: "yet", b: 1, why: "ещё не / уже?" },
      { id: "mark", t: "in 2019", b: 0, why: "точный год" },
      { id: "mark", t: "just", b: 1, why: "только что" },
      { id: "fs", t: "for five years (и до сих пор)", b: 1, why: "до сих пор → Present Perfect" },
      { id: "fs", t: "since Monday", b: 1, why: "с понедельника до сих пор" }
    ] },

  { type: "gaps", title: "Выбери время", short: "Выбор", keepOrder: true,
    instr: "Выбери Past Simple или Present Perfect.",
    items: [
      { id: "ps", t: "I {{*saw|have seen}} this film yesterday." },
      { id: "pp", t: "I {{*have already seen|already saw}} this film. Let's watch another one." },
      { id: "ps", t: "We {{*visited|have visited}} Paris last summer." },
      { id: "pp", t: "She {{*has just bought|just bought yesterday}} a new phone. Look!" },
      { id: "ps", t: "They {{*lived|have lived}} in Spain in 2019." },
      { id: "fs", t: "They {{*have lived|lived}} in Spain for five years. They love it there." },
      { id: "ps", t: "We {{*finished|have finished}} our homework an hour ago." },
      { id: "pp", t: "He {{*hasn't done|didn't do}} his homework yet." }
    ] },

  { type: "gaps", part: "Часть 2. Как в учебнике", partSub: "Кино (с. 69, упр. 7 и 8)",
    title: "Упражнение из учебника", short: "Учебник", keepOrder: true,
    instr: "Раскрой скобки: Present Perfect или Past Simple. Можно писать коротко: 've, haven't.",
    items: [
      { id: "ps", t: "We [[watched]] (watch) a new comedy last night." },
      { id: "exp", t: "[[Have]] you ever [[watched]] (watch) a thriller?" },
      { id: "pp", t: "They [[haven't finished/have not finished]] (not / finish) making the movie yet." },
      { id: "pp", t: "We [[have already seen/'ve already seen]] (already / see) that film." },
      { id: "ps", t: "He [[started]] (start) reading «The Lord of the Rings» again yesterday." }
    ] },

  { type: "gaps", title: "for или since?", short: "for / since", keepOrder: true,
    instr: "for + сколько времени (two years). since + с какого момента (2015, Monday, I was a child).",
    items: [
      { id: "fs", t: "He has been an actor {{*for|since}} twenty years." },
      { id: "fs", t: "She has known him {{*since|for}} 1996." },
      { id: "fs", t: "Brian has lived in Oslo {{*since|for}} he was a child." },
      { id: "fs", t: "They have worked in the film industry {{*for|since}} fifty years." },
      { id: "fs", t: "She's been upset {{*since|for}} last night." },
      { id: "fs", t: "I've had this bike {{*for|since}} two years." }
    ] },

  { type: "gaps", title: "Интервью со звездой", short: "История", keepOrder: true, layout: "text", pic: "🎬⭐", story: "Interview with a Film Star",
    instr: "Журналист берёт интервью у актрисы. Выбери правильное время.",
    items: [
      { id: "exp", t: "— {{*Have you ever acted|Did you ever act}} in a horror film? — Yes, I have." },
      { id: "ps", t: "— When {{*did you make|have you made}} it? — In 2018." },
      { id: "fs", t: "— How long {{*have you been|were you}} an actress? — For ten years." },
      { id: "pp", t: "— {{*Have you finished|Did you finish}} your new film yet? — Not yet, but soon!" },
      { id: "ps", t: "— Where {{*did you meet|have you met}} your husband? — We met on a film set in Italy." },
      { id: "pp", t: "— What's your news? — I {{*have just won|just won yesterday}} a prize!" }
    ] },

  { type: "tf", title: "Найди ошибку", short: "Ошибки",
    instr: "Верно или неверно? Если неверно — посмотри правильный вариант.",
    items: [
      { id: "ps", t: "I have seen this film yesterday.", ok: false, fix: "I saw this film yesterday.", why: "yesterday → Past Simple" },
      { id: "pp", t: "We have already visited Paris.", ok: true },
      { id: "ps", t: "She has bought a phone last week.", ok: false, fix: "She bought a phone last week.", why: "last week → Past Simple" },
      { id: "fs", t: "I've known her since five years.", ok: false, fix: "I've known her for five years.", why: "срок → for" },
      { id: "exp", t: "Have you ever been to Italy? — Yes, I went there in 2020.", ok: true },
      { id: "mark", t: "Did you finish your homework yet?", ok: false, fix: "Have you finished your homework yet?", why: "yet → Present Perfect" }
    ] },

  { type: "translate", title: "Скажи по-английски", short: "Перевод",
    instr: "Скажи вслух, потом напиши. Проверка смотрит на время глагола.",
    items: [
      { id: "ps", ru: "Я видел его вчера.", en: "I saw him yesterday.", key: "saw him", hint: "saw" },
      { id: "pp", ru: "Я уже видел этот фильм.", en: "I have already seen this film.", key: "have already seen|'ve already seen", hint: "have already seen" },
      { id: "fs", ru: "Мы живём здесь с 2015 года.", en: "We have lived here since 2015.", key: "have lived here since|'ve lived here since|have been living here since", hint: "have lived … since" },
      { id: "exp", ru: "Ты когда-нибудь пробовал суши?", en: "Have you ever tried sushi?", key: "have you ever tried", hint: "Have you ever tried…?" },
      { id: "mark", ru: "Он ушёл час назад.", en: "He left an hour ago.", key: "left an hour ago", hint: "left … ago" },
      { id: "pp", ru: "Она ещё не позвонила.", en: "She hasn't called yet.", key: "hasn't (called|phoned|rung)|has not (called|phoned|rung)", hint: "hasn't called yet" }
    ] }
];
