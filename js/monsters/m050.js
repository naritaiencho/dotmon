// No.050 ビリヒナ — 静電気でモコモコのヒナ鳥（でんき・stage1）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 50,
  id: "birihina",
  name: "ビリヒナ",
  category: "せいでんきモンスター",
  desc: "からだの わたげに せいでんきを ためる。なでようと すると パチッと はじけて おどろかされる。",
  stage: 1,
  types: ["electric"],
  stats: { hp: 42, atk: 48, def: 35, spd: 70 },
  catchRate: 220,
  evolvesTo: { id: "gorodori", level: 16 },
  moves: [
    { name: "ビリビリつつき", type: "electric", power: 40, acc: 100, effect: "none" },
    { name: "わたげタックル", type: "normal",   power: 35, acc: 100, effect: "none" },
    { name: "せいでんき",     type: "electric", power: 0,  acc: 100, effect: "paralyze" },
    { name: "ちょこずつき",   type: "normal",   power: 50, acc: 95,  effect: "none" }
  ],
  themeColor: "#f5d042",
  palette: {
    "o": "#3a2808",  // アウトライン（暗茶）
    "y": "#f5d042",  // メインの黄（テーマ色）
    "d": "#d8a018",  // 影の黄
    "l": "#fcf3a8",  // ハイライト
    "b": "#f08828",  // くちばし・あし
    "p": "#f4a9b0",  // ほっぺ
    "w": "#ffffff",  // 白目
    "e": "#9adfff"   // 静電気スパーク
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
    "....e......o..o..o......e.......",
    "...ee.....oyo.oyo.oyo....ee.....",
    "....e..ooyyyyyyyyyyyyoo..e......",
    ".......oyyyyyyyyyyyyyyo.........",
    "......oyyyyyyyyyyyyyyyyo........",
    "......olyyyyyyyyyyyyyydo........",
    "......olyowyyyyyyowyyydo........",
    "......olyowyyyyyyowyyydo........",
    "......oyyowyyyyyyowyyydo........",
    "......oypyyyobboyyyypydo........",
    "......oyyyyyobboyyyyyddo........",
    ".....ooyyyyyyyyyyyyyyyyoo.......",
    "....oyoyyyyyyyyyyyyyyyyodo......",
    "....oyoyyyyyyyyyyyyyyyyodo......",
    "....oyoyyyyyyyyyyyyyyyyodo......",
    ".....ooyyyyyyyyyyyyyyddoo.......",
    "......oyyyyyyyyyyyyyyddo........",
    "......oyyyyyyyyyyyyyyddo........",
    ".......oyyyyyyyyyyyyddo.........",
    "........oooooooooooooo..........",
    "..........obo...obo.............",
    ".........obbo...obbo............",
    ".........oooo...oooo............",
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
    "....e......o..o..o......e.......",
    "...ee.....oyo.oyo.oyo....ee.....",
    "....e..ooyyyyyyyyyyyyoo..e......",
    ".......oyyyyyyyyyyyyyyo.........",
    "......olyyyyyyyyyyyyyyyo........",
    "......olyyyyyyyyyyyyyydo........",
    "......olyyyyyyyyyyyyyydo........",
    "......oyyyyyyyyyyyyyyydo........",
    "......oyyyyyyyyyyyyyyddo........",
    "......oyyyyyyyyyyyyyyddo........",
    "......oyyyyyyyyyyyyyyddo........",
    ".....ooyyyyyyyyyyyyyyyyoo.......",
    "....oyoyyyyyyyooyyyyyyyodo......",
    "....oyoyyyyyyoddoyyyyyyodo......",
    "....oyoyyyyyyoddoyyyyyyodo......",
    ".....ooyyyyyyyooyyyyyddoo.......",
    "......oyyyyyyyyyyyyyyddo........",
    "......oyyyyyyyyyyyyyyddo........",
    ".......oyyyyyyyyyyyyddo.........",
    "........oooooooooooooo..........",
    "..........obo...obo.............",
    ".........obbo...obbo............",
    ".........oooo...oooo............",
    "................................"
  ]
});
