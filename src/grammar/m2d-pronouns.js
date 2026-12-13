// TITLE: another, other, both, all, one
// EYEBROW: Spotlight 7 Grammar · Module 2
// SUB: Местоимения из модулей 1–5: ещё один, другие, оба, все, «один такой». Короткое правило и много тренировки — листай вниз.
// BOARD: Твои правила
// LEAD: Каждый правильный ответ — одна точка. Все точки зелёные — правило усвоено. Красная рамка — повтори это правило.
// HOME: index.html
// HUB: another / other / the other(s), both, all, one / ones
const META = { ls: "s7g-m2-pronouns", cards: false, boardLabel: "Правила", flow: true };
const P = [
  { id: "another", phrase: "another book", ru: "ещё один / другой (один)" },
  { id: "other", phrase: "other books", ru: "другие (много)" },
  { id: "theother", phrase: "the other / the others", ru: "другой из двух / остальные" },
  { id: "both", phrase: "both … and …", ru: "оба / и …, и …" },
  { id: "all", phrase: "all children, all of us", ru: "все, весь" },
  { id: "one", phrase: "the red one, these ones", ru: "one вместо существительного" }
];
const DRILLS = [
  { type: "map", title: "Карта правил: another, other, both, all, one", short: "Карта", src: "maps/another-other.jpg",
    instr: "Сначала внимательно посмотри на карту с правилом. Потом листай вниз и делай задания." },

  { type: "rule", title: "Запомни!", short: "Правило",
    instr: "Прочитай правило. Жёлтым выделено главное.",
    blocks: [
      { h: "another / other", lines: [
        ["Can I have *another* sandwich?", "ещё один (+ одна штука)"],
        ["I'd like to read *other* books about Ireland.", "другие (+ много)"],
        ["One novel is mine, *the other* is Peter's.", "второй из двух"],
        ["One is mine, *the others* are my friend's.", "остальные"] ] },
      { h: "both — оба", lines: [
        ["*Both* my brothers play football.", "Оба моих брата…"],
        ["*Both* Ann *and* Kate like music.", "И Аня, и Катя…"] ] },
      { h: "all — все, весь", lines: [
        ["*All* children go to school. I love *all* music.", ""],
        ["*All of us* were interested.", "все мы"],
        ["We were *all* tired.", "после be: were all"] ] },
      { h: "one / ones — чтобы не повторять", lines: [
        ["I don't like this T-shirt. I like the red *one*.", "one = T-shirt"],
        ["These shoes are better than those *ones*.", "ones = много"] ] }
    ] },

  { type: "gaps", title: "another или other?", short: "another / other", keepOrder: true,
    instr: "another — ещё один (одна штука). other — другие (много). the other — второй из двух. the others — остальные.",
    items: [
      { id: "another", t: "This cake is delicious! Can I have {{*another|other|others}} piece?" },
      { id: "other", t: "I've read this book. Have you got any {{*other|another|the other}} books by this writer?" },
      { id: "theother", t: "I have two cats. One is black, {{*the other|another|other}} is white." },
      { id: "theother", t: "Three girls came. One is my sister, {{*the others|the other|another}} are her friends." },
      { id: "another", t: "Let's watch {{*another|other|the others}} film tonight." },
      { id: "other", t: "Some children like sport, {{*other|another|the other}} children like music." },
      { id: "theother", t: "I can find one sock, but where is {{*the other|another|other}} one?" },
      { id: "another", t: "Can you give me {{*another|other|others}} example, please?" }
    ] },

  { type: "gaps", title: "both и all", short: "both / all", keepOrder: true,
    instr: "both — оба (про двоих). all — все (про троих и больше или про всё).",
    items: [
      { id: "both", t: "I have two sisters. {{*Both|All}} of them are older than me." },
      { id: "all", t: "There are 25 students in our class. {{*All|Both}} of them have got phones." },
      { id: "both", t: "{{*Both|All}} Tom and Jerry are cartoon characters." },
      { id: "all", t: "We were {{*all|both}} happy after the concert — the whole class!" },
      { id: "all", t: "I ate {{*all|both}} the cake. Sorry!" },
      { id: "both", t: "My parents {{*both|all}} work in a hospital." }
    ] },

  { type: "gaps", title: "one или ones?", short: "one / ones", keepOrder: true,
    instr: "one — вместо одной вещи. ones — вместо нескольких.",
    items: [
      { id: "one", t: "— Which T-shirt do you like? — The blue {{*one|ones}}." },
      { id: "one", t: "These trainers are old. I need new {{*ones|one}}." },
      { id: "one", t: "My phone is broken. I want a new {{*one|ones}}." },
      { id: "one", t: "I don't like the big apples. Give me the small {{*ones|one}}, please." },
      { id: "one", t: "This pen doesn't work. Have you got another {{*one|ones}}?" },
      { id: "one", t: "— Which shoes are yours? — The black {{*ones|one}}." }
    ] },

  { type: "gaps", title: "Подарки для близнецов", short: "История", keepOrder: true, layout: "text", pic: "🎁👯", story: "Presents for the Twins",
    instr: "У Маши и Даши день рождения. Выбери правильное слово.",
    items: [
      { id: "both", t: "Masha and Dasha are twins. {{*Both|All}} girls love animals." },
      { id: "one", t: "In the shop I saw two toy dogs: a big brown one and a small white {{*one|ones}}." },
      { id: "theother", t: "I bought the brown one for Masha and {{*the other|another|other}} one for Dasha." },
      { id: "another", t: "Then I wanted to buy {{*another|other|the others}} present — a book." },
      { id: "other", t: "But the shop had only cookbooks, no {{*other|another|the other}} books!" },
      { id: "all", t: "At the party {{*all|both}} the guests sang \"Happy Birthday\" — there were twenty of us!" }
    ] },

  { type: "tf", title: "Найди ошибку", short: "Ошибки",
    instr: "Верно или неверно? Если неверно — посмотри правильный вариант.",
    items: [
      { id: "another", t: "Can I have another biscuits?", ok: false, fix: "Can I have another biscuit?", why: "another + одна штука" },
      { id: "other", t: "I like other films too.", ok: true },
      { id: "both", t: "Both my parents is teachers.", ok: false, fix: "Both my parents are teachers.", why: "оба → are" },
      { id: "all", t: "All of us were interested.", ok: true },
      { id: "one", t: "I don't like this cap. I like the green ones.", ok: false, fix: "I don't like this cap. I like the green one.", why: "одна кепка → one" },
      { id: "theother", t: "One of the books is mine, the other is Peter's.", ok: true }
    ] },

  { type: "translate", title: "Скажи по-английски", short: "Перевод",
    instr: "Скажи вслух, потом напиши. Проверка смотрит на главное слово.",
    items: [
      { id: "another", ru: "Можно мне ещё один бутерброд?", en: "Can I have another sandwich?", key: "another sandwich", hint: "another sandwich" },
      { id: "both", ru: "Оба моих брата любят футбол.", en: "Both my brothers like football.", key: "both", hint: "Both my brothers…" },
      { id: "all", ru: "Все дети любят мороженое.", en: "All children like ice cream.", key: "all (the )?children", hint: "All children…" },
      { id: "one", ru: "Мне нравится красный (свитер).", en: "I like the red one.", key: "red one", hint: "the red one" },
      { id: "theother", ru: "Где второй ботинок?", en: "Where is the other shoe?", key: "the other", hint: "the other shoe" },
      { id: "other", ru: "У тебя есть другие игры?", en: "Have you got any other games?", key: "other games", hint: "other games" }
    ] }
];
