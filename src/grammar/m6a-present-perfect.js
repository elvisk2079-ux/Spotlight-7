// TITLE: Present Perfect
// EYEBROW: Spotlight 7 Grammar · Module 6
// SUB: I have already done it! Результат, опыт, already, yet, just, ever, never и been / gone. Сначала карта, потом много тренировки — листай вниз.
// BOARD: Твои правила
// LEAD: Каждый правильный ответ — одна точка. Все точки зелёные — правило усвоено. Красная рамка — повтори это правило.
// HOME: index.html
// HUB: have / has + V3, already, yet, just, ever, never, been / gone
const META = { ls: "s7g-m6-pp", cards: false, boardLabel: "Правила", flow: true };
const P = [
  { id: "hh", phrase: "I have / she has", ru: "have или has" },
  { id: "v3", phrase: "done, seen, gone, eaten", ru: "третья форма (V3)" },
  { id: "neg", phrase: "haven't / hasn't + V3", ru: "отрицание" },
  { id: "q", phrase: "Have you ever…?", ru: "вопрос и краткий ответ" },
  { id: "aj", phrase: "already, just", ru: "уже, только что" },
  { id: "yet", phrase: "yet (в конце)", ru: "ещё не / уже? (в вопросе)" },
  { id: "ever", phrase: "ever, never", ru: "когда-нибудь, никогда" },
  { id: "bg", phrase: "has been / has gone", ru: "был и вернулся / ушёл" }
];
const DRILLS = [
  { type: "map", title: "Карта правил: Present Perfect", short: "Карта", src: "maps/present-perfect.jpg",
    instr: "Посмотри на карту: как образуется (have / has + V3), когда употребляется и слова-маркеры. Потом листай вниз." },

  { type: "gaps", part: "Часть 1. have / has + V3", partSub: "Как образуется",
    title: "Третья форма", short: "V3",
    instr: "Впиши третью форму глагола (V3). Правильные — с -ed, неправильные — из 3-й колонки таблицы.",
    items: [
      { id: "v3", t: "do → [[done]]" },
      { id: "v3", t: "see → [[seen]]" },
      { id: "v3", t: "go → [[gone]]" },
      { id: "v3", t: "eat → [[eaten]]" },
      { id: "v3", t: "write → [[written]]" },
      { id: "v3", t: "visit → [[visited]]" },
      { id: "v3", t: "break → [[broken]]" },
      { id: "v3", t: "buy → [[bought]]" },
      { id: "v3", t: "lose → [[lost]]" },
      { id: "v3", t: "take → [[taken]]" },
      { id: "v3", t: "finish → [[finished]]" },
      { id: "v3", t: "be → [[been]]" }
    ] },

  { type: "gaps", title: "have или has?", short: "have / has", keepOrder: true,
    instr: "I, you, we, they → have. He, she, it → has.",
    items: [
      { id: "hh", t: "I {{*have|has}} lost my key." },
      { id: "hh", t: "She {{*has|have}} been to London." },
      { id: "hh", t: "We {{*have|has}} just finished." },
      { id: "hh", t: "My dog {{*has|have}} eaten my homework!" },
      { id: "neg", t: "They {{*haven't|hasn't}} bought the tickets yet." },
      { id: "neg", t: "Tom {{*hasn't|haven't}} done his homework." },
      { id: "q", t: "{{*Have|Has}} you ever been to Paris? — Yes, I {{*have|has}}." },
      { id: "q", t: "{{*Has|Have}} Kate called you? — No, she {{*hasn't|haven't}}." }
    ] },

  { type: "gaps", part: "Часть 2. Слова-маркеры", partSub: "already, just, yet, ever, never",
    title: "already, just или yet?", short: "already / yet", keepOrder: true,
    instr: "already — уже (в утверждении), just — только что, yet — в конце, в вопросах и отрицаниях.",
    items: [
      { id: "aj", t: "They have {{*already|yet}} bought tickets." },
      { id: "yet", t: "I haven't done it {{*yet|already}}." },
      { id: "aj", t: "He has {{*just|yet}} left. You can still catch him!" },
      { id: "yet", t: "Have you finished your project {{*yet|just}}?" },
      { id: "aj", t: "— Do you want some pizza? — No, thanks. I've {{*already|yet}} eaten." },
      { id: "yet", t: "The film hasn't started {{*yet|already}}." },
      { id: "aj", t: "Look! It has {{*just|yet}} stopped raining." }
    ] },

  { type: "gaps", title: "Ты когда-нибудь…?", short: "ever / never", keepOrder: true, layout: "text", pic: "🌍✈️", story: "Have You Ever…?",
    instr: "Анкета путешественника. Выбери ever или never и правильную форму.",
    items: [
      { id: "ever", t: "Have you {{*ever|never}} been to the sea? — Yes, I have. Many times!" },
      { id: "ever", t: "I have {{*never|ever}} eaten sushi. I'd like to try it." },
      { id: "q", t: "Has your dad ever {{*climbed|climb|climbs}} a mountain?" },
      { id: "ever", t: "My granny has {{*never|ever}} flown on a plane — she's afraid!" },
      { id: "v3", t: "Have you ever {{*seen|saw|see}} a real camel?" },
      { id: "ever", t: "This is the best book I have {{*ever|never}} read!" }
    ] },

  { type: "gaps", part: "Часть 3. been или gone?", partSub: "Был и вернулся — или ушёл и ещё там",
    title: "been или gone?", short: "been / gone", keepOrder: true,
    instr: "has gone — ушёл, его сейчас нет. has been — был и уже вернулся.",
    items: [
      { id: "bg", t: "— Where's Tom? — He has {{*gone|been}} to school. He'll be back at 2." },
      { id: "bg", t: "I have {{*been|gone}} to Italy twice. It's beautiful!" },
      { id: "bg", t: "Mum isn't here. She has {{*gone|been}} to the shop." },
      { id: "bg", t: "— Have you ever {{*been|gone}} to Moscow? — Yes, last year." },
      { id: "bg", t: "Our neighbours have {{*gone|been}} on holiday. Their house is empty." }
    ] },

  { type: "gaps", title: "Летний лагерь", short: "История", keepOrder: true, layout: "text", pic: "🏕️📬", story: "A Postcard from Camp",
    instr: "Открытка из лагеря. Поставь глаголы в Present Perfect. Можно писать коротко: 've, 's, haven't.",
    items: [
      { id: "hh", t: "Dear Mum, I [[have been/'ve been]] (be) at the camp for a week." },
      { id: "aj", t: "I [[have already learnt/'ve already learnt/have already learned/'ve already learned]] (already / learn) to canoe!" },
      { id: "v3", t: "We [[have climbed/'ve climbed]] (climb) a hill and [[have seen/'ve seen]] (see) a real deer." },
      { id: "neg", t: "I [[haven't fallen/have not fallen]] (not / fall) into the lake — yet!" },
      { id: "aj", t: "Our team [[has just won/'s just won]] (just / win) the football match." },
      { id: "yet", t: "I [[haven't written/have not written]] (not / write) to Granny yet. Sorry!" }
    ] },

  { type: "tf", title: "Найди ошибку", short: "Ошибки",
    instr: "Верно или неверно? Если неверно — посмотри правильный вариант.",
    items: [
      { id: "hh", t: "She have finished her work.", ok: false, fix: "She has finished her work.", why: "she → has" },
      { id: "v3", t: "I have saw this film.", ok: false, fix: "I have seen this film.", why: "see → seen (V3)" },
      { id: "yet", t: "I haven't done it yet.", ok: true },
      { id: "aj", t: "We have yet finished.", ok: false, fix: "We have already finished.", why: "в утверждении — already" },
      { id: "ever", t: "Have you ever been to London?", ok: true },
      { id: "bg", t: "Tom isn't here. He has been to school.", ok: false, fix: "Tom isn't here. He has gone to school.", why: "его нет → gone" },
      { id: "neg", t: "He hasn't called me.", ok: true }
    ] },

  { type: "translate", title: "Скажи по-английски", short: "Перевод",
    instr: "Скажи вслух, потом напиши. Проверка смотрит на have / has + V3.",
    items: [
      { id: "v3", ru: "Я потерял ключ.", en: "I have lost my key.", key: "have lost|'ve lost", hint: "have lost" },
      { id: "aj", ru: "Мы только что закончили.", en: "We have just finished.", key: "have just finished|'ve just finished", hint: "have just finished" },
      { id: "yet", ru: "Я ещё не сделал домашнее задание.", en: "I haven't done my homework yet.", key: "haven't done|have not done", hint: "haven't done … yet" },
      { id: "q", ru: "Ты когда-нибудь был в Лондоне?", en: "Have you ever been to London?", key: "have you ever been", hint: "Have you ever been…?" },
      { id: "ever", ru: "Я никогда не ел суши.", en: "I have never eaten sushi.", key: "never eaten", hint: "have never eaten" },
      { id: "bg", ru: "Она ушла в магазин.", en: "She has gone to the shop.", key: "has gone|'s gone", hint: "has gone" },
      { id: "hh", ru: "Папа уже купил билеты.", en: "Dad has already bought the tickets.", key: "has already bought|'s already bought", hint: "has already bought" }
    ] }
];
