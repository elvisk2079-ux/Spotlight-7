// TITLE: Conditionals: Type 0 и Type 1, if / unless
// EYEBROW: Spotlight 7 Grammar · Module 5
// SUB: «Если нагреть воду, она закипит» и «Если пойдёт дождь, мы останемся дома». Сначала две карты, потом много тренировки — листай вниз.
// BOARD: Твои правила
// LEAD: Каждый правильный ответ — одна точка. Все точки зелёные — правило усвоено. Красная рамка — повтори это правило.
// HOME: index.html
// HUB: If you heat water, it boils. If it rains, we will stay at home. unless
const META = { ls: "s7g-m5-cond", cards: false, boardLabel: "Правила", flow: true };
const P = [
  { id: "z", phrase: "If you heat water, it boils.", ru: "Type 0: факт, всегда так" },
  { id: "one", phrase: "If it rains, we will stay home.", ru: "Type 1: реально в будущем" },
  { id: "nowill", phrase: "If it rains (не will rain)", ru: "после if — без will" },
  { id: "unless", phrase: "unless = if … not", ru: "если не" },
  { id: "comma", phrase: "If …, …  /  … if …", ru: "запятая, когда if в начале" },
  { id: "when", phrase: "when you mix…", ru: "when = if в фактах" }
];
const DRILLS = [
  { type: "map", title: "Карты правил: Conditional Type 0 и Type 1", short: "Карта",
    srcs: ["maps/conditional-0.jpg", "maps/conditional-1.jpg"],
    instr: "Посмотри обе карты. Type 0 — факты: If + Present Simple, Present Simple. Type 1 — будущее: If + Present Simple, will + V." },

  { type: "sort", part: "Часть 1. Type 0 или Type 1?", partSub: "Факт или будущее",
    title: "Факт или будущее?", short: "Сортировка",
    instr: "Это факт, который верен всегда (Type 0), или то, что может случиться в будущем (Type 1)?",
    buckets: ["Type 0 — всегда так", "Type 1 — в будущем"],
    items: [
      { id: "z", t: "If you heat ice, it melts.", b: 0, why: "Закон природы." },
      { id: "one", t: "If it rains tomorrow, we will stay at home.", b: 1, why: "Завтра — будущее, will." },
      { id: "when", t: "When you mix blue and yellow, you get green.", b: 0, why: "Факт." },
      { id: "one", t: "If you study hard, you will pass the test.", b: 1, why: "will — результат в будущем." },
      { id: "z", t: "If people eat too much sugar, they gain weight.", b: 0, why: "Общая истина." },
      { id: "one", t: "If I see Tom, I will tell him.", b: 1, why: "Может случиться." },
      { id: "z", t: "Plants die if they don't get water.", b: 0, why: "Всегда так." },
      { id: "unless", t: "We will be late unless we hurry.", b: 1, why: "will — будущее." }
    ] },

  { type: "gaps", title: "Законы природы", short: "Type 0", keepOrder: true,
    instr: "Type 0: обе части в Present Simple. Выбери правильную форму.",
    items: [
      { id: "z", t: "If you heat water to 100°C, it {{*boils|will boil|boiled}}." },
      { id: "when", t: "When it {{*rains|will rain|rain}}, the grass gets wet." },
      { id: "z", t: "If you {{*mix|will mix|mixes}} red and white, you get pink." },
      { id: "z", t: "Ice {{*melts|will melt|melt}} if you leave it in the sun." },
      { id: "when", t: "When I drink coffee at night, I {{*can't|won't can|couldn't}} sleep." },
      { id: "z", t: "If you {{*don't water|won't water|doesn't water}} plants, they die." }
    ] },

  { type: "gaps", part: "Часть 2. Conditional Type 1", partSub: "If + Present Simple, will + V",
    title: "Если…, то…", short: "Type 1", keepOrder: true,
    instr: "После if — Present Simple (без will!). В главной части — will + V.",
    items: [
      { id: "nowill", t: "If it {{*rains|will rain|rained}}, we will stay at home." },
      { id: "one", t: "If you study hard, you {{*will pass|pass|passed}} the test." },
      { id: "nowill", t: "If she {{*is|will be|be}} late, we will start without her." },
      { id: "one", t: "If we hurry, we {{*will catch|catch|caught}} the bus." },
      { id: "nowill", t: "I will tell him if I {{*see|will see|saw}} Tom." },
      { id: "one", t: "If you don't wear a coat, you {{*will catch|catch|caught}} a cold." },
      { id: "nowill", t: "If Mum {{*finds|will find|find}} out, she will be angry!" },
      { id: "one", t: "If it is sunny tomorrow, we {{*will go|go|went}} to the beach." }
    ] },

  { type: "gaps", title: "Цепочка «если»", short: "История", keepOrder: true, layout: "text", pic: "🐱🥛", story: "If I Get a Kitten…",
    instr: "Раскрой скобки. Помни: после if — Present Simple, в другой части — will. Можно писать коротко: 'll, won't.",
    items: [
      { id: "nowill", t: "If Mum [[says]] (say) yes, I [[will get/'ll get]] (get) a kitten." },
      { id: "one", t: "If I get a kitten, I [[will call/'ll call]] (call) it Pirate." },
      { id: "nowill", t: "If Pirate [[is]] (be) hungry, he [[will drink/'ll drink]] (drink) all our milk." },
      { id: "one", t: "If he drinks all the milk, Dad [[won't have/will not have]] (not / have) milk for his coffee." },
      { id: "nowill", t: "If Dad [[doesn't have/does not have]] (not / have) his coffee, he [[will be/'ll be]] (be) grumpy all day!" },
      { id: "one", t: "So maybe I [[will get/'ll get]] (get) a goldfish instead." }
    ] },

  { type: "gaps", part: "Часть 3. if или unless?", partSub: "unless = если не",
    title: "if или unless?", short: "unless", keepOrder: true,
    instr: "unless = if … not (если не). После unless глагол в утвердительной форме.",
    items: [
      { id: "unless", t: "She won't finish her article in time {{*unless|if}} she works hard." },
      { id: "unless", t: "You will miss the bus {{*unless|if}} you run." },
      { id: "unless", t: "{{*If|Unless}} you are hungry, I'll make you a sandwich." },
      { id: "unless", t: "I won't go {{*unless|if}} you come with me." },
      { id: "unless", t: "{{*Unless|If}} it stops raining, we won't go out." },
      { id: "unless", t: "{{*If|Unless}} you press this button, the TV turns on." }
    ] },

  { type: "tf", title: "Найди ошибку", short: "Ошибки",
    instr: "Верно или неверно? Если неверно — посмотри правильный вариант.",
    items: [
      { id: "nowill", t: "If it will rain, we will stay at home.", ok: false, fix: "If it rains, we will stay at home.", why: "после if — без will" },
      { id: "z", t: "If you heat water, it boils.", ok: true },
      { id: "one", t: "If you hurry, you catch the train tomorrow.", ok: false, fix: "If you hurry, you will catch the train tomorrow.", why: "будущее → will" },
      { id: "unless", t: "Unless you study, you won't pass.", ok: true },
      { id: "unless", t: "Unless you don't hurry, you will be late.", ok: false, fix: "Unless you hurry, you will be late.", why: "unless уже значит «если не»" },
      { id: "comma", t: "We will stay at home if it rains.", ok: true },
      { id: "comma", t: "If I see him I will tell him.", ok: false, fix: "If I see him, I will tell him.", why: "if в начале → запятая" }
    ] },

  { type: "order", title: "Составь предложение", short: "Порядок слов",
    instr: "Прочитай по-русски. Нажимай на слова в правильном порядке.",
    items: [
      { id: "z", q: "Если нагреть лёд, он тает.", s: "If you heat ice, it melts." },
      { id: "one", q: "Если пойдёт дождь, мы останемся дома.", s: "If it rains, we will stay at home." },
      { id: "comma", q: "Я позвоню тебе, если увижу Тома.", s: "I will call you if I see Tom." },
      { id: "unless", q: "Мы опоздаем, если не поторопимся.", s: "We will be late unless we hurry." },
      { id: "when", q: "Когда я пью кофе вечером, я не могу спать.", s: "When I drink coffee in the evening, I can't sleep." }
    ] },

  { type: "translate", title: "Скажи по-английски", short: "Перевод",
    instr: "Скажи вслух, потом напиши. Проверка смотрит на формы глаголов.",
    items: [
      { id: "z", ru: "Если смешать синий и жёлтый, получится зелёный.", en: "If you mix blue and yellow, you get green.", key: "if you mix.*you get", hint: "If you mix…, you get…" },
      { id: "one", ru: "Если ты будешь усердно учиться, ты сдашь тест.", en: "If you study hard, you will pass the test.", key: "if you study.*will pass|if you study.*'ll pass", hint: "If you study…, you will pass…" },
      { id: "nowill", ru: "Если завтра будет солнечно, мы пойдём на пляж.", en: "If it is sunny tomorrow, we will go to the beach.", key: "if it('s| is) sunny.*will go|if it('s| is) sunny.*'ll go", hint: "If it is sunny…, we will go…" },
      { id: "unless", ru: "Я не пойду, если ты не пойдёшь со мной.", en: "I won't go unless you come with me.", key: "unless you (come|go)", hint: "unless you come" },
      { id: "comma", ru: "Если я увижу Тома, я ему скажу.", en: "If I see Tom, I will tell him.", key: "if i see tom, i( will|'ll) tell", hint: "If I see Tom, I'll tell him." }
    ] }
];
