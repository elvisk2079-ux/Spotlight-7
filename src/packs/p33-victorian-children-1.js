// TITLE: Children in Victorian Times · Part 1
// EYEBROW: Spotlight 7 · стр. 33 · Extensive Reading · часть 1
// SUB: 22 слова из начала текста – poor, family, dangerous, chimney sweep, climb, orphan… Карточки с переводом (у глаголов — и прошедшее время) и простые задания.
// BOARD: Твои слова
const META = { ls: "s7-p33-victorian-1" };
const P = [
  { id: "times", phrase: "Victorian times", ru: "викторианская эпоха (время королевы Виктории)" },
  { id: "queen", phrase: "queen", ru: "королева" },
  { id: "during", phrase: "during", ru: "во время, в течение" },
  { id: "early", phrase: "early", ru: "ранний; рано" },
  { id: "poor", phrase: "poor", ru: "бедный" },
  { id: "family", phrase: "family", ru: "семья" },
  { id: "work", phrase: "work", ru: "работать", past: "worked" },
  { id: "age", phrase: "from the age of five", ru: "с пяти лет" },
  { id: "feed", phrase: "feed", ru: "кормить", past: "fed" },
  { id: "themselves", phrase: "themselves", ru: "себя (их самих)" },
  { id: "job", phrase: "job", ru: "работа" },
  { id: "easy", phrase: "easy", ru: "лёгкий" },
  { id: "often", phrase: "often", ru: "часто" },
  { id: "dangerous", phrase: "dangerous", ru: "опасный" },
  { id: "sweep", phrase: "chimney sweep", ru: "трубочист" },
  { id: "chimney", phrase: "chimney", ru: "дымоход, печная труба" },
  { id: "small", phrase: "small", ru: "маленький" },
  { id: "climb", phrase: "climb up", ru: "залезать наверх", past: "climbed up" },
  { id: "narrow", phrase: "narrow", ru: "узкий" },
  { id: "clean", phrase: "clean", ru: "чистить, убирать", past: "cleaned" },
  { id: "orphan", phrase: "orphan", ru: "сирота" },
  { id: "usually", phrase: "usually", ru: "обычно" }
];
const DRILLS = [
  { type: "match", title: "Найди пару", short: "Пары", instr: "Нажми на английское слово, потом на его перевод." },
  { type: "ru2en", title: "Выбери английское слово", short: "Рус → Англ", instr: "Прочитай по-русски и нажми на английское слово." },
  { type: "en2ru", title: "Выбери перевод", short: "Англ → Рус", instr: "Прочитай английское слово и нажми на перевод." },
  { type: "listen", title: "Послушай и выбери перевод", short: "Слушаем", instr: "Нажми 🔊, послушай слово и выбери перевод. Если не понял на слух — нажми «показать слово»." },
  { type: "letters", title: "Собери слово из букв", short: "Буквы", instr: "Нажимай на буквы по порядку, чтобы получилось английское слово.",
    ids: ["queen", "poor", "family", "work", "feed", "job", "easy", "often", "dangerous", "chimney", "small", "narrow", "clean", "orphan"] },
  { type: "order", title: "Собери выражение", short: "Выражения", instr: "Нажимай на слова по порядку, чтобы получилось выражение.",
    items: [
      { id: "poor", q: "дети из бедных семей", s: "children from poor families" },
      { id: "age", q: "работали с пяти лет", s: "worked from the age of five" },
      { id: "feed", q: "чтобы кормить свои семьи", s: "to feed their families" },
      { id: "dangerous", q: "часто опасная работа", s: "often a dangerous job" },
      { id: "climb", q: "залезали в узкие трубы", s: "climbed up narrow chimneys" },
      { id: "clean", q: "чтобы почистить их", s: "to clean them" },
      { id: "orphan", q: "обычно сироты", s: "usually orphans" }
    ] },
  { type: "gaps", title: "Вставь слово", short: "Предложения", instr: "Прочитай перевод и выбери слово для пропуска.",
    items: [
      { id: "times", t: "В викторианскую эпоху дети работали. — In Victorian {{*times|queens|jobs}} children worked." },
      { id: "queen", t: "Виктория была королевой. — Victoria was the {{*queen|orphan|family}}." },
      { id: "during", t: "Во время уроков мы не едим. — {{*During|Often|Early}} lessons we don't eat." },
      { id: "early", t: "Я встаю рано. — I get up {{*early|poor|narrow}}." },
      { id: "poor", t: "Это была бедная семья. — It was a {{*poor|easy|small}} family." },
      { id: "family", t: "У меня большая семья. — I have got a big {{*family|job|chimney}}." },
      { id: "work", t: "Мой папа работает в банке. — My dad {{*works|feeds|climbs}} in a bank." },
      { id: "age", t: "Я учусь с семи лет. — I go to school from the {{*age|job|time}} of seven." },
      { id: "feed", t: "Я кормлю свою кошку. — I {{*feed|clean|climb}} my cat." },
      { id: "themselves", t: "Они сделали это сами. — They did it {{*themselves|ourselves|often}}." },
      { id: "job", t: "Это трудная работа. — It's a hard {{*job|queen|family}}." },
      { id: "easy", t: "Тест был лёгкий. — The test was {{*easy|dangerous|narrow}}." },
      { id: "often", t: "Я часто играю в футбол. — I {{*often|early|during}} play football." },
      { id: "dangerous", t: "Это опасно! — It's {{*dangerous|easy|small}}!" },
      { id: "sweep", t: "Трубочист чистил трубы. — The chimney {{*sweep|queen|orphan}} cleaned chimneys." },
      { id: "chimney", t: "Из трубы идёт дым. — There is smoke from the {{*chimney|family|job}}." },
      { id: "small", t: "Мальчик был маленький и худой. — The boy was {{*small|poor|early}} and thin." },
      { id: "climb", t: "Кот залез на дерево. — The cat {{*climbed|fed|worked}} up the tree." },
      { id: "narrow", t: "Это узкая улица. — It's a {{*narrow|easy|poor}} street." },
      { id: "clean", t: "Я убираю свою комнату. — I {{*clean|feed|climb}} my room." },
      { id: "orphan", t: "Сирота жил на улице. — The {{*orphan|queen|family}} lived in the street." },
      { id: "usually", t: "Я обычно делаю уроки вечером. — I {{*usually|early|during}} do my homework in the evening." }
    ] },
  { type: "gaps", title: "Вторая форма глагола", short: "Глаголы", instr: "Выбери, как глагол звучит в прошедшем времени.",
    items: [
      { id: "work", t: "work (работать) → {{*worked|workt|work}} (работал)" },
      { id: "feed", t: "feed (кормить) → {{*fed|feeded|feed}} (кормил)" },
      { id: "climb", t: "climb (залезать) → {{*climbed|climbt|climb}} (залез)" },
      { id: "clean", t: "clean (чистить) → {{*cleaned|cleant|clean}} (почистил)" },
      { id: "usually", t: "do (делать) → {{*did|doed|done}} (делал)" },
      { id: "queen", t: "be (быть): Victoria is → Victoria {{*was|were|be}} the queen." },
      { id: "dangerous", t: "be (быть): jobs are → jobs {{*were|was|be}} dangerous." }
    ] },
  { type: "write", title: "Напиши по-английски", short: "Пишем", instr: "Напиши английское слово. Если забыл — вернись к карточкам." }
];
