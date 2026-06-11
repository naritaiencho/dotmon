// No.091 アラシタカ — 嵐を起こす大鷹。翼を広げると画面いっぱい（ノーマル）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 91,
  id: "arashitaka",
  name: "アラシタカ",
  category: "あらしモンスター",
  desc: "つばさを ひとふり すると あらしが まきおこる。やまの いただきで そらを にらみ つづける。",
  stage: 3,
  types: ["normal"],
  stats: { hp: 70, atk: 88, def: 60, spd: 112 },
  catchRate: 45,
  evolvesTo: null,
  moves: [
    { name: "タカのつめ",   type: "normal", power: 75, acc: 95,  effect: "none" },
    { name: "しっぷうづき", type: "normal", power: 60, acc: 100, effect: "none" },
    { name: "おおあらし",   type: "normal", power: 85, acc: 80,  effect: "spd_down" },
    { name: "あらしおこし", type: "normal", power: 0,  acc: 100, effect: "spd_up" }
  ],
  themeColor: "#c9803c",
  palette: {
    "o": "#2e1c10",  // アウトライン（暗茶）
    "b": "#c9803c",  // メインの茶（テーマ色・ファミリー共通）
    "d": "#96572a",  // 影の茶
    "l": "#ecb06a",  // ハイライト（翼の刃先）
    "c": "#f5e8c8",  // むねのクリーム
    "y": "#f0a32a",  // くちばし・あし
    "w": "#ffffff"   // 白目
  },
  front: [
    "................................",
    "..oo........................oo..",
    ".obbo......................obbo.",
    ".obllbo..................obllbo.",
    "..obllbo.....oooooo.....obllbo..",
    "..oblllbo...obbbbbbo...oblllbo..",
    "...oblllbo.obbbbbbbbo.oblllbo...",
    "...obllbdo.obowbbwobo.odbllbo...",
    "....obllbdoobowbbwoboodbllbo....",
    ".....oblbdoobboyyobboodblbo.....",
    "......oblbdobbboyobbodblbo......",
    "..........obccccccbbdo..........",
    ".........obccccccccbddo.........",
    "........obbccccccccbbddo........",
    "........obbccdccdccbbddo........",
    "........obbccccccccbbddo........",
    "........obbccdccdccbbddo........",
    "........obbccccccccbbddo........",
    "........obbccdccdccbbddo........",
    "........obbccccccccbbddo........",
    "........obbccccccccbbddo........",
    ".........obbccccccbbddo.........",
    "..........obbbbbbbbddo..........",
    "...........oobbbbbboo...........",
    "............oyoobooyo...........",
    "............oyoobooyo...........",
    "............oyoobooyo...........",
    "............oyoobooyo...........",
    "...........oyyyo.oyyyo..........",
    "..........oyyoyo.oyoyyo.........",
    "................................",
    "................................"
  ],
  back: [
    "................................",
    "..oo........................oo..",
    ".obbo......................obbo.",
    ".obllbo..................obllbo.",
    "..obllbo.....oooooo.....obllbo..",
    "..oblllbo...obbbbbbo...oblllbo..",
    "...oblllbo.obbbbbbbbo.oblllbo...",
    "...obllbdo.obbbbbbddo.odbllbo...",
    "....obllbdoobbbbbbddoodbllbo....",
    ".....oblbdoobbbbbbddoodblbo.....",
    "......oblbdobbbbbbbbodblbo......",
    "..........obbbbbbbbddo..........",
    ".........obbbbbbbbbbddo.........",
    "........obbbbbdbbdbbbddo........",
    "........obbbbbdbbdbbbddo........",
    "........obbbbdbbbbdbbddo........",
    "........obbbbdbbbbdbbddo........",
    "........obbbdbbbbbbdbddo........",
    "........obbbdbbbbbbdbddo........",
    "........obbbbbbbbbbbbddo........",
    "........obbbbbbbbbbbbddo........",
    ".........obbbbbbbbbbddo.........",
    "..........obbbbbbbbddo..........",
    "...........oobbbbbboo...........",
    "............oyoobooyo...........",
    "............oyoobooyo...........",
    "............oyoobooyo...........",
    "............oyoobooyo...........",
    "...........oyyyo.oyyyo..........",
    "..........oyyoyo.oyoyyo.........",
    "................................",
    "................................"
  ]
});
