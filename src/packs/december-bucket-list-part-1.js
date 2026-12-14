// TITLE: December Bucket List · часть 1
// EYEBROW: Extra · Чемоданчик учителя английского · Vocabulary
// SUB: Часть 1 из 4 — слова и фразы из текста «The Little Joys of December»: festive lights, Christmas market, gingerbread, wreath, cosy blanket, hot chocolate… Карточки и задания.
// BOARD: Твои слова
// HOME: index.html
const META = { ls: "s7-december-bucket-list-p1" };
const P = [
  {
    "id": "lights",
    "phrase": "festive lights",
    "ru": "праздничные гирлянды",
    "en": "decorative lights used in winter and during holidays"
  },
  {
    "id": "market",
    "phrase": "Christmas market",
    "ru": "рождественская ярмарка",
    "en": "an outdoor market with seasonal food, gifts and decorations"
  },
  {
    "id": "ginger",
    "phrase": "gingerbread",
    "ru": "имбирное печенье",
    "en": "sweet spicy biscuits, often made at Christmas"
  },
  {
    "id": "wreath",
    "phrase": "wreath",
    "ru": "венок",
    "en": "a round decoration made of branches, leaves or flowers"
  },
  {
    "id": "blanket",
    "phrase": "cosy blanket",
    "ru": "уютный плед",
    "en": "a warm soft blanket that makes you feel comfortable"
  },
  {
    "id": "choc",
    "phrase": "hot chocolate",
    "ru": "горячий шоколад",
    "en": "a sweet hot drink made with chocolate"
  },
  {
    "id": "snowman",
    "phrase": "snowman",
    "ru": "снеговик",
    "en": "a figure made of snow"
  },
  {
    "id": "rink",
    "phrase": "ice rink",
    "ru": "каток",
    "en": "a place where people go ice skating"
  },
  {
    "id": "card",
    "phrase": "holiday card",
    "ru": "праздничная открытка",
    "en": "a card you send with seasonal wishes"
  },
  {
    "id": "goal",
    "phrase": "New Year goal",
    "ru": "цель на Новый год",
    "en": "something you want to do or improve next year"
  },
  {
    "id": "pinecone",
    "phrase": "pinecone",
    "ru": "еловая шишка",
    "en": "the woody cone of a pine tree"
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
        "id": "lights",
        "q": "праздничные гирлянды",
        "o": [
          "festive lights",
          "holiday card",
          "wreath",
          "gratitude list"
        ]
      },
      {
        "id": "market",
        "q": "рождественская ярмарка",
        "o": [
          "Christmas market",
          "ice rink",
          "snowman",
          "pinecone"
        ]
      },
      {
        "id": "ginger",
        "q": "имбирное печенье",
        "o": [
          "gingerbread",
          "hot chocolate",
          "cosy blanket",
          "wreath"
        ]
      },
      {
        "id": "wreath",
        "q": "венок",
        "o": [
          "wreath",
          "pinecone",
          "snowman",
          "festive lights"
        ]
      },
      {
        "id": "blanket",
        "q": "уютный плед",
        "o": [
          "cosy blanket",
          "hot chocolate",
          "gingerbread",
          "ice rink"
        ]
      },
      {
        "id": "choc",
        "q": "горячий шоколад",
        "o": [
          "hot chocolate",
          "cosy blanket",
          "gratitude list",
          "holiday card"
        ]
      },
      {
        "id": "snowman",
        "q": "снеговик",
        "o": [
          "snowman",
          "pinecone",
          "wreath",
          "Christmas market"
        ]
      },
      {
        "id": "rink",
        "q": "каток",
        "o": [
          "ice rink",
          "Christmas market",
          "New Year goal",
          "festive lights"
        ]
      },
      {
        "id": "card",
        "q": "праздничная открытка",
        "o": [
          "holiday card",
          "gratitude list",
          "gingerbread",
          "wreath"
        ]
      },
      {
        "id": "goal",
        "q": "цель на Новый год",
        "o": [
          "New Year goal",
          "gratitude list",
          "ice rink",
          "snowman"
        ]
      },
      {
        "id": "pinecone",
        "q": "еловая шишка",
        "o": [
          "pinecone",
          "wreath",
          "gingerbread",
          "cosy blanket"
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
      "lights",
      "market",
      "ginger",
      "wreath",
      "blanket",
      "choc",
      "snowman",
      "rink",
      "card",
      "goal",
      "pinecone"
    ]
  },
  {
    "type": "gaps",
    "title": "Choose the word",
    "short": "Sentences",
    "instr": "Tap the word that fits the sentence. (Выбери слово, подходящее по смыслу.)",
    "items": [
      {
        "id": "lights",
        "t": "The room looked magical with candles and {{*festive lights|hot chocolate|pinecones}}."
      },
      {
        "id": "market",
        "t": "On Saturday we are going to the {{*Christmas market|ice rink|snowman}} to buy gifts."
      },
      {
        "id": "ginger",
        "t": "We decorated cookies and made {{*gingerbread|wreaths|blankets}} for dessert."
      },
      {
        "id": "wreath",
        "t": "We put a green {{*wreath|pinecone|blanket}} on the front door."
      },
      {
        "id": "blanket",
        "t": "He wrapped himself in a {{*cosy blanket|Christmas market|gratitude list}} and watched a winter film."
      },
      {
        "id": "choc",
        "t": "We drank {{*hot chocolate|festive lights|ice rink}} after our walk in the snow."
      },
      {
        "id": "snowman",
        "t": "Children built a {{*snowman|wreath|gingerbread}} in the garden."
      },
      {
        "id": "rink",
        "t": "The children played hockey at the {{*ice rink|Christmas market|New Year goal}}."
      },
      {
        "id": "card",
        "t": "My sister sent a beautiful {{*holiday card|gratitude list|pinecone}} to her grandparents."
      },
      {
        "id": "goal",
        "t": "Her {{*New Year goal|gratitude list|holiday card}} is to read more books in English."
      },
      {
        "id": "pinecone",
        "t": "We found a {{*pinecone|snowman|wreath}} under the pine tree."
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
        "id": "lights",
        "t": "The street looked magical with [[festive]] lights (праздничные гирлянды)."
      },
      {
        "id": "market",
        "t": "We are going to the Christmas [[market]] (ярмарка) to buy gifts."
      },
      {
        "id": "ginger",
        "t": "We made [[gingerbread]] (имбирное печенье) for dessert."
      },
      {
        "id": "wreath",
        "t": "We put a green [[wreath]] (венок) on the front door."
      },
      {
        "id": "blanket",
        "t": "He wrapped himself in a cosy [[blanket]] (плед)."
      },
      {
        "id": "choc",
        "t": "We drank hot [[chocolate]] (шоколад) after our walk."
      },
      {
        "id": "snowman",
        "t": "Children built a [[snowman]] (снеговик) in the garden."
      },
      {
        "id": "rink",
        "t": "The children played hockey at the ice [[rink]] (каток)."
      },
      {
        "id": "card",
        "t": "My sister sent a holiday [[card]] (открытка) to her grandparents."
      },
      {
        "id": "goal",
        "t": "My New Year [[goal]] (цель) is to read more books."
      },
      {
        "id": "pinecone",
        "t": "We found a [[pinecone]] (шишка) under the tree."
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
        "id": "lights",
        "t": "Festive lights are a hot winter drink.",
        "ok": false,
        "fix": "Festive lights are decorative lights used in winter."
      },
      {
        "id": "market",
        "t": "A Christmas market sells seasonal food and gifts.",
        "ok": true
      },
      {
        "id": "ginger",
        "t": "Gingerbread is a cold drink.",
        "ok": false,
        "fix": "Gingerbread is a sweet spicy biscuit."
      },
      {
        "id": "wreath",
        "t": "A wreath is a round decoration made of branches or flowers.",
        "ok": true
      },
      {
        "id": "blanket",
        "t": "A cosy blanket is warm and soft.",
        "ok": true
      },
      {
        "id": "choc",
        "t": "Hot chocolate is a sweet hot drink.",
        "ok": true
      },
      {
        "id": "snowman",
        "t": "A snowman is made of snow.",
        "ok": true
      },
      {
        "id": "rink",
        "t": "You go to an ice rink to buy gifts.",
        "ok": false,
        "fix": "You go to an ice rink to go ice skating."
      },
      {
        "id": "card",
        "t": "A holiday card is a card with seasonal wishes.",
        "ok": true
      },
      {
        "id": "goal",
        "t": "A New Year goal is something you did last year.",
        "ok": false,
        "fix": "A New Year goal is something you want to do next year."
      },
      {
        "id": "pinecone",
        "t": "A pinecone is the woody cone of a pine tree.",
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
        "id": "lights",
        "q": "Улица выглядела волшебно благодаря праздничным гирляндам.",
        "s": "The street looked magical with festive lights."
      },
      {
        "id": "market",
        "q": "Мы идём на рождественскую ярмарку за подарками.",
        "s": "We are going to the Christmas market for gifts."
      },
      {
        "id": "ginger",
        "q": "Мы испекли имбирное печенье на десерт.",
        "s": "We made gingerbread for dessert."
      },
      {
        "id": "wreath",
        "q": "Мы повесили венок на входную дверь.",
        "s": "We put a wreath on the front door."
      },
      {
        "id": "blanket",
        "q": "Он завернулся в уютный плед.",
        "s": "He wrapped himself in a cosy blanket."
      },
      {
        "id": "choc",
        "q": "Мы выпили горячий шоколад после прогулки.",
        "s": "We drank hot chocolate after our walk."
      },
      {
        "id": "snowman",
        "q": "Дети слепили снеговика в саду.",
        "s": "Children built a snowman in the garden."
      },
      {
        "id": "rink",
        "q": "Дети играли в хоккей на катке.",
        "s": "The children played hockey at the ice rink."
      },
      {
        "id": "card",
        "q": "Моя сестра отправила праздничную открытку бабушке.",
        "s": "My sister sent a holiday card to her grandmother."
      },
      {
        "id": "goal",
        "q": "Моя цель на Новый год — читать больше книг.",
        "s": "My New Year goal is to read more books."
      },
      {
        "id": "pinecone",
        "q": "Мы нашли шишку под елью.",
        "s": "We found a pinecone under the tree."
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
        "id": "lights",
        "ru": "На улице горят праздничные гирлянды.",
        "en": "Festive lights are shining in the street.",
        "key": "festive lights"
      },
      {
        "id": "market",
        "ru": "В субботу мы идём на рождественскую ярмарку.",
        "en": "On Saturday we are going to the Christmas market.",
        "key": "christmas market"
      },
      {
        "id": "ginger",
        "ru": "Мы любим имбирное печенье на Рождество.",
        "en": "We love gingerbread at Christmas.",
        "key": "gingerbread"
      },
      {
        "id": "wreath",
        "ru": "На двери висит красивый венок.",
        "en": "There is a beautiful wreath on the door.",
        "key": "wreath"
      },
      {
        "id": "blanket",
        "ru": "Я завернулась в уютный плед.",
        "en": "I wrapped myself in a cosy blanket.",
        "key": "cosy blanket"
      },
      {
        "id": "choc",
        "ru": "Я люблю горячий шоколад зимой.",
        "en": "I love hot chocolate in winter.",
        "key": "hot chocolate"
      },
      {
        "id": "snowman",
        "ru": "Мы слепили снеговика вчера.",
        "en": "We built a snowman yesterday.",
        "key": "snowman"
      },
      {
        "id": "rink",
        "ru": "Дети катаются на катке.",
        "en": "The children are skating at the ice rink.",
        "key": "ice rink"
      },
      {
        "id": "card",
        "ru": "Я отправила праздничную открытку другу.",
        "en": "I sent a holiday card to my friend.",
        "key": "holiday card"
      },
      {
        "id": "goal",
        "ru": "Какая у тебя цель на Новый год?",
        "en": "What is your New Year goal?",
        "key": "new year goal"
      },
      {
        "id": "pinecone",
        "ru": "Под деревом лежит шишка.",
        "en": "There is a pinecone under the tree.",
        "key": "pinecone"
      }
    ]
  }
];
