// No.047 ペンペコ — よちよちペンギンのヒナ（みず）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 47,
  id: "penpeko",
  name: "ペンペコ",
  category: "よちよちモンスター",
  desc: "こおりの うえを はらで すべって いどうする。ころんでも へいきで すぐに おきあがって わらう。",
  stage: 1,
  types: ["water"],
  stats: { hp: 52, atk: 44, def: 50, spd: 50 },
  catchRate: 210,
  evolvesTo: { id: "namipenta", level: 16 },
  moves: [
    { name: "つめたいしぶき",   type: "water",  power: 45, acc: 100, effect: "none" },
    { name: "よちよちアタック", type: "normal", power: 35, acc: 100, effect: "none" },
    { name: "ペコペコおじぎ",   type: "normal", power: 0,  acc: 100, effect: "atk_down" },
    { name: "はらすべり",       type: "normal", power: 50, acc: 95,  effect: "none" }
  ],
  themeColor: "#38a0c8",
  palette: {
    "o": "#0f2e40",  // アウトライン（暗青）
    "b": "#38a0c8",  // メインの青（テーマ色）
    "d": "#237096",  // 影
    "l": "#7fd0e8",  // ハイライト
    "c": "#f2fbff",  // かおとおなかの白
    "y": "#ffc04a",  // くちばし・あし
    "p": "#f4a9b0",  // ほっぺ
    "w": "#ffffff"   // 白目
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
    "............oooooooo............",
    "..........oolbbbbbbboo..........",
    ".........olbbbbbbbbbbdo.........",
    "........olbccccccccccbdo........",
    ".......olbccccccccccccbddo......",
    ".......olbcowcccccowccbdo.......",
    ".......olbcowcccccowccbdo.......",
    ".......olbpcccyyyccccpbdo.......",
    ".....obobbbccccccccccbddobo.....",
    ".....obobbbccccccccccbddobo.....",
    ".....obobbbccccccccccbddobo.....",
    ".....ooobbbccccccccccbddooo.....",
    ".......obbbccccccccccbddo.......",
    ".......obbbccccccccccbddo.......",
    "........obbccccccccbbddo........",
    ".........oooooooooooooo.........",
    "..........oyyo...oyyo...........",
    "..........oooo...oooo...........",
    "................................",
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
    "............oooooooo............",
    "..........oolbbbbbbboo..........",
    ".........olbbbbbbbbbbdo.........",
    "........olbbbbbbbbbbbbdo........",
    ".......olbbbbbbbbbbbbbbddo......",
    ".......olbbbbbbbbbbbbbddo.......",
    ".......olbbbbbbbbbbbbbddo.......",
    ".......olbbbbbbbbbbbbbddo.......",
    ".....obobbbbbbbbbbbbbbddobo.....",
    ".....obobbbbbbbbbbbbbbddobo.....",
    ".....obobbbbbbbbbbbbbbddobo.....",
    ".....ooobbbbbbbbbbbbbbddooo.....",
    ".......obbbbbbbbbbbbbbddo.......",
    ".......obbbbbbbbbbbbbbddo.......",
    "........obbbbbbbbbbbbddo........",
    ".........oooooooooooooo.........",
    "..........oyyo...oyyo...........",
    "..........oooo...oooo...........",
    "................................",
    "................................"
  ]
});
