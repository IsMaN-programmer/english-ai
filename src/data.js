export const alphabet = [
  { letter: "Aa", transcription: "/eɪ/", example: "name", audioText: "A, name" },
  { letter: "Bb", transcription: "/biː/", example: "book", audioText: "B, book" },
  { letter: "Cc", transcription: "/siː/", example: "cat", audioText: "C, cat" },
  { letter: "Dd", transcription: "/diː/", example: "dog", audioText: "D, dog" },
  { letter: "Ee", transcription: "/iː/", example: "even", audioText: "E, even" },
  { letter: "Ff", transcription: "/ef/", example: "fish", audioText: "F, fish" },
];
 
export const sounds = {
  vowels: [
    { symbol: "/iː/", word: "see", rule: "долгий передний гласный", audioText: "see" },
    { symbol: "/ɪ/", word: "sit", rule: "краткий передний гласный", audioText: "sit" },
    { symbol: "/æ/", word: "cat", rule: "широкий звук A", audioText: "cat" },
    { symbol: "/ɔː/", word: "door", rule: "долгий округленный звук", audioText: "door" },
  ],
  consonants: [
    { symbol: "/θ/", word: "think", rule: "язык между зубами, без голоса", audioText: "think" },
    { symbol: "/ð/", word: "this", rule: "язык между зубами, с голосом", audioText: "this" },
    { symbol: "/ʃ/", word: "ship", rule: "мягкий шипящий звук", audioText: "ship" },
    { symbol: "/ŋ/", word: "sing", rule: "носовой заднеязычный звук", audioText: "sing" },
  ],
};
 
export const letterRules = {
  vowels: [
    {
      letter: "Aa",
      rows: [
        { rule: "Открытый слог", transcription: "/eɪ/", words: ["name", "cake", "late"] },
        { rule: "Закрытый слог", transcription: "/æ/", words: ["cat", "map", "plan"] },
        { rule: "Перед r", transcription: "/ɑː/", words: ["car", "park", "start"] },
      ],
    },
    {
      letter: "Ee",
      rows: [
        { rule: "Открытый слог", transcription: "/iː/", words: ["he", "me", "even"] },
        { rule: "Закрытый слог", transcription: "/e/", words: ["pen", "red", "desk"] },
      ],
    },
  ],
  consonants: [
    {
      letter: "Cc",
      rows: [
        { rule: "Перед e, i, y", transcription: "/s/", words: ["city", "cent", "cycle"] },
        { rule: "Перед a, o, u", transcription: "/k/", words: ["cat", "coat", "cup"] },
      ],
    },
    {
      letter: "Gg",
      rows: [
        { rule: "Перед e, i, y", transcription: "/dʒ/", words: ["giant", "gem", "gym"] },
        { rule: "Перед a, o, u", transcription: "/g/", words: ["game", "go", "gum"] },
      ],
    },
  ],
};
 
export const practiceTests = [
  {
    type: "Звук → транскрипция",
    prompt: "Прослушайте звук: think",
    audioText: "think",
    question: "Какая транскрипция у первого звука?",
    answers: ["/s/", "/t/", "/θ/", "/ð/"],
    correct: "/θ/",
  },
  {
    type: "Транскрипция → аудио",
    prompt: "Найдите звук /ʃ/",
    audioText: "ship",
    question: "Какой вариант соответствует /ʃ/?",
    answers: ["ship", "sing", "thin", "this"],
    correct: "ship",
  },
  {
    type: "Слово → транскрипция",
    prompt: "Слово: table",
    audioText: "table",
    question: "Выберите верную транскрипцию",
    answers: ["/ˈteɪbl/", "/ˈtæbl/", "/ˈtɑːbl/", "/ˈtʃeɪbl/"],
    correct: "/ˈteɪbl/",
  },
  {
    type: "Транскрипция → слово",
    prompt: "Транскрипция: /raʊnd ˈteɪbl/",
    audioText: "round table",
    question: "Выберите правильное словосочетание",
    answers: ["wooden house", "round table", "red apple", "wide road"],
    correct: "round table",
  },
];
 
export const aiItems = {
  Звуки: ["think", "ship", "sing"],
  Буквы: ["A", "C", "G"],
  Слова: ["table", "cat", "door"],
  Словосочетания: ["wooden house", "round table", "bright light"],
  Предложения: ["This is a round table.", "The cat is on the chair.", "She thinks clearly."],
};
