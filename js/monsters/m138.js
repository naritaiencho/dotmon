// No.138 マグマガメ — 甲羅が火口になった大ガメ。噴煙を上げる（ほのお/いわ）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 138,
  id: "magumagame",
  name: "マグマガメ",
  category: "かざんモンスター",
  desc: "こうらの かこうから くろい けむりを あげる。おこると ふんかして あたり いちめんに マグマを まきちらす。",
  stage: 2,
  types: ["fire", "rock"],
  stats: { hp: 75, atk: 70, def: 88, spd: 32 },
  catchRate: 110,
  evolvesTo: null,
  moves: [
    { name: "ふんかほう",     type: "fire", power: 70, acc: 85,  effect: "burn" },
    { name: "がんせきおとし", type: "rock", power: 60, acc: 90,  effect: "none" },
    { name: "ようがんよく",   type: "fire", power: 0,  acc: 100, effect: "heal" },
    { name: "じひびき",       type: "rock", power: 50, acc: 100, effect: "spd_down" }
  ],
  themeColor: "#f07028",
  palette: {
    "o": "#2e1410",  // アウトライン
    "f": "#f07028",  // 肌のオレンジ（テーマ色）
    "s": "#b84a1a",  // 肌の影
    "g": "#5a4a44",  // 冷えた溶岩の甲羅
    "d": "#3c2f2a",  // 甲羅の影
    "y": "#ffd84a",  // マグマのひかり
    "w": "#ffffff",  // 白目
    "t": "#a8a09a"   // 噴煙
  },
  front: [
    "................................",
    "................................",
    "................................",
    "................................",
    "...............tt...............",
    ".............ttttt..............",
    "............ttttt...............",
    ".............tttttt.............",
    "..............tttt..............",
    "............o......o............",
    "........oooooyyffyyooooooo......",
    ".......ogggggggggggggggdddo.....",
    "......oggyggggyyggggyggddddo....",
    "......ogyyggyygggyyggyggdddo....",
    "......oggyggggyggggggyggdddo....",
    "......ogggyggyggggygggggdddo....",
    "...ooooogggyggggygggggggdddo....",
    "..offfffogyggggyyggggggddddo....",
    ".ofwwfffoggygggggyggyggddddo....",
    ".ofwofffogggggyggggggggddddo....",
    ".offffffoggggggggygggggddddo....",
    ".offfsssogggggggggggdddddddo....",
    "..offsooggggggggggddddddddo.....",
    "...ooo..oooooooooooooooooo......",
    "........offso........offso......",
    "........offso........offso......",
    "........offso........offso......",
    "........offso........offso......",
    "........ooooo........ooooo......",
    "................................",
    "................................",
    "................................"
  ],
  back: [
    "................................",
    "................................",
    "................................",
    "................................",
    "...............tt...............",
    ".............ttttt..............",
    "............ttttt...............",
    ".............tttttt.............",
    "..............tttt..............",
    "............o......o............",
    "........oooooyyffyyooooooo......",
    ".......ogggggggggggggggdddo.....",
    "......oggyggggyyggggyggddddo....",
    "......ogyyggyygggyyggyggdddo....",
    "......oggyggggyggggggyggdddo....",
    "......ogggyggyggggygggggdddo....",
    "......oggggyggggygggggggdddo....",
    "......oggyggggyygggggyggdddo....",
    "......ogyggyygggggyggggddddo....",
    "......oggggggyggggggggyddddo....",
    "......oggygggggggygggggddddo....",
    "......ogggggggggggggdddddddo....",
    ".......oggggggggggdddddddddo....",
    "........oooooooooooooooooo......",
    "........offso.ofso...offso......",
    "........offso.ofso...offso......",
    "........offso..oo....offso......",
    "........offso........offso......",
    "........ooooo........ooooo......",
    "................................",
    "................................",
    "................................"
  ]
});
