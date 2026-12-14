// TITLE: December Bucket List · все слова
// EYEBROW: Extra · Чемоданчик учителя английского · Vocabulary · повторение
// SUB: Все 44 слова и фразы из текста «The Little Joys of December» вместе — повторение после всех четырёх частей.
// BOARD: Все слова
// HOME: index.html
const META = { ls: "s7-december-bucket-list-all" };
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
  },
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
  },
  {
    "id": "slowdown",
    "phrase": "slow down",
    "ru": "сбавлять темп, замедляться",
    "en": "to start doing things less quickly or less often",
    "past": "slowed down",
    "forms": "slow down – slowed down – slowed down"
  },
  {
    "id": "spend",
    "phrase": "spend time",
    "ru": "проводить (время)",
    "en": "to use time doing something or being somewhere",
    "past": "spent time"
  },
  {
    "id": "who",
    "phrase": "who",
    "ru": "который, кто (о людях)",
    "en": "used to show which person or people you mean"
  },
  {
    "id": "important",
    "phrase": "important",
    "ru": "важный",
    "en": "having great value, meaning or effect"
  },
  {
    "id": "share",
    "phrase": "share",
    "ru": "разделять, делиться",
    "en": "to have or use something together with other people",
    "past": "shared",
    "forms": "share – shared – shared"
  },
  {
    "id": "simple",
    "phrase": "simple",
    "ru": "простой",
    "en": "easy to understand or do; not complicated"
  },
  {
    "id": "lookback",
    "phrase": "look back on",
    "ru": "оглядываться назад (на что-то)",
    "en": "to think about something that happened in the past",
    "past": "looked back on"
  },
  {
    "id": "challenges",
    "phrase": "challenges",
    "ru": "трудности, испытания",
    "en": "difficult situations that test your ability"
  },
  {
    "id": "learn",
    "phrase": "learn",
    "ru": "узнавать, учиться",
    "en": "to get knowledge or a skill by studying or experience",
    "past": "learnt",
    "forms": "learn – learnt – learnt"
  },
  {
    "id": "atsametime",
    "phrase": "at the same time",
    "ru": "в то же время",
    "en": "used to say two things happen together, or to show a contrast"
  },
  {
    "id": "giveschance",
    "phrase": "give (sb) a chance",
    "ru": "давать возможность, шанс",
    "en": "to let someone have the opportunity to do something",
    "past": "gave a chance"
  },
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
      },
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
      },
      {
        "id": "slowdown",
        "q": "сбавлять темп, замедляться",
        "o": [
          "slow down",
          "turn into",
          "look back on",
          "give a chance"
        ]
      },
      {
        "id": "spend",
        "q": "проводить (время)",
        "o": [
          "spend time",
          "make plans",
          "share",
          "choose a goal"
        ]
      },
      {
        "id": "who",
        "q": "который, кто (о людях)",
        "o": [
          "who",
          "at the same time",
          "the mix of",
          "not only about"
        ]
      },
      {
        "id": "important",
        "q": "важный",
        "o": [
          "important",
          "ordinary",
          "simple",
          "magical"
        ]
      },
      {
        "id": "share",
        "q": "разделять, делиться",
        "o": [
          "share",
          "spend time",
          "remember",
          "decide"
        ]
      },
      {
        "id": "simple",
        "q": "простой",
        "o": [
          "simple",
          "important",
          "ordinary",
          "quiet"
        ]
      },
      {
        "id": "lookback",
        "q": "оглядываться назад (на что-то)",
        "o": [
          "look back on",
          "turn into",
          "slow down",
          "give a chance"
        ]
      },
      {
        "id": "challenges",
        "q": "трудности, испытания",
        "o": [
          "challenges",
          "habit",
          "celebration",
          "kindness"
        ]
      },
      {
        "id": "learn",
        "q": "узнавать, учиться",
        "o": [
          "learn",
          "remember",
          "decide",
          "share"
        ]
      },
      {
        "id": "atsametime",
        "q": "в то же время",
        "o": [
          "at the same time",
          "for many people",
          "the mix of",
          "make plans"
        ]
      },
      {
        "id": "giveschance",
        "q": "давать возможность, шанс",
        "o": [
          "give a chance",
          "make plans",
          "choose a goal",
          "spend time"
        ]
      },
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
      "pinecone",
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
      "remember",
      "slowdown",
      "spend",
      "who",
      "important",
      "share",
      "simple",
      "lookback",
      "challenges",
      "learn",
      "atsametime",
      "giveschance",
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
      },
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
      },
      {
        "id": "slowdown",
        "t": "In December, people often {{*slow down|turn into|look back on}} and relax more."
      },
      {
        "id": "spend",
        "t": "We {{*spend more time at home|share more time at home|decide more time at home}} in winter."
      },
      {
        "id": "who",
        "t": "The people {{*who|which|whose}} are important to us deserve our time."
      },
      {
        "id": "important",
        "t": "Family is {{*important|ordinary|quiet}} to most people at this time of year."
      },
      {
        "id": "share",
        "t": "We {{*share|spend|remember}} a meal together every evening."
      },
      {
        "id": "simple",
        "t": "They enjoy {{*simple|important|magical}} traditions like baking together."
      },
      {
        "id": "lookback",
        "t": "At the end of the year, we {{*look back on|turn into|slow down}} what we did."
      },
      {
        "id": "challenges",
        "t": "This year brought some {{*challenges|habits|celebrations}}, but also good moments."
      },
      {
        "id": "learn",
        "t": "We {{*learn|remember|decide}} something new every year."
      },
      {
        "id": "atsametime",
        "t": "December is busy, but {{*at the same time|for many people|the mix of}} it is relaxing."
      },
      {
        "id": "giveschance",
        "t": "The New Year {{*gives us a chance|makes us a chance|shares us a chance}} to start again."
      },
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
      },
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
      },
      {
        "id": "slowdown",
        "t": "In December, people often slow [[down]] and relax more (замедляются)."
      },
      {
        "id": "spend",
        "t": "We [[spend]] more time at home in winter (проводим)."
      },
      {
        "id": "who",
        "t": "The people [[who]] are important to us deserve our time (которые)."
      },
      {
        "id": "important",
        "t": "Family is [[important]] (важна) to most people at this time of year."
      },
      {
        "id": "share",
        "t": "We [[share]] a meal together every evening (разделяем)."
      },
      {
        "id": "simple",
        "t": "They enjoy [[simple]] (простые) traditions like baking together."
      },
      {
        "id": "lookback",
        "t": "At the end of the year, we look [[back]] on what we did (оглядываемся)."
      },
      {
        "id": "challenges",
        "t": "This year brought some [[challenges]] (трудности), but also good moments."
      },
      {
        "id": "learn",
        "t": "We [[learn]] something new every year (узнаём)."
      },
      {
        "id": "atsametime",
        "t": "December is busy, but at the same [[time]] it is relaxing (в то же время)."
      },
      {
        "id": "giveschance",
        "t": "The New Year [[gives]] us a chance to start again (даёт)."
      },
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
      },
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
      },
      {
        "id": "slowdown",
        "t": "\"Slow down\" means to start doing things faster.",
        "ok": false,
        "fix": "\"Slow down\" means to start doing things less quickly."
      },
      {
        "id": "spend",
        "t": "\"Spend time\" means to use your time doing something.",
        "ok": true
      },
      {
        "id": "who",
        "t": "\"Who\" is used to show which thing you mean, like an object.",
        "ok": false,
        "fix": "\"Who\" is used to show which person or people you mean."
      },
      {
        "id": "important",
        "t": "\"Important\" describes something with great value or effect.",
        "ok": true
      },
      {
        "id": "share",
        "t": "\"Share\" means to keep something only for yourself.",
        "ok": false,
        "fix": "\"Share\" means to use or have something together with others."
      },
      {
        "id": "simple",
        "t": "\"Simple\" means complicated and hard to understand.",
        "ok": false,
        "fix": "\"Simple\" means easy to understand or do."
      },
      {
        "id": "lookback",
        "t": "\"Look back on\" means to think about something from the past.",
        "ok": true
      },
      {
        "id": "challenges",
        "t": "\"Challenges\" are easy situations with no difficulty.",
        "ok": false,
        "fix": "\"Challenges\" are difficult situations that test your ability."
      },
      {
        "id": "learn",
        "t": "\"Learn\" means to get knowledge or a skill.",
        "ok": true
      },
      {
        "id": "atsametime",
        "t": "\"At the same time\" means two things happen one after another, never together.",
        "ok": false,
        "fix": "\"At the same time\" means two things happen together."
      },
      {
        "id": "giveschance",
        "t": "\"Give a chance\" means to let someone have an opportunity.",
        "ok": true
      },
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
      },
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
      },
      {
        "id": "slowdown",
        "q": "Зимой люди часто сбавляют темп.",
        "s": "In winter people often slow down."
      },
      {
        "id": "spend",
        "q": "Мы проводим больше времени дома зимой.",
        "s": "We spend more time at home in winter."
      },
      {
        "id": "who",
        "q": "Люди, которые важны для нас, заслуживают нашего времени.",
        "s": "The people who are important to us deserve our time."
      },
      {
        "id": "important",
        "q": "Семья важна для большинства людей в это время года.",
        "s": "Family is important to most people at this time of year."
      },
      {
        "id": "share",
        "q": "Мы делимся едой каждый вечер.",
        "s": "We share a meal together every evening."
      },
      {
        "id": "simple",
        "q": "Им нравятся простые традиции.",
        "s": "They enjoy simple traditions."
      },
      {
        "id": "lookback",
        "q": "В конце года мы оглядываемся назад на то, что сделали.",
        "s": "At the end of the year, we look back on what we did."
      },
      {
        "id": "challenges",
        "q": "Этот год принёс трудности, но и хорошие моменты.",
        "s": "This year brought some challenges, but also good moments."
      },
      {
        "id": "learn",
        "q": "Мы узнаём что-то новое каждый год.",
        "s": "We learn something new every year."
      },
      {
        "id": "atsametime",
        "q": "Декабрь занят, но в то же время он расслабляет.",
        "s": "December is busy, but at the same time it is relaxing."
      },
      {
        "id": "giveschance",
        "q": "Новый год даёт нам шанс начать заново.",
        "s": "The New Year gives us a chance to start again."
      },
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
      },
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
      },
      {
        "id": "slowdown",
        "ru": "В праздники хорошо сбавить темп.",
        "en": "During the holidays it's good to slow down.",
        "key": "slow down"
      },
      {
        "id": "spend",
        "ru": "Мы проводим вечера у камина.",
        "en": "We spend our evenings by the fire.",
        "key": "spend"
      },
      {
        "id": "who",
        "ru": "Люди, которые рядом с нами, важнее всего.",
        "en": "The people who are close to us matter most.",
        "key": "who"
      },
      {
        "id": "important",
        "ru": "Эта традиция очень важна для нашей семьи.",
        "en": "This tradition is very important for our family.",
        "key": "important"
      },
      {
        "id": "share",
        "ru": "Мы делимся новостями каждый вечер.",
        "en": "We share news with each other every evening.",
        "key": "share"
      },
      {
        "id": "simple",
        "ru": "Мне нравятся простые радости зимы.",
        "en": "I like the simple pleasures of winter.",
        "key": "simple"
      },
      {
        "id": "lookback",
        "ru": "В декабре мы оглядываемся на прошедший год.",
        "en": "In December we look back on the year.",
        "key": "look back"
      },
      {
        "id": "challenges",
        "ru": "Этот год принёс много испытаний.",
        "en": "This year brought a lot of challenges.",
        "key": "challenges"
      },
      {
        "id": "learn",
        "ru": "Каждую зиму мы узнаём что-то новое.",
        "en": "Every winter we learn something new.",
        "key": "learn"
      },
      {
        "id": "atsametime",
        "ru": "Декабрь холодный, но в то же время уютный.",
        "en": "December is cold, but at the same time cosy.",
        "key": "at the same time"
      },
      {
        "id": "giveschance",
        "ru": "Новый год даёт нам шанс измениться.",
        "en": "The New Year gives us a chance to change.",
        "key": "gives? (us )?a chance"
      },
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
        "id": "giveschance",
        "t": "December always [[gives]] (gives) us a chance to start again. Last December it [[gave]] (gave) me the push I needed. It has [[given]] (given) many people hope over the years."
      },
      {
        "id": "makeplans",
        "t": "We [[make]] (make) plans every December. Last year we [[made]] (made) a plan to travel more. We have already [[made]] (made) our plans for next year."
      },
      {
        "id": "spend",
        "t": "We [[spend]] (spend) more time at home in winter. Last December we [[spent]] (spent) every evening by the fire. We have [[spent]] (spent) many cosy evenings together."
      },
      {
        "id": "learn",
        "t": "Every December I [[learn]] (learn) something new. Last year I [[learnt]] (learnt) to bake gingerbread. I have [[learnt]] (learnt) a lot about myself this year."
      }
    ]
  }
];
