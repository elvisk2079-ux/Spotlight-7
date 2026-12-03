// TITLE: Nature Madness · Part 2
// EYEBROW: Spotlight 7 · 4c · стр. 40 · Nature Madness · часть 2
// SUB: 23 слова из второй части текста – pollution, recycling, stray animals, mayor, proud of, grow up… Карточки с переводом (у глаголов — и прошедшее время) и простые задания.
// BOARD: Твои слова
const META = { ls: "s7-p40-nature-madness-2" };
const P = [
  { id: "pollution", phrase: "pollution", ru: "загрязнение" },
  { id: "recycling", phrase: "recycling", ru: "переработка (отходов)" },
  { id: "conservation", phrase: "conservation", ru: "охрана природы" },
  { id: "whole", phrase: "the whole team", ru: "вся команда" },
  { id: "by", phrase: "by using", ru: "с помощью, используя" },
  { id: "andsoon", phrase: "and so on", ru: "и так далее" },
  { id: "after", phrase: "after that", ru: "после этого" },
  { id: "organise", phrase: "organise", ru: "организовывать", past: "organised" },
  { id: "different", phrase: "different", ru: "разный, другой" },
  { id: "event", phrase: "event", ru: "событие, мероприятие" },
  { id: "suchas", phrase: "such as", ru: "такой как, например" },
  { id: "cleanup", phrase: "clean-up day", ru: "день уборки (субботник)" },
  { id: "plant", phrase: "plant trees", ru: "сажать деревья", past: "planted trees" },
  { id: "stray", phrase: "stray animals", ru: "бездомные животные" },
  { id: "mayor", phrase: "mayor", ru: "мэр" },
  { id: "each", phrase: "each", ru: "каждый" },
  { id: "gold", phrase: "gold medal", ru: "золотая медаль" },
  { id: "ceremony", phrase: "ceremony", ru: "церемония" },
  { id: "proud", phrase: "be proud of", ru: "гордиться", past: "was proud of" },
  { id: "haveto", phrase: "have to", ru: "должен, приходится", past: "had to" },
  { id: "wait", phrase: "wait", ru: "ждать", past: "waited" },
  { id: "growup", phrase: "grow up", ru: "вырасти, взрослеть", past: "grew up" },
  { id: "important", phrase: "important", ru: "важный" }
];
const DRILLS = [
  { type: "match", title: "Найди пару", short: "Пары", instr: "Нажми на английское слово, потом на его перевод." },
  { type: "ru2en", title: "Выбери английское слово", short: "Рус → Англ", instr: "Прочитай по-русски и нажми на английское слово." },
  { type: "en2ru", title: "Выбери перевод", short: "Англ → Рус", instr: "Прочитай английское слово и нажми на перевод." },
  { type: "listen", title: "Послушай и выбери перевод", short: "Слушаем", instr: "Нажми 🔊, послушай слово и выбери перевод. Если не понял на слух — нажми «показать слово»." },
  { type: "letters", title: "Собери слово из букв", short: "Буквы", instr: "Нажимай на буквы по порядку, чтобы получилось английское слово.",
    ids: ["pollution", "recycling", "organise", "different", "event", "mayor", "each", "ceremony", "wait", "important"] },
  { type: "order", title: "Собери выражение", short: "Выражения", instr: "Нажимай на слова по порядку, чтобы получилось выражение.",
    items: [
      { id: "whole", q: "вся команда помогла", s: "the whole team helped" },
      { id: "by", q: "с помощью картинок и видео", s: "by using pictures and videos" },
      { id: "organise", q: "организовали разные мероприятия", s: "organised different events" },
      { id: "plant", q: "сажать деревья", s: "plant trees" },
      { id: "stray", q: "помогать бездомным животным", s: "help stray animals" },
      { id: "proud", q: "Я горжусь своими учениками.", s: "I am proud of my students" },
      { id: "haveto", q: "Тебе не нужно ждать.", s: "You don't have to wait" },
      { id: "growup", q: "пока ты не вырастешь", s: "until you are grown up" }
    ] },
  { type: "gaps", title: "Вставь слово", short: "Предложения", instr: "Прочитай перевод и выбери слово для пропуска.",
    items: [
      { id: "pollution", t: "Загрязнение воздуха — большая проблема. — Air {{*pollution|recycling|ceremony}} is a big problem." },
      { id: "recycling", t: "Переработка бумаги спасает деревья. — Paper {{*recycling|pollution|mayor}} saves trees." },
      { id: "conservation", t: "Мы изучаем охрану природы. — We study nature {{*conservation|pollution|event}}." },
      { id: "whole", t: "Вся команда пришла. — The {{*whole|each|different}} team came." },
      { id: "by", t: "Я учу слова с помощью карточек. — I learn words {{*by|with|for}} using cards." },
      { id: "andsoon", t: "Я люблю яблоки, бананы, груши и так далее. — I like apples, bananas, pears and so {{*on|in|up}}." },
      { id: "after", t: "После этого мы пошли домой. — {{*After that|And so on|Such as}}, we went home." },
      { id: "organise", t: "Мы организовали праздник. — We {{*organised|planted|waited}} a party." },
      { id: "different", t: "У нас разные хобби. — We have got {{*different|whole|important}} hobbies." },
      { id: "event", t: "Это важное событие. — It's an important {{*event|mayor|each}}." },
      { id: "suchas", t: "Я люблю животных, например, кошек. — I like animals, {{*such as|and so on|after that}} cats." },
      { id: "cleanup", t: "В субботу у нас субботник. — We have a clean-up {{*day|tree|team}} on Saturday." },
      { id: "plant", t: "Мы посадили деревья в парке. — We {{*planted|organised|waited}} trees in the park." },
      { id: "stray", t: "Она помогает бездомным собакам. — She helps {{*stray|proud|whole}} dogs." },
      { id: "mayor", t: "Мэр нашего города молодой. — The {{*mayor|event|ceremony}} of our town is young." },
      { id: "each", t: "Каждый ученик получил медаль. — {{*Each|Whole|Different}} student got a medal." },
      { id: "gold", t: "Он выиграл золотую медаль. — He won a {{*gold|whole|stray}} medal." },
      { id: "ceremony", t: "Церемония была в школе. — The {{*ceremony|pollution|mayor}} was at school." },
      { id: "proud", t: "Мама гордится мной. — My mum is proud {{*of|for|with}} me." },
      { id: "haveto", t: "Мне нужно делать уроки. — I {{*have to|has to|having}} do my homework." },
      { id: "wait", t: "Подожди меня! — {{*Wait|Plant|Organise}} for me!" },
      { id: "growup", t: "Кем ты хочешь стать, когда вырастешь? — What do you want to be when you grow {{*up|out|on}}?" },
      { id: "important", t: "Это очень важно. — It's very {{*important|different|stray}}." }
    ] },
  { type: "gaps", title: "Вторая форма глагола", short: "Глаголы", instr: "Выбери, как глагол звучит в прошедшем времени.",
    items: [
      { id: "organise", t: "organise (организовывать) → {{*organised|organiset|organise}} (организовал)" },
      { id: "plant", t: "plant (сажать) → {{*planted|plantet|plant}} (посадил)" },
      { id: "wait", t: "wait (ждать) → {{*waited|waitet|wait}} (ждал)" },
      { id: "growup", t: "grow up (вырасти) → {{*grew up|growed up|grow up}} (вырос)" },
      { id: "haveto", t: "have to (должен) → {{*had to|haved to|have to}} (был должен)" },
      { id: "proud", t: "be proud (гордиться) → I {{*was|were|be}} proud (я гордился)" },
      { id: "gold", t: "give (давать) → {{*gave|gived|give}} (дал) — The mayor gave each student a medal." },
      { id: "event", t: "help (помогать) → {{*helped|helpet|help}} (помог)" }
    ] },
  { type: "write", title: "Напиши по-английски", short: "Пишем", instr: "Напиши английское слово. Если забыл — вернись к карточкам." }
];
