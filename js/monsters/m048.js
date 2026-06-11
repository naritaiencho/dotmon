// No.048 ナミペンタ — 波乗りペンギン。流線型でクール（みず）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 48,
  id: "namipenta",
  name: "ナミペンタ",
  category: "なみのりモンスター",
  desc: "なみの うえを すべるように はしる。おおなみの ひに あつまって なみのりの うでを きそいあう。",
  stage: 2,
  types: ["water"],
  stats: { hp: 60, atk: 70, def: 56, spd: 100 },
  catchRate: 100,
  evolvesTo: null,
  moves: [
    { name: "なみのりキック",   type: "water",  power: 60, acc: 95,  effect: "none" },
    { name: "ジェットダイブ",   type: "water",  power: 70, acc: 90,  effect: "none" },
    { name: "つるつるステップ", type: "normal", power: 0,  acc: 100, effect: "spd_up" },
    { name: "フィンカッター",   type: "normal", power: 55, acc: 100, effect: "none" }
  ],
  themeColor: "#2898c8",
  palette: {
    "o": "#0c2838",  // アウトライン（暗青）
    "b": "#2898c8",  // メインの青（テーマ色）
    "d": "#1a6a96",  // 影
    "l": "#7fd4ee",  // ハイライト
    "c": "#ecfaff",  // おなかの白
    "y": "#ffb83a",  // くちばし
    "a": "#9ae8ff",  // なみしぶき
    "w": "#ffffff"   // 白目・あわ
  },
  front: [
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    ".............oooooo.............",
    "...........oolbbbbboo...........",
    "..........olbbbbbbbbdo..........",
    "..........olbowbbwobdo..........",
    "..........olbowbbwobdo..........",
    "..........olbbyyyybbdo..........",
    "..........olbbbbbbbbdo..........",
    ".........olbbbbbbbbbbdo.........",
    "......obbolbccccccccddobbo......",
    "......obbolbccccccccddobbo......",
    "......obbolbccccccccddobbo......",
    "......obbolbccccccccddobbo......",
    "......oobolbccccccccddoboo......",
    ".........olbccccccccddo.........",
    ".........olbccccccccddo.........",
    ".........obbccccccccddo.........",
    ".........obbccccccccddo.........",
    ".........obbbccccccbddo.........",
    ".........obbbbbbbbbbddo.........",
    ".........oooooooooooooo.........",
    ".....awwaaaaaaaaaaaaaawwa.......",
    "....awaaaaaaaaaaaaaaaaaawa......",
    "...oaawaaaawaaaaawaaaawaaaaao...",
    "...oaaaaaaaaaaaaaaaaaaaaaaaao...",
    "....oooooooooooooooooooooooo....",
    "................................"
  ],
  back: [
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    ".............oooooo.............",
    "...........oolbbbbboo...........",
    "..........olbbbbbbbbdo..........",
    "..........olbbbbbbbbdo..........",
    "..........olbbbbbbbbdo..........",
    "..........olbbbbbbbbdo..........",
    "..........olbbbbbbbbdo..........",
    ".........olbbbbbbbbbbdo.........",
    "......obbolbbbbbbbbbddobbo......",
    "......obbolbbbbbbbbbddobbo......",
    "......obbolbbbbbbbbbddobbo......",
    "......obbolbbbbbbbbbddobbo......",
    "......oobolbbbbbbbbbddoboo......",
    ".........olbbbbbbbbbddo.........",
    ".........olbbbbbbbbbddo.........",
    ".........obbbbbbbbbbddo.........",
    ".........obbbbbbbbbbddo.........",
    ".........obbbbbbbbbbddo.........",
    ".........obbbbbbbbbbddo.........",
    ".........oooooooooooooo.........",
    ".....awwaaaaaaaaaaaaaawwa.......",
    "....awaaaaaaaaaaaaaaaaaawa......",
    "...oaawaaaawaaaaawaaaawaaaaao...",
    "...oaaaaaaaaaaaaaaaaaaaaaaaao...",
    "....oooooooooooooooooooooooo....",
    "................................"
  ]
});
