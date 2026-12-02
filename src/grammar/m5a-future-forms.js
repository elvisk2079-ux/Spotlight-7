// TITLE: Future Forms: will, be going to, Present Continuous
// EYEBROW: Spotlight 7 Grammar · Module 5
// SUB: Решил прямо сейчас, собирался заранее, уже договорился или по расписанию? Сначала карта с правилами, потом много тренировки — листай вниз.
// BOARD: Твои правила
// LEAD: Каждый правильный ответ — одна точка. Все точки зелёные — правило усвоено. Красная рамка — повтори это правило.
// HOME: index.html
// HUB: will, be going to, Present Continuous и Present Simple о будущем
const META = { ls: "s7g-m5-future", cards: false, boardLabel: "Правила", flow: true };
const P = [
  { id: "will", phrase: "I'll open the window.", ru: "will: решил прямо сейчас" },
  { id: "think", phrase: "I think it will rain.", ru: "will: думаю, предполагаю" },
  { id: "promise", phrase: "I will help you.", ru: "will: обещаю, предлагаю" },
  { id: "plan", phrase: "I'm going to buy a phone.", ru: "be going to: план заранее" },
  { id: "sign", phrase: "Look! It's going to rain.", ru: "be going to: видно по признакам" },
  { id: "arr", phrase: "We are flying on Friday.", ru: "Present Continuous: договорился" },
  { id: "tt", phrase: "The train leaves at 6.", ru: "Present Simple: расписание" },
  { id: "form", phrase: "won't / isn't going to", ru: "формы: отрицание, вопрос" }
];
const DRILLS = [
  { type: "map", title: "Карта правил: Future Forms", short: "Карта", src: "maps/future-forms.jpg",
    instr: "Посмотри на карту. В 7 классе главное — блоки 1, 2, 3 и 6 (will или be going to). Future Perfect и Future Continuous — для тех, кто хочет больше." },

  { type: "sort", part: "Часть 1. will или be going to?", partSub: "Решил сейчас или собирался заранее",
    title: "Сейчас решил или заранее?", short: "Сортировка",
    instr: "Прочитай ситуацию. Решение прямо сейчас или прогноз «думаю» → will. План заранее или видно по признакам → be going to.",
    buckets: ["will", "be going to"],
    items: [
      { id: "will", t: "— The phone is ringing! — I ___ answer it.", b: 0, why: "Решил прямо сейчас." },
      { id: "plan", t: "I've saved money. I ___ buy a new bike.", b: 1, why: "План заранее." },
      { id: "sign", t: "Look at those black clouds! It ___ rain.", b: 1, why: "Видно по признакам." },
      { id: "think", t: "I think our team ___ win tomorrow.", b: 0, why: "I think — предположение." },
      { id: "promise", t: "Don't worry, I ___ help you with your homework.", b: 0, why: "Обещание." },
      { id: "plan", t: "We ___ visit Granny next weekend. We decided last week.", b: 1, why: "Решили заранее." },
      { id: "sign", t: "Be careful! You ___ fall!", b: 1, why: "Видно: вот-вот упадёшь." },
      { id: "will", t: "It's cold in here. I ___ close the window.", b: 0, why: "Решил прямо сейчас." }
    ] },

  { type: "gaps", title: "Выбери форму", short: "will / going to", keepOrder: true,
    instr: "Выбери will или be going to.",
    items: [
      { id: "will", t: "— I'm thirsty. — I {{*'ll get|'m going to get}} you some water." },
      { id: "plan", t: "My sister {{*is going to study|will study}} medicine. She decided last year." },
      { id: "sign", t: "Look at the baby! He {{*is going to cry|will cry}}." },
      { id: "think", t: "Maybe people {{*will live|are going to live}} on Mars in the future." },
      { id: "promise", t: "I promise I {{*won't tell|am not going to tell}} anyone your secret." },
      { id: "plan", t: "— Why are you buying eggs? — I {{*'m going to make|'ll make}} a cake tonight." },
      { id: "think", t: "I'm sure you {{*will pass|are going to pass}} the test." },
      { id: "will", t: "— There's no milk. — OK, I {{*'ll buy|'m going to buy}} some." }
    ] },

  { type: "gaps", part: "Часть 2. Present Continuous и Present Simple о будущем", partSub: "Договорился — или так по расписанию",
    title: "Договорился или расписание?", short: "PC / PS", keepOrder: true,
    instr: "Договорились, есть время и место → Present Continuous. Расписание (поезд, урок, фильм) → Present Simple.",
    items: [
      { id: "arr", t: "I {{*am meeting|meet}} my friend at 5 tomorrow. We've already agreed." },
      { id: "tt", t: "The train {{*leaves|is leaving}} at 6:15 tomorrow morning." },
      { id: "arr", t: "We {{*are flying|fly}} to Sochi on Saturday. We've got the tickets." },
      { id: "tt", t: "The film {{*starts|is starting}} at 7 pm." },
      { id: "arr", t: "My parents {{*are having|have}} a party next Sunday." },
      { id: "tt", t: "Our English lesson {{*begins|is beginning}} at 9:00 on Mondays." }
    ] },

  { type: "gaps", title: "Летние планы", short: "История 1", keepOrder: true, layout: "text", pic: "🏕️☀️", story: "Summer Plans",
    instr: "Впиши глагол в нужной форме будущего. Подсказка в скобках. Можно писать коротко: 'll, 'm, 're, 's.",
    items: [
      { id: "plan", t: "This summer I [[am going to learn/'m going to learn]] (learn) to surf. I decided in January!" },
      { id: "arr", t: "We [[are flying/'re flying]] (fly) to the sea on 1st July — Dad has already bought the tickets." },
      { id: "tt", t: "Our plane [[leaves]] (leave) at 7:30 in the morning." },
      { id: "think", t: "I think it [[will be/'ll be]] (be) the best summer ever!" },
      { id: "sign", t: "But look at my little brother — he's holding the ice cream upside down. He [[is going to drop/'s going to drop]] (drop) it!" },
      { id: "promise", t: "Mum, don't worry. I [[will call/'ll call]] (call) you every day." }
    ] },

  { type: "gaps", title: "Ответь коротко", short: "Формы", keepOrder: true,
    instr: "Выбери правильную форму: won't, isn't going to, Will…?, Are you going to…?",
    items: [
      { id: "form", t: "{{*Will|Are|Do}} you help me with this box? — Of course I will." },
      { id: "form", t: "{{*Are|Will|Do}} you going to watch the match tonight? — Yes, I am." },
      { id: "form", t: "Don't worry, it {{*won't|isn't|doesn't}} hurt." },
      { id: "form", t: "She {{*isn't going|won't going|doesn't going}} to come to the party." },
      { id: "form", t: "What {{*are|will|do}} you doing tomorrow evening? — I'm visiting Granny." },
      { id: "form", t: "I think he {{*won't|isn't|don't}} like this present." }
    ] },

  { type: "mcq", title: "Что сказать?", short: "Ситуации",
    instr: "Прочитай ситуацию и выбери, что лучше сказать.",
    items: [
      { id: "will", q: "🛍️😩 Подруга несёт тяжёлые сумки. Ты:", o: ["I'll help you!", "I'm going to help you yesterday.", "I help you tomorrow."] },
      { id: "sign", q: "🚗💨🌳 Машина едет прямо на дерево!", o: ["It's going to crash!", "It will crash next year.", "It crashes."] },
      { id: "arr", q: "📅 У тебя запись к зубному на 4 часа завтра.", o: ["I'm seeing the dentist at 4 tomorrow.", "I see the dentist at 4 tomorrow every day.", "I'll seeing the dentist."] },
      { id: "tt", q: "🚌 По расписанию автобус в 8:10.", o: ["The bus leaves at 8:10.", "The bus is going to leave probably at 8:10.", "The bus will leaves at 8:10."] },
      { id: "think", q: "🔮 Твоё мнение о будущем:", o: ["I think robots will do our homework.", "I think robots are doing our homework yesterday.", "I think robots do our homework will."] },
      { id: "plan", q: "📚 Ты давно решил стать врачом.", o: ["I'm going to be a doctor.", "I'll be a doctor — I've just decided!", "I am a doctor tomorrow."] }
    ] },

  { type: "tf", title: "Найди ошибку", short: "Ошибки",
    instr: "Верно или неверно? Если неверно — посмотри правильный вариант.",
    items: [
      { id: "form", t: "I will to call you later.", ok: false, fix: "I will call you later.", why: "will + V без to" },
      { id: "sign", t: "Look at the clouds! It's going to rain.", ok: true },
      { id: "form", t: "She is going to visits her aunt.", ok: false, fix: "She is going to visit her aunt.", why: "going to + V" },
      { id: "arr", t: "We are having a party on Saturday.", ok: true },
      { id: "form", t: "He going to buy a car.", ok: false, fix: "He is going to buy a car.", why: "нужен is" },
      { id: "tt", t: "The concert starts at 8 pm.", ok: true },
      { id: "promise", t: "I won't forget your birthday.", ok: true }
    ] },

  { type: "translate", title: "Скажи по-английски", short: "Перевод",
    instr: "Скажи вслух, потом напиши. Проверка смотрит на форму будущего.",
    items: [
      { id: "will", ru: "Тут жарко. Я открою окно.", en: "It's hot in here. I'll open the window.", key: "i'll open|i will open", hint: "I'll open" },
      { id: "plan", ru: "Я собираюсь купить новый телефон.", en: "I'm going to buy a new phone.", key: "going to buy", hint: "am going to buy" },
      { id: "sign", ru: "Смотри на тучи! Сейчас пойдёт дождь.", en: "Look at the clouds! It's going to rain.", key: "going to rain", hint: "It's going to rain" },
      { id: "arr", ru: "В пятницу мы летим в Сочи.", en: "We are flying to Sochi on Friday.", key: "are flying|'re flying", hint: "are flying" },
      { id: "tt", ru: "Поезд отходит в 6 часов.", en: "The train leaves at 6 o'clock.", key: "train leaves", hint: "leaves" },
      { id: "think", ru: "Думаю, она позвонит мне позже.", en: "I think she will call me later.", key: "she will call|she'll call", hint: "she will call" },
      { id: "promise", ru: "Я помогу тебе.", en: "I will help you.", key: "i will help|i'll help", hint: "I'll help" }
    ] }
];
