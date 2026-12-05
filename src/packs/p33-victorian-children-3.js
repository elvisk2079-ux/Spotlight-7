// TITLE: Children in Victorian Times · Part 3
// EYEBROW: Spotlight 7 · стр. 33 · Extensive Reading · часть 3
// SUB: 18 слов из конца текста – cruel, long hours, wages, accident, adult, free school, until… Карточки с переводом (у глаголов — и прошедшее время) и простые задания.
// BOARD: Твои слова
const META = { ls: "s7-p33-victorian-3" };
const P = [
  { id: "master", phrase: "master", ru: "хозяин, начальник" },
  { id: "cruel", phrase: "cruel", ru: "жестокий" },
  { id: "hours", phrase: "long hours", ru: "долгие часы, много часов" },
  { id: "low", phrase: "low", ru: "низкий, маленький (о деньгах)" },
  { id: "wages", phrase: "wages", ru: "зарплата (плата за работу)" },
  { id: "health", phrase: "health problems", ru: "проблемы со здоровьем" },
  { id: "accident", phrase: "accident", ru: "несчастный случай, авария" },
  { id: "have", phrase: "have", ru: "иметь", past: "had" },
  { id: "help", phrase: "help", ru: "помогать", past: "helped" },
  { id: "stop", phrase: "stop", ru: "останавливать, прекращать", past: "stopped" },
  { id: "adult", phrase: "adult", ru: "взрослый" },
  { id: "use", phrase: "use", ru: "использовать", past: "used" },
  { id: "young", phrase: "young", ru: "маленький, юный" },
  { id: "start", phrase: "start", ru: "начинать, открывать", past: "started" },
  { id: "free", phrase: "free", ru: "бесплатный" },
  { id: "end", phrase: "by the end of", ru: "к концу" },
  { id: "until", phrase: "until", ru: "до (какого-то времени)" },
  { id: "life", phrase: "life (lives)", spell: "life", ans: "life/lives", say: "life", ru: "жизнь (жизни)" }
];
const DRILLS = [
  { type: "match", title: "Найди пару", short: "Пары", instr: "Нажми на английское слово, потом на его перевод." },
  { type: "ru2en", title: "Выбери английское слово", short: "Рус → Англ", instr: "Прочитай по-русски и нажми на английское слово." },
  { type: "en2ru", title: "Выбери перевод", short: "Англ → Рус", instr: "Прочитай английское слово и нажми на перевод." },
  { type: "listen", title: "Послушай и выбери перевод", short: "Слушаем", instr: "Нажми 🔊, послушай слово и выбери перевод. Если не понял на слух — нажми «показать слово»." },
  { type: "letters", title: "Собери слово из букв", short: "Буквы", instr: "Нажимай на буквы по порядку, чтобы получилось английское слово.",
    ids: ["master", "cruel", "low", "wages", "accident", "help", "stop", "adult", "use", "young", "start", "free", "until", "life"] },
  { type: "order", title: "Собери выражение", short: "Выражения", instr: "Нажимай на слова по порядку, чтобы получилось выражение.",
    items: [
      { id: "cruel", q: "Хозяева были жестокими.", s: "The masters were cruel" },
      { id: "hours", q: "работали много часов", s: "worked long hours" },
      { id: "wages", q: "за очень маленькую зарплату", s: "for very low wages" },
      { id: "health", q: "у них были проблемы со здоровьем", s: "they had health problems" },
      { id: "free", q: "бесплатные школы для бедных детей", s: "free schools for poor children" },
      { id: "end", q: "к концу викторианской эпохи", s: "by the end of Victorian times" },
      { id: "until", q: "до десяти лет", s: "until the age of 10" }
    ] },
  { type: "gaps", title: "Вставь слово", short: "Предложения", instr: "Прочитай перевод и выбери слово для пропуска.",
    items: [
      { id: "master", t: "Хозяин был очень строгим. — The {{*master|adult|accident}} was very strict." },
      { id: "cruel", t: "Злая мачеха была жестокой. — The stepmother was {{*cruel|free|young}}." },
      { id: "hours", t: "Мама работает много часов. — Mum works long {{*hours|wages|lives}}." },
      { id: "low", t: "Цены низкие. — The prices are {{*low|cruel|free}}." },
      { id: "wages", t: "У него хорошая зарплата. — He has got good {{*wages|hours|accidents}}." },
      { id: "health", t: "У бабушки проблемы со здоровьем. — Granny has got {{*health|free|low}} problems." },
      { id: "accident", t: "На дороге была авария. — There was an {{*accident|adult|master}} on the road." },
      { id: "have", t: "У меня есть собака. — I {{*have|use|stop}} got a dog." },
      { id: "help", t: "Помоги мне, пожалуйста! — {{*Help|Stop|Use}} me, please!" },
      { id: "stop", t: "Стой! Красный свет! — {{*Stop|Start|Help}}! The light is red!" },
      { id: "adult", t: "Это фильм для взрослых. — It's a film for {{*adults|masters|accidents}}." },
      { id: "use", t: "Я пользуюсь телефоном. — I {{*use|help|start}} my phone." },
      { id: "young", t: "Мой брат ещё маленький. — My brother is still {{*young|cruel|low}}." },
      { id: "start", t: "Урок начинается в 9. — The lesson {{*starts|stops|uses}} at 9." },
      { id: "free", t: "Вход бесплатный. — The entrance is {{*free|low|cruel}}." },
      { id: "end", t: "К концу года я выучу 100 слов. — By the {{*end|start|life}} of the year I will learn 100 words." },
      { id: "until", t: "Я сплю до восьми. — I sleep {{*until|by|during}} eight o'clock." },
      { id: "life", t: "Жизнь была трудной. — {{*Life|Wages|Health}} was hard." }
    ] },
  { type: "gaps", title: "Вторая форма глагола", short: "Глаголы", instr: "Выбери, как глагол звучит в прошедшем времени.",
    items: [
      { id: "have", t: "have (иметь) → {{*had|haved|has}} (имел)" },
      { id: "help", t: "help (помогать) → {{*helped|helpt|help}} (помог)" },
      { id: "stop", t: "stop (останавливать) → {{*stopped|stoped|stop}} (остановил)" },
      { id: "use", t: "use (использовать) → {{*used|uset|use}} (использовал)" },
      { id: "start", t: "start (начинать) → {{*started|startet|start}} (начал)" },
      { id: "end", t: "go (ходить) → {{*went|goed|gone}} — all children went to school" },
      { id: "cruel", t: "be (быть): masters are → masters {{*were|was|be}} cruel" }
    ] },
  { type: "write", title: "Напиши по-английски", short: "Пишем", instr: "Напиши английское слово. Если забыл — вернись к карточкам." }
];
