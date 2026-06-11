// No.051 ゴロドリ — 雷雲をまとう鳥。翼から稲妻（でんき・stage2）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 51,
  id: "gorodori",
  name: "ゴロドリ",
  category: "らいうんモンスター",
  desc: "くびと あしもとに ちいさな らいうんを まとう。つばさを はばたくたびに いなずまが ちる。",
  stage: 2,
  types: ["electric"],
  stats: { hp: 60, atk: 70, def: 50, spd: 85 },
  catchRate: 110,
  evolvesTo: { id: "raijinchou", level: 34 },
  moves: [
    { name: "らいげきウィング", type: "electric", power: 55, acc: 95,  effect: "none" },
    { name: "かぜおこし",       type: "normal",   power: 40, acc: 100, effect: "none" },
    { name: "ゴロゴロボイス",   type: "electric", power: 0,  acc: 100, effect: "paralyze" },
    { name: "きゅうこうか",     type: "normal",   power: 60, acc: 90,  effect: "none" }
  ],
  themeColor: "#f0c41e",
  palette: {
    "o": "#2a2008",  // アウトライン
    "y": "#f0c41e",  // メインの黄金
    "d": "#b8880e",  // 影
    "l": "#fbe87a",  // ハイライト
    "c": "#dde2ee",  // 雷雲
    "s": "#8e96ae",  // 雲の影
    "w": "#ffffff",  // 白目
    "b": "#e87820",  // くちばし・あし
    "z": "#fff79a"   // 稲妻
  },
  front: [
    "................................",
    "................................",
    "................................",
    "............o..o..o.............",
    "...........oyooyyooyo...........",
    "..........oyyyyyyyyyyo..........",
    ".........oyyyyyyyyyyyyo.........",
    ".........olyowyyyyowyyo.........",
    ".........olyowyyyyowyyo.........",
    ".........oyyyobbboyyydo.........",
    ".........oyyyyobboyyddo.........",
    ".......occcccccccccccccco.......",
    "......occcccccccccccccccso......",
    "......oscccccccccccccccsso......",
    ".....oo..oyyyyyyyyyyyyo..oo.....",
    "...ooyo..oyyyyyyyyyyyyo..oyoo...",
    "..oyzyo..oyyyyyyyyyyyyo..oyzyo..",
    "..ozyzo..oyyyyyyyyyyyyo..ozyzo..",
    "...ozo...olyyyyyyyyyydo...ozo...",
    "....o....oyyyyyyyyyyddo....o....",
    ".....occcccccccccccccccco.......",
    ".....occccccccccccccccsso.......",
    "......osccccccccccccccso........",
    ".......ossccccccccsssso.........",
    "........ossssssssssso...........",
    "..........oyo...oyo.............",
    "..........oyo...oyo.............",
    ".........obbo...obbo............",
    "........obbbo...obbbo...........",
    "........ooooo...ooooo...........",
    "................................",
    "................................"
  ],
  back: [
    "................................",
    "................................",
    "................................",
    "............o..o..o.............",
    "...........oyooyyooyo...........",
    "..........oyyyyyyyyyyo..........",
    ".........oyyyyyyyyyyyyo.........",
    ".........olyyyyyyyyyydo.........",
    ".........olyyyyyyyyyydo.........",
    ".........oyyyyyyyyyyddo.........",
    ".........oyyyyyyyyyyddo.........",
    ".......occcccccccccccccco.......",
    "......occcccccccccccccccso......",
    "......oscccccccccccccccsso......",
    ".....oo..oyyyyyyyyyyyyo..oo.....",
    "...ooyo..oyyyyoddoyyyyo..oyoo...",
    "..oyzyo..oyyyyoddoyyyyo..oyzyo..",
    "..ozyzo..oyyyyoddoyyyyo..ozyzo..",
    "...ozo...olyyyoddoyyydo...ozo...",
    "....o....oyyyyyooyyyddo....o....",
    ".....occcccccccccccccccco.......",
    ".....occccccccccccccccsso.......",
    "......osccccccccccccccso........",
    ".......ossccccccccsssso.........",
    "........ossssssssssso...........",
    "..........oyo...oyo.............",
    "..........oyo...oyo.............",
    ".........obbo...obbo............",
    "........obbbo...obbbo...........",
    "........ooooo...ooooo...........",
    "................................",
    "................................"
  ]
});
