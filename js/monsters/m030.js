// No.030 サメポ — ちっちゃいサメの子。まんまる目（みず）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 30,
  id: "samepo",
  name: "サメポ",
  category: "こザメモンスター",
  desc: "うまれたての こザメ。せびれを ぴこぴこ ふって およぐ。まんまるの めで なんでも じっと みつめる。",
  stage: 1,
  types: ["water"],
  stats: { hp: 44, atk: 56, def: 40, spd: 62 },
  catchRate: 220,
  evolvesTo: { id: "zabuzame", level: 17 },
  moves: [
    { name: "あわパンチ",     type: "water",  power: 40, acc: 100, effect: "none" },
    { name: "かみかみ",       type: "normal", power: 35, acc: 100, effect: "none" },
    { name: "ぴこぴこおよぎ", type: "normal", power: 0,  acc: 100, effect: "spd_up" },
    { name: "ザブンダイブ",   type: "water",  power: 55, acc: 95,  effect: "none" }
  ],
  themeColor: "#58aae8",
  palette: {
    "o": "#16284a",  // アウトライン（暗紺）
    "b": "#58aae8",  // メインの青（テーマ色）
    "d": "#3a7ab8",  // 影の青
    "l": "#a8d8f8",  // ハイライト
    "c": "#eaf6ff",  // おなかの白
    "w": "#ffffff",  // 白目・歯
    "p": "#f8a0a8"   // ほっぺ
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
    "...............oo...............",
    "..............olbo..............",
    "..............olbbo.............",
    ".............olbbdo.............",
    ".............obbddo.............",
    "............oobbdoo.............",
    "..........oooobbdooooo..........",
    ".........ollbbbbbbbbbddo........",
    ".......oolbbbbbbbbbbbbdoo.......",
    "......olbbbbbbbbbbbbbbddo.......",
    "......olbbwwwbbbbwwwbdddo.......",
    "......obbbwoobbbbwoobbddo.......",
    "......obbbwoobbbbwoobbddo.......",
    "......obppbbbbbbbbbbppddo.......",
    "......obbbbbboooooobbbddo.......",
    "....ooobbbbcccwcccccbbddooo.....",
    "...obboobbbcccccccccbbddoddo....",
    "...obboobbbcccccccccbbddoddo....",
    "....ooobbbbcccccccccbbddooo.....",
    ".......obbbcccccccccbddo........",
    "........obbccccccccbddo.obo.....",
    ".........obbbbbbbdddoobbddo.....",
    "..........ooooooooooo.ooooo.....",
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
    "...............oo...............",
    "..............olbo..............",
    "..............olbbo.............",
    ".............olbbdo.............",
    ".............obbddo.............",
    "............oobbdoo.............",
    "..........oooobbdooooo..........",
    ".........ollbbbbbbbbbddo........",
    ".......oolbbbbbbbbbbbbdoo.......",
    "......ollbbbbbbbbbbbbbddo.......",
    "......olbbbbbbbbbbbbbdddo.......",
    "......olbbbbbbbbbbbbbbddo.......",
    "......obbbbbbbbbbbbbbbddo.......",
    "......obbbbbbbdbbbbbbbddo.......",
    "......obbbbbbddbbbbbbbddo.......",
    "....ooobbbbbbddbbbbbbbddooo.....",
    "...obboobbbbbddbbbbbbddoddo.....",
    "...obboobbbbbddbbbbbbddoddo.....",
    "....ooobbbbbbddbbbbbbddooo......",
    ".......obbbbbddbbbbbddo.........",
    "........obbbbddbbbbddo..obo.....",
    ".........obbbbbbbdddoobbddo.....",
    "..........ooooooooooo.ooooo.....",
    "................................"
  ]
});
