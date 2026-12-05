// TITLE: Children in Victorian Times · Part 2
// EYEBROW: Spotlight 7 · стр. 33 · Extensive Reading · часть 2
// SUB: 18 слов из середины текста – factory, cotton, machine, coal mine, push, tunnel… Карточки с переводом (у глаголов — и прошедшее время) и простые задания.
// BOARD: Твои слова
const META = { ls: "s7-p33-victorian-2" };
const P = [
  { id: "alot", phrase: "a lot of", ru: "много" },
  { id: "cotton", phrase: "cotton", ru: "хлопок; хлопковый" },
  { id: "factory", phrase: "factory", ru: "фабрика, завод" },
  { id: "thread", phrase: "thread", ru: "нитка, нить" },
  { id: "break", phrase: "break", ru: "ломаться, рваться", past: "broke" },
  { id: "go", phrase: "go into", ru: "заходить внутрь, лезть в", past: "went into" },
  { id: "machine", phrase: "machine", ru: "машина, станок" },
  { id: "fix", phrase: "fix", ru: "чинить", past: "fixed" },
  { id: "other", phrase: "other", ru: "другие" },
  { id: "coal", phrase: "coal", ru: "уголь" },
  { id: "mine", phrase: "mine", ru: "шахта" },
  { id: "push", phrase: "push", ru: "толкать", past: "pushed" },
  { id: "truck", phrase: "truck", ru: "тележка, вагонетка; грузовик" },
  { id: "open", phrase: "open", ru: "открывать", past: "opened" },
  { id: "close", phrase: "close", ru: "закрывать", past: "closed" },
  { id: "let", phrase: "let", ru: "пускать, позволять", past: "let" },
  { id: "air", phrase: "air", ru: "воздух" },
  { id: "tunnel", phrase: "tunnel", ru: "туннель" }
];
const DRILLS = [
  { type: "match", title: "Найди пару", short: "Пары", instr: "Нажми на английское слово, потом на его перевод." },
  { type: "ru2en", title: "Выбери английское слово", short: "Рус → Англ", instr: "Прочитай по-русски и нажми на английское слово." },
  { type: "en2ru", title: "Выбери перевод", short: "Англ → Рус", instr: "Прочитай английское слово и нажми на перевод." },
  { type: "listen", title: "Послушай и выбери перевод", short: "Слушаем", instr: "Нажми 🔊, послушай слово и выбери перевод. Если не понял на слух — нажми «показать слово»." },
  { type: "letters", title: "Собери слово из букв", short: "Буквы", instr: "Нажимай на буквы по порядку, чтобы получилось английское слово.",
    ids: ["cotton", "factory", "thread", "break", "machine", "fix", "other", "coal", "mine", "push", "truck", "open", "close", "air", "tunnel"] },
  { type: "order", title: "Собери выражение", short: "Выражения", instr: "Нажимай на слова по порядку, чтобы получилось выражение.",
    items: [
      { id: "factory", q: "работали на хлопковых фабриках", s: "worked in cotton factories" },
      { id: "break", q: "когда нитки рвались", s: "when the threads broke" },
      { id: "go", q: "залезали в машины", s: "went into the machines" },
      { id: "fix", q: "чтобы починить их", s: "to fix them" },
      { id: "mine", q: "в угольных шахтах", s: "in coal mines" },
      { id: "push", q: "толкали тележки с углём", s: "pushed trucks of coal" },
      { id: "let", q: "пропускать воздух через туннели", s: "let air through tunnels" }
    ] },
  { type: "gaps", title: "Вставь слово", short: "Предложения", instr: "Прочитай перевод и выбери слово для пропуска.",
    items: [
      { id: "alot", t: "У меня много книг. — I have got {{*a lot of|other|open}} books." },
      { id: "cotton", t: "Это хлопковая футболка. — It's a {{*cotton|coal|tunnel}} T-shirt." },
      { id: "factory", t: "Мой дедушка работал на фабрике. — My grandad worked in a {{*factory|thread|truck}}." },
      { id: "thread", t: "Мне нужна иголка и нитка. — I need a needle and {{*thread|coal|air}}." },
      { id: "break", t: "Нитка порвалась. — The thread {{*broke|fixed|pushed}}." },
      { id: "go", t: "Мы зашли в магазин. — We {{*went|let|closed}} into the shop." },
      { id: "machine", t: "Это стиральная машина. — It's a washing {{*machine|mine|tunnel}}." },
      { id: "fix", t: "Папа чинит мой велосипед. — Dad {{*fixes|breaks|pushes}} my bike." },
      { id: "other", t: "Другие дети работали в шахтах. — {{*Other|A lot|Open}} children worked in mines." },
      { id: "coal", t: "Уголь чёрный. — {{*Coal|Cotton|Air}} is black." },
      { id: "mine", t: "Шахта была тёмной. — The {{*mine|factory|machine}} was dark." },
      { id: "push", t: "Толкай дверь! — {{*Push|Fix|Break}} the door!" },
      { id: "truck", t: "Тележка была тяжёлая. — The {{*truck|thread|air}} was heavy." },
      { id: "open", t: "Открой окно, пожалуйста. — {{*Open|Close|Push}} the window, please." },
      { id: "close", t: "Закрой дверь! — {{*Close|Open|Fix}} the door!" },
      { id: "let", t: "Пусти меня! — {{*Let|Push|Fix}} me in!" },
      { id: "air", t: "В шахте мало воздуха. — There isn't much {{*air|coal|cotton}} in the mine." },
      { id: "tunnel", t: "Поезд едет через туннель. — The train goes through the {{*tunnel|factory|thread}}." }
    ] },
  { type: "gaps", title: "Вторая форма глагола", short: "Глаголы", instr: "Выбери, как глагол звучит в прошедшем времени.",
    items: [
      { id: "break", t: "break (рваться, ломаться) → {{*broke|breaked|break}} (порвался)" },
      { id: "go", t: "go (идти) → {{*went|goed|gone}} (пошёл)" },
      { id: "fix", t: "fix (чинить) → {{*fixed|fixt|fix}} (починил)" },
      { id: "push", t: "push (толкать) → {{*pushed|pusht|push}} (толкал)" },
      { id: "open", t: "open (открывать) → {{*opened|openned|open}} (открыл)" },
      { id: "close", t: "close (закрывать) → {{*closed|closet|close}} (закрыл)" },
      { id: "let", t: "let (пускать) → {{*let|letted|lot}} (пустил)" }
    ] },
  { type: "write", title: "Напиши по-английски", short: "Пишем", instr: "Напиши английское слово. Если забыл — вернись к карточкам." }
];
