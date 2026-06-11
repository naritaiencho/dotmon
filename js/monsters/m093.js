// No.093 ヨルフクロー — 夜のフクロウ賢者。月の模様の胸羽（ノーマル・ゴースト）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 93,
  id: "yorufukuroo",
  name: "ヨルフクロー",
  category: "よふくろうモンスター",
  desc: "つきのよるに もりの おくで しずかに ほんを よむように ほしを かぞえる。むねの もようは みかづき。",
  stage: 2,
  types: ["normal", "ghost"],
  stats: { hp: 70, atk: 55, def: 72, spd: 58 },
  catchRate: 110,
  evolvesTo: null,
  moves: [
    { name: "よるのつばさ", type: "ghost",  power: 60, acc: 95,  effect: "none" },
    { name: "ムーンビーム", type: "ghost",  power: 65, acc: 90,  effect: "none" },
    { name: "めいそう",     type: "normal", power: 0,  acc: 100, effect: "def_up" },
    { name: "つきよのうた", type: "normal", power: 0,  acc: 100, effect: "heal" }
  ],
  themeColor: "#8a55d6",
  palette: {
    "o": "#1c1230",  // アウトライン（暗紫）
    "b": "#8a55d6",  // メインの紫（テーマ色）
    "d": "#5c3a96",  // 影の紫・むねのよぞら
    "l": "#b48ae8",  // ハイライト
    "m": "#f5d76a",  // みかづきの金
    "y": "#e8b23c",  // くちばし・あし
    "w": "#ffffff"   // 白目
  },
  front: [
    "................................",
    "................................",
    "................................",
    "................................",
    "........oo..........oo..........",
    ".......obbo........obbo.........",
    ".......obbboooooooobbbo.........",
    "......obbbbbbbbbbbbbbbbo........",
    "......oboooobbbbbboooodo........",
    "......obwwwwbbbbbbwwwwdo........",
    "......obwoowbbyybbwoowdo........",
    "......obwwwwboyyobwwwwdo........",
    "......obbbbbboyobbbbbddo........",
    "......obbbbbbbbbbbbbbddo........",
    ".......obbbbbbbbbbbbddo.........",
    ".......olbboddddddobbdo.........",
    ".......olbboddmmddobbdo.........",
    ".......olbbodmmdddobbdo.........",
    ".......olbbodmmdddobbdo.........",
    ".......olbbodmmdddobbdo.........",
    ".......olbboddmmddobbdo.........",
    ".......olbboddddddobbdo.........",
    ".......olbbbbbbbbbbbddo.........",
    "........obbbbbbbbbbddo..........",
    "........oobbbbbbbbbboo..........",
    "..........oyo....oyo............",
    "..........oyo....oyo............",
    ".........oyyyo..oyyyo...........",
    "........oyyoyo..oyoyyo..........",
    "................................",
    "................................",
    "................................"
  ],
  back: [
    "................................",
    "................................",
    "................................",
    "................................",
    "........oo..........oo..........",
    ".......obbo........obbo.........",
    ".......obbboooooooobbbo.........",
    "......obbbbbbbbbbbbbbbbo........",
    "......obbbbbbbbbbbbbbddo........",
    "......olbbbbbbbbbbbbbddo........",
    "......olbbbbbbbbbbbbbddo........",
    "......olbbbbbbbbbbbbbddo........",
    "......obbbbbbbbbbbbbbddo........",
    "......obbbbbbbbbbbbbbddo........",
    ".......obbbbbbbbbbbbddo.........",
    ".......olbdbbbbbbbbdbdo.........",
    ".......olbdbbbbbbbbdbdo.........",
    ".......olbdbbbbbbbbdbdo.........",
    ".......olbdbbbbbbbbdbdo.........",
    ".......olbdbbbbbbbbdbdo.........",
    ".......olbdbbbbbbbbdbdo.........",
    ".......olbdbbbbbbbbdbdo.........",
    ".......olbbbbbbbbbbbddo.........",
    "........obbbbddbbbbddo..........",
    "........oobbbbbbbbbboo..........",
    "..........oyo....oyo............",
    "..........oyo....oyo............",
    ".........oyyyo..oyyyo...........",
    "........oyyoyo..oyoyyo..........",
    "................................",
    "................................",
    "................................"
  ]
});
