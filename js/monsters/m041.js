// No.041 ナミクジラ — 波模様の青いクジラ。立派な尾びれ（みず）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 41,
  id: "namikujira",
  name: "ナミクジラ",
  category: "おおなみモンスター",
  desc: "からだの なみもようは うみの きぶんで かわるという。おおきな おびれの ひとふりで おおなみを おこす。",
  stage: 2,
  types: ["water"],
  stats: { hp: 90, atk: 62, def: 70, spd: 38 },
  catchRate: 110,
  evolvesTo: { id: "shiofukioo", level: 34 },
  moves: [
    { name: "おおなみおこし", type: "water",  power: 65, acc: 90,  effect: "none" },
    { name: "おびれスイング", type: "normal", power: 55, acc: 100, effect: "none" },
    { name: "うみのいぶき",   type: "water",  power: 0,  acc: 100, effect: "heal" },
    { name: "ずしんプレス",   type: "normal", power: 45, acc: 100, effect: "def_down" }
  ],
  themeColor: "#4a7ee8",
  palette: {
    "o": "#14254a",  // アウトライン（暗紺）
    "b": "#4a7ee8",  // メインの青（テーマ色）
    "d": "#2f55b5",  // 影の青
    "l": "#9cc2ff",  // ハイライト
    "c": "#e8f2ff",  // おなかの白
    "a": "#7fd8ff",  // 潮・波模様
    "p": "#f4a9b0",  // ほっぺ
    "w": "#ffffff"   // 白目・潮
  },
  front: [
    "................................",
    "................................",
    "................................",
    "..........a...w...a.............",
    "...........a..w..a..............",
    "............awwwa...............",
    ".............www................",
    "..............w.................",
    "...........oooooooo.............",
    ".........oolllbbbbboo...........",
    "........olbbbbbbbbbbddo.........",
    ".......olbbbbbbbbbbbbddo........",
    "......olbbbbbbbbbbbbbbddo.......",
    ".....olbbbbbbbbbbbbbbbbddo......",
    "....olbbbbbbbbbbbbbbbbbbddo.....",
    "....obbowwbbbbbbbbbbbbbbddo.....",
    "....obbowwbbbbbbbbbbbbbbddo.....",
    "....obpbbbbbbbbbbbbbbbbbddo.....",
    "....oboooooobbbbbbbbbbbbddo.....",
    "....obaabbbaabbbaabbbaabddo.....",
    "....oabbaabbbaabbbaabbbaddo.oo..",
    "....obbbbbbbbbbbbbbbbbbbddoobbo.",
    "....obcccccccccccccccccbddoobbbo",
    "....obcccccccccccccccccbddoobbbo",
    "....obcccccccccccccccccbddoobbo.",
    "....obcccccccccccccccccbddo.oo..",
    "....obcccccccccccccccccbddo.....",
    "....obcccccccccccccccccbddo.....",
    ".....obcccccccccccccccbddo......",
    "......obccccccccccccbddo........",
    ".......oooooooooooooo...........",
    "................................"
  ],
  back: [
    "................................",
    "................................",
    "................................",
    "..........a...w...a.............",
    "...........a..w..a..............",
    "............awwwa...............",
    ".............www................",
    "..............w.................",
    "...........oooooooo.............",
    ".........oolllbbbbboo...........",
    "........olbbbbbbbbbbddo.........",
    ".......olbbbbbbbbbbbbddo........",
    "......olbbbbbbbbbbbbbbddo.......",
    ".....olbbbbbbbbbbbbbbbbddo......",
    "....olbbbbbbbbbbbbbbbbbbddo.....",
    "....obbbbbbbbbbbbbbbbbbbddo.....",
    "....obbbbbbbbbbbbbbbbbbbddo.....",
    "....obbbbbbbbbbbbbbbbbbbddo.....",
    "....obbbbbbbbbbbbbbbbbbbddo.....",
    "....obaabbbaabbbaabbbaabddo.....",
    "....oabbaabbbaabbbaabbbaddo.oo..",
    "....obbbbbbbbbbbbbbbbbbbddoobbo.",
    "....obbbbbbbbbddbbbbbbbbddoobbbo",
    "....obbbbbbbbbddbbbbbbbbddoobbbo",
    "....obbbbbbbbbddbbbbbbbbddoobbo.",
    "....obbbbbbbbbddbbbbbbbbddo.oo..",
    "....obbbbbbbbbddbbbbbbbbddo.....",
    "....obbbbbbbbbddbbbbbbbbddo.....",
    ".....obbbbbbbbddbbbbbbbddo......",
    "......obbbbbbddbbbbbbddo........",
    ".......oooooooooooooo...........",
    "................................"
  ]
});
