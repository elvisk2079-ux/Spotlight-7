// TITLE: Future Simple (will)
// EYEBROW: Spotlight 7 Grammar · Module 5
// SUB: Решаем сейчас, обещаем, думаем о будущем. Сначала карта, потом много тренировки — листай вниз и делай по порядку.
// BOARD: Твои правила
// LEAD: Каждый правильный ответ — одна точка. Все точки зелёные — правило усвоено. Красная рамка — повтори это правило.
// HOME: index.html
// HUB: will: решение сейчас, обещание, мнение · won't · Will you…?
const META = {"ls": "s7g-m5-will", "cards": false, "boardLabel": "Правила", "flow": true};
const P = [
  {"id": "form", "phrase": "will + V: she will help", "ru": "will + глагол без to, без -s"},
  {"id": "neg", "phrase": "won't = will not", "ru": "отрицание"},
  {"id": "q", "phrase": "Will you…? — Yes, I will.", "ru": "вопрос и краткий ответ"},
  {"id": "think", "phrase": "I think / I'm sure / probably", "ru": "мнение, надежда, предположение"},
  {"id": "pred", "phrase": "In 2050 robots will…", "ru": "предсказания о будущем"},
  {"id": "now", "phrase": "I'll open the window.", "ru": "решил прямо сейчас, предлагаю помощь"},
  {"id": "promise", "phrase": "I promise I'll call.", "ru": "обещание и просьба"},
  {"id": "if", "phrase": "If it rains, we'll stay.", "ru": "после if / when — без will"}
];
const DRILLS = [
  {"type": "map", "title": "Карта правил: Future Simple (will)", "short": "Карта", "src": "maps/future-simple.jpg", "instr": "Сначала внимательно посмотри на карту. will = решение сейчас, обещание, мнение. Потом листай вниз и делай задания по порядку." },

  {"type": "gaps", "part": "Часть 1. Как образуется", "partSub": "will + глагол — одинаково для всех: I will, she will, they will", "title": "Выбери правильную форму", "short": "will + V", "instr": "После will — глагол без to и без -s. Нажми на правильный вариант.", "items": [
      {"id": "form", "t": "She {{*will help|will helps|will to help}} us."},
      {"id": "form", "t": "I {{*will call|will calling|will to call}} you tonight."},
      {"id": "form", "t": "They {{*will come|will comes|wills come}} tomorrow."},
      {"id": "form", "t": "My dad {{*will be|will is|will being}} at home after six."},
      {"id": "form", "t": "We {{*will see|will seeing|will saw}} the film next week."},
      {"id": "form", "t": "He {{*will play|will plays|will to play}} football on Sunday."},
      {"id": "form", "t": "It {{*will be|will are|will been}} cold tomorrow."},
      {"id": "form", "t": "You {{*will like|will likes|will liked}} this book."},
      {"id": "form", "t": "The shop {{*will open|will opens|will opening}} at nine."},
      {"id": "form", "t": "Kate {{*will have|will has|will having}} a party on Saturday."},
      {"id": "form", "t": "I {{*will go|will goes|will went}} to bed early tonight."},
      {"id": "form", "t": "Granny {{*will make|will makes|will to make}} a cake for us."},
      {"id": "form", "t": "We {{*'ll|will to|wills}} meet at the station."},
      {"id": "form", "t": "I think it {{*will snow|will snows|snow will}} soon."},
      {"id": "form", "t": "The bus {{*will be|will is|is will}} late again!"},
      {"id": "form", "t": "Our teacher {{*will give|will gives|will gave}} us a test."}
    ] },

  {"type": "gaps", "title": "Раскрой скобки", "short": "Пишем will", "instr": "Напиши will + глагол. Можно коротко: 'll. Например: (help) → will help.", "items": [
      {"id": "form", "t": "I [[will help/'ll help]] (help) you with the boxes."},
      {"id": "form", "t": "She [[will be/'ll be]] (be) twelve next month."},
      {"id": "form", "t": "We [[will visit/'ll visit]] (visit) Granny in summer."},
      {"id": "form", "t": "They [[will win/'ll win]] (win) the match, I'm sure."},
      {"id": "form", "t": "My brother [[will buy/'ll buy]] (buy) the tickets."},
      {"id": "form", "t": "You [[will feel/'ll feel]] (feel) better tomorrow."},
      {"id": "form", "t": "The weather [[will be/'ll be]] (be) sunny at the weekend."},
      {"id": "form", "t": "I [[will tell/'ll tell]] (tell) you a secret."},
      {"id": "form", "t": "People [[will live/'ll live]] (live) on Mars one day."},
      {"id": "form", "t": "Mum [[will cook/'ll cook]] (cook) pancakes for breakfast."},
      {"id": "form", "t": "We [[will meet/'ll meet]] (meet) after school."},
      {"id": "form", "t": "Tom [[will carry/'ll carry]] (carry) your bag."},
      {"id": "form", "t": "The film [[will start/'ll start]] (start) soon."},
      {"id": "form", "t": "I [[will remember/'ll remember]] (remember) this day forever."},
      {"id": "form", "t": "Our team [[will play/'ll play]] (play) very well."},
      {"id": "form", "t": "You [[will find/'ll find]] (find) your keys, don't worry."}
    ] },

  {"type": "gaps", "title": "Скажи «нет»: won't", "short": "won't", "instr": "Напиши won't + глагол (won't = will not). Например: (not / be) → won't be.", "items": [
      {"id": "neg", "t": "I [[won't be/will not be]] (not / be) late, I promise."},
      {"id": "neg", "t": "Don't worry, the dog [[won't bite/will not bite]] (not / bite)."},
      {"id": "neg", "t": "She [[won't tell/will not tell]] (not / tell) anyone."},
      {"id": "neg", "t": "It [[won't rain/will not rain]] (not / rain) tomorrow."},
      {"id": "neg", "t": "We [[won't forget/will not forget]] (not / forget) your birthday."},
      {"id": "neg", "t": "My parents [[won't let/will not let]] (not / let) me go."},
      {"id": "neg", "t": "This test [[won't take/will not take]] (not / take) long."},
      {"id": "neg", "t": "He [[won't eat/will not eat]] (not / eat) fish."},
      {"id": "neg", "t": "They [[won't come/will not come]] (not / come) to the party."},
      {"id": "neg", "t": "You [[won't believe/will not believe]] (not / believe) it!"},
      {"id": "neg", "t": "I [[won't do/will not do]] (not / do) it again."},
      {"id": "neg", "t": "The shop [[won't be/will not be]] (not / be) open on Sunday."}
    ] },

  {"type": "gaps", "title": "Вопрос и краткий ответ", "short": "Will…?", "instr": "Вопрос начинается с Will. Краткий ответ: Yes, I will. / No, I won't.", "items": [
      {"id": "q", "t": "{{*Will|Do|Are}} you help me? — Yes, I will."},
      {"id": "q", "t": "Will she come? — Yes, she {{*will|does|is}}."},
      {"id": "q", "t": "Will they win? — No, they {{*won't|don't|aren't}}."},
      {"id": "q", "t": "{{*Will it|It will|Does it}} be cold tomorrow?"},
      {"id": "q", "t": "Will you be at home? — No, I {{*won't|will|don't}}."},
      {"id": "q", "t": "When {{*will we|we will|do we}} meet?"},
      {"id": "q", "t": "Where {{*will you|you will|are you}} go in summer?"},
      {"id": "q", "t": "Will he call me? — Yes, he {{*will|calls|is}}."},
      {"id": "q", "t": "{{*Will your sister|Your sister will|Does your sister}} come with us?"},
      {"id": "q", "t": "Will Granny like the present? — Yes, she {{*will|likes|does}}."},
      {"id": "q", "t": "What {{*will you|you will|will you to}} do at the weekend?"},
      {"id": "q", "t": "Will the bus be late? — No, it {{*won't|isn't|doesn't}}."}
    ] },

  {"type": "order", "title": "Составь вопрос", "short": "Порядок слов", "instr": "Прочитай по-русски. Нажимай на слова в правильном порядке.", "items": [
      {"id": "q", "q": "Ты поможешь мне?", "s": "Will you help me?"},
      {"id": "q", "q": "Завтра будет холодно?", "s": "Will it be cold tomorrow?"},
      {"id": "q", "q": "Когда мы встретимся?", "s": "When will we meet?"},
      {"id": "q", "q": "Они придут на вечеринку?", "s": "Will they come to the party?"},
      {"id": "neg", "q": "Я не опоздаю.", "s": "I won't be late."},
      {"id": "form", "q": "Она купит новый телефон.", "s": "She will buy a new phone."},
      {"id": "think", "q": "Я думаю, завтра пойдёт дождь.", "s": "I think it will rain tomorrow."},
      {"id": "promise", "q": "Я обещаю, я позвоню тебе.", "s": "I promise I will call you."}
    ] },

  {"type": "sort", "part": "Часть 2. Когда мы говорим will", "partSub": "Решаем сейчас, обещаем, думаем о будущем", "title": "Зачем здесь will?", "short": "Сортировка", "instr": "Прочитай фразу. Что это: решение прямо сейчас, обещание или мнение о будущем?", "buckets": ["Решил сейчас", "Обещаю", "Думаю, предполагаю"], "items": [
      {"id": "now", "t": "It's hot. I'll open the window.", "b": 0, "why": "Решил прямо сейчас — стало жарко."},
      {"id": "promise", "t": "I promise I'll be home by nine.", "b": 1, "why": "I promise — обещание."},
      {"id": "think", "t": "I think it will snow tomorrow.", "b": 2, "why": "I think — мнение."},
      {"id": "now", "t": "The phone is ringing. I'll answer it.", "b": 0, "why": "Решение в момент речи."},
      {"id": "promise", "t": "Don't worry, I won't tell anyone.", "b": 1, "why": "Обещание молчать."},
      {"id": "think", "t": "I'm sure you will pass the test.", "b": 2, "why": "I'm sure — уверенность, мнение."},
      {"id": "now", "t": "— There's no bread. — OK, I'll buy some.", "b": 0, "why": "Решил прямо сейчас."},
      {"id": "promise", "t": "I'll give your book back tomorrow, I promise.", "b": 1, "why": "Обещание."},
      {"id": "think", "t": "Maybe robots will teach children one day.", "b": 2, "why": "Maybe — предположение."},
      {"id": "now", "t": "Your bag looks heavy. I'll carry it.", "b": 0, "why": "Предлагаю помощь прямо сейчас."},
      {"id": "promise", "t": "I will always love you, Mum!", "b": 1, "why": "Обещание."},
      {"id": "think", "t": "I hope the weather will be warm.", "b": 2, "why": "I hope — надежда."}
    ] },

  {"type": "gaps", "title": "Я думаю, я надеюсь…", "short": "Мнение", "instr": "После I think, I hope, I'm sure, probably, maybe — will. Напиши will / won't + глагол.", "items": [
      {"id": "think", "t": "I think our team [[will win/'ll win]] (win) tomorrow."},
      {"id": "think", "t": "I hope you [[will enjoy/'ll enjoy]] (enjoy) the trip."},
      {"id": "think", "t": "I'm sure she [[will pass/'ll pass]] (pass) the exam."},
      {"id": "think", "t": "Maybe it [[will snow/'ll snow]] (snow) at the weekend."},
      {"id": "think", "t": "I'm afraid we [[won't have/will not have]] (not / have) time."},
      {"id": "think", "t": "Perhaps I [[will become/'ll become]] (become) a vet."},
      {"id": "think", "t": "I hope my friends [[will come/'ll come]] (come) to my party."},
      {"id": "think", "t": "I'm sure you [[will like/'ll like]] (like) this song."},
      {"id": "think", "t": "I think the test [[will be/'ll be]] (be) easy."},
      {"id": "think", "t": "Do you think it [[will rain/'ll rain]] (rain) tomorrow?"}
    ] },

  {"type": "gaps", "title": "Куда поставить probably?", "short": "probably", "instr": "probably, always, definitely стоят после will, но перед won't.", "items": [
      {"id": "think", "t": "She {{*will probably call|probably will call|will call probably}} you tonight."},
      {"id": "think", "t": "He {{*probably won't come|won't probably come|won't come probably}}."},
      {"id": "think", "t": "I {{*will always remember|always will remember|will remember always}} this day."},
      {"id": "think", "t": "They {{*will definitely like|definitely will like|will like definitely}} the present."},
      {"id": "think", "t": "We {{*probably won't go|won't probably go|won't go probably}} to the sea this year."},
      {"id": "think", "t": "It {{*will probably be|probably will be|will be probably}} sunny."}
    ] },

  {"type": "gaps", "title": "Мир в 2050 году", "short": "История 1", "keepOrder": true, "layout": "text", "pic": "🚀🤖🌍", "story": "Life in 2050", "instr": "Это предсказания о будущем — нужен will / won't. Впиши глагол. Подсказка в скобках.", "items": [
      {"id": "pred", "t": "In 2050 people [[will live/'ll live]] (live) longer than today."},
      {"id": "pred", "t": "Cars [[will drive/'ll drive]] (drive) themselves, and there [[will be/'ll be]] (be) no traffic jams."},
      {"id": "pred", "t": "Children [[won't carry/will not carry]] (not / carry) heavy schoolbags — they [[will use/'ll use]] (use) tablets."},
      {"id": "pred", "t": "Robots [[will do/'ll do]] (do) all the housework."},
      {"id": "pred", "t": "We [[will travel/'ll travel]] (travel) to the Moon on holiday."},
      {"id": "pred", "t": "But I think people [[will still love/'ll still love]] (still / love) books and cats!"}
    ] },

  {"type": "gaps", "title": "В Новый год", "short": "История 2", "keepOrder": true, "layout": "text", "pic": "🎄✨🎁", "story": "My New Year Promises", "instr": "Это обещания на Новый год. Впиши will или won't + глагол.", "items": [
      {"id": "promise", "t": "Next year I [[will get/'ll get]] (get) up early every day."},
      {"id": "promise", "t": "I [[will read/'ll read]] (read) one book every month."},
      {"id": "promise", "t": "I [[won't eat/will not eat]] (not / eat) so many sweets."},
      {"id": "promise", "t": "I [[will help/'ll help]] (help) Mum in the kitchen."},
      {"id": "promise", "t": "I [[won't play/will not play]] (not / play) computer games all night."},
      {"id": "promise", "t": "And I [[will learn/'ll learn]] (learn) twenty new English words a week!"}
    ] },

  {"type": "mcq", "part": "Часть 3. В жизни", "partSub": "Выбери, что сказать, и найди ошибки", "title": "Что сказать?", "short": "Ситуации", "instr": "Прочитай ситуацию и выбери, что лучше сказать.", "items": [
      {"id": "now", "q": "🛍️😩 Мама несёт тяжёлые сумки. Ты говоришь:", "o": ["I'll help you, Mum!", "I help you yesterday.", "I will helping you."]},
      {"id": "now", "q": "🥶 В комнате холодно. Ты решаешь:", "o": ["I'll close the window.", "I closed the window tomorrow.", "I will to close the window."]},
      {"id": "promise", "q": "🤫 Друг рассказал тебе секрет. Ты обещаешь:", "o": ["I won't tell anyone.", "I don't tell anyone yesterday.", "I willn't tell anyone."]},
      {"id": "think", "q": "⚽ Ты думаешь, что твоя команда выиграет:", "o": ["I think we will win.", "I think we win yesterday.", "I think we will to win."]},
      {"id": "q", "q": "🙋 Ты просишь друга помочь:", "o": ["Will you help me, please?", "You will help me yesterday?", "Do you will help me?"]},
      {"id": "pred", "q": "🔮 Твой прогноз о будущем:", "o": ["One day robots will cook for us.", "One day robots cooked for us.", "One day robots will cooks for us."]},
      {"id": "if", "q": "☔ Если пойдёт дождь, мы останемся дома:", "o": ["If it rains, we'll stay at home.", "If it will rain, we'll stay at home.", "If it rains, we stay at home yesterday."]},
      {"id": "neg", "q": "⏰ Ты обещаешь не опоздать:", "o": ["I won't be late.", "I don't be late.", "I will not to be late."]},
      {"id": "now", "q": "📞 Звонит телефон, все заняты. Ты:", "o": ["I'll answer it!", "I answered it tomorrow!", "I am answer it!"]},
      {"id": "promise", "q": "📚 Ты взял книгу у друга и обещаешь вернуть:", "o": ["I'll give it back tomorrow.", "I gave it back tomorrow.", "I give it back yesterday."]}
    ] },

  {"type": "gaps", "title": "После if и when — без will", "short": "if / when", "instr": "После if (если) и when (когда) про будущее ставим Present Simple, а в другой части — will.", "items": [
      {"id": "if", "t": "If it {{*rains|will rain}}, we will stay at home."},
      {"id": "if", "t": "When I {{*get|will get}} home, I'll call you."},
      {"id": "if", "t": "If you {{*study|will study}}, you will pass the test."},
      {"id": "if", "t": "I'll tell her when she {{*comes|will come}}."},
      {"id": "if", "t": "If we {{*hurry|will hurry}}, we will catch the bus."},
      {"id": "if", "t": "When Dad {{*finishes|will finish}} work, we'll go to the park."},
      {"id": "if", "t": "If it's sunny, we {{*will go|go}} to the beach."},
      {"id": "if", "t": "When I grow up, I {{*will be|am}} a pilot."},
      {"id": "if", "t": "If you are hungry, I {{*will make|make}} you a sandwich."},
      {"id": "if", "t": "I'll buy a bike when I {{*have|will have}} enough money."}
    ] },

  {"type": "tf", "title": "Найди ошибку", "short": "Ошибки", "instr": "Верно или неверно? Если неверно — посмотри правильный вариант.", "items": [
      {"id": "form", "t": "She will helps you.", "ok": false, "fix": "She will help you.", "why": "после will — глагол без -s"},
      {"id": "form", "t": "I will to call you later.", "ok": false, "fix": "I will call you later.", "why": "после will нет to"},
      {"id": "neg", "t": "I won't be late.", "ok": true},
      {"id": "neg", "t": "He willn't come.", "ok": false, "fix": "He won't come.", "why": "will not = won't"},
      {"id": "q", "t": "Do you will help me?", "ok": false, "fix": "Will you help me?", "why": "вопрос начинаем с Will"},
      {"id": "q", "t": "Will they come? — Yes, they will.", "ok": true},
      {"id": "if", "t": "If it will rain, we'll stay at home.", "ok": false, "fix": "If it rains, we'll stay at home.", "why": "после if — без will"},
      {"id": "think", "t": "I think it will be sunny.", "ok": true},
      {"id": "pred", "t": "In 2050 people will lives on Mars.", "ok": false, "fix": "In 2050 people will live on Mars.", "why": "will + live"},
      {"id": "now", "t": "It's dark. I'll turn on the light.", "ok": true},
      {"id": "promise", "t": "I promise I'll clean my room.", "ok": true},
      {"id": "q", "t": "Will she come? — Yes, she does.", "ok": false, "fix": "Will she come? — Yes, she will.", "why": "краткий ответ с will"}
    ] },

  {"type": "translate", "title": "Скажи по-английски", "short": "Перевод", "instr": "Скажи вслух, потом напиши. Проверка смотрит на форму с will.", "items": [
      {"id": "now", "ru": "Тут жарко. Я открою окно.", "en": "It's hot here. I'll open the window.", "key": "i'll open|i will open", "hint": "I'll open"},
      {"id": "promise", "ru": "Я помогу тебе.", "en": "I will help you.", "key": "i will help|i'll help", "hint": "I'll help"},
      {"id": "neg", "ru": "Я не опоздаю.", "en": "I won't be late.", "key": "won't be|will not be", "hint": "won't be"},
      {"id": "think", "ru": "Я думаю, завтра пойдёт дождь.", "en": "I think it will rain tomorrow.", "key": "will rain|it'll rain", "hint": "it will rain"},
      {"id": "q", "ru": "Ты придёшь на вечеринку?", "en": "Will you come to the party?", "key": "will you come", "hint": "Will you come…?"},
      {"id": "pred", "ru": "Однажды люди будут жить на Марсе.", "en": "One day people will live on Mars.", "key": "will live", "hint": "will live"},
      {"id": "if", "ru": "Если пойдёт дождь, мы останемся дома.", "en": "If it rains, we'll stay at home.", "key": "if it rains", "hint": "If it rains, …"},
      {"id": "think", "ru": "Я уверен, тебе понравится эта книга.", "en": "I'm sure you will like this book.", "key": "will like|you'll like", "hint": "you will like"},
      {"id": "neg", "ru": "Она никому не скажет.", "en": "She won't tell anyone.", "key": "won't tell|will not tell", "hint": "won't tell"},
      {"id": "q", "ru": "Где мы встретимся?", "en": "Where will we meet?", "key": "where will we meet", "hint": "Where will we…?"}
    ] }
];
