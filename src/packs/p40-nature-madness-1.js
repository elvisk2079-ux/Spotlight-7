// TITLE: Nature Madness · Part 1
// EYEBROW: Spotlight 7 · 4c · стр. 40 · Nature Madness · часть 1
// SUB: 21 слово из первой части текста – come up with, environment, award, member, take part in… Карточки с переводом (у глаголов — и прошедшее время) и простые задания.
// BOARD: Твои слова
const META = { ls: "s7-p40-nature-madness-1" };
const P = [
  { id: "group", phrase: "group", ru: "группа" },
  { id: "comeup", phrase: "come up with", ru: "придумать", past: "came up with" },
  { id: "idea", phrase: "idea", ru: "идея" },
  { id: "save", phrase: "save", ru: "спасать, беречь", past: "saved" },
  { id: "environment", phrase: "environment", ru: "окружающая среда, природа" },
  { id: "create", phrase: "create", ru: "создавать", past: "created" },
  { id: "win", phrase: "win", ru: "выигрывать, получать (приз)", past: "won" },
  { id: "award", phrase: "award", ru: "награда, премия" },
  { id: "atfirst", phrase: "at first", ru: "сначала, поначалу" },
  { id: "only", phrase: "only", ru: "только, всего лишь" },
  { id: "member", phrase: "member", ru: "участник, член (клуба)" },
  { id: "soon", phrase: "soon", ru: "скоро, вскоре" },
  { id: "word", phrase: "word gets around", ru: "слухи расходятся, все узнают", past: "word got around" },
  { id: "less", phrase: "less than", ru: "меньше чем" },
  { id: "later", phrase: "a month later", ru: "месяц спустя" },
  { id: "over", phrase: "over", ru: "больше, свыше" },
  { id: "askfor", phrase: "ask for help", ru: "просить о помощи", past: "asked for help" },
  { id: "takepart", phrase: "take part in", ru: "принимать участие в", past: "took part in" },
  { id: "lotsof", phrase: "lots of", ru: "много" },
  { id: "activity", phrase: "activity", ru: "занятие, мероприятие" },
  { id: "findout", phrase: "find out", ru: "узнавать, выяснять", past: "found out" }
];
const DRILLS = [
  { type: "match", title: "Найди пару", short: "Пары", instr: "Нажми на английское слово, потом на его перевод." },
  { type: "ru2en", title: "Выбери английское слово", short: "Рус → Англ", instr: "Прочитай по-русски и нажми на английское слово." },
  { type: "en2ru", title: "Выбери перевод", short: "Англ → Рус", instr: "Прочитай английское слово и нажми на перевод." },
  { type: "listen", title: "Послушай и выбери перевод", short: "Слушаем", instr: "Нажми 🔊, послушай слово и выбери перевод. Если не понял на слух — нажми «показать слово»." },
  { type: "letters", title: "Собери слово из букв", short: "Буквы", instr: "Нажимай на буквы по порядку, чтобы получилось английское слово.",
    ids: ["group", "idea", "save", "environment", "create", "win", "award", "only", "member", "soon", "over", "activity"] },
  { type: "order", title: "Собери выражение", short: "Выражения", instr: "Нажимай на слова по порядку, чтобы получилось выражение.",
    items: [
      { id: "comeup", q: "придумали идею", s: "came up with the idea" },
      { id: "save", q: "спасать окружающую среду", s: "save the environment" },
      { id: "award", q: "получили награду", s: "won the award" },
      { id: "word", q: "слухи быстро разошлись", s: "word soon got around" },
      { id: "later", q: "меньше чем через месяц", s: "less than a month later" },
      { id: "askfor", q: "просить о помощи", s: "ask for help" },
      { id: "takepart", q: "участвовать во многих занятиях", s: "take part in lots of activities" },
      { id: "findout", q: "узнать о природе", s: "find out about nature" }
    ] },
  { type: "gaps", title: "Вставь слово", short: "Предложения", instr: "Прочитай перевод и выбери слово для пропуска.",
    items: [
      { id: "group", t: "Группа учеников создала клуб. — A {{*group|member|award}} of students created a club." },
      { id: "comeup", t: "Мы придумали план. — We came up {{*with|for|on}} a plan." },
      { id: "idea", t: "Это хорошая идея! — It's a good {{*idea|award|group}}!" },
      { id: "save", t: "Давайте спасём природу! — Let's {{*save|win|create}} nature!" },
      { id: "environment", t: "Нам нужно беречь окружающую среду. — We must protect the {{*environment|activity|award}}." },
      { id: "create", t: "Они создали клуб. — They {{*created|won|found}} a club." },
      { id: "win", t: "Наша команда выиграла матч. — Our team {{*won|created|saved}} the match." },
      { id: "award", t: "Она получила награду. — She won an {{*award|idea|group}}." },
      { id: "atfirst", t: "Сначала было трудно. — {{*At first|Soon|Over}} it was difficult." },
      { id: "only", t: "У меня только один брат. — I have got {{*only|over|soon}} one brother." },
      { id: "member", t: "Я участник клуба. — I am a {{*member|group|award}} of the club." },
      { id: "soon", t: "Скоро зима. — Winter is coming {{*soon|only|over}}." },
      { id: "word", t: "Все быстро узнали новость. — Word soon got {{*around|up|over}}." },
      { id: "less", t: "Меньше чем 10 минут. — {{*Less|Over|Only}} than 10 minutes." },
      { id: "later", t: "Неделю спустя я его увидел. — A week {{*later|soon|over}} I saw him." },
      { id: "over", t: "В клубе больше 300 учеников. — There are {{*over|less|only}} 300 students in the club." },
      { id: "askfor", t: "Попроси учителя о помощи. — Ask your teacher {{*for|about|on}} help." },
      { id: "takepart", t: "Я участвую в концерте. — I take {{*part|place|care}} in the concert." },
      { id: "lotsof", t: "У меня много друзей. — I have got {{*lots of|only|less than}} friends." },
      { id: "activity", t: "Плавание — моё любимое занятие. — Swimming is my favourite {{*activity|award|group}}." },
      { id: "findout", t: "Я хочу узнать о животных. — I want to find {{*out|up|over}} about animals." }
    ] },
  { type: "gaps", title: "Вторая форма глагола", short: "Глаголы", instr: "Выбери, как глагол звучит в прошедшем времени.",
    items: [
      { id: "comeup", t: "come up with (придумать) → {{*came up with|comed up with|come up with}} (придумал)" },
      { id: "save", t: "save (спасать) → {{*saved|savet|save}} (спас)" },
      { id: "create", t: "create (создавать) → {{*created|createt|create}} (создал)" },
      { id: "win", t: "win (выигрывать) → {{*won|winned|win}} (выиграл)" },
      { id: "word", t: "get around (распространяться) → {{*got around|getted around|get around}} (распространился)" },
      { id: "askfor", t: "ask (просить) → {{*asked|askt|ask}} (попросил)" },
      { id: "takepart", t: "take part (участвовать) → {{*took part|taked part|take part}} (участвовал)" },
      { id: "findout", t: "find out (узнавать) → {{*found out|finded out|find out}} (узнал)" }
    ] },
  { type: "write", title: "Напиши по-английски", short: "Пишем", instr: "Напиши английское слово. Если забыл — вернись к карточкам." }
];
