// TITLE: December Bucket List · часть 2
// EYEBROW: Extra · Чемоданчик учителя английского · Vocabulary
// SUB: Часть 2 из 4 — слова и фразы из текста «The Little Joys of December»: gratitude list, one of the most special, not only about, make life feel warm and meaningful, for many people, it is also about… Карточки и задания.
// BOARD: Твои слова
// HOME: index.html
const META = { ls: "s7-december-bucket-list-p2" };
const P = [
  {
    "id": "gratitude",
    "phrase": "gratitude list",
    "ru": "список благодарностей",
    "en": "a list of things you are thankful for"
  },
  {
    "id": "special",
    "phrase": "one of the most special",
    "ru": "один из самых особенных",
    "en": "used with an adjective to say something is among the best examples of its kind"
  },
  {
    "id": "notonly",
    "phrase": "not only about",
    "ru": "не только о (чём-то)",
    "en": "used to say that there is more to something than what was just mentioned"
  },
  {
    "id": "makefeel",
    "phrase": "make life feel warm and meaningful",
    "ru": "делать жизнь тёплой и наполненной смыслом",
    "en": "used to describe something that turns an ordinary day into something special"
  },
  {
    "id": "formanypeople",
    "phrase": "for many people",
    "ru": "для многих людей",
    "en": "used to say something is true for a large number of people"
  },
  {
    "id": "italsoabout",
    "phrase": "it is also about",
    "ru": "также это касается",
    "en": "used to add another important part of something, often after \"not only about\""
  },
  {
    "id": "warm",
    "phrase": "warm",
    "ru": "тёплый",
    "en": "having a pleasant, comfortable temperature or feeling"
  },
  {
    "id": "quiet",
    "phrase": "quiet",
    "ru": "тихий, спокойный",
    "en": "making little or no noise; calm and peaceful"
  },
  {
    "id": "turn",
    "phrase": "turn into",
    "ru": "превращать(ся) (во что-то)",
    "en": "to change and become something different",
    "past": "turned into",
    "forms": "turn – turned – turned"
  },
  {
    "id": "ordinary",
    "phrase": "ordinary",
    "ru": "обычный",
    "en": "not special or different; usual"
  },
  {
    "id": "remember",
    "phrase": "remember",
    "ru": "помнить, вспоминать (сущ. memory — память, прил. memorable — запоминающийся)",
    "en": "to keep something in your mind, or to bring it back to mind",
    "past": "remembered",
    "forms": "remember – remembered – remembered"
  }
];
const DRILLS = [
  {
    "type": "mcq",
    "title": "What's the English word?",
    "short": "Choose",
    "instr": "Read the Russian word and tap the English one. (Выбери английское слово.)",
    "items": [
      {
        "id": "gratitude",
        "q": "список благодарностей",
        "o": [
          "gratitude list",
          "New Year goal",
          "holiday card",
          "festive lights"
        ]
      },
      {
        "id": "special",
        "q": "один из самых особенных",
        "o": [
          "one of the most special",
          "not only about",
          "make life feel warm and meaningful",
          "festive lights"
        ]
      },
      {
        "id": "notonly",
        "q": "не только о (чём-то)",
        "o": [
          "not only about",
          "one of the most special",
          "gratitude list",
          "ice rink"
        ]
      },
      {
        "id": "makefeel",
        "q": "делать жизнь тёплой и наполненной смыслом",
        "o": [
          "make life feel warm and meaningful",
          "one of the most special",
          "New Year goal",
          "cosy blanket"
        ]
      },
      {
        "id": "formanypeople",
        "q": "для многих людей",
        "o": [
          "for many people",
          "at the same time",
          "the mix of",
          "make plans"
        ]
      },
      {
        "id": "italsoabout",
        "q": "также это касается",
        "o": [
          "it is also about",
          "it is not only about",
          "look back on",
          "give a chance"
        ]
      },
      {
        "id": "warm",
        "q": "тёплый",
        "o": [
          "warm",
          "quiet",
          "simple",
          "ordinary"
        ]
      },
      {
        "id": "quiet",
        "q": "тихий, спокойный",
        "o": [
          "quiet",
          "warm",
          "important",
          "magical"
        ]
      },
      {
        "id": "turn",
        "q": "превращать(ся) (во что-то)",
        "o": [
          "turn into",
          "look back on",
          "slow down",
          "give a chance"
        ]
      },
      {
        "id": "ordinary",
        "q": "обычный",
        "o": [
          "ordinary",
          "simple",
          "important",
          "quiet"
        ]
      },
      {
        "id": "remember",
        "q": "помнить, вспоминать",
        "o": [
          "remember",
          "decide",
          "share",
          "learn"
        ]
      }
    ]
  },
  {
    "type": "meaning",
    "title": "What is it?",
    "short": "Meaning",
    "instr": "Read the description and tap the word. (Прочитай описание и выбери слово.)",
    "ids": [
      "gratitude",
      "special",
      "notonly",
      "makefeel",
      "formanypeople",
      "italsoabout",
      "warm",
      "quiet",
      "turn",
      "ordinary",
      "remember"
    ]
  },
  {
    "type": "gaps",
    "title": "Choose the word",
    "short": "Sentences",
    "instr": "Tap the word that fits the sentence. (Выбери слово, подходящее по смыслу.)",
    "items": [
      {
        "id": "gratitude",
        "t": "I wrote a {{*gratitude list|holiday card|New Year goal}} to remember all the good things in my life."
      },
      {
        "id": "special",
        "t": "December is {{*one of the most special|not only about|a gratitude list}} months of the year."
      },
      {
        "id": "notonly",
        "t": "It {{*is not only about|is one of the most|make life feel}} big holidays."
      },
      {
        "id": "makefeel",
        "t": "Small moments {{*make life feel warm and meaningful|are one of the most special|are not only about}}."
      },
      {
        "id": "formanypeople",
        "t": "{{*For many people|At the same time|The mix of}}, December is a very special month."
      },
      {
        "id": "italsoabout",
        "t": "It is not only about big holidays. {{*It is also about|It is one of the most|Give a chance}} small moments."
      },
      {
        "id": "warm",
        "t": "A cup of tea can make you feel {{*warm|ordinary|simple}} on a cold day."
      },
      {
        "id": "quiet",
        "t": "She enjoys a {{*quiet|important|magical}} evening at home with a book."
      },
      {
        "id": "turn",
        "t": "A smile can {{*turn an ordinary day into a good one|slow down an ordinary day|share an ordinary day}}."
      },
      {
        "id": "ordinary",
        "t": "It was just an {{*ordinary|important|magical}} day, nothing special happened."
      },
      {
        "id": "remember",
        "t": "I always {{*remember|decide|share}} my first Christmas in this city."
      }
    ]
  },
  {
    "type": "gaps",
    "title": "Type the word",
    "short": "Type it",
    "instr": "Write the missing word. The Russian hint is in brackets. (Впиши слово.)",
    "items": [
      {
        "id": "gratitude",
        "t": "I wrote a [[gratitude]] list (список благодарностей)."
      },
      {
        "id": "special",
        "t": "December is one of the most [[special]] months of the year (особенных)."
      },
      {
        "id": "notonly",
        "t": "It is [[not]] only about big holidays (не только о)."
      },
      {
        "id": "makefeel",
        "t": "Small moments make life [[feel]] warm and meaningful (делают жизнь тёплой)."
      },
      {
        "id": "formanypeople",
        "t": "For [[many]] people, December is a very special month (для многих)."
      },
      {
        "id": "italsoabout",
        "t": "It is [[also]] about small moments, not only big holidays (также)."
      },
      {
        "id": "warm",
        "t": "A cup of tea can make you feel [[warm]] (тёплым) on a cold day."
      },
      {
        "id": "quiet",
        "t": "She enjoys a [[quiet]] (тихий) evening at home."
      },
      {
        "id": "turn",
        "t": "A smile can [[turn]] an ordinary day into a good one (превратить)."
      },
      {
        "id": "ordinary",
        "t": "It was just an [[ordinary]] day (обычный), nothing special happened."
      },
      {
        "id": "remember",
        "t": "I always [[remember]] (помню) my first Christmas here."
      }
    ]
  },
  {
    "type": "tf",
    "title": "Right or wrong?",
    "short": "Right or wrong",
    "instr": "Is the sentence right? (Верно или неверно?)",
    "items": [
      {
        "id": "gratitude",
        "t": "A gratitude list is a list of things you are thankful for.",
        "ok": true
      },
      {
        "id": "special",
        "t": "\"One of the most special\" means something is among the best examples of its kind.",
        "ok": true
      },
      {
        "id": "notonly",
        "t": "\"Not only about\" means something involves more than just one thing.",
        "ok": true
      },
      {
        "id": "makefeel",
        "t": "\"Make life feel warm\" means life becomes cold and empty.",
        "ok": false,
        "fix": "\"Make life feel warm\" means life becomes warm and pleasant."
      },
      {
        "id": "formanypeople",
        "t": "\"For many people\" means only one person thinks this.",
        "ok": false,
        "fix": "\"For many people\" means a large number of people think this."
      },
      {
        "id": "italsoabout",
        "t": "\"It is also about\" adds another part to what was said before.",
        "ok": true
      },
      {
        "id": "warm",
        "t": "\"Warm\" describes something cold and unpleasant.",
        "ok": false,
        "fix": "\"Warm\" describes something with a pleasant, comfortable temperature."
      },
      {
        "id": "quiet",
        "t": "A \"quiet\" evening is noisy and busy.",
        "ok": false,
        "fix": "A \"quiet\" evening is calm and peaceful."
      },
      {
        "id": "turn",
        "t": "\"Turn into\" means to change and become something different.",
        "ok": true
      },
      {
        "id": "ordinary",
        "t": "\"Ordinary\" means very special and unusual.",
        "ok": false,
        "fix": "\"Ordinary\" means usual, not special."
      },
      {
        "id": "remember",
        "t": "\"Remember\" means to keep something in your mind.",
        "ok": true
      }
    ]
  },
  {
    "type": "order",
    "title": "Make a sentence",
    "short": "Word order",
    "instr": "Tap the words in the right order. (Составь предложение.)",
    "items": [
      {
        "id": "gratitude",
        "q": "Я написала список благодарностей.",
        "s": "I wrote a gratitude list."
      },
      {
        "id": "special",
        "q": "Декабрь — один из самых особенных месяцев года.",
        "s": "December is one of the most special months of the year."
      },
      {
        "id": "notonly",
        "q": "Это не только о больших праздниках.",
        "s": "It is not only about big holidays."
      },
      {
        "id": "makefeel",
        "q": "Маленькие моменты делают жизнь тёплой и наполненной смыслом.",
        "s": "Small moments make life feel warm and meaningful."
      },
      {
        "id": "formanypeople",
        "q": "Для многих людей декабрь — особенный месяц.",
        "s": "For many people, December is a special month."
      },
      {
        "id": "italsoabout",
        "q": "Это также и о маленьких моментах.",
        "s": "It is also about small moments."
      },
      {
        "id": "warm",
        "q": "Чашка чая может согреть тебя в холодный день.",
        "s": "A cup of tea can make you feel warm on a cold day."
      },
      {
        "id": "quiet",
        "q": "Она любит тихий вечер дома с книгой.",
        "s": "She enjoys a quiet evening at home with a book."
      },
      {
        "id": "turn",
        "q": "Улыбка может превратить обычный день в хороший.",
        "s": "A smile can turn an ordinary day into a good one."
      },
      {
        "id": "ordinary",
        "q": "Это был просто обычный день.",
        "s": "It was just an ordinary day."
      },
      {
        "id": "remember",
        "q": "Я всегда помню своё первое Рождество здесь.",
        "s": "I always remember my first Christmas here."
      }
    ]
  },
  {
    "type": "translate",
    "title": "Say it in English",
    "short": "Translate",
    "instr": "Say it aloud, then type it. The check looks for the key word. (Скажи и напиши по-английски.)",
    "items": [
      {
        "id": "gratitude",
        "ru": "Я веду список благодарностей каждый день.",
        "en": "I write a gratitude list every day.",
        "key": "gratitude list"
      },
      {
        "id": "special",
        "ru": "Этот день был одним из самых особенных в моей жизни.",
        "en": "This day was one of the most special in my life.",
        "key": "one of the most special"
      },
      {
        "id": "notonly",
        "ru": "Отдых — это не только про большие праздники.",
        "en": "The holiday season is not only about big celebrations.",
        "key": "not only about"
      },
      {
        "id": "makefeel",
        "ru": "Маленькие вещи делают жизнь тёплой и наполненной смыслом.",
        "en": "Small things make life feel warm and meaningful.",
        "key": "make.{0,15}feel warm"
      },
      {
        "id": "formanypeople",
        "ru": "Для многих людей зима — любимое время года.",
        "en": "For many people, winter is their favourite season.",
        "key": "for many people"
      },
      {
        "id": "italsoabout",
        "ru": "Это также о маленьких, простых радостях.",
        "en": "It is also about small, simple joys.",
        "key": "it is also about"
      },
      {
        "id": "warm",
        "ru": "Этот плед очень тёплый.",
        "en": "This blanket is very warm.",
        "key": "warm"
      },
      {
        "id": "quiet",
        "ru": "Мне нравится тихий зимний вечер.",
        "en": "I like a quiet winter evening.",
        "key": "quiet"
      },
      {
        "id": "turn",
        "ru": "Снег может превратить город в сказку.",
        "en": "Snow can turn a city into a fairy tale.",
        "key": "turn.{0,15}into"
      },
      {
        "id": "ordinary",
        "ru": "Это был самый обычный вторник.",
        "en": "It was a completely ordinary Tuesday.",
        "key": "ordinary"
      },
      {
        "id": "remember",
        "ru": "Я помню каждую нашу зиму здесь.",
        "en": "I remember every winter we spent here.",
        "key": "remember"
      }
    ]
  }
];
