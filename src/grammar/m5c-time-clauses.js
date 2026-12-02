// TITLE: When I finish…, I will…: Time Clauses
// EYEBROW: Spotlight 7 Grammar · Module 5
// SUB: После when, before, after, until, as soon as о будущем — Present Simple, а не will. Сначала карта, потом много тренировки — листай вниз.
// BOARD: Твои слова-связки
// LEAD: Каждый правильный ответ — одна точка. Все точки зелёные — правило усвоено. Красная рамка — повтори его.
// HOME: index.html
// HUB: when, before, after, until, as soon as + Present Simple о будущем
const META = { ls: "s7g-m5-time", cards: false, boardLabel: "Слова", flow: true };
const P = [
  { id: "when", phrase: "when", ru: "когда" },
  { id: "before", phrase: "before", ru: "прежде чем, до того как" },
  { id: "after", phrase: "after", ru: "после того как" },
  { id: "until", phrase: "until / till", ru: "до тех пор пока (не)" },
  { id: "soon", phrase: "as soon as", ru: "как только" },
  { id: "nowill", phrase: "When I see (не will see)", ru: "после связки — без will" }
];
const DRILLS = [
  { type: "map", title: "Карта правил: Time Clauses about the Future", short: "Карта", src: "maps/time-clauses.jpg",
    instr: "Посмотри на карту. Главное: после when, before, after, until, as soon as — Present Simple, в другой части — will." },

  { type: "mcq", title: "Что значит это слово?", short: "Значение",
    instr: "Выбери перевод слова-связки.",
    items: [
      { id: "before", q: "before", o: ["прежде чем", "после того как", "как только"] },
      { id: "after", q: "after", o: ["после того как", "прежде чем", "пока не"] },
      { id: "until", q: "until", o: ["до тех пор пока", "как только", "когда"] },
      { id: "soon", q: "as soon as", o: ["как только", "как можно раньше", "так же как"] },
      { id: "when", q: "when", o: ["когда", "если не", "пока"] }
    ] },

  { type: "gaps", title: "Без will после связки", short: "Present Simple", keepOrder: true,
    instr: "Выбери правильную форму. После when / before / after / until / as soon as — Present Simple.",
    items: [
      { id: "nowill", t: "When I {{*finish|will finish|finished}} my homework, I will watch TV." },
      { id: "before", t: "I will call you before I {{*leave|will leave|left}}." },
      { id: "after", t: "I will rest after I {{*do|will do|did}} my homework." },
      { id: "until", t: "I will wait until you {{*come|will come|came}} back." },
      { id: "soon", t: "I will tell you as soon as I {{*know|will know|knew}}." },
      { id: "nowill", t: "When Dad {{*gets|will get|get}} home, we will have dinner." },
      { id: "before", t: "Wash your hands before you {{*eat|will eat|ate}}." },
      { id: "soon", t: "As soon as the rain {{*stops|will stop|stop}}, we will go out." }
    ] },

  { type: "gaps", title: "Выбери слово-связку", short: "Связки", keepOrder: true,
    instr: "Выбери слово по смыслу: when, before, after, until или as soon as.",
    items: [
      { id: "before", t: "Brush your teeth {{*before|after}} you go to bed." },
      { id: "after", t: "We'll go for a walk {{*after|before}} we have lunch." },
      { id: "until", t: "Don't open your eyes {{*until|before}} I say \"Now!\"" },
      { id: "soon", t: "Text me {{*as soon as|until}} you arrive at the station." },
      { id: "when", t: "{{*When|Until}} I grow up, I will be a vet." },
      { id: "until", t: "We'll stay here {{*until|as soon as}} the bus comes." }
    ] },

  { type: "gaps", title: "Сюрприз для мамы", short: "История", keepOrder: true, layout: "text", pic: "🎂🤫", story: "A Surprise for Mum",
    instr: "Раскрой скобки: Present Simple после связки, will — в другой части. Можно писать коротко: 'll.",
    items: [
      { id: "soon", t: "As soon as Mum [[leaves]] (leave) for work, we [[will start/'ll start]] (start) baking the cake." },
      { id: "before", t: "Before she [[comes]] (come) back, we [[will decorate/'ll decorate]] (decorate) the kitchen." },
      { id: "until", t: "My sister [[will watch/'ll watch]] (watch) from the window until Mum [[appears]] (appear) in the street." },
      { id: "when", t: "When Mum [[opens]] (open) the door, we [[will shout/'ll shout]] (shout) \"Happy Birthday!\"" },
      { id: "after", t: "After we [[eat]] (eat) the cake, we [[will wash/'ll wash]] (wash) all the dishes. Promise!" }
    ] },

  { type: "tf", title: "Найди ошибку", short: "Ошибки",
    instr: "Верно или неверно? Если неверно — посмотри правильный вариант.",
    items: [
      { id: "nowill", t: "When I will see Tom, I will tell him.", ok: false, fix: "When I see Tom, I will tell him.", why: "после when — без will" },
      { id: "before", t: "I'll call you before I leave.", ok: true },
      { id: "until", t: "We'll wait until you will come.", ok: false, fix: "We'll wait until you come.", why: "после until — без will" },
      { id: "soon", t: "As soon as I get home, I'll text you.", ok: true },
      { id: "after", t: "After I will finish school, I will travel.", ok: false, fix: "After I finish school, I will travel.", why: "после after — без will" },
      { id: "when", t: "When I finish school, I travel.", ok: false, fix: "When I finish school, I will travel.", why: "в главной части — will" }
    ] },

  { type: "order", title: "Составь предложение", short: "Порядок слов",
    instr: "Прочитай по-русски. Нажимай на слова в правильном порядке.",
    items: [
      { id: "when", q: "Когда я закончу школу, я буду путешествовать.", s: "When I finish school, I will travel." },
      { id: "until", q: "Я буду ждать, пока ты не вернёшься.", s: "I will wait until you come back." },
      { id: "soon", q: "Я скажу тебе, как только узнаю.", s: "I will tell you as soon as I know." },
      { id: "before", q: "Я позвоню тебе, прежде чем уйду.", s: "I will call you before I leave." },
      { id: "after", q: "Я отдохну после того, как сделаю уроки.", s: "I will rest after I do my homework." }
    ] },

  { type: "translate", title: "Скажи по-английски", short: "Перевод",
    instr: "Скажи вслух, потом напиши. Проверка смотрит на связку и форму глагола.",
    items: [
      { id: "when", ru: "Когда я увижу Тома, я ему скажу.", en: "When I see Tom, I will tell him.", key: "when i see tom", hint: "When I see Tom…" },
      { id: "soon", ru: "Как только дождь закончится, мы пойдём гулять.", en: "As soon as the rain stops, we will go for a walk.", key: "as soon as (the rain|it) stops", hint: "As soon as the rain stops…" },
      { id: "before", ru: "Помой руки, прежде чем будешь есть.", en: "Wash your hands before you eat.", key: "before you eat", hint: "before you eat" },
      { id: "until", ru: "Подожди, пока я не вернусь.", en: "Wait until I come back.", key: "until i (come|get) back", hint: "until I come back" },
      { id: "after", ru: "После того как я сделаю уроки, я поиграю.", en: "After I do my homework, I will play.", key: "after i (do|finish)", hint: "After I do…" },
      { id: "nowill", ru: "Я позвоню тебе, когда приеду.", en: "I will call you when I arrive.", key: "when i (arrive|get there|come)", hint: "when I arrive" }
    ] }
];
