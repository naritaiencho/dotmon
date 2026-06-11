// No.022 ゴウエンガ — 業火をまとう地獄の番犬（ほのお・stage3）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 22,
  id: "gouenga",
  name: "ゴウエンガ",
  category: "ばんけんモンスター",
  desc: "じごくの もんを まもると いわれる でんせつの ばんけん。いかると ぜんしんの ほのおが あおく もえあがる。",
  stage: 3,
  types: ["fire"],
  stats: { hp: 80, atk: 110, def: 68, spd: 90 },
  catchRate: 40,
  evolvesTo: null,
  moves: [
    { name: "れんごくキバ",   type: "fire",   power: 75, acc: 90,  effect: "burn" },
    { name: "ガブリバイト",   type: "normal", power: 60, acc: 100, effect: "none" },
    { name: "じごくボイス",   type: "ghost",  power: 0,  acc: 100, effect: "atk_down" },
    { name: "ヒートブラスト", type: "fire",   power: 90, acc: 80,  effect: "none" }
  ],
  themeColor: "#d63418",
  palette: {
    "o": "#2e0c06",  // アウトライン（焦げ茶）
    "r": "#d63418",  // メインの赤（テーマ色）
    "s": "#8e1c0c",  // 影の赤
    "c": "#f5e6c8",  // むね・ツメの骨色
    "f": "#ff7a1e",  // 業火オレンジ
    "y": "#ffd23c",  // 炎の芯・目の金
    "w": "#ffffff"   // キバ
  },
  front: [
    "................................",
    "...........o....o....o..........",
    "..........oyo..oyo..oyo.........",
    "..........oyfo.oyfo.oyfo........",
    ".........oyffooyffooyffo........",
    ".........offfffffffffffo........",
    "........ooooooooooooooooo.......",
    "........orrrrrrrrrrrrrrro.......",
    "...o....orrrrrrrrrrrrrrro....o..",
    "..oyo...orrooorrrrrooorro...oyo.",
    "..oyfo..orroyoorrrooyorro..oyfo.",
    ".oyffo..orrooorrrrrooorro.oyffo.",
    "..offo..osrrrrrrrrrrrrrso..offo.",
    "...oo...oroooooooooooooro.......",
    "........orowosssssssoworo.......",
    "........orrooooooooooorro.......",
    ".......oorrrrrrrrrrrrrrroo......",
    "......orrrrrccccccccrrrrro......",
    "......orrrrrccccccccrrrrro......",
    "......orrrrrccccccccrrrrro......",
    "......osrrrrccccccccrrrrso......",
    "......osrrrrsccccccsrrrrso......",
    "......orrrrrooccccoorrrrro......",
    "......orrrro........orrrro......",
    "......orrrro...of...orrrro......",
    "......orrrro..oyfo..orrrro......",
    "......orrrro..oyfo..orrrro......",
    "......orrrro..offo..orrrro......",
    "......osrrro...oo...osrrro......",
    "......ocrrso........osrrco......",
    "......oooooo........oooooo......",
    "................................"
  ],
  back: [
    "................................",
    "...........o....o....o..........",
    "..........oyo..oyo..oyo.........",
    "..........oyfo.oyfo.oyfo........",
    ".........oyffooyffooyffo........",
    ".........offfffffffffffo........",
    "........ooooooooooooooooo.......",
    "........orrrrrrrrrrrrrrro.......",
    "...o....orrrrrrrrrrrrrrro....o..",
    "..oyo...orrrrrrrrrrrrrrro...oyo.",
    "..oyfo..orrrrrrrrrrrrssro..oyfo.",
    ".oyffo..orrrrrrrrrrrrssro.oyffo.",
    "..offo..orrrrrrrrrrrrssro..offo.",
    ".......oorrrrrrrrrrrrrrroo......",
    "......orrrrrroffforrrrrrro......",
    "......orrrrrofyyfforrrrrro......",
    "......orrrrrofyyfforrrrrro......",
    "......orrrrrroffforrrrrrro......",
    "......orrrrrrroforrrrrrrro......",
    "......orrrrrrrrrrrrrrrrrro......",
    "......osrrrrrrrrrrrrrrrrso......",
    "......osrrrrrrrrrrrrrrrrso......",
    "......orrrrroorrrroorrrrro......",
    "......orrrro........orrrro......",
    "......orrrro...of...orrrro......",
    "......orrrro..oyfo..orrrro......",
    "......orrrro..oyfo..orrrro......",
    "......orrrro..offo..orrrro......",
    "......osrrro...oo...osrrro......",
    "......osrrso........osrrso......",
    "......oooooo........oooooo......",
    "................................"
  ]
});
