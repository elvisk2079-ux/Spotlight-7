// TITLE: December Bucket List · часть 3
// EYEBROW: Extra · Чемоданчик учителя английского · Vocabulary
// SUB: Часть 3 из 4 — слова и фразы из текста «The Little Joys of December»: slow down, spend time, who, important, share, simple… Карточки и задания.
// BOARD: Твои слова
// HOME: index.html
const META = { ls: "s7-december-bucket-list-p3" };
const P = [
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
      }
    ]
  },
  {
    "type": "meaning",
    "title": "What is it?",
    "short": "Meaning",
    "instr": "Read the description and tap the word. (Прочитай описание и выбери слово.)",
    "ids": [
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
      "giveschance"
    ]
  },
  {
    "type": "gaps",
    "title": "Choose the word",
    "short": "Sentences",
    "instr": "Tap the word that fits the sentence. (Выбери слово, подходящее по смыслу.)",
    "items": [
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
        "id": "giveschance",
        "t": "December always [[gives]] (gives) us a chance to start again. Last December it [[gave]] (gave) me the push I needed. It has [[given]] (given) many people hope over the years."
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
