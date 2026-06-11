// No.049 マンボラ — のんびりマンボウ。でかくて平たい、ゆるい顔（みず）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 49,
  id: "manbora",
  name: "マンボラ",
  category: "のんびりモンスター",
  desc: "ひるまは うみに ぷかりと よこたわって ひなたぼっこを する。なにが あっても あわてない。",
  stage: 0,
  types: ["water"],
  stats: { hp: 118, atk: 48, def: 64, spd: 40 },
  catchRate: 130,
  evolvesTo: null,
  moves: [
    { name: "のんびりウェーブ", type: "water",  power: 50, acc: 100, effect: "none" },
    { name: "ひるねかいふく",   type: "normal", power: 0,  acc: 100, effect: "heal" },
    { name: "マンボプレス",     type: "normal", power: 65, acc: 90,  effect: "none" },
    { name: "しおざぶーん",     type: "water",  power: 60, acc: 95,  effect: "none" }
  ],
  themeColor: "#4a90d8",
  palette: {
    "o": "#14304a",  // アウトライン（暗青）
    "b": "#4a90d8",  // メインの青（テーマ色）
    "d": "#2f63a8",  // 影
    "l": "#94c8f0",  // ハイライト
    "c": "#e6f2fc",  // おなかの白
    "p": "#f4a9b0",  // ほっぺ
    "w": "#ffffff"   // 白目
  },
  front: [
    "................................",
    "................................",
    "...............oo...............",
    "..............obbo..............",
    "..............obbo..............",
    "..............obbo..............",
    ".............obbbdo.............",
    ".............obbbdo.............",
    "..........ooobbbdooo............",
    "........oolllbbbbbbboo..........",
    ".......olbbbbbbbbbbbbdo.........",
    "......olbbbbbbbbbbbbbbdo........",
    ".....olbbbbbbbbbbbbbbddobo......",
    ".....olbbbbbbbbbbbbbbddoobo.....",
    ".....obbowwbbbbbbbbbbddobo......",
    ".....obbowwbbbbbbbbbbddoobo.....",
    ".....obpbbbbbbbbbbbbbddobo......",
    ".....oboobbbbbbbbbbbbddoobo.....",
    ".....obbbbbbbbbbbbbbbddobo......",
    ".....obbbbbbbbbbbbbbbddoobo.....",
    ".....obcccccccccccccbddobo......",
    ".....obcccccccccccccbddoobo.....",
    ".....obcccccccccccccbddobo......",
    ".....obcccccccccccccbddoobo.....",
    ".....obcccccccccccccbddobo......",
    ".....obcccccccccccccbddoobo.....",
    "......obccccccccccccbddo........",
    ".......ooooooooooooooo..........",
    ".............obbo...............",
    ".............obbo...............",
    "..............oo................",
    "................................"
  ],
  back: [
    "................................",
    "................................",
    "...............oo...............",
    "..............obbo..............",
    "..............obbo..............",
    "..............obbo..............",
    ".............obbbdo.............",
    ".............obbbdo.............",
    "..........ooobbbdooo............",
    "........oolllbbbbbbboo..........",
    ".......olbbbbbbbbbbbbdo.........",
    "......olbbbbbbbbbbbbbbdo........",
    ".....olbbbbbbbbbbbbbbddobo......",
    ".....olbbbbbbbbbbbbbbddoobo.....",
    ".....obbbbbbbbbbbbbbbddobo......",
    ".....obbbbbbbbbbbbbbbddoobo.....",
    ".....obbbbbbbbbbbbbbbddobo......",
    ".....obbbbbbbbbbbbbbbddoobo.....",
    ".....obbbbbbbbbbbbbbbddobo......",
    ".....obbbbbbbbbbbbbbbddoobo.....",
    ".....obbbbbbbddbbbbbbbdobo......",
    ".....obbbbbbbddbbbbbbbdoobo.....",
    ".....obbbbbbbddbbbbbbbdobo......",
    ".....obbbbbbbddbbbbbbbdoobo.....",
    ".....obbbbbbbddbbbbbbbdobo......",
    ".....obbbbbbbddbbbbbbbdoobo.....",
    "......obbbbbbddbbbbbbddo........",
    ".......ooooooooooooooo..........",
    ".............obbo...............",
    ".............obbo...............",
    "..............oo................",
    "................................"
  ]
});
