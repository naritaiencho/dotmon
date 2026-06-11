// No.132 キリンライ — 雷をまとう霊獣キリン。体に雷紋（でんき・ドラゴン）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 132,
  id: "kirinrai",
  name: "キリンライ",
  category: "せいじゅうモンスター",
  desc: "かみなりぐもと ともに あらわれる せいじゅう。ひづめの あとから でんきが わきだすと いう。",
  stage: 0,
  types: ["electric", "dragon"],
  stats: { hp: 70, atk: 75, def: 60, spd: 95 },
  catchRate: 70,
  evolvesTo: null,
  moves: [
    { name: "いなずまかける", type: "electric", power: 70, acc: 95,  effect: "paralyze" },
    { name: "きんりゅうは",   type: "dragon",   power: 65, acc: 95,  effect: "none" },
    { name: "ほうでんステップ", type: "electric", power: 0, acc: 100, effect: "spd_up" },
    { name: "ひかりづの",     type: "normal",   power: 60, acc: 100, effect: "none" }
  ],
  themeColor: "#dcc832",
  palette: {
    "o": "#2a2118",  // アウトライン（暗茶）
    "y": "#dcc832",  // メインの金
    "s": "#a8881e",  // 影の金
    "l": "#f8ee9a",  // ハイライト
    "b": "#58c8f0",  // かみなりの青
    "c": "#f0e0b0",  // おなかのクリーム
    "w": "#ffffff"   // 白目・ひかり
  },
  front: [
    "................................",
    "........o...o...................",
    ".......oco.oco..................",
    "......ooooooooo.................",
    ".....olyyyyyyso.................",
    ".....oywwywwyso.................",
    ".....oyowyowyso.................",
    "....oyyyyyyyyso.................",
    "....osyyyyyyyso.................",
    ".....oooooyyyybo................",
    ".........oyyyybbo...............",
    ".........oyyyysbbo..............",
    "..........oyyyysbbo.............",
    "..........oyyyyysbbo.......owbo.",
    "..........oyyyyyssbo.......obo..",
    "..........oyyyyyssbooooooo.obo..",
    ".........olyyyyyybyyyyyyssobo...",
    "........oyyybyyyyyybyyyyysso....",
    "........oyybbyyyybbyyyyyysso....",
    "........oyyybyyyyybyyyyyssso....",
    "........oyccccccccccccyyssso....",
    "........oyccccccccccccysssso....",
    "........oyycccccccccccyyssso....",
    "........oooooooooooooooooooo....",
    ".........oyo.oyo....oso.oso.....",
    ".........oyo.oyo....oso.oso.....",
    ".........oyo.oyo....oso.oso.....",
    ".........oyo.oyo....oso.oso.....",
    ".........obo.obo....obo.obo.....",
    ".........ooo.ooo....ooo.ooo.....",
    "................................",
    "................................"
  ],
  back: [
    "................................",
    "........o...o...................",
    ".......oco.oco..................",
    "......ooooooooo.................",
    ".....olyyybyyso.................",
    ".....oyyyybyyso.................",
    ".....oyyyybyyso.................",
    ".....oyyyybyyso.................",
    ".....oooobooooo.................",
    "..........oyybyo................",
    "..........oyybyo................",
    "..........oyybsyo...............",
    "..........oyyybsyo..............",
    "..........oyyybsyo........owbo..",
    "..........oyyyybsyo.......obo...",
    "..........oyyyybsoooooooo.obo...",
    ".........olyyyyyybyyyyyyssobo...",
    "........oyyybyyyyyybyyyyysso....",
    "........oyybbyyyybbyyyyyysso....",
    "........oyyybyyyyybyyyyyssso....",
    "........oyyyyyyyyyyyyyyyysso....",
    "........oyybyyyybyyyyyyyssso....",
    "........oyyyyyyyyyyyyyyyssso....",
    "........oooooooooooooooooooo....",
    ".........oyo.oyo....oso.oso.....",
    ".........oyo.oyo....oso.oso.....",
    ".........oyo.oyo....oso.oso.....",
    ".........oyo.oyo....oso.oso.....",
    ".........obo.obo....obo.obo.....",
    ".........ooo.ooo....ooo.ooo.....",
    "................................",
    "................................"
  ]
});
