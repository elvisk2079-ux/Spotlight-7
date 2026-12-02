// TITLE: who, which, that, whose, where, when, why
// EYEBROW: Spotlight 7 Grammar · Module 3
// SUB: Слова-связки «который, чей, где, когда, почему». Сначала две карты с правилами, потом много тренировки — листай вниз.
// BOARD: Твои слова-связки
// LEAD: Каждый правильный ответ — одна точка. Все точки зелёные — слово усвоено. Красная рамка — повтори его.
// HOME: index.html
// HUB: relative pronouns & adverbs: who, which, that, whose, where, when, why
const META = { ls: "s7g-m3-relative", cards: false, boardLabel: "Слова", flow: true };
const P = [
  { id: "who", phrase: "who", ru: "который (о людях)" },
  { id: "which", phrase: "which", ru: "который (о вещах, животных)" },
  { id: "that", phrase: "that", ru: "который (о людях и вещах)" },
  { id: "whose", phrase: "whose", ru: "чей" },
  { id: "where", phrase: "where", ru: "где (место)" },
  { id: "when", phrase: "when", ru: "когда (время)" },
  { id: "why", phrase: "why", ru: "почему (причина)" }
];
const DRILLS = [
  { type: "map", title: "Карты правил: Relative Pronouns & Relative Adverbs", short: "Карта",
    srcs: ["maps/relative-pronouns.jpg", "maps/relative-adverbs.jpg"],
    instr: "Посмотри обе карты: who / which / that / whose и where / when / why. Потом листай вниз и делай задания." },

  { type: "sort", part: "Часть 1. who, which, that, whose", partSub: "Человек, вещь или чей?",
    title: "Человек или вещь?", short: "Сортировка",
    instr: "О ком или о чём говорится? Человек → who. Вещь или животное → which.",
    buckets: ["who (человек)", "which (вещь / животное)"],
    items: [
      { id: "who", t: "a girl ___ lives next door", b: 0, why: "девочка — человек" },
      { id: "which", t: "the book ___ I bought yesterday", b: 1, why: "книга — вещь" },
      { id: "who", t: "the teacher ___ helps us", b: 0, why: "учитель — человек" },
      { id: "which", t: "the dog ___ lives in our yard", b: 1, why: "собака — животное" },
      { id: "who", t: "a vet is someone ___ treats sick animals", b: 0, why: "someone — человек" },
      { id: "which", t: "the bike ___ my dad gave me", b: 1, why: "велосипед — вещь" },
      { id: "who", t: "the boy ___ is riding a bike", b: 0, why: "мальчик — человек" },
      { id: "which", t: "the cake ___ is on the table", b: 1, why: "торт — вещь" }
    ] },

  { type: "gaps", title: "who, which или whose?", short: "who / which / whose", keepOrder: true,
    instr: "Выбери правильное слово. whose — «чей»: после него идёт существительное (whose father, whose bag).",
    items: [
      { id: "whose", t: "I know a boy {{*whose|who|which}} father is a doctor." },
      { id: "who", t: "The girl {{*who|which|whose}} won the race is my cousin." },
      { id: "which", t: "This is the film {{*which|who|whose}} I told you about." },
      { id: "whose", t: "That's the woman {{*whose|who|which}} cat climbed the tree." },
      { id: "who", t: "A pilot is a person {{*who|which|whose}} flies planes." },
      { id: "which", t: "I lost the umbrella {{*which|who|whose}} Granny gave me." },
      { id: "whose", t: "I met a girl {{*whose|who|which}} hobby is dancing." },
      { id: "that", t: "The cake {{*that|who|whose}} Mum made was delicious." }
    ] },

  { type: "gaps", part: "Часть 2. where, when, why", partSub: "Место, время, причина",
    title: "Где, когда, почему?", short: "where / when / why", keepOrder: true,
    instr: "Место → where. Время → when. Причина (the reason) → why.",
    items: [
      { id: "where", t: "This is the house {{*where|when|why}} I live." },
      { id: "when", t: "Do you remember the day {{*when|where|why}} we first met?" },
      { id: "why", t: "I don't know the reason {{*why|where|when}} he left." },
      { id: "where", t: "London is the city {{*where|when|why}} she was born." },
      { id: "when", t: "Summer is the time {{*when|where|why}} we go to the seaside." },
      { id: "why", t: "Tell me the reason {{*why|when|where}} you are sad." },
      { id: "where", t: "This is the café {{*where|when|which}} we had lunch." },
      { id: "when", t: "2020 was the year {{*when|where|why}} my sister was born." }
    ] },

  { type: "gaps", part: "Часть 3. Всё вместе", partSub: "Выбери или впиши слово сам",
    title: "Школьная экскурсия", short: "История 1", keepOrder: true, layout: "text", pic: "🏰💂", story: "Our Trip to the Tower",
    instr: "Впиши who, which, whose, where, when или why. Нажми «Проверить».",
    items: [
      { id: "when", t: "Last May there was a day [[when]] our class went to the Tower of London." },
      { id: "where", t: "It's the place [[where]] the Crown Jewels are kept." },
      { id: "who", t: "We met a Beefeater [[who/that]] told us funny stories." },
      { id: "which", t: "He showed us the ravens [[which/that]] live in the Tower." },
      { id: "whose", t: "Then we saw a boy [[whose]] hat flew into the river!" },
      { id: "why", t: "Nobody knows the reason [[why]] the ravens never leave the Tower." }
    ] },

  { type: "gaps", title: "Загадки «Кто я?»", short: "Загадки", keepOrder: true,
    instr: "Выбери слово-связку и отгадай, о ком речь (ответ — в скобках).",
    items: [
      { id: "who", t: "A doctor is a person {{*who|which|where}} helps sick people. (врач)" },
      { id: "which", t: "A fridge is a thing {{*which|who|when}} keeps food cold. (холодильник)" },
      { id: "where", t: "A library is a place {{*where|which|who}} you can borrow books. (библиотека)" },
      { id: "when", t: "Breakfast is the time {{*when|where|why}} people eat in the morning. (завтрак)" },
      { id: "whose", t: "A twin is a child {{*whose|who|which}} brother or sister was born on the same day. (близнец)" },
      { id: "that", t: "A key is something {{*that|who|whose}} opens a door. (ключ)" }
    ] },

  { type: "tf", title: "Найди ошибку", short: "Ошибки",
    instr: "Верно или неверно? Если неверно — посмотри правильный вариант.",
    items: [
      { id: "who", t: "The man which lives next door is a pilot.", ok: false, fix: "The man who lives next door is a pilot.", why: "человек → who" },
      { id: "that", t: "This is the phone that I bought last week.", ok: true },
      { id: "whose", t: "I know a girl who mother is a singer.", ok: false, fix: "I know a girl whose mother is a singer.", why: "чья мама → whose" },
      { id: "where", t: "This is the park when we play football.", ok: false, fix: "This is the park where we play football.", why: "место → where" },
      { id: "when", t: "I remember the day when we met.", ok: true },
      { id: "why", t: "That's the reason why I was late.", ok: true },
      { id: "which", t: "The cat who sleeps on the sofa is mine.", ok: false, fix: "The cat which sleeps on the sofa is mine.", why: "животное → which (или that)" }
    ] },

  { type: "order", title: "Составь предложение", short: "Порядок слов",
    instr: "Прочитай по-русски. Нажимай на слова в правильном порядке.",
    items: [
      { id: "who", q: "Девочка, которая живёт рядом, — моя подруга.", s: "The girl who lives next door is my friend.", alt: ["The girl that lives next door is my friend."] },
      { id: "which", q: "Это книга, которую я купил вчера.", s: "This is the book which I bought yesterday." },
      { id: "whose", q: "Я знаю мальчика, чей папа — повар.", s: "I know a boy whose dad is a cook." },
      { id: "where", q: "Это город, где я родился.", s: "This is the town where I was born." },
      { id: "why", q: "Я не знаю, почему она плачет.", s: "I don't know the reason why she is crying." }
    ] },

  { type: "translate", title: "Скажи по-английски", short: "Перевод",
    instr: "Скажи вслух, потом напиши. Проверка смотрит на слово-связку.",
    items: [
      { id: "who", ru: "Учитель, который нам помогает, очень добрый.", en: "The teacher who helps us is very kind.", key: "teacher (who|that) helps", hint: "teacher who helps" },
      { id: "which", ru: "Собака, которая живёт у нас во дворе, большая.", en: "The dog which lives in our yard is big.", key: "dog (which|that) lives", hint: "dog which lives" },
      { id: "whose", ru: "Это девочка, чей брат — футболист.", en: "This is the girl whose brother is a footballer.", key: "whose brother", hint: "whose brother" },
      { id: "where", ru: "Это магазин, где я покупаю хлеб.", en: "This is the shop where I buy bread.", key: "where i buy", hint: "where I buy" },
      { id: "when", ru: "Я помню день, когда мы встретились.", en: "I remember the day when we met.", key: "day when we met", hint: "the day when…" },
      { id: "why", ru: "Скажи мне, почему ты опоздал.", en: "Tell me the reason why you were late.", key: "why you (were|are) late", hint: "the reason why…" },
      { id: "that", ru: "Фильм, который мы смотрели, был смешной.", en: "The film that we watched was funny.", key: "film (that|which) we watched", hint: "film that we watched" }
    ] }
];
