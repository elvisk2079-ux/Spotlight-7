// TITLE: The Bear Necessities
// EYEBROW: Spotlight 7 · стр. 36 · 4a · упр. 3 · текст A · News Stories
// SUB: 25 слов из текста про медведя на кухне – woman, came home, hungry, porridge, quickly, call for help, eventually… Карточки с озвучкой и много заданий.
// BOARD: Твои слова
const META = { ls: "s7-p36-bear" };
const P = [
  { id: "woman", phrase: "woman", ru: "женщина" },
  { id: "comehome", phrase: "come home from work", ru: "прийти домой с работы", past: "came home from work" },
  { id: "oneday", phrase: "one day", ru: "однажды" },
  { id: "findherself", phrase: "find herself", ru: "оказаться (о ней)", past: "found herself" },
  { id: "middle", phrase: "in the middle of", ru: "посреди, в середине" },
  { id: "reallife", phrase: "real-life", ru: "настоящий, из реальной жизни" },
  { id: "rhyme", phrase: "nursery rhyme", ru: "детский стишок, сказка" },
  { id: "now", phrase: "now", ru: "теперь, сейчас" },
  { id: "called", phrase: "be called", ru: "называться, зваться", past: "was called" },
  { id: "after", phrase: "after", ru: "после" },
  { id: "hungry", phrase: "hungry", ru: "голодный" },
  { id: "bear", phrase: "bear", ru: "медведь" },
  { id: "twoyear", phrase: "two-year-old", ru: "двухлетний" },
  { id: "brown", phrase: "brown", ru: "бурый, коричневый" },
  { id: "eat", phrase: "eat", ru: "есть, кушать", past: "ate (was eating)" },
  { id: "porridge", phrase: "porridge", ru: "каша (овсянка)" },
  { id: "so", phrase: "so", ru: "поэтому, так что" },
  { id: "quickly", phrase: "quickly", ru: "быстро" },
  { id: "nextroom", phrase: "the next room", ru: "соседняя комната" },
  { id: "callhelp", phrase: "call for help", ru: "звать на помощь", past: "called for help" },
  { id: "eventually", phrase: "eventually", ru: "в конце концов" },
  { id: "meal", phrase: "meal", ru: "еда, обед (приём пищи)" },
  { id: "runoff", phrase: "run off", ru: "убежать", past: "ran off" },
  { id: "forest", phrase: "forest", ru: "лес" },
  { id: "sign", phrase: "no sign of", ru: "никаких следов, нигде не видно" }
];
const DRILLS = [
  { type: "match", title: "Найди пару", short: "Пары", instr: "Нажми на английское слово, потом на его перевод." },
  { type: "ru2en", title: "Выбери английское слово", short: "Рус → Англ", instr: "Прочитай по-русски и нажми на английское слово." },
  { type: "en2ru", title: "Выбери перевод", short: "Англ → Рус", instr: "Прочитай английское слово и нажми на перевод." },
  { type: "listen", title: "Послушай и выбери перевод", short: "Слушаем", instr: "Нажми 🔊, послушай слово и выбери перевод. Если не понял на слух — нажми «показать слово»." },
  { type: "letters", title: "Собери слово из букв", short: "Буквы", instr: "Нажимай на буквы по порядку, чтобы получилось английское слово.",
    ids: ["woman", "now", "after", "hungry", "bear", "brown", "eat", "porridge", "quickly", "eventually", "meal", "forest"] },
  { type: "order", title: "Собери фразу из текста", short: "Фразы", instr: "Нажимай на слова по порядку, чтобы получилась фраза из текста.",
    items: [
      { id: "comehome", q: "однажды пришла домой с работы", s: "came home from work one day" },
      { id: "middle", q: "посреди настоящей сказки", s: "in the middle of a real-life nursery rhyme" },
      { id: "hungry", q: "голодный медведь на кухне", s: "a hungry bear in her kitchen" },
      { id: "twoyear", q: "двухлетний бурый медведь", s: "the two-year-old brown bear" },
      { id: "eat", q: "медведь ел её кашу", s: "the bear was eating her porridge" },
      { id: "callhelp", q: "пошла в соседнюю комнату и позвала на помощь", s: "went into the next room and called for help" },
      { id: "runoff", q: "убежал в лес", s: "ran off into the forest" },
      { id: "sign", q: "никаких следов папы-медведя", s: "no sign of a daddy bear" }
    ] },
  { type: "gaps", title: "Вставь слово", short: "Предложения", instr: "Прочитай перевод и выбери слово для пропуска.",
    items: [
      { id: "woman", t: "Эта женщина — врач. — This {{*woman|bear|forest}} is a doctor." },
      { id: "comehome", t: "Папа приходит домой с работы в 6. — Dad comes {{*home|house|room}} from work at 6." },
      { id: "oneday", t: "Однажды я увидел лису. — {{*One day|Now|After}} I saw a fox." },
      { id: "findherself", t: "Она оказалась в лесу. — She {{*found|called|ate}} herself in a forest." },
      { id: "middle", t: "Посреди комнаты стоит стол. — There is a table in the {{*middle|next|sign}} of the room." },
      { id: "reallife", t: "Это история из реальной жизни. — It's a {{*real-life|hungry|brown}} story." },
      { id: "rhyme", t: "Я знаю этот детский стишок. — I know this nursery {{*rhyme|room|meal}}." },
      { id: "now", t: "Сейчас я дома. — I'm at home {{*now|after|so}}." },
      { id: "called", t: "Её называют Златовласка. — She is {{*called|eaten|found}} Goldilocks." },
      { id: "after", t: "После школы я играю. — {{*After|Now|So}} school I play." },
      { id: "hungry", t: "Я голодный! — I'm {{*hungry|brown|quickly}}!" },
      { id: "bear", t: "Медведь живёт в лесу. — A {{*bear|woman|meal}} lives in the forest." },
      { id: "twoyear", t: "У меня двухлетняя сестра. — I have got a {{*two-year-old|real-life|brown}} sister." },
      { id: "brown", t: "У меня коричневая сумка. — I have got a {{*brown|hungry|next}} bag." },
      { id: "eat", t: "Я ем яблоко. — I {{*eat|run|call}} an apple." },
      { id: "porridge", t: "На завтрак я ем кашу. — I eat {{*porridge|forest|rhyme}} for breakfast." },
      { id: "so", t: "Было холодно, поэтому я надел куртку. — It was cold, {{*so|after|now}} I put on a jacket." },
      { id: "quickly", t: "Он быстро бежит. — He runs {{*quickly|hungry|brown}}." },
      { id: "nextroom", t: "Мама в соседней комнате. — Mum is in the {{*next|middle|real}} room." },
      { id: "callhelp", t: "Он позвал на помощь. — He called {{*for|to|on}} help." },
      { id: "eventually", t: "В конце концов мы нашли кошку. — {{*Eventually|Quickly|Now}}, we found the cat." },
      { id: "meal", t: "Обед — мой любимый приём пищи. — Lunch is my favourite {{*meal|forest|sign}}." },
      { id: "runoff", t: "Собака убежала. — The dog ran {{*off|for|in}}." },
      { id: "forest", t: "Мы гуляем в лесу. — We walk in the {{*forest|porridge|meal}}." },
      { id: "sign", t: "Нигде не было видно кота. — There was no {{*sign|meal|room}} of the cat." }
    ] },
  { type: "tf", title: "Верно или неверно? (по тексту)", short: "Верно?", instr: "Прочитай фразу и перевод. Так написано в тексте?",
    items: [
      { id: "woman", t: "Paula Green is from Canada. (Паула Грин из Канады.)", ok: true },
      { id: "bear", t: "Paula found a hungry bear in her kitchen. (Паула нашла голодного медведя на кухне.)", ok: true },
      { id: "porridge", t: "The bear was eating soup. (Медведь ел суп.)", ok: false, fix: "The bear was eating Paula's porridge." },
      { id: "callhelp", t: "Paula went into the next room and called for help. (Паула пошла в соседнюю комнату и позвала на помощь.)", ok: true },
      { id: "runoff", t: "The bear ran off into the forest. (Медведь убежал в лес.)", ok: true },
      { id: "sign", t: "The daddy bear came too. (Папа-медведь тоже пришёл.)", ok: false, fix: "There was no sign of a daddy or mummy bear." }
    ] },
  { type: "gaps", title: "Вторая форма глагола", short: "Глаголы", instr: "Выбери, как глагол звучит в прошедшем времени.",
    items: [
      { id: "comehome", t: "come (приходить) → {{*came|comed|come}} (пришла)" },
      { id: "findherself", t: "find (находить) → {{*found|finded|find}} (нашла)" },
      { id: "eat", t: "eat (есть) → {{*ate|eated|eat}} (ел)" },
      { id: "callhelp", t: "call (звать) → {{*called|callt|call}} (позвала)" },
      { id: "runoff", t: "run (бежать) → {{*ran|runned|run}} (побежал)" },
      { id: "nextroom", t: "go (идти) → {{*went|goed|gone}} (пошла)" },
      { id: "meal", t: "finish (заканчивать) → {{*finished|finisht|finish}} (закончил)" }
    ] },
  { type: "write", title: "Напиши по-английски", short: "Пишем", instr: "Напиши английское слово. Если забыл — вернись к карточкам." }
];
