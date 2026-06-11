// No.034 ケロガマ — がっしりしたガマガエル。ほっぺが膨らむ（みず）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 34,
  id: "kerogama",
  name: "ケロガマ",
  category: "ガマガエルモンスター",
  desc: "ほっぺを ぷくっと ふくらませて あめの においを かぎわける。せなかの いぼから ぬるぬるの みずを だす。",
  stage: 2,
  types: ["water"],
  stats: { hp: 78, atk: 60, def: 70, spd: 54 },
  catchRate: 120,
  evolvesTo: { id: "gamagooji", level: 34 },
  moves: [
    { name: "アワバズーカ",   type: "water",  power: 60, acc: 95,  effect: "none" },
    { name: "したべろムチ",   type: "normal", power: 45, acc: 100, effect: "none" },
    { name: "ぷくっとガード", type: "normal", power: 0,  acc: 100, effect: "def_up" },
    { name: "どろかぶせ",     type: "water",  power: 50, acc: 90,  effect: "spd_down" }
  ],
  themeColor: "#2fbe92",
  palette: {
    "o": "#0c2c24",  // アウトライン（暗緑青）
    "g": "#2fbe92",  // メインのみどり（テーマ色）
    "d": "#1f8f6c",  // 影
    "l": "#7fe0bd",  // ハイライト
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
    "......oooo.........oooo.........",
    ".....owwwwo.......owwwwo........",
    ".....owoowo.......owoowo........",
    ".....oggggo.......oggggo........",
    "....oogggggooooooogggggoo.......",
    "...olggggggggggggggggggggdddo...",
    "...olggggggggggoggoggggggdddo...",
    "...oppppggggggggggggggggppppo...",
    "...oppppooooooooooooooooppppo...",
    "...oppppggggggggggggggggppppo...",
    "...olggggggggggggggggggggdddo...",
    "...olggccccccccccccccccggdddo...",
    "...olggccccccccccccccccggdddo...",
    "...olggccccccccccccccccggdddo...",
    "...olggccccccccccccccccggdddo...",
    "...olggccccccccccccccccggdddo...",
    "...olggccccccccccccccccggdddo...",
    "...olggccccccccccccccccggdddo...",
    "...olggggggggggggggggggggdddo...",
    "...ogggggggggggggggggggggdddo...",
    "....ogggggggggggggggggggdddo....",
    "...ogggggoooooooooooooogggggo...",
    "..olgggggo............ogggggdo..",
    "..oooooooo............oooooooo..",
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
    "......oooo.........oooo.........",
    ".....olgggo.......olgggo........",
    ".....ogggdo.......ogggdo........",
    ".....ogggdo.......ogggdo........",
    "....oogggggooooooogggggoo.......",
    "...olggggggggggggggggggggdddo...",
    "...olggggggggggggggggggggdddo...",
    "...olggddgggggddgggggddggdddo...",
    "...olgggggddgggggddggggggdddo...",
    "...olggggggggggggggggggggdddo...",
    "...olggddgggggddgggggddggdddo...",
    "...olggggggggggggggggggggdddo...",
    "...olgggggddgggggddggggggdddo...",
    "...olggggggggggggggggggggdddo...",
    "...olggddgggggddgggggddggdddo...",
    "...olggggggggggggggggggggdddo...",
    "...olggggggggggggggggggggdddo...",
    "...olggggggggggggggggggggdddo...",
    "...olggggggggggggggggggggdddo...",
    "...ogggggggggggggggggggggdddo...",
    "....ogggggggggggggggggggdddo....",
    "...ogggggoooooooooooooogggggo...",
    "..olgggggo............ogggggdo..",
    "..oooooooo............oooooooo..",
    "................................"
  ]
});
