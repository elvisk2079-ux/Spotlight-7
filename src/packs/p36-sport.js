// TITLE: News Text Alert: Sport
// EYEBROW: Spotlight 7 · стр. 36 · 4a · упр. 3 · текст D · News Stories
// SUB: 15 слов из спортивной новости – news, alert, player, football team, break a record, score, goals, match, playing my best… Карточки с озвучкой и много заданий.
// BOARD: Твои слова
const META = { ls: "s7-p36-sport" };
const P = [
  { id: "news", phrase: "news", ru: "новости" },
  { id: "text", phrase: "text", ru: "сообщение, текст" },
  { id: "alert", phrase: "alert", ru: "срочное сообщение, оповещение" },
  { id: "sport", phrase: "sport", ru: "спорт" },
  { id: "player", phrase: "player", ru: "игрок" },
  { id: "team", phrase: "football team", ru: "футбольная команда" },
  { id: "record", phrase: "break a record", ru: "побить рекорд", past: "broke a record" },
  { id: "score", phrase: "score", ru: "забивать (гол)", past: "scored" },
  { id: "goal", phrase: "goal", ru: "гол" },
  { id: "match", phrase: "match", ru: "матч" },
  { id: "yesterday", phrase: "yesterday", ru: "вчера" },
  { id: "was", phrase: "I was", ru: "я был"},
  { id: "best", phrase: "play my best", ru: "играть изо всех сил", past: "was playing my best" },
  { id: "forteam", phrase: "for the team", ru: "для команды" },
  { id: "say", phrase: "say", ru: "говорить, сказать", past: "said" }
];
const DRILLS = [
  { type: "match", title: "Найди пару", short: "Пары", instr: "Нажми на английское слово, потом на его перевод." },
  { type: "ru2en", title: "Выбери английское слово", short: "Рус → Англ", instr: "Прочитай по-русски и нажми на английское слово." },
  { type: "en2ru", title: "Выбери перевод", short: "Англ → Рус", instr: "Прочитай английское слово и нажми на перевод." },
  { type: "listen", title: "Послушай и выбери перевод", short: "Слушаем", instr: "Нажми 🔊, послушай слово и выбери перевод. Если не понял на слух — нажми «показать слово»." },
  { type: "letters", title: "Собери слово из букв", short: "Буквы", instr: "Нажимай на буквы по порядку, чтобы получилось английское слово.",
    ids: ["news", "text", "alert", "sport", "player", "score", "goal", "match", "yesterday", "say"] },
  { type: "order", title: "Собери фразу из текста", short: "Фразы", instr: "Нажимай на слова по порядку, чтобы получилась фраза из текста.",
    items: [
      { id: "player", q: "игрок футбольной команды", s: "a player for a football team" },
      { id: "record", q: "побил рекорд", s: "broke a record" },
      { id: "score", q: "когда он забил 16 голов", s: "when he scored 16 goals" },
      { id: "match", q: "в матче вчера", s: "in a match yesterday" },
      { id: "best", q: "я просто играл изо всех сил", s: "I was just playing my best" },
      { id: "forteam", q: "для команды, сказал он", s: "for the team he said" }
    ] },
  { type: "gaps", title: "Вставь слово", short: "Предложения", instr: "Прочитай перевод и выбери слово для пропуска.",
    items: [
      { id: "news", t: "Папа смотрит новости. — Dad watches the {{*news|goal|player}}." },
      { id: "text", t: "Пришли мне сообщение. — Send me a {{*text|match|goal}}." },
      { id: "alert", t: "Срочное сообщение о погоде. — A weather {{*alert|team|player}}." },
      { id: "sport", t: "Мой любимый спорт — футбол. — My favourite {{*sport|news|goal}} is football." },
      { id: "player", t: "Он хороший игрок. — He is a good {{*player|match|news}}." },
      { id: "team", t: "Наша команда выиграла. — Our {{*team|goal|text}} won." },
      { id: "record", t: "Она побила рекорд. — She broke a {{*record|goal|team}}." },
      { id: "score", t: "Он забил гол. — He {{*scored|said|was}} a goal." },
      { id: "goal", t: "Какой красивый гол! — What a beautiful {{*goal|news|alert}}!" },
      { id: "match", t: "Матч начинается в 5. — The {{*match|player|text}} starts at 5." },
      { id: "yesterday", t: "Вчера был матч. — There was a match {{*yesterday|best|team}}." },
      { id: "was", t: "Я был на стадионе. — I {{*was|were|am}} at the stadium." },
      { id: "best", t: "Я стараюсь изо всех сил. — I do my {{*best|goal|match}}." },
      { id: "forteam", t: "Он играет за команду. — He plays {{*for|of|in}} the team." },
      { id: "say", t: "Что он сказал? — What did he {{*say|score|play}}?" }
    ] },
  { type: "tf", title: "Верно или неверно? (по тексту)", short: "Верно?", instr: "Прочитай фразу и перевод. Так написано в тексте?",
    items: [
      { id: "player", t: "He is a player for a football team. (Он игрок футбольной команды.)", ok: true },
      { id: "record", t: "He broke a record. (Он побил рекорд.)", ok: true },
      { id: "score", t: "He scored 6 goals. (Он забил 6 голов.)", ok: false, fix: "He scored 16 goals." },
      { id: "match", t: "The match was yesterday. (Матч был вчера.)", ok: true },
      { id: "best", t: "He was playing his best for the team. (Он играл изо всех сил для команды.)", ok: true }
    ] },
  { type: "gaps", title: "Вторая форма глагола", short: "Глаголы", instr: "Выбери, как глагол звучит в прошедшем времени.",
    items: [
      { id: "record", t: "break (ломать, побить) → {{*broke|breaked|break}} (побил)" },
      { id: "score", t: "score (забивать) → {{*scored|scort|score}} (забил)" },
      { id: "was", t: "I am (я есть) → I {{*was|were|be}} (я был)" },
      { id: "say", t: "say (говорить) → {{*said|sayed|say}} (сказал)" }
    ] },
  { type: "write", title: "Напиши по-английски", short: "Пишем", instr: "Напиши английское слово. Если забыл — вернись к карточкам." }
];
