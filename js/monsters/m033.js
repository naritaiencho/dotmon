// No.033 ケロプチ — 小さなアマガエル。つぶら目（みず）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 33,
  id: "keropuchi",
  name: "ケロプチ",
  category: "アマガエルモンスター",
  desc: "あめが ふると うれしくて ケロケロ うたいだす。ほっぺを ぷくっと ふくらませて リズムを とる。",
  stage: 1,
  types: ["water"],
  stats: { hp: 48, atk: 42, def: 40, spd: 65 },
  catchRate: 230,
  evolvesTo: { id: "kerogama", level: 16 },
  moves: [
    { name: "ぴょんアタック", type: "normal", power: 35, acc: 100, effect: "none" },
    { name: "あわとばし",     type: "water",  power: 40, acc: 100, effect: "none" },
    { name: "ケロケロおんど", type: "normal", power: 0,  acc: 100, effect: "spd_up" },
    { name: "したでペチン",   type: "normal", power: 45, acc: 95,  effect: "none" }
  ],
  themeColor: "#3ec8a0",
  palette: {
    "o": "#0e3028",  // アウトライン（暗緑青）
    "g": "#3ec8a0",  // メインのみどり（テーマ色）
    "d": "#259878",  // 影
    "l": "#8ce8c8",  // ハイライト
    "c": "#f0f8d8",  // おなかのクリーム
    "w": "#ffffff",  // 白目
    "p": "#f8a8a8"   // ほっぺ
  },
  front: [
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "........ooo..........ooo........",
    ".......owwwo........owwwo.......",
    ".......owooo........ooowo.......",
    "........ooo..........ooo........",
    "......oooooooooooooooooooo......",
    ".....olggggggggggggggggggdo.....",
    ".....olgggggggoggogggggggdo.....",
    ".....olppggggggggggggggppdo.....",
    ".....ogggooooooooooooooggdo.....",
    ".....oggccccccccccccccggddo.....",
    ".....oggccccccccccccccggddo.....",
    ".....oggccccccccccccccggddo.....",
    ".....oggccccccccccccccggddo.....",
    "......ogccccccccccccccggdo......",
    "......ogccccccccccccccggdo......",
    "...ogggoooooooooooooooogggo.....",
    "..ooooo.................ooooo...",
    "................................"
  ],
  back: [
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "........ooo..........ooo........",
    ".......olggo........olggo.......",
    ".......olggo........olggo.......",
    "........ooo..........ooo........",
    "......oooooooooooooooooooo......",
    ".....olggggggggggggggggggdo.....",
    ".....olgggggggggggggggggddo.....",
    ".....olgggggggggggggggggddo.....",
    ".....ogggggggddddggggggdddo.....",
    ".....ogggggggddddggggggdddo.....",
    ".....oggggggggggggggggggddo.....",
    ".....oggggggddggggddggggddo.....",
    ".....oggggggddggggddggggddo.....",
    "......oggggggggggggggggddo......",
    "......oggggggggggggggggddo......",
    "...ogggoooooooooooooooogggo.....",
    "..ooooo.................ooooo...",
    "................................"
  ]
});
