// TITLE: December Bucket List · часть 4
// EYEBROW: Extra · Чемоданчик учителя английского · Vocabulary
// SUB: Часть 4 из 4 — слова и фразы из текста «The Little Joys of December»: make plans, choose a goal, decide, habit, celebration, the mix of… Карточки и задания.
// BOARD: Твои слова
// HOME: index.html
const META = { ls: "s7-december-bucket-list-p4" };
const P = [
  {
    "id": "makeplans",
    "phrase": "make plans",
    "ru": "строить, составлять планы",
    "en": "to decide what you are going to do",
    "past": "made plans"
  },
  {
    "id": "choosegoal",
    "phrase": "choose a goal",
    "ru": "выбирать цель (прич. прош. chosen; сущ. choice — выбор)",
    "en": "to decide which one you want from several options",
    "past": "chose a goal",
    "forms": "choose – chose – chosen"
  },
  {
    "id": "decide",
    "phrase": "decide",
    "ru": "решать (сущ. decision — решение)",
    "en": "to make a choice about something after thinking about it",
    "past": "decided"
  },
  {
    "id": "habit",
    "phrase": "habit",
    "ru": "привычка",
    "en": "something you do often and regularly, almost without thinking"
  },
  {
    "id": "celebration",
    "phrase": "celebration",
    "ru": "празднование",
    "en": "a special event or activity to mark something happy or important"
  },
  {
    "id": "mixof",
    "phrase": "the mix of",
    "ru": "смесь (чего-то)",
    "en": "a combination of different things"
  },
  {
    "id": "kindness",
    "phrase": "kindness",
    "ru": "доброта",
    "en": "the quality of being gentle, caring and generous to others"
  },
  {
    "id": "hope",
    "phrase": "hope",
    "ru": "надежда",
    "en": "a feeling that something good may happen"
  },
  {
    "id": "slippers",
    "phrase": "slippers",
    "ru": "тапочки (гл. to slip — поскальзываться; прил. slippery — скользкий)",
    "en": "soft comfortable shoes you wear at home"
  },
  {
    "id": "candle",
    "phrase": "candle",
    "ru": "свеча",
    "en": "a stick of wax with a string in it that you burn for light"
  },
  {
    "id": "magical",
    "phrase": "magical",
    "ru": "волшебный",
    "en": "wonderful and exciting, as if by magic"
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
        "id": "makeplans",
        "q": "строить, составлять планы",
        "o": [
          "make plans",
          "choose a goal",
          "give a chance",
          "spend time"
        ]
      },
      {
        "id": "choosegoal",
        "q": "выбирать цель",
        "o": [
          "choose a goal",
          "make plans",
          "give a chance",
          "decide"
        ]
      },
      {
        "id": "decide",
        "q": "решать",
        "o": [
          "decide",
          "choose a goal",
          "remember",
          "learn"
        ]
      },
      {
        "id": "habit",
        "q": "привычка",
        "o": [
          "habit",
          "challenges",
          "celebration",
          "kindness"
        ]
      },
      {
        "id": "celebration",
        "q": "празднование",
        "o": [
          "celebration",
          "habit",
          "hope",
          "kindness"
        ]
      },
      {
        "id": "mixof",
        "q": "смесь (чего-то)",
        "o": [
          "the mix of",
          "at the same time",
          "for many people",
          "it is also about"
        ]
      },
      {
        "id": "kindness",
        "q": "доброта",
        "o": [
          "kindness",
          "hope",
          "habit",
          "challenges"
        ]
      },
      {
        "id": "hope",
        "q": "надежда",
        "o": [
          "hope",
          "kindness",
          "celebration",
          "habit"
        ]
      },
      {
        "id": "slippers",
        "q": "тапочки",
        "o": [
          "slippers",
          "candle",
          "wreath",
          "blanket"
        ]
      },
      {
        "id": "candle",
        "q": "свеча",
        "o": [
          "candle",
          "slippers",
          "wreath",
          "pinecone"
        ]
      },
      {
        "id": "magical",
        "q": "волшебный",
        "o": [
          "magical",
          "ordinary",
          "simple",
          "quiet"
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
      "makeplans",
      "choosegoal",
      "decide",
      "habit",
      "celebration",
      "mixof",
      "kindness",
      "hope",
      "slippers",
      "candle",
      "magical"
    ]
  },
  {
    "type": "gaps",
    "title": "Choose the word",
    "short": "Sentences",
    "instr": "Tap the word that fits the sentence. (Выбери слово, подходящее по смыслу.)",
    "items": [
      {
        "id": "makeplans",
        "t": "Many people {{*make plans|choose plans|give plans}} for the New Year in December."
      },
      {
        "id": "choosegoal",
        "t": "She decided to {{*choose one goal|make one goal|give one goal}} for the next year."
      },
      {
        "id": "decide",
        "t": "He couldn't {{*decide|choose|remember}} which goal to pick."
      },
      {
        "id": "habit",
        "t": "Reading before bed is a good {{*habit|challenge|celebration}}."
      },
      {
        "id": "celebration",
        "t": "The New Year {{*celebration|habit|hope}} brings family together."
      },
      {
        "id": "mixof",
        "t": "December is {{*a mix of|a habit of|a hope of}} comfort and excitement."
      },
      {
        "id": "kindness",
        "t": "A small act of {{*kindness|habit|celebration}} can make someone's day."
      },
      {
        "id": "hope",
        "t": "Many people feel {{*hope|kindness|habit}} at the start of a new year."
      },
      {
        "id": "slippers",
        "t": "She wore warm {{*slippers|candles|wreaths}} by the fire."
      },
      {
        "id": "candle",
        "t": "A {{*candle|slipper|pinecone}} by the window makes the room feel cosy."
      },
      {
        "id": "magical",
        "t": "The first snowfall made the city feel {{*magical|ordinary|simple}}."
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
        "id": "makeplans",
        "t": "Many people make [[plans]] for the New Year (строят планы)."
      },
      {
        "id": "choosegoal",
        "t": "She decided to [[choose]] one goal for the next year (выбрать)."
      },
      {
        "id": "decide",
        "t": "He couldn't [[decide]] which goal to pick (решить)."
      },
      {
        "id": "habit",
        "t": "Reading before bed is a good [[habit]] (привычка)."
      },
      {
        "id": "celebration",
        "t": "The New Year [[celebration]] brings family together (празднование)."
      },
      {
        "id": "mixof",
        "t": "December is a [[mix]] of comfort and excitement (смесь)."
      },
      {
        "id": "kindness",
        "t": "A small act of [[kindness]] (доброты) can make someone's day."
      },
      {
        "id": "hope",
        "t": "Many people feel [[hope]] (надежду) at the start of a new year."
      },
      {
        "id": "slippers",
        "t": "She wore warm [[slippers]] (тапочки) by the fire."
      },
      {
        "id": "candle",
        "t": "A [[candle]] (свеча) by the window makes the room feel cosy."
      },
      {
        "id": "magical",
        "t": "The first snowfall made the city feel [[magical]] (волшебным)."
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
        "id": "makeplans",
        "t": "\"Make plans\" means to decide what you are going to do.",
        "ok": true
      },
      {
        "id": "choosegoal",
        "t": "\"Choose a goal\" means to decide which one you want.",
        "ok": true
      },
      {
        "id": "decide",
        "t": "\"Decide\" means to make a choice after thinking about it.",
        "ok": true
      },
      {
        "id": "habit",
        "t": "A \"habit\" is something you do only once.",
        "ok": false,
        "fix": "A \"habit\" is something you do often and regularly."
      },
      {
        "id": "celebration",
        "t": "A \"celebration\" is a special event to mark something happy.",
        "ok": true
      },
      {
        "id": "mixof",
        "t": "\"The mix of\" means only one thing, nothing combined.",
        "ok": false,
        "fix": "\"The mix of\" means a combination of different things."
      },
      {
        "id": "kindness",
        "t": "\"Kindness\" means being cruel to other people.",
        "ok": false,
        "fix": "\"Kindness\" means being gentle, caring and generous to others."
      },
      {
        "id": "hope",
        "t": "\"Hope\" is a feeling that something good may happen.",
        "ok": true
      },
      {
        "id": "slippers",
        "t": "\"Slippers\" are shoes you wear to run outside in the snow.",
        "ok": false,
        "fix": "\"Slippers\" are soft comfortable shoes you wear at home."
      },
      {
        "id": "candle",
        "t": "A \"candle\" is a stick of wax that you burn for light.",
        "ok": true
      },
      {
        "id": "magical",
        "t": "\"Magical\" means boring and ordinary.",
        "ok": false,
        "fix": "\"Magical\" means wonderful and exciting, as if by magic."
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
        "id": "makeplans",
        "q": "Многие люди строят планы на Новый год в декабре.",
        "s": "Many people make plans for the New Year in December."
      },
      {
        "id": "choosegoal",
        "q": "Она решила выбрать одну цель на следующий год.",
        "s": "She decided to choose one goal for the next year."
      },
      {
        "id": "decide",
        "q": "Он не мог решить, какую цель выбрать.",
        "s": "He couldn't decide which goal to choose."
      },
      {
        "id": "habit",
        "q": "Чтение перед сном — хорошая привычка.",
        "s": "Reading before bed is a good habit."
      },
      {
        "id": "celebration",
        "q": "Празднование Нового года объединяет семью.",
        "s": "The New Year celebration brings family together."
      },
      {
        "id": "mixof",
        "q": "Декабрь — это смесь уюта и волнения.",
        "s": "December is a mix of comfort and excitement."
      },
      {
        "id": "kindness",
        "q": "Маленький акт доброты может порадовать кого-то.",
        "s": "A small act of kindness can make someone's day."
      },
      {
        "id": "hope",
        "q": "Многие люди чувствуют надежду в начале нового года.",
        "s": "Many people feel hope at the start of a new year."
      },
      {
        "id": "slippers",
        "q": "Она носила тёплые тапочки у камина.",
        "s": "She wore warm slippers by the fire."
      },
      {
        "id": "candle",
        "q": "Свеча у окна делает комнату уютной.",
        "s": "A candle by the window makes the room feel cosy."
      },
      {
        "id": "magical",
        "q": "Первый снегопад сделал город волшебным.",
        "s": "The first snowfall made the city feel magical."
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
        "id": "makeplans",
        "ru": "Мы строим планы на следующий год.",
        "en": "We are making plans for next year.",
        "key": "mak(e|ing) plans"
      },
      {
        "id": "choosegoal",
        "ru": "Я выбрала цель на следующий год.",
        "en": "I chose a goal for next year.",
        "key": "chos(e|en)? (a |one )?goal|choos(e|ing) (a |one )?goal"
      },
      {
        "id": "decide",
        "ru": "Я не могу решить, что подарить.",
        "en": "I can't decide what to give.",
        "key": "decide"
      },
      {
        "id": "habit",
        "ru": "Читать перед сном — моя привычка.",
        "en": "Reading before bed is my habit.",
        "key": "habit"
      },
      {
        "id": "celebration",
        "ru": "Празднование было тёплым и семейным.",
        "en": "The celebration was warm and family-like.",
        "key": "celebration"
      },
      {
        "id": "mixof",
        "ru": "Это смесь радости и усталости.",
        "en": "It is a mix of joy and tiredness.",
        "key": "mix of"
      },
      {
        "id": "kindness",
        "ru": "В декабре люди чаще проявляют доброту.",
        "en": "In December people show more kindness.",
        "key": "kindness"
      },
      {
        "id": "hope",
        "ru": "Новый год приносит надежду.",
        "en": "The New Year brings hope.",
        "key": "hope"
      },
      {
        "id": "slippers",
        "ru": "Я надела тёплые тапочки.",
        "en": "I put on warm slippers.",
        "key": "slippers"
      },
      {
        "id": "candle",
        "ru": "На столе горела свеча.",
        "en": "A candle was burning on the table.",
        "key": "candle"
      },
      {
        "id": "magical",
        "ru": "Снег сделал вечер волшебным.",
        "en": "The snow made the evening magical.",
        "key": "magical"
      }
    ]
  },
  {
    "type": "gaps",
    "title": "Three verb forms",
    "short": "Verb forms",
    "instr": "Декабрьский текст использует эти неправильные глаголы. Впиши нужную форму. (Write the correct form of the verb.)",
    "items": [
      {
        "id": "choosegoal",
        "t": "Every year I [[choose]] (choose) a new goal. Last year I [[chose]] (chose) to read more. This year I have already [[chosen]] (chosen) my goal for the New Year."
      },
      {
        "id": "makeplans",
        "t": "We [[make]] (make) plans every December. Last year we [[made]] (made) a plan to travel more. We have already [[made]] (made) our plans for next year."
      }
    ]
  }
];
