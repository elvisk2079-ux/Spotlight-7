// TITLE: must, mustn't, have to, don't have to
// EYEBROW: Spotlight 7 Grammar · Module 8
// SUB: Должен, нельзя, приходится, не обязательно. Правило и много тренировки — школьные правила, природа и забавные запреты. Листай вниз.
// BOARD: Твои правила
// LEAD: Каждый правильный ответ — одна точка. Все точки зелёные — правило усвоено. Красная рамка — повтори это правило.
// HOME: index.html
// HUB: must — должен, mustn't — нельзя, have to — приходится, don't have to — не обязательно
const META = { ls: "s7g-m8-must", cards: false, boardLabel: "Правила", flow: true };
const P = [
  { id: "must", phrase: "You must wear a seatbelt.", ru: "must — должен (правило, важно)" },
  { id: "mustnt", phrase: "You mustn't eat in class.", ru: "mustn't — нельзя!" },
  { id: "have", phrase: "I have to look after my brother.", ru: "have to — приходится" },
  { id: "dont", phrase: "You don't have to stay.", ru: "don't have to — не обязательно" },
  { id: "has", phrase: "he has to / doesn't have to", ru: "he / she → has to, doesn't" },
  { id: "had", phrase: "I had to go yesterday.", ru: "в прошлом — had to" }
];
const DRILLS = [
  { type: "rule", title: "Запомни!", short: "Правило",
    instr: "Прочитай правило. Самое важное — не путай mustn't и don't have to!",
    blocks: [
      { h: "must — должен (правило, обязанность, важно)", lines: [
        ["You *must* wear a seatbelt.", "Ты должен пристёгиваться."],
        ["You *must* tell the truth.", "must — одна форма для всех, только настоящее время"] ] },
      { h: "mustn't — нельзя!", lines: [
        ["You *mustn't* eat in class.", "На уроке есть нельзя."] ] },
      { h: "have to — приходится, нужно (так сложилось)", lines: [
        ["I *have to* look after my younger brother.", "Мне приходится присматривать за братом."],
        ["He *has to* be home by 3.", "he / she / it → has to"],
        ["I *had to* go to the doctor yesterday.", "прошлое → had to"] ] },
      { h: "don't have to — не нужно, не обязательно", lines: [
        ["You *don't have to* stay at school late.", "Тебе не нужно оставаться."],
        ["She *doesn't have to* get up early on Sundays.", "he / she → doesn't have to"] ] },
      { h: "Не путай!", warn: true, lines: [
        ["mustn't = НЕЛЬЗЯ", "You mustn't touch it! — Это трогать нельзя!"],
        ["don't have to = НЕ ОБЯЗАТЕЛЬНО", "You don't have to come. — Можешь не приходить."] ] }
    ] },

  { type: "sort", part: "Часть 1. Нельзя или не обязательно?", partSub: "mustn't или don't have to",
    title: "Нельзя или не обязательно?", short: "mustn't / don't",
    instr: "Прочитай по-русски. Это запрет (mustn't) или можно не делать (don't have to)?",
    buckets: ["mustn't — нельзя", "don't have to — не обязательно"],
    items: [
      { id: "mustnt", t: "В музее нельзя трогать картины.", b: 0, why: "запрет" },
      { id: "dont", t: "В субботу можно не вставать рано.", b: 1, why: "не обязательно" },
      { id: "mustnt", t: "Нельзя бросать мусор в реку.", b: 0, why: "запрет" },
      { id: "dont", t: "Тебе не нужно приносить еду — у нас всё есть.", b: 1, why: "не обязательно" },
      { id: "mustnt", t: "На экзамене нельзя пользоваться телефоном.", b: 0, why: "запрет" },
      { id: "dont", t: "Школьная форма в пятницу не обязательна.", b: 1, why: "не обязательно" },
      { id: "mustnt", t: "Нельзя переходить дорогу на красный свет.", b: 0, why: "запрет" },
      { id: "dont", t: "Можешь не мыть посуду — я помою.", b: 1, why: "не обязательно" }
    ] },

  { type: "gaps", title: "Правила школы", short: "Школа", keepOrder: true,
    instr: "Выбери must, mustn't или don't have to.",
    items: [
      { id: "must", t: "Students {{*must|mustn't|don't have to}} be on time for lessons." },
      { id: "mustnt", t: "You {{*mustn't|must|don't have to}} run in the corridors." },
      { id: "dont", t: "You {{*don't have to|mustn't|must}} wear a uniform on Fridays." },
      { id: "mustnt", t: "You {{*mustn't|don't have to|must}} use your phone in class." },
      { id: "must", t: "You {{*must|mustn't|don't have to}} do your homework." },
      { id: "dont", t: "You {{*don't have to|mustn't|must}} bring lunch — the school gives it." }
    ] },

  { type: "gaps", part: "Часть 2. have to / has to / had to", partSub: "Приходится — сейчас и в прошлом",
    title: "have, has или had?", short: "has / had", keepOrder: true,
    instr: "I / you / we / they → have to. He / she / it → has to. Вчера, в прошлом → had to.",
    items: [
      { id: "have", t: "I {{*have to|has to|had to}} look after my younger brother every day." },
      { id: "has", t: "My mum {{*has to|have to|must to}} get up at 6 every morning." },
      { id: "had", t: "Yesterday I {{*had to|have to|must}} go to the dentist." },
      { id: "has", t: "Tom {{*doesn't have to|don't have to|hasn't to}} wear glasses." },
      { id: "have", t: "{{*Do|Does|Have}} you have to wear a uniform? — Yes, we do." },
      { id: "has", t: "{{*Does|Do|Has}} she have to work on Saturdays? — No, she doesn't." },
      { id: "had", t: "We {{*had to|must|have to}} walk home last night because the bus didn't come." }
    ] },

  { type: "gaps", title: "Правила для инопланетянина", short: "История", keepOrder: true, layout: "text", pic: "👽🌳", story: "Rules for Zork",
    instr: "Инопланетянин Зорк прилетел на Землю. Расскажи ему правила: впиши must, mustn't, have to, has to или don't have to.",
    items: [
      { id: "mustnt", t: "Zork, you [[mustn't/must not]] throw rubbish in the river — fish live there!" },
      { id: "must", t: "We [[must]] protect nature. It's very important." },
      { id: "have", t: "In our school we [[have to]] recycle plastic. It's a rule." },
      { id: "dont", t: "You [[don't have to/do not have to]] eat our food if you don't like it." },
      { id: "has", t: "My dad [[has to]] drive to work, but you can fly!" },
      { id: "mustnt", t: "And you [[mustn't/must not]] land your spaceship on Granny's flowers!" }
    ] },

  { type: "tf", title: "Найди ошибку", short: "Ошибки",
    instr: "Верно или неверно? Если неверно — посмотри правильный вариант.",
    items: [
      { id: "must", t: "You must to wear a helmet.", ok: false, fix: "You must wear a helmet.", why: "must + V без to" },
      { id: "has", t: "She have to get up early.", ok: false, fix: "She has to get up early.", why: "she → has to" },
      { id: "had", t: "I musted go to the doctor yesterday.", ok: false, fix: "I had to go to the doctor yesterday.", why: "прошлое → had to" },
      { id: "dont", t: "You don't have to come if you're busy.", ok: true },
      { id: "mustnt", t: "You mustn't swim here. It's dangerous!", ok: true },
      { id: "has", t: "Does he has to work today?", ok: false, fix: "Does he have to work today?", why: "Does he have to…?" }
    ] },

  { type: "translate", title: "Скажи по-английски", short: "Перевод",
    instr: "Скажи вслух, потом напиши. Проверка смотрит на must / have to.",
    items: [
      { id: "must", ru: "Мы должны беречь природу.", en: "We must protect nature.", key: "must (protect|save)", hint: "must protect" },
      { id: "mustnt", ru: "Нельзя бросать мусор в реку.", en: "You mustn't throw rubbish in the river.", key: "mustn't throw|must not throw", hint: "mustn't throw" },
      { id: "have", ru: "Мне приходится присматривать за братом.", en: "I have to look after my brother.", key: "have to look after", hint: "have to look after" },
      { id: "dont", ru: "Тебе не нужно оставаться.", en: "You don't have to stay.", key: "don't have to stay|do not have to stay", hint: "don't have to" },
      { id: "has", ru: "Ему нужно быть дома к трём.", en: "He has to be home by three.", key: "has to be", hint: "has to be" },
      { id: "had", ru: "Вчера мне пришлось идти к врачу.", en: "Yesterday I had to go to the doctor.", key: "had to go", hint: "had to go" }
    ] }
];
