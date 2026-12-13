// TITLE: Future Forms: всё будущее вместе
// EYEBROW: Spotlight 7 Grammar · Module 5
// SUB: Решил прямо сейчас, собирался заранее, уже договорился или по расписанию? Сначала карта с правилами, потом много тренировки — листай вниз.
// BOARD: Твои правила
// LEAD: Каждый правильный ответ — одна точка. Все точки зелёные — правило усвоено. Красная рамка — повтори это правило.
// HOME: index.html
// HUB: will, be going to, Present Continuous, Present Simple — вперемешку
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
    instr: "Посмотри на карту: здесь все формы будущего вместе. Отдельно will и be going to тренируются на своих страницах — здесь учимся их различать." },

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
      { id: "arr", ru: "В пятницу мы летим в Сочи.", en: "We are flying to Sochi on Friday.", key: "are flying|we're flying", hint: "are flying" },
      { id: "tt", ru: "Поезд отходит в 6 часов.", en: "The train leaves at 6 o'clock.", key: "train leaves", hint: "leaves" },
      { id: "think", ru: "Думаю, она позвонит мне позже.", en: "I think she will call me later.", key: "she will call|she'll call", hint: "she will call" },
      { id: "promise", ru: "Я помогу тебе.", en: "I will help you.", key: "i will help|i'll help", hint: "I'll help" }
    ] },

  {"type": "gaps", "part": "Часть 3. Всё вместе", "partSub": "Четыре формы будущего вперемешку — как на контрольной", "title": "Выбери форму будущего", "short": "Микс 1", "instr": "will — решил сейчас, обещаю, думаю. going to — план, признаки. Present Continuous — договорился. Present Simple — расписание.", "items": [
      {"id": "will", "t": "— I can't open this jar. — I {{*'ll help|'m helping|help}} you."},
      {"id": "plan", "t": "I {{*'m going to learn|'ll learn|learn}} to play the guitar. I decided last month."},
      {"id": "tt", "t": "Hurry up! The film {{*starts|is going to start|will starting}} at 7."},
      {"id": "arr", "t": "I {{*'m meeting|meet|'ll meeting}} Kate at the café at 5. We've agreed."},
      {"id": "sign", "t": "Look at that boy on the tree! He {{*'s going to fall|falls|will falling}}!"},
      {"id": "think", "t": "I hope you {{*will have|are having|have}} a nice holiday."},
      {"id": "tt", "t": "Our train {{*leaves|will leaves|is going leave}} at 8:15."},
      {"id": "promise", "t": "I {{*won't forget|'m not forgetting|don't forget}} your birthday, I promise."},
      {"id": "arr", "t": "We {{*are having|will having|have}} a barbecue on Sunday. Everyone is invited."},
      {"id": "plan", "t": "— Why have you got paint? — I {{*'m going to paint|'ll paint|paint}} my room."},
      {"id": "think", "t": "Maybe it {{*will snow|is snowing|snows}} next week."},
      {"id": "tt", "t": "School {{*finishes|is finishing|will finishing}} at 2:30 on Fridays."},
      {"id": "will", "t": "It's dark in here. I {{*'ll turn|'m turning|turn}} on the light."},
      {"id": "sign", "t": "The sky is clear and blue. It {{*'s going to be|is being|will being}} a hot day."},
      {"id": "arr", "t": "My grandparents {{*are coming|come|will coming}} to stay next week. Dad is meeting them at the station."},
      {"id": "think", "t": "I'm sure our team {{*will win|is winning|wins}} the cup."}
    ] },

  {"type": "gaps", "title": "Раскрой скобки", "short": "Микс 2", "instr": "Выбери форму сам и напиши. Можно коротко: 'll, 'm, 's, 're. Подсказка в квадратных скобках.", "items": [
      {"id": "will", "t": "— It's cold. — I [[will close/'ll close]] (close) the window. [решил сейчас]"},
      {"id": "plan", "t": "We [[are going to visit/'re going to visit]] (visit) Rome next summer. [план]"},
      {"id": "tt", "t": "The concert [[starts]] (start) at 8 pm. [расписание]"},
      {"id": "arr", "t": "I [[am seeing/'m seeing]] (see) the doctor at 3 tomorrow. [договорился]"},
      {"id": "sign", "t": "Look! The dog [[is going to jump/'s going to jump]] (jump) into the lake! [признаки]"},
      {"id": "think", "t": "I think you [[will like/'ll like]] (like) this film. [мнение]"},
      {"id": "promise", "t": "I [[will call/'ll call]] (call) you every day, Mum. [обещание]"},
      {"id": "tt", "t": "The bus [[leaves]] (leave) at 7:45. [расписание]"},
      {"id": "arr", "t": "Tom [[is playing/'s playing]] (play) in a match on Saturday. [договорился]"},
      {"id": "plan", "t": "My brother [[is going to be/'s going to be]] (be) an engineer. [план]"},
      {"id": "sign", "t": "Careful! You [[are going to drop/'re going to drop]] (drop) the plates! [признаки]"},
      {"id": "will", "t": "— Someone's at the door. — I [[will open/'ll open]] (open) it. [решил сейчас]"}
    ] },

  {"type": "mcq", "title": "По какому слову узнать?", "short": "Подсказки", "instr": "Волшебные слова подсказывают форму. Выбери предложение, где форма подходит к подсказке.", "items": [
      {"id": "think", "q": "Подсказка: I think / I'm sure / probably", "o": ["I think it will rain.", "I think it rains tomorrow at 6.", "I think it is raining tomorrow."]},
      {"id": "sign", "q": "Подсказка: Look! / Listen! / Be careful!", "o": ["Look! The glass is going to fall!", "Look! The glass falls at 5.", "Look! The glass will fall next year."]},
      {"id": "tt", "q": "Подсказка: расписание, at 7:30", "o": ["The lesson starts at 7:30.", "The lesson is going to start probably.", "The lesson will starting at 7:30."]},
      {"id": "arr", "q": "Подсказка: договорились, есть время и место", "o": ["I'm meeting Ann at 6 in the park.", "I meet Ann every day yesterday.", "I'll meeting Ann."]},
      {"id": "promise", "q": "Подсказка: I promise", "o": ["I promise I'll help you.", "I promise I helped you tomorrow.", "I promise I'm helping you yesterday."]},
      {"id": "plan", "q": "Подсказка: решил ещё вчера", "o": ["I'm going to buy a bike.", "I'll buy a bike — I've just decided!", "I bought a bike tomorrow."]},
      {"id": "will", "q": "Подсказка: решил прямо сейчас", "o": ["Oh, it's raining! I'll take an umbrella.", "I'm going to take an umbrella last week.", "I take an umbrella yesterday."]},
      {"id": "form", "q": "Подсказка: отрицание с will", "o": ["She won't come.", "She willn't come.", "She don't will come."]}
    ] },

  {"type": "gaps", "title": "Школьная поездка", "short": "История 3", "keepOrder": true, "layout": "text", "pic": "🚌🏰📷", "story": "The School Trip", "instr": "В рассказе все формы будущего. Подумай: план, договорённость, расписание, решение сейчас или признаки? Впиши глагол.", "items": [
      {"id": "plan", "t": "Next Friday our class [[is going to visit/'s going to visit]] (visit) an old castle. We decided it last month."},
      {"id": "tt", "t": "The coach [[leaves]] (leave) school at 8:00 sharp."},
      {"id": "arr", "t": "Our teacher [[is meeting/'s meeting]] (meet) the guide at the gate at 10 — she has already phoned him."},
      {"id": "think", "t": "I think it [[will be/'ll be]] (be) a great day."},
      {"id": "sign", "t": "But look at the sky — it's grey. It [[is going to rain/'s going to rain]] (rain)!"},
      {"id": "will", "t": "— Oh no! — Don't worry, I [[will take/'ll take]] (take) my big umbrella."}
    ] },

  {"type": "translate", "title": "Скажи по-английски: всё вместе", "short": "Перевод 2", "instr": "Сначала реши, какая это форма будущего. Потом скажи вслух и напиши.", "items": [
      {"id": "will", "ru": "— Звонят в дверь. — Я открою.", "en": "— Someone's at the door. — I'll open it.", "key": "i'll open|i will open", "hint": "I'll open (решил сейчас)"},
      {"id": "plan", "ru": "Летом мы собираемся поехать на море.", "en": "In summer we're going to go to the sea.", "key": "going to go", "hint": "are going to go"},
      {"id": "tt", "ru": "Урок начинается в 9 часов.", "en": "The lesson starts at 9 o'clock.", "key": "starts|begins", "hint": "starts (расписание)"},
      {"id": "arr", "ru": "Завтра в 5 я играю в теннис с Ником.", "en": "I'm playing tennis with Nick at 5 tomorrow.", "key": "(i am|i'm) playing", "hint": "I'm playing (договорились)"},
      {"id": "sign", "ru": "Смотри! Кот сейчас прыгнет!", "en": "Look! The cat is going to jump!", "key": "going to jump", "hint": "is going to jump"},
      {"id": "think", "ru": "Я надеюсь, ты придёшь.", "en": "I hope you will come.", "key": "will come|you'll come", "hint": "you will come"},
      {"id": "promise", "ru": "Я обещаю, я не скажу маме.", "en": "I promise I won't tell Mum.", "key": "won't tell|will not tell", "hint": "won't tell"}
    ] }
];
