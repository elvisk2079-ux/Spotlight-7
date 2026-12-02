// TITLE: to do или doing? remember, forget, stop
// EYEBROW: Spotlight 7 Grammar · Module 9
// SUB: I'd like to go, I enjoy going — и коварные remember / forget / stop, у которых смысл меняется. Правило и много тренировки — листай вниз.
// BOARD: Твои правила
// LEAD: Каждый правильный ответ — одна точка. Все точки зелёные — правило усвоено. Красная рамка — повтори это правило.
// HOME: index.html
// HUB: would like to, enjoy / love + -ing, remember / forget / stop + to или -ing
const META = { ls: "s7g-m9-to-ing", cards: false, boardLabel: "Правила", flow: true };
const P = [
  { id: "to", phrase: "would like to, want to, decide to", ru: "после этих — to + V" },
  { id: "purp", phrase: "I went out to buy bread.", ru: "to — «чтобы» (цель)" },
  { id: "ing", phrase: "enjoy / love / hate + -ing", ru: "после этих — V-ing" },
  { id: "prep", phrase: "good at swimming", ru: "после предлога — V-ing" },
  { id: "rem", phrase: "remember to lock / remember lending", ru: "не забыть / помнить, что было" },
  { id: "forget", phrase: "forget to call / never forget driving", ru: "забыть сделать / не забыть случай" },
  { id: "stop", phrase: "stop to admire / stop eating", ru: "остановиться, чтобы / перестать" }
];
const DRILLS = [
  { type: "rule", title: "Запомни!", short: "Правило",
    instr: "Прочитай правило. Самое хитрое — последние три блока: смысл меняется!",
    blocks: [
      { h: "to + V", lines: [
        ["I *would like to give* you a present.", "после would like, want, decide, hope, plan"],
        ["He uses his car *to go* to work.", "to = чтобы (цель)"],
        ["I am glad *to see* you.", "после прилагательных-чувств"] ] },
      { h: "V-ing", lines: [
        ["I *enjoy reading*. She *loves dancing*.", "после like, love, enjoy, hate, don't mind"],
        ["I'm good *at swimming*. Thank you *for helping*.", "после предлогов"],
        ["Let's *go shopping*!", "go + -ing"] ] },
      { h: "remember", lines: [
        ["Chris always *remembers to lock* the door.", "remember to — не забыть сделать"],
        ["He didn't *remember lending* me his pen.", "remember -ing — помнить, что это было"] ] },
      { h: "forget", lines: [
        ["I *forgot to call* Mr Jones.", "forget to — забыть сделать"],
        ["We'll never *forget driving* in that snowstorm.", "forget -ing — забыть случай из прошлого"] ] },
      { h: "stop", warn: true, lines: [
        ["We *stopped to admire* the view.", "stop to — остановиться, чтобы…"],
        ["You should *stop eating* sweets.", "stop -ing — перестать делать"] ] }
    ] },

  { type: "gaps", part: "Часть 1. to или -ing?", partSub: "После каких глаголов что",
    title: "to или -ing?", short: "to / -ing", keepOrder: true,
    instr: "Выбери правильную форму.",
    items: [
      { id: "to", t: "I would like {{*to buy|buying}} a new bike." },
      { id: "ing", t: "My sister enjoys {{*dancing|to dance}}." },
      { id: "to", t: "We decided {{*to go|going}} to the seaside." },
      { id: "ing", t: "I hate {{*getting|to getting}} up early." },
      { id: "prep", t: "Tom is good at {{*drawing|to draw}}." },
      { id: "purp", t: "I went to the shop {{*to buy|buying}} some milk." },
      { id: "ing", t: "Let's go {{*shopping|to shop}} on Saturday!" },
      { id: "prep", t: "Thank you for {{*helping|to help}} me." },
      { id: "to", t: "I'm glad {{*to see|seeing}} you!" },
      { id: "ing", t: "Do you mind {{*opening|to open}} the window?" }
    ] },

  { type: "gaps", part: "Часть 2. remember, forget, stop", partSub: "Смысл меняется!",
    title: "Не забыть или помнить?", short: "remember / forget", keepOrder: true,
    instr: "remember / forget TO — сделать (или не сделать) дело. remember / forget -ING — помнить (или забыть) то, что уже было.",
    items: [
      { id: "rem", t: "Please remember {{*to feed|feeding}} the cat while I'm away." },
      { id: "rem", t: "I remember {{*meeting|to meet}} her at a party years ago." },
      { id: "forget", t: "Oh no! I forgot {{*to bring|bringing}} my homework!" },
      { id: "forget", t: "I'll never forget {{*seeing|to see}} the sea for the first time." },
      { id: "rem", t: "Did you remember {{*to lock|locking}} the door?" },
      { id: "forget", t: "Don't forget {{*to call|calling}} Granny tonight." }
    ] },

  { type: "gaps", title: "Остановиться или перестать?", short: "stop", keepOrder: true,
    instr: "stop TO do — остановиться, чтобы сделать. stop DOING — перестать делать.",
    items: [
      { id: "stop", t: "You should stop {{*eating|to eat}} so many sweets." },
      { id: "stop", t: "We stopped {{*to admire|admiring}} the view from the mountain." },
      { id: "stop", t: "Stop {{*talking|to talk}}! The film has started." },
      { id: "stop", t: "Dad stopped the car {{*to buy|buying}} some water." },
      { id: "stop", t: "It has stopped {{*raining|to rain}}. Let's go out!" }
    ] },

  { type: "gaps", title: "Забывчивый дедушка", short: "История", keepOrder: true, layout: "text", pic: "👴🔑", story: "Forgetful Grandad",
    instr: "Раскрой скобки: to + V или V-ing.",
    items: [
      { id: "forget", t: "My grandad often forgets [[to take]] (take) his keys." },
      { id: "rem", t: "But he always remembers [[to buy]] (buy) me ice cream!" },
      { id: "rem", t: "He remembers [[meeting]] (meet) Granny at a dance in 1975." },
      { id: "ing", t: "He loves [[telling]] (tell) stories about his life." },
      { id: "stop", t: "Yesterday we were walking in the park and he stopped [[to feed]] (feed) the ducks." },
      { id: "stop", t: "Then he stopped [[walking]] (walk) because he was tired, and we sat on a bench." }
    ] },

  { type: "tf", title: "Найди ошибку", short: "Ошибки",
    instr: "Верно или неверно? Если неверно — посмотри правильный вариант.",
    items: [
      { id: "ing", t: "I enjoy to swim.", ok: false, fix: "I enjoy swimming.", why: "enjoy + -ing" },
      { id: "to", t: "I'd like to go home.", ok: true },
      { id: "prep", t: "She is good at sing.", ok: false, fix: "She is good at singing.", why: "после предлога — -ing" },
      { id: "forget", t: "Don't forget buying bread!", ok: false, fix: "Don't forget to buy bread!", why: "не забудь сделать → to" },
      { id: "stop", t: "Please stop shouting.", ok: true },
      { id: "prep", t: "I'm interested in learning Spanish.", ok: true },
      { id: "purp", t: "We went to the park to play football.", ok: true },
      { id: "purp", t: "He went out for buy a newspaper.", ok: false, fix: "He went out to buy a newspaper.", why: "чтобы → to" }
    ] },

  { type: "translate", title: "Скажи по-английски", short: "Перевод",
    instr: "Скажи вслух, потом напиши. Проверка смотрит на to или -ing.",
    items: [
      { id: "to", ru: "Я бы хотел пойти в кино.", en: "I would like to go to the cinema.", key: "like to go", hint: "would like to go" },
      { id: "ing", ru: "Я люблю читать.", en: "I love reading.", key: "love reading|like reading|enjoy reading", hint: "love reading" },
      { id: "rem", ru: "Не забудь закрыть дверь. (Помни…)", en: "Remember to lock the door.", key: "remember to (lock|close|shut)", hint: "Remember to lock…" },
      { id: "forget", ru: "Я забыл позвонить бабушке.", en: "I forgot to call Granny.", key: "forgot to (call|phone|ring)", hint: "forgot to call" },
      { id: "stop", ru: "Перестань есть столько сладкого.", en: "Stop eating so many sweets.", key: "stop eating", hint: "stop eating" },
      { id: "purp", ru: "Я пошёл в магазин, чтобы купить хлеб.", en: "I went to the shop to buy bread.", key: "to buy (some )?bread", hint: "to buy bread" }
    ] }
];
