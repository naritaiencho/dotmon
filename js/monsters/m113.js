// No.113 ユメクライ — 悪夢を食べ尽くす大バク。鼻が長く星模様（ゴースト）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 113,
  id: "yumekurai",
  name: "ユメクライ",
  category: "ゆめくいモンスター",
  desc: "わるい ゆめを たべつくす おおきな バク。せなかの ほしもようは たべた ゆめの かずだけ ふえる。",
  stage: 2,
  types: ["ghost"],
  stats: { hp: 98, atk: 72, def: 60, spd: 40 },
  catchRate: 110,
  evolvesTo: null,
  moves: [
    { name: "あくむぐい",     type: "ghost",  power: 75, acc: 90,  effect: "none" },
    { name: "ねがえりプレス", type: "normal", power: 65, acc: 95,  effect: "none" },
    { name: "こもりうた",     type: "normal", power: 0,  acc: 100, effect: "spd_down" },
    { name: "ゆめうつつ",     type: "ghost",  power: 0,  acc: 100, effect: "heal" }
  ],
  themeColor: "#a04fae",
  palette: {
    "o": "#241229",  // アウトライン（暗紫）
    "m": "#a04fae",  // 体のふかい紫（テーマ色）
    "d": "#6e3380",  // 影
    "l": "#d18fd6",  // ハイライト
    "c": "#efd9ee",  // せなかのあわい毛
    "y": "#ffe27a",  // ほしもよう
    "w": "#ffffff"   // 目
  },
  front: [
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "........oo....oo................",
    ".......ommooooddo...............",
    "......olmmmmmmmmdo..............",
    "......omoommmoomdo..............",
    "......omwommmwomdo..............",
    "......ommmmmmmmmdo..............",
    ".....ommmmmmmmmmdo..............",
    "....ommmmmmmmmmmdooooooooo......",
    "....omommmmmmmmmmmccccccccdo....",
    "....omommmmmmmmmmmcccyccccdo....",
    "....omommmmmmmmmmmccccccycdo....",
    "....omommmmmmmmmmmccccccccdo....",
    "....omommmmmmmmmmmcyccccccdo....",
    "....omommmmmmmmmmmmcccccccdo....",
    "....omommmmmmmmmmmmmccccdddo....",
    "....omommmmmmmmmmmmmmmmmmmdo....",
    "...ommommmmmmmmmmmmmmmmmddo.....",
    "...oooommmmmmmmmmmmmmmmdddo.....",
    "........ommmmmmmmmmmmdddo.......",
    ".........ooooooooooooooo........",
    ".........omo.omo..odo.odo.......",
    ".........omo.omo..odo.odo.......",
    ".........omo.omo..odo.odo.......",
    ".........omo.omo..odo.odo.......",
    ".........omo.omo..odo.odo.......",
    ".........ooo.ooo..ooo.ooo.......",
    "................................"
  ],
  back: [
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "...........oo......oo...........",
    "..........ommooooooddo..........",
    ".........olmmmmmmmmmmdo.........",
    ".........olmmmmmmmmmmdo.........",
    ".........ommmmmmmmmmmdo.........",
    ".........ommmmmmmmmmmdo.........",
    "......oommmmmmmmmmmmmmddoo......",
    ".....olmmccccccccccccccccdo.....",
    ".....olmccccycccccccccccmdo.....",
    ".....olmcccccccccyccccccmdo.....",
    ".....olmccccccccccccccccmdo.....",
    ".....olmccycccccccccccycmdo.....",
    ".....olmmccccccccccccccmmdo.....",
    ".....olmmmccccccccccccmmmdo.....",
    ".....ommmmmccccccccccmmmddo.....",
    ".....ommmmmmmmmmmmmmmmmmddo.....",
    ".....ommmmmmmmmodmmmmmmmddo.....",
    "......ommmmmmmmmmmmmmmdddo......",
    ".......ommmmmmmmmmmmmdddo.......",
    "........oooooooooooooooo........",
    "........omo.omo..odo.odo........",
    "........omo.omo..odo.odo........",
    "........omo.omo..odo.odo........",
    "........omo.omo..odo.odo........",
    "........omo.omo..odo.odo........",
    "........ooo.ooo..ooo.ooo........",
    "................................"
  ]
});
