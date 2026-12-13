// TITLE: Complex Object: I saw him run
// EYEBROW: Spotlight 7 Grammar · Module 2
// SUB: «Я видел, как он бежит», «Мама разрешает мне…», «Учитель заставил нас…». После see, hear, watch, let, make — глагол без to. Листай вниз и делай по порядку.
// BOARD: Твои правила
// LEAD: Каждый правильный ответ — одна точка. Все точки зелёные — правило усвоено. Красная рамка — повтори это правило.
// HOME: index.html
// HUB: see / hear / watch + him + V (-ing), let / make + me + V
const META = { ls: "s7g-m2-complex-object", cards: false, boardLabel: "Правила", flow: true };
const P = [
  { id: "see", phrase: "I saw him run", ru: "видел, как он (сделал)" },
  { id: "hear", phrase: "I heard her sing", ru: "слышал, как она (сделала)" },
  { id: "ing", phrase: "I saw him running", ru: "видел, как он (делал — процесс)" },
  { id: "obj", phrase: "him, her, them, me, us", ru: "объектные местоимения" },
  { id: "let", phrase: "let me go", ru: "разрешать (без to)" },
  { id: "make", phrase: "make me laugh", ru: "заставлять (без to)" },
  { id: "noto", phrase: "saw him go (не to go)", ru: "после see / hear / let / make — без to" }
];
const DRILLS = [
  { type: "map", title: "Карта правил: Complex Object", short: "Карта", src: "maps/complex-object.jpg",
    instr: "Сначала внимательно посмотри на карту с правилом. Потом листай вниз и делай задания." },

  { type: "rule", title: "Запомни!", short: "Правило",
    instr: "Прочитай правило. Complex Object — это «глагол + кого + что делает».",
    blocks: [
      { h: "see / hear / watch / feel + кого + V", lines: [
        ["I *saw him cross* the road.", "Я видел, как он перешёл дорогу (всё действие)."],
        ["We *heard her sing*.", "Мы слышали, как она спела."],
        ["I *saw him crossing* the road.", "Я видел, как он переходил дорогу (процесс, часть действия)."] ] },
      { h: "let / make + кого + V", lines: [
        ["Mum *lets me watch* TV.", "Мама разрешает мне смотреть ТВ."],
        ["The film *made us laugh*.", "Фильм заставил нас смеяться (рассмешил)."] ] },
      { h: "Кого: местоимения", lines: [
        ["I → *me*, he → *him*, she → *her*, we → *us*, they → *them*", "после глагола — me, him, her, us, them"] ] },
      { h: "Ловушка!", warn: true, lines: [
        ["✗ I saw he run.  ✓ I saw *him* run.", "не he, а him"],
        ["✗ She made me to cry.  ✓ She made me *cry*.", "без to"],
        ["✗ Let me to go.  ✓ Let me *go*.", ""] ] }
    ] },

  { type: "mcq", title: "Он или его?", short: "Местоимения",
    instr: "Выбери правильное слово: после see, hear, let, make — me, him, her, us, them.",
    items: [
      { id: "obj", q: "I saw ___ run away. (он)", o: ["him", "he", "his"], why: "он → him" },
      { id: "obj", q: "We heard ___ sing. (она)", o: ["her", "she", "hers"], why: "она → her" },
      { id: "obj", q: "Mum let ___ go to the party. (мы)", o: ["us", "we", "our"], why: "мы → us" },
      { id: "obj", q: "The teacher made ___ rewrite the test. (они)", o: ["them", "they", "their"], why: "они → them" },
      { id: "obj", q: "Did you see ___ fall? (я)", o: ["me", "I", "my"], why: "я → me" },
      { id: "obj", q: "I watched ___ play football. (они)", o: ["them", "they", "their"], why: "они → them" }
    ] },

  { type: "gaps", title: "Без to!", short: "Без to", keepOrder: true,
    instr: "Выбери правильный вариант. Помни: после see, hear, let, make — глагол без to.",
    items: [
      { id: "let", t: "My parents let me {{*stay|to stay|staying}} up late on Fridays." },
      { id: "make", t: "Onions always make me {{*cry|to cry|cried}}." },
      { id: "see", t: "I saw the cat {{*jump|to jump|jumps}} onto the table." },
      { id: "hear", t: "Did you hear the baby {{*laugh|to laugh|laughs}}?" },
      { id: "noto", t: "Please let me {{*help|to help|helps}} you." },
      { id: "make", t: "The teacher made us {{*clean|to clean|cleaning}} the classroom." },
      { id: "let", t: "Dad doesn't let my sister {{*drive|to drive|drives}} his car." },
      { id: "noto", t: "We watched the sun {{*go|to go|went}} down." }
    ] },

  { type: "gaps", title: "Исчезновение", short: "История 1", keepOrder: true, layout: "text", pic: "🌫️👣", story: "Vanished",
    instr: "Как в рассказе «Vanished» из учебника (с. 20). Выбери правильную форму.",
    items: [
      { id: "see", t: "It was a foggy night. From my window I saw a man {{*walk|to walk|walks}} into the old garden." },
      { id: "ing", t: "I watched him {{*looking|to looking|looks}} around nervously." },
      { id: "hear", t: "Then I heard somebody {{*shout|to shout|shouted}} \"Stop!\"" },
      { id: "obj", t: "I saw {{*him|he|his}} turn round — and then he disappeared in the fog!" },
      { id: "let", t: "My mum didn't let me {{*go|to go|going}} outside to look." },
      { id: "make", t: "The mystery made me {{*think|to think|thought}} about it all night." }
    ] },

  { type: "sort", title: "Всё действие или процесс?", short: "V или -ing",
    instr: "Глагол без -ing — видел всё действие от начала до конца. С -ing — видел только процесс, кусочек.",
    buckets: ["Всё действие (V)", "Процесс (V-ing)"],
    items: [
      { id: "see", t: "I saw her open the door and go in.", b: 0, why: "Видел всё: открыла и вошла." },
      { id: "ing", t: "I saw her crossing the street.", b: 1, why: "Видел, как переходила (процесс)." },
      { id: "hear", t: "We heard him say \"Goodbye\".", b: 0, why: "Услышали всю фразу." },
      { id: "ing", t: "I heard the birds singing in the garden.", b: 1, why: "Птицы пели (процесс)." },
      { id: "see", t: "I watched him score a goal.", b: 0, why: "Забил гол — всё действие." },
      { id: "ing", t: "We saw the children playing in the snow.", b: 1, why: "Дети играли (процесс)." }
    ] },

  { type: "tf", title: "Найди ошибку", short: "Ошибки",
    instr: "Верно или неверно? Если неверно — посмотри правильный вариант.",
    items: [
      { id: "noto", t: "My mum let me to go to the cinema.", ok: false, fix: "My mum let me go to the cinema.", why: "let + V без to" },
      { id: "obj", t: "I saw she dance.", ok: false, fix: "I saw her dance.", why: "she → her" },
      { id: "make", t: "The film made me cry.", ok: true },
      { id: "hear", t: "We heard the dog bark.", ok: true },
      { id: "make", t: "He made us to wait.", ok: false, fix: "He made us wait.", why: "make + V без to" },
      { id: "see", t: "I saw them to leave.", ok: false, fix: "I saw them leave.", why: "see + V без to" },
      { id: "ing", t: "I saw him running in the park.", ok: true }
    ] },

  { type: "order", title: "Составь предложение", short: "Порядок слов",
    instr: "Прочитай по-русски. Нажимай на слова в правильном порядке.",
    items: [
      { id: "let", q: "Папа разрешил мне взять его велосипед.", s: "Dad let me take his bike." },
      { id: "make", q: "Эта шутка рассмешила нас.", s: "This joke made us laugh." },
      { id: "see", q: "Я видел, как она вошла в дом.", s: "I saw her go into the house." },
      { id: "hear", q: "Мы слышали, как он играет на гитаре.", s: "We heard him playing the guitar.", alt: ["We heard him play the guitar."] },
      { id: "obj", q: "Учитель заставил их переписать тест.", s: "The teacher made them rewrite the test." },
      { id: "noto", q: "Мама не разрешает мне играть допоздна.", s: "Mum doesn't let me play late." }
    ] },

  { type: "translate", title: "Скажи по-английски", short: "Перевод",
    instr: "Скажи вслух, потом напиши. Проверка смотрит на главную часть.",
    items: [
      { id: "let", ru: "Мама разрешает мне гулять до девяти.", en: "Mum lets me go out until nine.", key: "lets me", hint: "lets me + V" },
      { id: "make", ru: "Лук заставляет меня плакать.", en: "Onions make me cry.", key: "make me cry", hint: "make me cry" },
      { id: "see", ru: "Я видел, как он упал.", en: "I saw him fall.", key: "saw him fall", hint: "saw him fall" },
      { id: "hear", ru: "Ты слышал, как она поёт?", en: "Did you hear her sing?", key: "hear her sing", hint: "hear her sing" },
      { id: "obj", ru: "Разреши мне помочь тебе.", en: "Let me help you.", key: "let me help", hint: "Let me help…" },
      { id: "ing", ru: "Мы видели, как дети играли в парке.", en: "We saw the children playing in the park.", key: "saw the children playing|saw the kids playing|saw children playing", hint: "saw the children playing" }
    ] }
];
