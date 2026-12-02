// TITLE: Present Perfect vs Present Perfect Continuous
// EYEBROW: Spotlight 7 Grammar · Module 9
// SUB: «Я убрал комнату» (результат) или «Я убирал комнату весь день» (процесс)? Правило и много тренировки — листай вниз.
// BOARD: Твои правила
// LEAD: Каждый правильный ответ — одна точка. Все точки зелёные — правило усвоено. Красная рамка — повтори это правило.
// HOME: index.html
// HUB: результат (have done) или процесс (have been doing)? How many / How long
const META = { ls: "s7g-m9-pp-ppc", cards: false, boardLabel: "Правила", flow: true };
const P = [
  { id: "res", phrase: "I have painted two pictures.", ru: "Present Perfect — результат" },
  { id: "proc", phrase: "I have been painting all day.", ru: "PPC — процесс, как долго" },
  { id: "trace", phrase: "He's got a tan. He's been sunbathing.", ru: "видно по следам → PPC" },
  { id: "state", phrase: "I have known him (не been knowing)", ru: "глаголы состояния" },
  { id: "hm", phrase: "How many…? / How long…?", ru: "сколько → PP, как долго → PPC" }
];
const DRILLS = [
  { type: "rule", title: "Запомни!", short: "Правило",
    instr: "Прочитай правило. Present Perfect — ЧТО сделано (результат). Present Perfect Continuous — КАК ДОЛГО (процесс).",
    blocks: [
      { h: "Present Perfect — РЕЗУЛЬТАТ: have / has + V3", lines: [
        ["She *has just bought* a new dress.", "Она только что купила новое платье."],
        ["I *have painted* two pictures.", "Я нарисовал две картины."] ] },
      { h: "Present Perfect Continuous — ПРОЦЕСС: have / has been + V-ing", lines: [
        ["They *have been swimming* all day.", "Они плавают весь день."],
        ["I *have been painting* since morning.", "Я рисую с утра."] ] },
      { h: "Сравни", lines: [
        ["I *have cleaned* my room.", "Я убрал комнату (она чистая)."],
        ["I *have been cleaning* my room.", "Я убирал комнату (устал, процесс)."] ] },
      { h: "Вопросы", lines: [
        ["*How many* books have you read?", "сколько → Present Perfect"],
        ["*How long* have you been reading?", "как долго → Present Perfect Continuous"] ] },
      { h: "Глаголы состояния — только Present Perfect", warn: true, lines: [
        ["I *have known* him for five years.  ✗ I have been knowing him.", "like, know, have, love, want, believe…"] ] }
    ] },

  { type: "sort", part: "Часть 1. Результат или процесс?", partSub: "have done или have been doing",
    title: "Результат или процесс?", short: "Сортировка",
    instr: "Что важно в предложении: результат (сколько, что готово) или процесс (как долго)?",
    buckets: ["Результат — have + V3", "Процесс — have been + V-ing"],
    items: [
      { id: "res", t: "Я прочитал три книги этим летом.", b: 0, why: "три книги — результат" },
      { id: "proc", t: "Я читаю с утра.", b: 1, why: "с утра — как долго" },
      { id: "res", t: "Мама испекла торт — он на столе.", b: 0, why: "торт готов" },
      { id: "proc", t: "Мама печёт уже два часа.", b: 1, why: "два часа — процесс" },
      { id: "trace", t: "У тебя руки в краске — ты красил?", b: 1, why: "следы процесса" },
      { id: "state", t: "Я знаю её много лет.", b: 0, why: "know — только Present Perfect" },
      { id: "res", t: "Он сломал ногу.", b: 0, why: "результат" },
      { id: "proc", t: "Мы ждём автобус двадцать минут.", b: 1, why: "как долго" }
    ] },

  { type: "gaps", title: "Выбери форму", short: "Выбор", keepOrder: true,
    instr: "Выбери Present Perfect или Present Perfect Continuous.",
    items: [
      { id: "res", t: "She {{*has just bought|has just been buying}} a new dress." },
      { id: "proc", t: "They {{*have been swimming|have swum}} all day. They're so tired!" },
      { id: "res", t: "I {{*have painted|have been painting}} two pictures today." },
      { id: "proc", t: "I {{*have been painting|have painted}} since morning." },
      { id: "trace", t: "He's got a tan. He {{*has been sunbathing|has sunbathed}}." },
      { id: "state", t: "I {{*have known|have been knowing}} Tom for five years." },
      { id: "res", t: "Oh no! I {{*have lost|have been losing}} my keys!" },
      { id: "state", t: "We {{*have had|have been having}} this dog since 2020." }
    ] },

  { type: "gaps", part: "Часть 2. How many или How long?", partSub: "Сколько — или как долго",
    title: "Сколько или как долго?", short: "How many / long", keepOrder: true,
    instr: "How many…? → Present Perfect. How long…? → Present Perfect Continuous.",
    items: [
      { id: "hm", t: "How many books {{*have you read|have you been reading}} this year?" },
      { id: "hm", t: "How long {{*have you been reading|have you read}} that book?" },
      { id: "hm", t: "How many cakes {{*has Mum made|has Mum been making}} for the party?" },
      { id: "hm", t: "How long {{*has she been cooking|has she cooked}}?" },
      { id: "hm", t: "How many goals {{*has he scored|has he been scoring}} this season?" }
    ] },

  { type: "gaps", title: "Сборы в поход", short: "История", keepOrder: true, layout: "text", pic: "🎒⛺", story: "Packing for a Camping Trip",
    instr: "Как в диалоге учебника (с. 88). Раскрой скобки: Present Perfect или Present Perfect Continuous. Можно коротко: 've, 's.",
    items: [
      { id: "proc", t: "\"Mum, I [[have been packing/'ve been packing]] (pack) for two hours and I'm so tired!\"" },
      { id: "res", t: "\"Well, you [[have packed/'ve packed]] (pack) only one bag!\"" },
      { id: "res", t: "\"But I [[have already put/'ve already put]] (already / put) the tent and the torch in it.\"" },
      { id: "trace", t: "\"Why is the kitchen so messy?\" — \"Dad [[has been making/'s been making]] (make) sandwiches for us.\"" },
      { id: "res", t: "\"Great! How many sandwiches [[has]] he [[made]] (make)?\" — \"Twenty!\"" }
    ] },

  { type: "tf", title: "Найди ошибку", short: "Ошибки",
    instr: "Верно или неверно? Если неверно — посмотри правильный вариант.",
    items: [
      { id: "state", t: "I have been knowing him since school.", ok: false, fix: "I have known him since school.", why: "know — без -ing" },
      { id: "res", t: "I have read five books this month.", ok: true },
      { id: "hm", t: "How many books have you been reading?", ok: false, fix: "How many books have you read?", why: "How many → Present Perfect" },
      { id: "proc", t: "We have been waiting for an hour.", ok: true },
      { id: "trace", t: "Your hands are dirty. Have you been painting?", ok: true },
      { id: "res", t: "She has been breaking her leg.", ok: false, fix: "She has broken her leg.", why: "результат → has broken" }
    ] },

  { type: "translate", title: "Скажи по-английски", short: "Перевод",
    instr: "Скажи вслух, потом напиши. Проверка смотрит на форму глагола.",
    items: [
      { id: "res", ru: "Я убрал свою комнату.", en: "I have cleaned my room.", key: "have cleaned|'ve cleaned|have tidied|'ve tidied", hint: "have cleaned" },
      { id: "proc", ru: "Я убираю комнату весь день.", en: "I have been cleaning my room all day.", key: "have been cleaning|'ve been cleaning|have been tidying|'ve been tidying", hint: "have been cleaning" },
      { id: "trace", ru: "У него загар. Он загорал.", en: "He's got a tan. He has been sunbathing.", key: "been sunbathing", hint: "has been sunbathing" },
      { id: "state", ru: "Я знаю её пять лет.", en: "I have known her for five years.", key: "have known|'ve known", hint: "have known" },
      { id: "hm", ru: "Как долго ты учишь английский?", en: "How long have you been learning English?", key: "how long have you been (learning|studying)", hint: "How long have you been…?" }
    ] }
];
