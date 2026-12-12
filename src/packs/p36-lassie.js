// TITLE: Real Life Lassie Saves Boy's Life
// EYEBROW: Spotlight 7 · стр. 36 · 4a · упр. 3 · текст C · News Stories
// SUB: 22 слова из текста про собаку-героя – save, hero, rescue, owner, broke his leg, fell, river, badly hurt, pulled, safety, recover… Карточки с озвучкой и много заданий.
// BOARD: Твои слова
const META = { ls: "s7-p36-lassie" };
const P = [
  { id: "save", phrase: "save", ru: "спасать", past: "saved" },
  { id: "life", phrase: "life", ru: "жизнь" },
  { id: "call", phrase: "call", ru: "называть; звать", past: "called" },
  { id: "hero", phrase: "hero", ru: "герой" },
  { id: "after", phrase: "after", ru: "после того как" },
  { id: "rescue", phrase: "come to the rescue", ru: "прийти на помощь", past: "came to the rescue" },
  { id: "owner", phrase: "owner", ru: "хозяин, владелец" },
  { id: "justlike", phrase: "just like", ru: "прямо как, точно как" },
  { id: "breakleg", phrase: "break his leg", ru: "сломать ногу", past: "broke his leg" },
  { id: "when", phrase: "when", ru: "когда" },
  { id: "fall", phrase: "fall", ru: "падать", past: "fell" },
  { id: "river", phrase: "river", ru: "река" },
  { id: "realise", phrase: "realise", ru: "понимать, осознавать", past: "realised" },
  { id: "hurt", phrase: "badly hurt", ru: "сильно ранен, сильно ушибся" },
  { id: "amazingly", phrase: "amazingly", ru: "удивительно, поразительно" },
  { id: "pull", phrase: "pull", ru: "тянуть, тащить", past: "pulled" },
  { id: "safety", phrase: "safety", ru: "безопасное место, безопасность" },
  { id: "recover", phrase: "recover", ru: "выздоравливать", past: "recovered" },
  { id: "yesterday", phrase: "yesterday", ru: "вчера" },
  { id: "wait", phrase: "can't wait", ru: "не может дождаться" },
  { id: "gethome", phrase: "get home", ru: "добраться домой", past: "got home" },
  { id: "say", phrase: "say", ru: "говорить, сказать", past: "said" }
];
const DRILLS = [
  { type: "match", title: "Найди пару", short: "Пары", instr: "Нажми на английское слово, потом на его перевод." },
  { type: "ru2en", title: "Выбери английское слово", short: "Рус → Англ", instr: "Прочитай по-русски и нажми на английское слово." },
  { type: "en2ru", title: "Выбери перевод", short: "Англ → Рус", instr: "Прочитай английское слово и нажми на перевод." },
  { type: "listen", title: "Послушай и выбери перевод", short: "Слушаем", instr: "Нажми 🔊, послушай слово и выбери перевод. Если не понял на слух — нажми «показать слово»." },
  { type: "letters", title: "Собери слово из букв", short: "Буквы", instr: "Нажимай на буквы по порядку, чтобы получилось английское слово.",
    ids: ["save", "life", "hero", "after", "owner", "when", "fall", "river", "realise", "amazingly", "pull", "safety", "recover", "yesterday", "say"] },
  { type: "order", title: "Собери фразу из текста", short: "Фразы", instr: "Нажимай на слова по порядку, чтобы получилась фраза из текста.",
    items: [
      { id: "save", q: "собака спасает жизнь мальчика", s: "a dog saves boy's life" },
      { id: "hero", q: "собаку назвали героем", s: "a dog was called a hero" },
      { id: "rescue", q: "он пришёл на помощь", s: "he came to the rescue" },
      { id: "breakleg", q: "Джеймс сломал ногу", s: "James broke his leg" },
      { id: "fall", q: "когда он упал в реку", s: "when he fell into a river" },
      { id: "pull", q: "вытащил его в безопасное место", s: "pulled him to safety" },
      { id: "wait", q: "не может дождаться, когда вернётся домой", s: "can't wait to get home" }
    ] },
  { type: "gaps", title: "Вставь слово", short: "Предложения", instr: "Прочитай перевод и выбери слово для пропуска.",
    items: [
      { id: "save", t: "Врачи спасают людей. — Doctors {{*save|fall|pull}} people." },
      { id: "life", t: "Собака спасла ему жизнь. — The dog saved his {{*life|river|owner}}." },
      { id: "call", t: "Мою кошку зовут Мурка. — My cat is {{*called|pulled|saved}} Murka." },
      { id: "hero", t: "Мой папа — мой герой. — My dad is my {{*hero|owner|river}}." },
      { id: "after", t: "Я иду гулять после уроков. — I go for a walk {{*after|when|just}} school." },
      { id: "rescue", t: "Пожарные пришли на помощь. — Firemen came to the {{*rescue|river|safety}}." },
      { id: "owner", t: "Хозяин собаки — Том. — The dog's {{*owner|hero|life}} is Tom." },
      { id: "justlike", t: "Он прямо как его папа. — He is just {{*like|after|when}} his dad." },
      { id: "breakleg", t: "Он сломал ногу. — He {{*broke|fell|said}} his leg." },
      { id: "when", t: "Я был дома, когда он позвонил. — I was at home {{*when|after|just}} he called." },
      { id: "fall", t: "Не упади! — Don't {{*fall|pull|say}}!" },
      { id: "river", t: "Мы плаваем в реке. — We swim in the {{*river|life|owner}}." },
      { id: "realise", t: "Я понял, что опаздываю. — I {{*realised|recovered|pulled}} I was late." },
      { id: "hurt", t: "Он сильно ушибся. — He was badly {{*hurt|saved|said}}." },
      { id: "amazingly", t: "Удивительно, но он выиграл. — {{*Amazingly|Yesterday|After}}, he won." },
      { id: "pull", t: "Тяни дверь! — {{*Pull|Fall|Say}} the door!" },
      { id: "safety", t: "Она вытащила кота в безопасное место. — She pulled the cat to {{*safety|river|life}}." },
      { id: "recover", t: "Бабушка выздоравливает. — Grandma is {{*recovering|falling|pulling}}." },
      { id: "yesterday", t: "Вчера я был в кино. — {{*Yesterday|After|When}} I was at the cinema." },
      { id: "wait", t: "Я не могу дождаться лета! — I can't {{*wait|say|fall}} for summer!" },
      { id: "gethome", t: "Я прихожу домой в 3 часа. — I {{*get|fall|pull}} home at 3 o'clock." },
      { id: "say", t: "Скажи «спасибо»! — {{*Say|Pull|Save}} 'thank you'!" }
    ] },
  { type: "tf", title: "Верно или неверно? (по тексту)", short: "Верно?", instr: "Прочитай фразу и перевод. Так написано в тексте?",
    items: [
      { id: "hero", t: "The dog was called a hero. (Собаку назвали героем.)", ok: true },
      { id: "owner", t: "The dog's owner is eight years old. (Хозяину собаки восемь лет.)", ok: true },
      { id: "breakleg", t: "James broke his arm. (Джеймс сломал руку.)", ok: false, fix: "James broke his leg." },
      { id: "fall", t: "James fell into a river. (Джеймс упал в реку.)", ok: true },
      { id: "recover", t: "James is at home now. (Джеймс сейчас дома.)", ok: false, fix: "James was recovering in hospital." },
      { id: "say", t: "James wants to say 'thank you' to Buddy. (Джеймс хочет сказать «спасибо» Бадди.)", ok: true }
    ] },
  { type: "gaps", title: "Вторая форма глагола", short: "Глаголы", instr: "Выбери, как глагол звучит в прошедшем времени.",
    items: [
      { id: "save", t: "save (спасать) → {{*saved|savet|save}} (спас)" },
      { id: "rescue", t: "come (приходить) → {{*came|comed|come}} (пришёл)" },
      { id: "breakleg", t: "break (ломать) → {{*broke|breaked|break}} (сломал)" },
      { id: "fall", t: "fall (падать) → {{*fell|falled|fall}} (упал)" },
      { id: "realise", t: "realise (понимать) → {{*realised|realist|realise}} (понял)" },
      { id: "pull", t: "pull (тянуть) → {{*pulled|pullt|pull}} (вытащил)" },
      { id: "gethome", t: "get (добираться) → {{*got|getted|get}} (добрался)" },
      { id: "say", t: "say (говорить) → {{*said|sayed|say}} (сказал)" }
    ] },
  { type: "write", title: "Напиши по-английски", short: "Пишем", instr: "Напиши английское слово. Если забыл — вернись к карточкам." }
];
