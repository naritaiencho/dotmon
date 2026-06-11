// No.090 ハヤテドリ — 疾風の鳥。鎌のような翼（ノーマル）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 90,
  id: "hayatedori",
  name: "ハヤテドリ",
  category: "しっぷうモンスター",
  desc: "かまの ような つばさで かぜを きりさいて とぶ。きゅうこうかは おとよりも はやいと いう。",
  stage: 2,
  types: ["normal"],
  stats: { hp: 60, atk: 70, def: 50, spd: 95 },
  catchRate: 120,
  evolvesTo: { id: "arashitaka", level: 34 },
  moves: [
    { name: "ツバサカッター", type: "normal", power: 60, acc: 95,  effect: "none" },
    { name: "ハヤテアタック", type: "normal", power: 70, acc: 90,  effect: "none" },
    { name: "かまいたち",     type: "normal", power: 50, acc: 100, effect: "none" },
    { name: "かそくひこう",   type: "normal", power: 0,  acc: 100, effect: "spd_up" }
  ],
  themeColor: "#c9803c",
  palette: {
    "o": "#2e1c10",  // アウトライン（暗茶）
    "b": "#c9803c",  // メインの茶（テーマ色）
    "d": "#96572a",  // 影の茶
    "l": "#ecb06a",  // ハイライト（翼の刃先）
    "c": "#f5e8c8",  // むねのクリーム
    "y": "#f0a32a",  // くちばし・あし
    "w": "#ffffff"   // 白目
  },
  front: [
    "................................",
    "................................",
    "................................",
    "................................",
    "....oo....................oo....",
    "....obo..................obo....",
    "....oblo................olbo....",
    ".....oblo....oooooo....olbo.....",
    "......oblo..obbbbbbo..olbo......",
    ".......obloobbbbbbbboolbo.......",
    "........oboobowbbowbboobo.......",
    ".........obobowbbowbobo.........",
    "..........obbboyyobbbo..........",
    ".........obbccoyyoccbbo.........",
    ".........obccccccccbbdo.........",
    ".........obccccccccbbdo.........",
    ".........obccccccccbbdo.........",
    ".........obccccccccbbdo.........",
    ".........obccccccccbbdo.........",
    ".........obbccccccbbbdo.........",
    "..........obbccccbbbdo..........",
    "..........obbbbbbbbbdo..........",
    "...........oobbbbbboo...........",
    ".............oyo.oyoobbo........",
    ".............oyo.oyo.obbo.......",
    ".............oyo.oyo..obbo......",
    ".............oyo.oyo...obo......",
    ".............oyo.oyo....oo......",
    "............oyyyoyyyo...........",
    "...........oyyoyooyoyyo.........",
    "................................",
    "................................"
  ],
  back: [
    "................................",
    "................................",
    "................................",
    "................................",
    "....oo....................oo....",
    "....obo..................obo....",
    "....oblo................olbo....",
    ".....oblo....oooooo....olbo.....",
    "......oblo..obbbbbbo..olbo......",
    ".......obloobbbbbbbboolbo.......",
    "........oboobbbbbbbbboobo.......",
    ".........obobbbbbbbbobo.........",
    "..........obbbbbbbbbbo..........",
    ".........obbbbbddbbbbbo.........",
    ".........obddbbbbbbddbo.........",
    ".........obddbbbbbbddbo.........",
    ".........obddbbbbbbddbo.........",
    ".........obddbbbbbbddbo.........",
    ".........obddbbbbbbddbo.........",
    ".........obbbddddbbbbdo.........",
    "..........obbddddbbbdo..........",
    "..........obbbbbbbbbdo..........",
    "...........oobbbbbboo...........",
    ".............oyo.oyoobbo........",
    ".............oyo.oyo.obbo.......",
    ".............oyo.oyo..obbo......",
    ".............oyo.oyo...obo......",
    ".............oyo.oyo....oo......",
    "............oyyyoyyyo...........",
    "...........oyyoyooyoyyo.........",
    "................................",
    "................................"
  ]
});
