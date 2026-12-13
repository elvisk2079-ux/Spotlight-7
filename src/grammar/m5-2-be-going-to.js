// TITLE: be going to
// EYEBROW: Spotlight 7 Grammar · Module 5
// SUB: Планы, намерения и «сейчас случится». Сначала карта, потом много тренировки — листай вниз и делай по порядку.
// BOARD: Твои правила
// LEAD: Каждый правильный ответ — одна точка. Все точки зелёные — правило усвоено. Красная рамка — повтори это правило.
// HOME: index.html
// HUB: am / is / are going to: план и признаки · will или going to?
const META = {"ls": "s7g-m5-going", "cards": false, "boardLabel": "Правила", "flow": true};
const P = [
  {"id": "form", "phrase": "am / is / are going to + V", "ru": "как образуется"},
  {"id": "neg", "phrase": "isn't / aren't going to", "ru": "отрицание"},
  {"id": "q", "phrase": "Are you going to…? — Yes, I am.", "ru": "вопрос и краткий ответ"},
  {"id": "plan", "phrase": "I'm going to buy a bike.", "ru": "план: решил заранее"},
  {"id": "sign", "phrase": "Look! It's going to rain.", "ru": "видно по признакам"},
  {"id": "willgo", "phrase": "will или going to?", "ru": "сейчас решил или заранее"},
  {"id": "arr", "phrase": "I'm meeting Dad at 6.", "ru": "Present Continuous: договорился"}
];
const DRILLS = [
  {"type": "map", "title": "Карта правил: be going to", "short": "Карта", "src": "maps/be-going-to.jpg", "instr": "Сначала внимательно посмотри на карту. be going to = план, намерение, видно по признакам. Потом листай вниз и делай задания." },

  {"type": "gaps", "part": "Часть 1. Как образуется", "partSub": "I am / he is / they are + going to + глагол", "title": "am, is или are?", "short": "am / is / are", "instr": "I → am, he / she / it → is, you / we / they → are. Выбери нужное слово.", "items": [
      {"id": "form", "t": "I {{*am|is|are}} going to visit my grandma."},
      {"id": "form", "t": "She {{*is|am|are}} going to buy a new phone."},
      {"id": "form", "t": "We {{*are|is|am}} going to play football."},
      {"id": "form", "t": "They {{*are|is|am}} going to watch a film."},
      {"id": "form", "t": "My dad {{*is|are|am}} going to wash the car."},
      {"id": "form", "t": "You {{*are|is|am}} going to love this cake!"},
      {"id": "form", "t": "It {{*is|are|am}} going to snow."},
      {"id": "form", "t": "Tom and Kate {{*are|is|am}} going to dance."},
      {"id": "form", "t": "My cat {{*is|are|am}} going to jump!"},
      {"id": "form", "t": "I {{*'m|'s|'re}} going to study tonight."},
      {"id": "form", "t": "He {{*'s|'m|'re}} going to be a doctor."},
      {"id": "form", "t": "We {{*'re|'s|'m}} going to have a picnic."}
    ] },

  {"type": "gaps", "title": "Выбери правильную форму", "short": "going to + V", "instr": "После going to — глагол без -s и без -ing.", "items": [
      {"id": "form", "t": "I'm going to {{*buy|buys|buying}} a bike."},
      {"id": "form", "t": "She's going to {{*cook|cooks|cooking}} dinner."},
      {"id": "form", "t": "We {{*are going to|are go to|going to}} paint the fence."},
      {"id": "form", "t": "He {{*is going to|going to|is going}} learn to swim."},
      {"id": "form", "t": "They're going to {{*travel|travels|travelled}} to Spain."},
      {"id": "form", "t": "My sister {{*is going to|are going to|go to}} start school."},
      {"id": "form", "t": "I {{*am going to|going to|am go to}} clean my room."},
      {"id": "form", "t": "It's going to {{*be|is|being}} a hot day."}
    ] },

  {"type": "gaps", "title": "Раскрой скобки", "short": "Пишем going to", "instr": "Напиши am / is / are going to + глагол. Можно коротко: 'm, 's, 're.", "items": [
      {"id": "form", "t": "I [[am going to read/'m going to read]] (read) this book."},
      {"id": "form", "t": "She [[is going to visit/'s going to visit]] (visit) her aunt."},
      {"id": "form", "t": "We [[are going to watch/'re going to watch]] (watch) the match."},
      {"id": "form", "t": "They [[are going to build/'re going to build]] (build) a new school."},
      {"id": "form", "t": "He [[is going to buy/'s going to buy]] (buy) a guitar."},
      {"id": "form", "t": "My parents [[are going to paint/'re going to paint]] (paint) the kitchen."},
      {"id": "form", "t": "I [[am going to learn/'m going to learn]] (learn) to ride a horse."},
      {"id": "form", "t": "Kate [[is going to make/'s going to make]] (make) a cake."},
      {"id": "form", "t": "We [[are going to have/'re going to have]] (have) a party."},
      {"id": "form", "t": "You [[are going to be/'re going to be]] (be) late!"},
      {"id": "form", "t": "It [[is going to rain/'s going to rain]] (rain)."},
      {"id": "form", "t": "Dad [[is going to fix/'s going to fix]] (fix) my bike."}
    ] },

  {"type": "gaps", "title": "Отрицание", "short": "isn't / aren't", "instr": "Напиши отрицание: am not / isn't / aren't going to + глагол.", "items": [
      {"id": "neg", "t": "I [[am not going to watch/'m not going to watch]] (not / watch) TV tonight."},
      {"id": "neg", "t": "She [[isn't going to come/is not going to come/'s not going to come]] (not / come) to the party."},
      {"id": "neg", "t": "We [[aren't going to travel/are not going to travel/'re not going to travel]] (not / travel) this weekend."},
      {"id": "neg", "t": "He [[isn't going to stay/is not going to stay/'s not going to stay]] (not / stay) at home."},
      {"id": "neg", "t": "They [[aren't going to play/are not going to play/'re not going to play]] (not / play) tennis."},
      {"id": "neg", "t": "It [[isn't going to snow/is not going to snow/'s not going to snow]] (not / snow) today."},
      {"id": "neg", "t": "My friends [[aren't going to wait/are not going to wait/'re not going to wait]] (not / wait) for us."},
      {"id": "neg", "t": "Mum [[isn't going to buy/is not going to buy/'s not going to buy]] (not / buy) sweets."}
    ] },

  {"type": "gaps", "title": "Вопрос и краткий ответ", "short": "Are you going to…?", "instr": "Вопрос: Am / Is / Are + кто + going to…? Краткий ответ: Yes, I am. / No, she isn't.", "items": [
      {"id": "q", "t": "{{*Are|Is|Do}} you going to watch the film? — Yes, I am."},
      {"id": "q", "t": "{{*Is|Are|Does}} she going to call you? — No, she isn't."},
      {"id": "q", "t": "Are they going to come? — Yes, they {{*are|do|will}}."},
      {"id": "q", "t": "Is he going to play? — No, he {{*isn't|doesn't|won't}}."},
      {"id": "q", "t": "Are you going to buy it? — No, I {{*'m not|don't|aren't}}."},
      {"id": "q", "t": "What {{*are you going to|you are going to|do you going to}} do tomorrow?"},
      {"id": "q", "t": "Where {{*is Tom going to|Tom is going to|does Tom going to}} go?"},
      {"id": "q", "t": "{{*Is it going to|It is going to|Does it going to}} rain?"},
      {"id": "q", "t": "Are we going to win? — Yes, we {{*are|do|win}}."},
      {"id": "q", "t": "When {{*are your parents going to|your parents are going to|do your parents going to}} arrive?"}
    ] },

  {"type": "order", "title": "Составь предложение", "short": "Порядок слов", "instr": "Прочитай по-русски. Нажимай на слова в правильном порядке.", "items": [
      {"id": "form", "q": "Я собираюсь заниматься сегодня вечером.", "s": "I'm going to study tonight."},
      {"id": "plan", "q": "Она собирается купить новый телефон.", "s": "She's going to buy a new phone."},
      {"id": "neg", "q": "Мы не собираемся путешествовать.", "s": "We aren't going to travel."},
      {"id": "q", "q": "Ты собираешься смотреть фильм?", "s": "Are you going to watch the film?"},
      {"id": "sign", "q": "Смотри! Сейчас пойдёт дождь.", "s": "Look! It's going to rain."},
      {"id": "q", "q": "Что ты собираешься делать завтра?", "s": "What are you going to do tomorrow?"},
      {"id": "plan", "q": "Они собираются построить дом.", "s": "They are going to build a house."},
      {"id": "sign", "q": "Осторожно! Ты сейчас упадёшь!", "s": "Be careful! You're going to fall!"}
    ] },

  {"type": "sort", "part": "Часть 2. Когда говорим going to", "partSub": "План заранее или видно по признакам", "title": "План или признаки?", "short": "Сортировка", "instr": "Решили заранее — это план. Видим, что сейчас случится, — это признаки.", "buckets": ["План, решил заранее", "Видно по признакам"], "items": [
      {"id": "plan", "t": "I've saved money. I'm going to buy a bike.", "b": 0, "why": "Решил заранее и копил деньги."},
      {"id": "sign", "t": "Look at the black clouds! It's going to rain.", "b": 1, "why": "Тучи — признак."},
      {"id": "plan", "t": "We're going to visit London next summer.", "b": 0, "why": "План на лето."},
      {"id": "sign", "t": "The glass is on the edge. It's going to fall!", "b": 1, "why": "Видно: сейчас упадёт."},
      {"id": "plan", "t": "My sister is going to study medicine.", "b": 0, "why": "Решение уже принято."},
      {"id": "sign", "t": "He's running too fast. He's going to fall!", "b": 1, "why": "Видно по признакам."},
      {"id": "plan", "t": "I'm going to learn French next year.", "b": 0, "why": "Намерение."},
      {"id": "sign", "t": "The baby's face is red. She's going to cry.", "b": 1, "why": "Красное лицо — признак."},
      {"id": "plan", "t": "Dad is going to paint the kitchen on Saturday.", "b": 0, "why": "План на субботу."},
      {"id": "sign", "t": "Ten minutes to the bus — we're going to be late!", "b": 1, "why": "Видно, что опоздаем."}
    ] },

  {"type": "mcq", "title": "Что сейчас случится?", "short": "Признаки", "instr": "Посмотри на картинку-ситуацию и выбери, что сейчас случится.", "items": [
      {"id": "sign", "q": "🌧️☁️ Небо чёрное, гремит гром.", "o": ["It's going to rain.", "It's going to be sunny.", "It rained yesterday."]},
      {"id": "sign", "q": "🧊🛹 Мальчик едет по льду очень быстро.", "o": ["He's going to fall.", "He's going to sleep.", "He fell last week."]},
      {"id": "sign", "q": "⚽🥅 Мяч летит прямо в ворота.", "o": ["It's going to be a goal!", "It's going to snow.", "It was a goal yesterday."]},
      {"id": "sign", "q": "🥛🐱 Кот трогает лапой стакан на краю стола.", "o": ["The glass is going to fall.", "The cat is going to sing.", "The glass fell last year."]},
      {"id": "sign", "q": "😴📺 Папа зевает на диване.", "o": ["He's going to fall asleep.", "He's going to run.", "He's going to swim."]},
      {"id": "sign", "q": "🎂🕯️ Все поют «Happy Birthday», торт со свечами.", "o": ["She's going to blow out the candles.", "She's going to do homework.", "She blew out the candles last month."]},
      {"id": "sign", "q": "🚌🏃 До автобуса 1 минута, а идти 10.", "o": ["We're going to miss the bus.", "We're going to catch the bus easily.", "We missed the bus tomorrow."]},
      {"id": "sign", "q": "🍳🔥 Сковорода дымится.", "o": ["The pancakes are going to burn!", "The pancakes are going to be cold.", "The pancakes burnt last week."]}
    ] },

  {"type": "gaps", "title": "Планы на выходные", "short": "История 1", "keepOrder": true, "layout": "text", "pic": "🎒🏞️📸", "story": "Our Weekend Plans", "instr": "Это планы, о которых договорились заранее. Впиши am / is / are going to + глагол.", "items": [
      {"id": "plan", "t": "This weekend my family [[is going to go/'s going to go]] (go) to the countryside."},
      {"id": "plan", "t": "Dad [[is going to take/'s going to take]] (take) his fishing rod."},
      {"id": "plan", "t": "Mum and I [[are going to pick/'re going to pick]] (pick) mushrooms."},
      {"id": "plan", "t": "My little brother [[is going to fly/'s going to fly]] (fly) his new kite."},
      {"id": "neg", "t": "We [[aren't going to take/are not going to take/'re not going to take]] (not / take) our laptops."},
      {"id": "plan", "t": "I [[am going to take/'m going to take]] (take) lots of photos!"}
    ] },

  {"type": "gaps", "part": "Часть 3. will или going to?", "partSub": "Решил прямо сейчас — will. Решил заранее или видно — going to", "title": "will или going to?", "short": "Выбор", "instr": "Сейчас решил, обещаю, думаю → will. Решил заранее или вижу признаки → going to.", "items": [
      {"id": "willgo", "t": "— I'm thirsty. — I {{*'ll get|'m going to get}} you some water."},
      {"id": "willgo", "t": "My sister {{*is going to study|will study}} medicine. She decided last year."},
      {"id": "willgo", "t": "Look at the baby! He {{*is going to cry|will cry}}."},
      {"id": "willgo", "t": "I think people {{*will live|are going to live}} on Mars one day."},
      {"id": "willgo", "t": "I promise I {{*won't tell|am not going to tell}} anyone."},
      {"id": "willgo", "t": "— Why are you buying eggs? — I {{*'m going to make|'ll make}} a cake."},
      {"id": "willgo", "t": "— There's no milk. — OK, I {{*'ll buy|'m going to buy}} some."},
      {"id": "willgo", "t": "Look out! You {{*'re going to hit|'ll hit}} that tree!"},
      {"id": "willgo", "t": "— The phone is ringing. — I {{*'ll answer|'m going to answer}} it."},
      {"id": "willgo", "t": "We have bought the tickets. We {{*are going to fly|will fly}} to Sochi."},
      {"id": "willgo", "t": "I'm sure you {{*will pass|are going to pass}} the test."},
      {"id": "willgo", "t": "It's very cloudy. It {{*is going to rain|will rain}}."}
    ] },

  {"type": "gaps", "title": "Намерение или договорённость?", "short": "going to / PC", "instr": "Просто план → going to. Уже договорился, есть время и место → Present Continuous (am / is / are + -ing).", "items": [
      {"id": "arr", "t": "I {{*'m meeting|'m going to meeting}} Dad at 6 o'clock. We've agreed."},
      {"id": "arr", "t": "One day I {{*'m going to travel|'m travelling}} around the world."},
      {"id": "arr", "t": "We {{*are flying|are going fly}} to Moscow on Friday. We've got the tickets."},
      {"id": "arr", "t": "I {{*'m going to be|'m being}} a vet when I grow up."},
      {"id": "arr", "t": "She {{*is seeing|see}} the dentist at 4 tomorrow."},
      {"id": "arr", "t": "My parents {{*are having|have}} a party next Saturday. They've invited everyone."},
      {"id": "arr", "t": "Some day I {{*'m going to write|'m writing}} a book."},
      {"id": "arr", "t": "Tom {{*is playing|plays}} in a match tomorrow at 3."}
    ] },

  {"type": "tf", "title": "Найди ошибку", "short": "Ошибки", "instr": "Верно или неверно? Если неверно — посмотри правильный вариант.", "items": [
      {"id": "form", "t": "He going to buy a car.", "ok": false, "fix": "He is going to buy a car.", "why": "нужен is"},
      {"id": "form", "t": "She is going to visits her aunt.", "ok": false, "fix": "She is going to visit her aunt.", "why": "going to + visit"},
      {"id": "sign", "t": "Look at the clouds! It's going to rain.", "ok": true},
      {"id": "form", "t": "I'm going to playing football.", "ok": false, "fix": "I'm going to play football.", "why": "без -ing"},
      {"id": "neg", "t": "We aren't going to travel this weekend.", "ok": true},
      {"id": "neg", "t": "She don't going to come.", "ok": false, "fix": "She isn't going to come.", "why": "isn't going to"},
      {"id": "q", "t": "Do you going to watch the film?", "ok": false, "fix": "Are you going to watch the film?", "why": "Are you going to…?"},
      {"id": "q", "t": "Are you going to help? — Yes, I am.", "ok": true},
      {"id": "plan", "t": "I am go to buy a bike.", "ok": false, "fix": "I am going to buy a bike.", "why": "going to"},
      {"id": "plan", "t": "My brother is going to be a pilot.", "ok": true},
      {"id": "q", "t": "Is she going to call? — Yes, she does.", "ok": false, "fix": "Is she going to call? — Yes, she is.", "why": "краткий ответ с is"},
      {"id": "willgo", "t": "Look out! You're going to fall!", "ok": true}
    ] },

  {"type": "translate", "title": "Скажи по-английски", "short": "Перевод", "instr": "Скажи вслух, потом напиши. Проверка смотрит на going to.", "items": [
      {"id": "plan", "ru": "Я собираюсь купить новый телефон.", "en": "I'm going to buy a new phone.", "key": "going to buy", "hint": "am going to buy"},
      {"id": "sign", "ru": "Смотри на тучи! Сейчас пойдёт дождь.", "en": "Look at the clouds! It's going to rain.", "key": "going to rain", "hint": "It's going to rain"},
      {"id": "neg", "ru": "Мы не собираемся путешествовать в эти выходные.", "en": "We aren't going to travel this weekend.", "key": "(aren't|are not|we're not) going to travel", "hint": "aren't going to travel"},
      {"id": "q", "ru": "Ты собираешься смотреть фильм?", "en": "Are you going to watch the film?", "key": "are you going to watch", "hint": "Are you going to…?"},
      {"id": "plan", "ru": "Она собирается стать врачом.", "en": "She's going to be a doctor.", "key": "going to be", "hint": "is going to be"},
      {"id": "sign", "ru": "Осторожно! Ты сейчас упадёшь!", "en": "Be careful! You're going to fall!", "key": "going to fall", "hint": "You're going to fall"},
      {"id": "q", "ru": "Что ты собираешься делать в субботу?", "en": "What are you going to do on Saturday?", "key": "what are you going to do", "hint": "What are you going to do…?"},
      {"id": "arr", "ru": "Я встречаюсь с папой в 6 часов.", "en": "I'm meeting Dad at 6 o'clock.", "key": "(i am|i'm) meeting", "hint": "I'm meeting"},
      {"id": "willgo", "ru": "— Нет хлеба. — Я куплю.", "en": "— There's no bread. — I'll buy some.", "key": "i'll buy|i will buy", "hint": "I'll buy (решил сейчас)"},
      {"id": "plan", "ru": "Мы собираемся устроить вечеринку.", "en": "We're going to have a party.", "key": "going to have", "hint": "are going to have"}
    ] }
];
