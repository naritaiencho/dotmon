// No.100 タマシイガリ — 魂を狩る死神。大鎌とボロボロのマント（ゴースト）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 100,
  id: "tamashiigari",
  name: "タマシイガリ",
  category: "しにがみモンスター",
  desc: "まよえる たましいを おおきな カマで かりとる。ボロボロの マントは よみの くにの においが する。",
  stage: 3,
  types: ["ghost"],
  stats: { hp: 70, atk: 115, def: 55, spd: 105 },
  catchRate: 45,
  evolvesTo: null,
  moves: [
    { name: "こくうのカマ",   type: "ghost",  power: 80, acc: 90,  effect: "none" },
    { name: "ソウルハント",   type: "ghost",  power: 65, acc: 100, effect: "none" },
    { name: "つじかぜぎり",   type: "normal", power: 60, acc: 95,  effect: "none" },
    { name: "ボロボロマント", type: "ghost",  power: 0,  acc: 100, effect: "def_up" }
  ],
  themeColor: "#9438ec",
  palette: {
    "o": "#1c0c30",  // アウトライン（くらやみ）
    "p": "#9438ec",  // マントの紫（テーマ色）
    "d": "#5c1ca0",  // マントの影
    "l": "#c08aff",  // ハイライト
    "k": "#2e1452",  // フードのなかの闇
    "y": "#ffd84a",  // ひかる目
    "b": "#cfd2e8",  // 大ガマの刃
    "s": "#8e93b8",  // 刃の影
    "w": "#ffffff"   // 刃のきらめき
  },
  front: [
    "................................",
    ".......oooooooooo...............",
    ".....obwbbbbbbbbbbbbo...........",
    ".....osbbbbbbbbbssoooooo........",
    ".....odooooooooo................",
    ".....odo........................",
    ".....odo......ooo...............",
    ".....odo.....opppo..............",
    ".....odo....oppppdo.............",
    ".....odo...opkkkkpdo............",
    ".....odo..opkykkykpdo...........",
    ".....odo..opkykkykpdo...........",
    ".....odo..opkkkkkkpdo...........",
    ".....odo..oppkkkkppdo...........",
    ".....odo.opppppppppddo..........",
    ".....odoopppppppppppppdo........",
    ".....odoooppppppppppddo.........",
    ".....odooppppppppppppddo........",
    ".....odoolpppppppppppddo........",
    ".....odoopppppppppppppddo.......",
    ".....odoopppppppppppppddo.......",
    ".....odooppppppppppppppddo......",
    ".....odooppppppppppppppddo......",
    ".....odoodpppppppppppppddo......",
    ".....odoodppdpppdpppdppddo......",
    ".....odooddo.oddo.oddo.odo......",
    ".....odo.oo...oo...oo...o.......",
    ".....odo........................",
    ".....odo........................",
    ".....ooo........................",
    "................................",
    "................................"
  ],
  back: [
    "................................",
    "...............oooooooooo.......",
    "...........obbbbbbbbbbbbwbo.....",
    "........oooooossbbbbbbbbbso.....",
    "................ooooooooodo.....",
    "........................odo.....",
    "...............ooo......odo.....",
    "..............opppo.....odo.....",
    ".............odppppo....odo.....",
    "............opppppddo...odo.....",
    "...........opppppppddo..odo.....",
    "...........opppppppddo..odo.....",
    "...........opppppppddo..odo.....",
    "...........opppppppddo..odo.....",
    "..........opppppppppddo.odo.....",
    ".........odppppppppppppoodo.....",
    ".........oddppppppppppooodo.....",
    "........oddppppppppppppoodo.....",
    "........oddppppppppppploodo.....",
    ".......oddpppppppppppppoodo.....",
    ".......oddpppppppppppppoodo.....",
    "......oddppppppppppppppoodo.....",
    "......oddppppppppppppppoodo.....",
    "......oddpppppppppppppdoodo.....",
    "......oddppdpppdpppdppdoodo.....",
    "......odo.oddo.oddo.oddoodo.....",
    ".......o...oo...oo...oo.odo.....",
    "........................odo.....",
    "........................odo.....",
    "........................ooo.....",
    "................................",
    "................................"
  ]
});
