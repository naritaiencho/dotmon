// No.052 ライジンチョウ — 雷神の大鳥。太鼓のような雷雲の輪を背負う（でんき・stage3）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 52,
  id: "raijinchou",
  name: "ライジンチョウ",
  category: "らいじんモンスター",
  desc: "せなかの くもの たいこを ならして かみなりを よぶ。ひとつ うてば そらが ゴロゴロと こたえる。",
  stage: 3,
  types: ["electric"],
  stats: { hp: 80, atk: 100, def: 65, spd: 105 },
  catchRate: 45,
  evolvesTo: null,
  moves: [
    { name: "らいじんのつづみ", type: "electric", power: 80, acc: 85,  effect: "paralyze" },
    { name: "プラズマばくふう", type: "electric", power: 90, acc: 80,  effect: "none" },
    { name: "いなずまのまい",   type: "electric", power: 0,  acc: 100, effect: "spd_up" },
    { name: "つばさおとし",     type: "normal",   power: 60, acc: 95,  effect: "none" }
  ],
  themeColor: "#f0c01e",
  palette: {
    "o": "#2a2008",  // アウトライン
    "y": "#f0c01e",  // メインの黄金
    "d": "#b8860e",  // 影
    "l": "#fbe87a",  // ハイライト
    "c": "#e8ecf4",  // 雷雲のたいこ
    "s": "#98a0b8",  // 雲の影
    "r": "#d04028",  // たいこの面
    "w": "#ffffff",  // 白目
    "b": "#e87820",  // くちばし・あし
    "z": "#fff79a"   // 稲妻
  },
  front: [
    "..............ooo...............",
    ".............occco..............",
    "......ooo....ocrco....ooo.......",
    ".....occco...occco...occco......",
    ".....ocrco....ooo....ocrco......",
    ".....occco.o........ooccco......",
    "......ooo.oyo......oyoooo.......",
    "..ooo.....oyyyyyyyyyyo.....ooo..",
    ".occco....olyyyyyyyydo....occco.",
    ".ocrco....olowyyyyowyo....ocrco.",
    ".occco....olowyyyyowyo....occco.",
    "..ooo.....oyyobbbboyyo.....ooo..",
    "..........oyyyobboyyyo..........",
    "........ooyyyyyyyyyyyyoo........",
    ".oo...oyyyyyyyyyyyyyyyyyyo...oo.",
    "olyyyyyyylyyyyyyyyyyyylyyyyyyydo",
    "ozyyyyyyyyyyyyllyyyyyyyyyyyyyyzo",
    ".oyyyyyodyyyyyyyyyyyyyydoyyyyyo.",
    "..oyyyo.oyyyyyyyyyyyyyyo.oyyyo..",
    "...oyo..oyyyyyyyyyyyyyyo..oyo...",
    "....o...olyyyyyyyyyyyydo...o....",
    "...z....oyyyyyyyyyyyyddo....z...",
    "..zz....oyydyyyyyyydyddo....zz..",
    "........oyydyyyyyyydyddo........",
    ".........oyyyyyyyyyyddo.........",
    ".........oyyoyyyyoyydo..........",
    "..........oyooyyooyo............",
    "..........oyyo..oyyo............",
    ".........obbbo..obbbo...........",
    "........obbbbo..obbbbo..........",
    "........oooooo..oooooo..........",
    "................................"
  ],
  back: [
    "..............ooo...............",
    ".............occco..............",
    "......ooo....ocrco....ooo.......",
    ".....occco...occco...occco......",
    ".....ocrco....ooo....ocrco......",
    ".....occco.o........ooccco......",
    "......ooo.oyo......oyoooo.......",
    "..ooo.....oyyyyyyyyyyo.....ooo..",
    ".occco....olyyyyyyyydo....occco.",
    ".ocrco....olyyyyyyyydo....ocrco.",
    ".occco....olyyyyyyyydo....occco.",
    "..ooo.....oyyyyyyyyddo.....ooo..",
    "..........oyyyyyyyyddo..........",
    "........ooyyyyyyyyyyyyoo........",
    ".oo...oyyyyyyyyyyyyyyyyyyo...oo.",
    "olyyyyyyylyyyyyyyyyyyylyyyyyyydo",
    "ozyyyyyyyyyyyyooyyyyyyyyyyyyyyzo",
    ".oyyyyyodyyyyyoddoyyyyydoyyyyyo.",
    "..oyyyo.oyyyyyoddoyyyyyo.oyyyo..",
    "...oyo..oyyyyyoddoyyyyyo..oyo...",
    "....o...olyyyyoddoyyyydo...o....",
    "...z....oyyyyyoddoyyyddo....z...",
    "..zz....oyydyyoddoydyddo....zz..",
    "........oyydyyooooydyddo........",
    ".........oyyyyyyyyyyddo.........",
    ".........oyyoyyyyoyydo..........",
    "..........oyooyyooyo............",
    "..........oyyo..oyyo............",
    ".........obbbo..obbbo...........",
    "........obbbbo..obbbbo..........",
    "........oooooo..oooooo..........",
    "................................"
  ]
});
