// TITLE: Present Perfect Continuous
// EYEBROW: Spotlight 7 Grammar · Module 8
// SUB: I have been waiting for an hour! Действие началось в прошлом и всё ещё длится — или только что закончилось и видны следы. Сначала карта, потом тренировка.
// BOARD: Твои правила
// LEAD: Каждый правильный ответ — одна точка. Все точки зелёные — правило усвоено. Красная рамка — повтори это правило.
// HOME: index.html
// HUB: have / has been + V-ing, for, since, how long; видно по следам
const META = { ls: "s7g-m8-ppc", cards: false, boardLabel: "Правила", flow: true };
const P = [
  { id: "form", phrase: "have / has been + V-ing", ru: "как образуется" },
  { id: "neg", phrase: "haven't been / Has he been…?", ru: "отрицание, вопрос, ответ" },
  { id: "dur", phrase: "for two hours / since 9", ru: "длится до сих пор" },
  { id: "hl", phrase: "How long have you been…?", ru: "как долго?" },
  { id: "trace", phrase: "Your hands are dirty — you've been painting.", ru: "видно по следам" },
  { id: "state", phrase: "I have known (не been knowing)", ru: "глаголы состояния — без -ing" }
];
const DRILLS = [
  { type: "map", title: "Карта правил: Present Perfect Continuous", short: "Карта", src: "maps/ppc.jpg",
    instr: "Посмотри на карту: когда употребляется, как образуется, слова-маркеры и чем отличается от Present Perfect. Потом листай вниз." },

  { type: "gaps", part: "Часть 1. Форма", partSub: "have / has been + V-ing",
    title: "have been или has been?", short: "have / has", keepOrder: true,
    instr: "I, you, we, they → have been. He, she, it → has been. Потом глагол с -ing.",
    items: [
      { id: "form", t: "I {{*have been|has been|am been}} studying English for two hours." },
      { id: "form", t: "She {{*has been|have been|is been}} playing the piano since morning." },
      { id: "form", t: "We have been {{*waiting|wait|waited}} for the bus for 20 minutes." },
      { id: "form", t: "He has been {{*working|work|worked}} hard lately." },
      { id: "neg", t: "I {{*haven't|hasn't|didn't}} been sleeping well recently." },
      { id: "neg", t: "{{*Have|Has|Did}} you been crying? — No, I haven't." },
      { id: "neg", t: "{{*Has|Have|Is}} it been raining all day? — Yes, it {{*has|have|is}}." },
      { id: "form", t: "They {{*have been|has been}} living here since 2019." },
      { id: "state", t: "I {{*have had|have been having}} this phone for two years." }
    ] },

  { type: "gaps", title: "Впиши форму", short: "Впиши",
    instr: "Впиши глагол в Present Perfect Continuous. Можно коротко: 've been, 's been.",
    keepOrder: true,
    items: [
      { id: "dur", t: "I [[have been reading/'ve been reading]] (read) this book for a week." },
      { id: "dur", t: "My dad [[has been driving/'s been driving]] (drive) for six hours. He's tired." },
      { id: "dur", t: "We [[have been learning/'ve been learning]] (learn) English since we were eight." },
      { id: "neg", t: "She [[hasn't been feeling/has not been feeling]] (not / feel) well lately." },
      { id: "hl", t: "How long [[have]] you [[been waiting]] (wait) here?" },
      { id: "dur", t: "It [[has been snowing/'s been snowing]] (snow) since yesterday." }
    ] },

  { type: "mcq", part: "Часть 2. Видно по следам", partSub: "Что человек делал?",
    title: "Шерлок Холмс", short: "Следы",
    instr: "Посмотри на «улики» и догадайся, что человек делал.",
    items: [
      { id: "trace", q: "🤚🎨 Your hands are covered in paint.", o: ["You've been painting.", "You've painted never.", "You are painting tomorrow."] },
      { id: "trace", q: "😎🟤 He's got a tan.", o: ["He has been sunbathing.", "He has sunbathing.", "He is been sunbathing."] },
      { id: "trace", q: "😢👁️ Her eyes are red.", o: ["She has been crying.", "She has cried tomorrow.", "She have been crying."] },
      { id: "trace", q: "🥵👟 You're out of breath.", o: ["Have you been running?", "Did you been running?", "Has you been running?"] },
      { id: "trace", q: "🍳🧂 The kitchen is a mess.", o: ["I've been cooking.", "I've been cook.", "I cooking."] },
      { id: "trace", q: "☔🌊 The streets are wet.", o: ["It has been raining.", "It has been rain.", "It have been raining."] }
    ] },

  { type: "gaps", title: "Как долго?", short: "for / since", keepOrder: true,
    instr: "for — сколько времени (two hours). since — с какого момента (9 o'clock, Monday).",
    items: [
      { id: "hl", t: "— How long have you been playing? — {{*For|Since}} three hours." },
      { id: "dur", t: "She has been dancing {{*since|for}} she was five." },
      { id: "dur", t: "We've been walking {{*for|since}} ages!" },
      { id: "dur", t: "They've been talking on the phone {{*since|for}} 7 o'clock." },
      { id: "hl", t: "{{*How long|How much}} have you been learning the guitar?" }
    ] },

  { type: "gaps", title: "Субботний беспорядок", short: "История", keepOrder: true, layout: "text", pic: "🧹🐶", story: "Saturday Chaos",
    instr: "Мама вернулась домой. Выбери правильную форму.",
    items: [
      { id: "trace", t: "Mum came home and saw mud everywhere. \"What {{*have you been doing|have you done}} all day?\"" },
      { id: "trace", t: "\"We {{*have been playing|have played}} football in the garden with Rex,\" said Tom." },
      { id: "hl", t: "\"And how long {{*has the dog been sleeping|did the dog sleep}} on my bed?\"" },
      { id: "dur", t: "\"Only since lunch. And we {{*have been cleaning|has been cleaning}} the kitchen for an hour!\"" },
      { id: "state", t: "Mum laughed. \"I {{*have known|have been knowing}} you for twelve years — I know you love chaos!\"" }
    ] },

  { type: "tf", title: "Найди ошибку", short: "Ошибки",
    instr: "Верно или неверно? Если неверно — посмотри правильный вариант.",
    items: [
      { id: "form", t: "She have been working all day.", ok: false, fix: "She has been working all day.", why: "she → has" },
      { id: "form", t: "I have been wait for you!", ok: false, fix: "I have been waiting for you!", why: "been + V-ing" },
      { id: "state", t: "I have been knowing him for five years.", ok: false, fix: "I have known him for five years.", why: "know — без -ing" },
      { id: "dur", t: "They have been living here since 2019.", ok: true },
      { id: "hl", t: "How long have you been learning English?", ok: true },
      { id: "dur", t: "We have been waiting since two hours.", ok: false, fix: "We have been waiting for two hours.", why: "срок → for" }
    ] },

  { type: "translate", title: "Скажи по-английски", short: "Перевод",
    instr: "Скажи вслух, потом напиши. Проверка смотрит на have / has been + V-ing.",
    items: [
      { id: "dur", ru: "Я учу английский уже два часа.", en: "I have been studying English for two hours.", key: "have been (studying|learning)|'ve been (studying|learning)", hint: "have been studying" },
      { id: "form", ru: "Она играет на пианино с утра.", en: "She has been playing the piano since morning.", key: "has been playing|'s been playing", hint: "has been playing" },
      { id: "hl", ru: "Как долго ты ждёшь?", en: "How long have you been waiting?", key: "how long have you been waiting", hint: "How long have you been waiting?" },
      { id: "trace", ru: "У тебя грязные руки. Ты рисовал?", en: "Your hands are dirty. Have you been painting?", key: "have you been (painting|drawing)", hint: "Have you been painting?" },
      { id: "neg", ru: "Я не спал хорошо в последнее время.", en: "I haven't been sleeping well lately.", key: "haven't been sleeping|have not been sleeping", hint: "haven't been sleeping" },
      { id: "state", ru: "Я знаю его пять лет.", en: "I have known him for five years.", key: "have known|'ve known", hint: "have known (без -ing)" }
    ] }
];
