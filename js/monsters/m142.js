// No.142 ニジドリ — 尾羽が虹色の鳥。幸運を運ぶといわれる（ノーマル）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 142,
  id: "nijidori",
  name: "ニジドリ",
  category: "にじいろモンスター",
  desc: "おばねが にじいろに ひかる めずらしい とり。みかけた ひとには しあわせが おとずれると いわれている。",
  stage: 0,
  types: ["normal"],
  stats: { hp: 65, atk: 60, def: 50, spd: 95 },
  catchRate: 70,
  evolvesTo: null,
  moves: [
    { name: "にじのはばたき", type: "normal", power: 60, acc: 95,  effect: "none" },
    { name: "なないろビーム", type: "normal", power: 55, acc: 100, effect: "none" },
    { name: "しあわせソング", type: "normal", power: 0,  acc: 100, effect: "heal" },
    { name: "かぜおこし",     type: "normal", power: 45, acc: 100, effect: "spd_down" }
  ],
  themeColor: "#f0c04a",
  palette: {
    "o": "#2a2030",  // アウトライン
    "w": "#ffffff",  // からだの白
    "c": "#d8d0c0",  // からだの影
    "y": "#f0c04a",  // くちばし・むね・きいろの羽
    "r": "#e85048",  // あかい尾羽
    "u": "#f0a838",  // だいだいの尾羽
    "g": "#58b848",  // みどりの尾羽
    "b": "#4878e0",  // あおい尾羽
    "v": "#9858c8"   // むらさき（羽の付け根かざり）
  },
  front: [
    "................................",
    "................................",
    "................................",
    "...............oo...............",
    "..............owyo..............",
    "..........oo..oyyo..oo..........",
    ".........owuo.oyyo.owgo.........",
    ".........ouuo.oyyo.oggo.........",
    "......oo.ouuo.oyyo.oggo.oo......",
    ".....owroouuo.oyyo.oggoowbo.....",
    ".....orroouuo.oyyo.oggoobbo.....",
    ".....orroouuo.oyyo.oggoobbo.....",
    ".....orroouuo.oyyo.oggoobbo.....",
    ".....orroouuo.oyyo.oggoobbo.....",
    ".....orroouuooooooooggoobbo.....",
    ".....orro.owwwwwwwwwwo.obbo.....",
    ".....orroowwoowwwwoowwoobbo.....",
    ".........owwowwwwwowwwo.........",
    ".........owwwwwyywwwwco.........",
    ".........owwwwoyyowwwco.........",
    ".........owwwyyyyyywcco.........",
    "........owwwyyyyyyywwcco........",
    "........ocwwyyyyyyywwcco........",
    "........ocwwwyyyyyywccco........",
    ".........ocwwwyyyywccco.........",
    ".........occwwwwwwwccco.........",
    "..........oooooooooooo..........",
    ".............o....o.............",
    "............ooo..ooo............",
    "................................",
    "................................",
    "................................"
  ],
  back: [
    "................................",
    "................................",
    "................................",
    "...............oo...............",
    "..............owyo..............",
    "..........oo..oyyo..oo..........",
    ".........owuo.oyyo.owgo.........",
    ".........ouuo.oyyo.oggo.........",
    "......oo.ouuo.oyyo.oggo.oo......",
    ".....owroouuo.oyyo.oggoowbo.....",
    ".....orroouuo.oyyo.oggoobbo.....",
    ".....orroouuo.oyyo.oggoobbo.....",
    ".....orroouuo.oyyo.oggoobbo.....",
    ".....orroouuo.oyyo.oggoobbo.....",
    ".....orroouuooooooooggoobbo.....",
    ".....orro.owwwwwwwwwwo.obbo.....",
    ".....orroowwwwwvvwwwwwoobbo.....",
    ".........owwwwwvvwwwwwo.........",
    ".........owwwwwvvwwwwco.........",
    ".........owwwwwwwwwwcco.........",
    ".........owwwwwwwwwwcco.........",
    "........owwwwwwwwwwwwcco........",
    "........owwwwwwwwwwwwcco........",
    "........owwwwwwwwwwwccco........",
    ".........owwwwwwwwwccco.........",
    ".........occwwwwwwwccco.........",
    "..........oooooooooooo..........",
    ".............o....o.............",
    "............ooo..ooo............",
    "................................",
    "................................",
    "................................"
  ]
});
