// TITLE: Question Tags: …, isn't it?
// EYEBROW: Spotlight 7 Grammar · Module 8
// SUB: Короткий вопрос в конце: «да?», «не так ли?». Правило «плюс — минус» и много тренировки на тему Green issues — листай вниз.
// BOARD: Твои правила
// LEAD: Каждый правильный ответ — одна точка. Все точки зелёные — правило усвоено. Красная рамка — повтори это правило.
// HOME: index.html
// HUB: It's cold, isn't it? You like pizza, don't you? I'm right, aren't I?
const META = { ls: "s7g-m8-tags", cards: false, boardLabel: "Правила", flow: true };
const P = [
  { id: "pm", phrase: "+ → – / – → +", ru: "плюс — минус, минус — плюс" },
  { id: "be", phrase: "is → isn't it? / was → wasn't he?", ru: "берём глагол из предложения" },
  { id: "modal", phrase: "can → can't you? / will → won't it?", ru: "модальные и will" },
  { id: "do", phrase: "like → don't you? / went → didn't they?", ru: "нет глагола → do / does / did" },
  { id: "pron", phrase: "Tom is late, isn't he?", ru: "в хвостике — местоимение" },
  { id: "spec", phrase: "I am → aren't I? / never → +", ru: "особые случаи" }
];
const DRILLS = [
  { type: "rule", title: "Запомни!", short: "Правило",
    instr: "Прочитай правило. Хвостик — это «да?», «не так ли?» в конце предложения.",
    blocks: [
      { h: "Главное правило", lines: [
        ["She is nice, *isn't she*?", "предложение + → хвостик –"],
        ["She isn't nice, *is she*?", "предложение – → хвостик +"] ] },
      { h: "Берём глагол из предложения", lines: [
        ["You are tired, *aren't you*?  He was late, *wasn't he*?", "be"],
        ["You can swim, *can't you*?  It will rain, *won't it*?", "can, will, should"],
        ["They have finished, *haven't they*?", "have"] ] },
      { h: "Нет такого глагола → do / does / did", lines: [
        ["You like pizza, *don't you*?", "Present Simple: do / does"],
        ["She lives here, *doesn't she*?", ""],
        ["They went home, *didn't they*?", "Past Simple: did"] ] },
      { h: "Запомни", warn: true, lines: [
        ["Tom is late, isn't *he*?", "в хвостике — местоимение (he, she, it, they)"],
        ["I am right, *aren't I*?", "не amn't I!"],
        ["You never listen, *do you*?", "never, rarely — хвостик +"] ] }
    ] },

  { type: "sort", part: "Часть 1. Плюс или минус?", partSub: "Какой нужен хвостик",
    title: "Плюс или минус?", short: "+ / –",
    instr: "Посмотри на предложение. Хвостик будет с not (–) или без not (+)?",
    buckets: ["хвостик – (isn't, don't…)", "хвостик + (is, do…)"],
    items: [
      { id: "pm", t: "It's cold today, ___?", b: 0, why: "+ → isn't it?" },
      { id: "pm", t: "You aren't tired, ___?", b: 1, why: "– → are you?" },
      { id: "pm", t: "She can sing, ___?", b: 0, why: "+ → can't she?" },
      { id: "pm", t: "They didn't come, ___?", b: 1, why: "– → did they?" },
      { id: "spec", t: "You never help me, ___?", b: 1, why: "never → do you?" },
      { id: "pm", t: "We should save water, ___?", b: 0, why: "+ → shouldn't we?" },
      { id: "pm", t: "He doesn't like fish, ___?", b: 1, why: "– → does he?" },
      { id: "pm", t: "You have planted a tree, ___?", b: 0, why: "+ → haven't you?" }
    ] },

  { type: "gaps", part: "Часть 2. Выбери хвостик", partSub: "be, can, will, have, do / does / did",
    title: "Выбери хвостик", short: "Хвостики", keepOrder: true,
    instr: "Выбери правильный хвостик.",
    items: [
      { id: "be", t: "You are tired, {{*aren't you|don't you|isn't it}}?" },
      { id: "be", t: "He was late, {{*wasn't he|didn't he|isn't he}}?" },
      { id: "modal", t: "You can swim, {{*can't you|don't you|aren't you}}?" },
      { id: "modal", t: "It will rain, {{*won't it|isn't it|doesn't it}}?" },
      { id: "do", t: "You like pizza, {{*don't you|aren't you|doesn't you}}?" },
      { id: "do", t: "She lives here, {{*doesn't she|isn't she|don't she}}?" },
      { id: "do", t: "They went home, {{*didn't they|weren't they|don't they}}?" },
      { id: "modal", t: "They have finished, {{*haven't they|didn't they|aren't they}}?" }
    ] },

  { type: "gaps", title: "Впиши хвостик сам", short: "Впиши",
    instr: "Впиши хвостик (два слова). Например: isn't it, don't you.",
    keepOrder: true,
    items: [
      { id: "pron", t: "Tom is late, [[isn't he]]?" },
      { id: "be", t: "The film was boring, [[wasn't it]]?" },
      { id: "do", t: "Your dad works in a bank, [[doesn't he]]?" },
      { id: "do", t: "You didn't do your homework, [[did you]]?" },
      { id: "spec", t: "I am right, [[aren't I]]?" },
      { id: "modal", t: "Kate can't drive, [[can she]]?" },
      { id: "pron", t: "Your parents are at home, [[aren't they]]?" },
      { id: "modal", t: "We should go now, [[shouldn't we]]?" }
    ] },

  { type: "gaps", title: "Эко-помощники", short: "История", keepOrder: true, layout: "text", pic: "🌍♻️", story: "Eco-Helpers",
    instr: "Диалог про экологию, как в учебнике (с. 78). Выбери хвостик.",
    items: [
      { id: "be", t: "— Recycling is important, {{*isn't it|doesn't it|is it}}? — Yes, it is!" },
      { id: "modal", t: "— We should save water, {{*shouldn't we|don't we|should we}}? — Of course." },
      { id: "modal", t: "— You haven't planted a tree yet, {{*have you|haven't you|did you}}? — Not yet." },
      { id: "do", t: "— You collected 50 kg of paper last month, {{*didn't you|weren't you|did you}}? — That's right!" },
      { id: "spec", t: "— People never think about the planet, {{*do they|don't they|are they}}? — Some do!" },
      { id: "pron", t: "— Mr Green is our eco-teacher, {{*isn't he|isn't Mr Green|is he}}? — Yes, he's great." }
    ] },

  { type: "tf", title: "Найди ошибку", short: "Ошибки",
    instr: "Верно или неверно? Если неверно — посмотри правильный вариант.",
    items: [
      { id: "do", t: "You like chocolate, aren't you?", ok: false, fix: "You like chocolate, don't you?", why: "like → don't you?" },
      { id: "spec", t: "I am late, amn't I?", ok: false, fix: "I am late, aren't I?", why: "I am → aren't I?" },
      { id: "pm", t: "She isn't at home, is she?", ok: true },
      { id: "pron", t: "Tom is clever, isn't Tom?", ok: false, fix: "Tom is clever, isn't he?", why: "местоимение he" },
      { id: "do", t: "They visited London, didn't they?", ok: true },
      { id: "spec", t: "You never listen, don't you?", ok: false, fix: "You never listen, do you?", why: "never → хвостик +" }
    ] },

  { type: "translate", title: "Скажи по-английски", short: "Перевод",
    instr: "Скажи вслух, потом напиши. Проверка смотрит на хвостик.",
    items: [
      { id: "be", ru: "Холодно, да?", en: "It's cold, isn't it?", key: "isn't it", hint: "…, isn't it?" },
      { id: "do", ru: "Ты любишь пиццу, да?", en: "You like pizza, don't you?", key: "don't you", hint: "…, don't you?" },
      { id: "do", ru: "Они пошли домой, да?", en: "They went home, didn't they?", key: "didn't they", hint: "…, didn't they?" },
      { id: "modal", ru: "Ты умеешь плавать, да?", en: "You can swim, can't you?", key: "can't you", hint: "…, can't you?" },
      { id: "pm", ru: "Она не устала, да?", en: "She isn't tired, is she?", key: "is she", hint: "…, is she?" },
      { id: "spec", ru: "Я прав, не так ли?", en: "I am right, aren't I?", key: "aren't i", hint: "…, aren't I?" }
    ] }
];
