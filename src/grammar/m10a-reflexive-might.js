// TITLE: myself, yourself… и might
// EYEBROW: Spotlight 7 Grammar · Module 10
// SUB: Возвратные местоимения («сам, себя») и might («может быть»). Тема «Accident-prone» — про неуклюжих и травмы. Правило и много тренировки — листай вниз.
// BOARD: Твои правила
// LEAD: Каждый правильный ответ — одна точка. Все точки зелёные — правило усвоено. Красная рамка — повтори это правило.
// HOME: index.html
// HUB: myself, himself, themselves, by myself; might + V — может быть
const META = { ls: "s7g-m10-refl-might", cards: false, boardLabel: "Правила", flow: true };
const P = [
  { id: "form", phrase: "myself, himself, ourselves…", ru: "как образуются" },
  { id: "self", phrase: "Tim cut himself.", ru: "действие на себя" },
  { id: "emph", phrase: "I did it myself.", ru: "сам, без помощи" },
  { id: "by", phrase: "She lives by herself.", ru: "by myself — один, сам" },
  { id: "no", phrase: "I feel well (не feel myself)", ru: "dress, wash, hide, feel — без -self" },
  { id: "might", phrase: "You might be ill.", ru: "might + V — может быть" }
];
const DRILLS = [
  { type: "rule", title: "Запомни!", short: "Правило",
    instr: "Прочитай правило. -self — один человек, -selves — много.",
    blocks: [
      { h: "Таблица", lines: [
        ["I → *myself*   you → *yourself*   he → *himself*   she → *herself*   it → *itself*", "-self: один"],
        ["we → *ourselves*   you → *yourselves*   they → *themselves*", "-selves: много"] ] },
      { h: "Когда употребляются", lines: [
        ["Tim cut *himself*.", "Тим порезался (действие на себя)."],
        ["Karen will cut the cake *herself*.", "Карен сама разрежет торт."],
        ["He did the shopping *by himself*.", "by myself — один, самостоятельно"] ] },
      { h: "Устойчивые выражения", lines: [
        ["*Enjoy yourself!*  *Help yourself!*", "Хорошо проведи время! Угощайся!"],
        ["*Look after yourself!*  *Behave yourself!*", "Береги себя! Веди себя хорошо!"] ] },
      { h: "might — может быть", lines: [
        ["Your cheeks are red. You *might be* ill.", "might + V без to: может быть, возможно"],
        ["Your ankle *might be* broken.", ""] ] },
      { h: "Ловушка!", warn: true, lines: [
        ["✗ hisself  ✗ theirselves  →  ✓ *himself*  ✓ *themselves*", ""],
        ["✗ I feel myself well.  ✓ I feel well.", "dress, wash, hide, feel — обычно без -self"],
        ["✗ He might to come.  ✓ He *might come*.", ""] ] }
    ] },

  { type: "gaps", part: "Часть 1. myself, yourself…", partSub: "Возвратные местоимения",
    title: "Впиши местоимение", short: "-self", keepOrder: true,
    instr: "Впиши возвратное местоимение: myself, yourself, himself, herself, itself, ourselves, yourselves, themselves.",
    items: [
      { id: "form", t: "I → [[myself]]" },
      { id: "form", t: "he → [[himself]]" },
      { id: "form", t: "she → [[herself]]" },
      { id: "form", t: "we → [[ourselves]]" },
      { id: "form", t: "they → [[themselves]]" },
      { id: "form", t: "it → [[itself]]" }
    ] },

  { type: "gaps", title: "Упражнение из учебника", short: "Учебник", keepOrder: true,
    instr: "Как в учебнике (с. 99, упр. 6b). Выбери местоимение.",
    items: [
      { id: "emph", t: "Sarah made this sweater {{*herself|himself|itself}}." },
      { id: "by", t: "My brother irons his shirts by {{*himself|herself|themselves}}." },
      { id: "self", t: "I burnt {{*myself|me|my}} when I was cooking." },
      { id: "self", t: "Jo and Tim hurt {{*themselves|theirselves|himself}} while climbing." },
      { id: "emph", t: "We painted the room {{*ourselves|ourself|us}}." },
      { id: "self", t: "The cat is washing {{*itself|himself|it}}." }
    ] },

  { type: "gaps", title: "Нужно -self или нет?", short: "С -self / без", keepOrder: true,
    instr: "С глаголами dress, wash, hide, feel обычно -self не нужен. Выбери правильный вариант.",
    items: [
      { id: "no", t: "I {{*feel well|feel myself well}} today." },
      { id: "no", t: "Have you {{*dressed|dressed yourself}}? We're late!" },
      { id: "no", t: "Quick! {{*Hide|Hide yourself}} behind the bush!" },
      { id: "emph", t: "Help {{*yourself|you}} to some cake!" },
      { id: "emph", t: "Enjoy {{*yourselves|yourself}} at the party, kids!" },
      { id: "by", t: "My granny lives by {{*herself|her}}." }
    ] },

  { type: "gaps", part: "Часть 2. might", partSub: "Может быть, возможно",
    title: "Что могло случиться?", short: "might", keepOrder: true,
    instr: "Как в учебнике (с. 99, упр. 5). Впиши might + глагол. Подсказка в скобках.",
    items: [
      { id: "might", t: "Don't run so fast — you [[might break]] (break) your leg." },
      { id: "might", t: "Oh, I see blood. Your finger [[might be cut]] (be cut)." },
      { id: "might", t: "I can't move my hand. My wrist [[might be sprained]] (be sprained)." },
      { id: "might", t: "My left leg hurts. My ankle [[might be twisted]] (be twisted)." },
      { id: "might", t: "Your cheeks are red. You [[might be]] (be) ill." }
    ] },

  { type: "gaps", title: "Неуклюжий Макс", short: "История", keepOrder: true, layout: "text", pic: "🤕🩹", story: "Accident-Prone Max",
    instr: "Макс всё время попадает в истории. Выбери правильное слово.",
    items: [
      { id: "self", t: "On Monday Max cut {{*himself|herself|hisself}} with a knife." },
      { id: "might", t: "On Tuesday he fell off his bike. \"Your arm {{*might|might to|mights}} be broken!\" said Mum." },
      { id: "emph", t: "On Wednesday he tried to fix the TV {{*himself|him|his}}. Bad idea!" },
      { id: "no", t: "On Thursday he said, \"I {{*feel great|feel myself great}}!\" — and slipped on a banana." },
      { id: "by", t: "Now Mum doesn't let him go anywhere by {{*himself|him|itself}}." },
      { id: "emph", t: "\"Look after {{*yourself|you|yourselves}}, Max!\" says everybody." }
    ] },

  { type: "tf", title: "Найди ошибку", short: "Ошибки",
    instr: "Верно или неверно? Если неверно — посмотри правильный вариант.",
    items: [
      { id: "form", t: "He hurt hisself.", ok: false, fix: "He hurt himself.", why: "himself" },
      { id: "form", t: "They did it theirselves.", ok: false, fix: "They did it themselves.", why: "themselves" },
      { id: "emph", t: "I made this cake myself.", ok: true },
      { id: "no", t: "I feel myself bad.", ok: false, fix: "I feel bad.", why: "feel — без -self" },
      { id: "might", t: "It might rain tomorrow.", ok: true },
      { id: "might", t: "She might to be at home.", ok: false, fix: "She might be at home.", why: "might + V без to" }
    ] },

  { type: "translate", title: "Скажи по-английски", short: "Перевод",
    instr: "Скажи вслух, потом напиши. Проверка смотрит на главное слово.",
    items: [
      { id: "self", ru: "Я порезался.", en: "I cut myself.", key: "cut myself", hint: "cut myself" },
      { id: "emph", ru: "Она сделала это сама.", en: "She did it herself.", key: "herself", hint: "herself" },
      { id: "by", ru: "Он живёт один.", en: "He lives by himself.", key: "by himself|alone", hint: "by himself" },
      { id: "emph", ru: "Угощайся!", en: "Help yourself!", key: "help yourself", hint: "Help yourself!" },
      { id: "might", ru: "Может быть, завтра пойдёт дождь.", en: "It might rain tomorrow.", key: "might rain", hint: "might rain" },
      { id: "might", ru: "Ты, может быть, заболел.", en: "You might be ill.", key: "might be (ill|sick)", hint: "might be ill" }
    ] }
];
