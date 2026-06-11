// No.117 ソラリュウガ — 大空を舞う若竜。立派な翼（ドラゴン・stage2）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 117,
  id: "soraryuuga",
  name: "ソラリュウガ",
  category: "わかりゅうモンスター",
  desc: "りっぱな つばさで おおぞらを じゆうに まう。かぜの ながれを よむ ちからは どんな とりにも まけない。",
  stage: 2,
  types: ["dragon"],
  stats: { hp: 66, atk: 74, def: 54, spd: 86 },
  catchRate: 120,
  evolvesTo: { id: "tenryuuoo", level: 36 },
  moves: [
    { name: "ドラゴクロー", type: "dragon", power: 60, acc: 95,  effect: "none" },
    { name: "つばさうち",   type: "normal", power: 45, acc: 100, effect: "none" },
    { name: "そらをまう",   type: "normal", power: 0,  acc: 100, effect: "spd_up" },
    { name: "そらのいぶき", type: "dragon", power: 70, acc: 90,  effect: "none" }
  ],
  themeColor: "#4a6ce8",
  palette: {
    "o": "#181838",  // アウトライン（暗紺）
    "b": "#4a6ce8",  // メインの青
    "d": "#3148b8",  // 影の青
    "l": "#91aaff",  // ハイライト
    "c": "#f3e9c6",  // むねのクリーム
    "y": "#ffd866",  // 角
    "w": "#ffffff"   // 白目
  },
  front: [
    "................................",
    "................................",
    "................................",
    "................................",
    "..........oo........oo..........",
    "..........oyo......oyo..........",
    "...........oyoooooooyo..........",
    "..........obllbbbbbbbdo.........",
    ".o.......obwwwbbbwwwbdo......o..",
    ".oo......obwowbbbwowbdo.....oo..",
    ".obo.....obbbbboobbbbdo....obo..",
    ".obbo.....obbbbbbbbbdo....obbo..",
    ".obbbo....oobbbbbbboo....obbbo..",
    ".obbbbo..oobccccccbdoo..obbbbo..",
    ".obbbbboobbbccccccbbbdoobbbbbo..",
    ".obbdbbobbbccccccccbbdoobbdbbo..",
    "..obdbboobbbccccccccbbdoobbdbo..",
    "...obbo.obbbccccccccbbdo.obbo...",
    "....odo..obbbccccccbbbdo..odo...",
    "..........obbbccccccbbdo........",
    "..........obbbbccccbbbdo........",
    "..........obbbbbbbbbbdo.........",
    "...........obbbbbbbbdo....oo....",
    "...........obbbbbbbbdo...obbo...",
    "..........obbbbbbbbbbdo..obbo...",
    "..........obbbbddbbbbdo..obdo...",
    "..........obbbodobbbdoooobdo....",
    "..........obbdo.obbdo...oddo....",
    "..........obbdo.obbdo....oo.....",
    ".........obbbdo.obbbdo..........",
    ".........oooooo.oooooo..........",
    "................................"
  ],
  back: [
    "................................",
    "................................",
    "................................",
    "................................",
    "..........oo........oo..........",
    "..........oyo......oyo..........",
    "...........oyoooooooyo..........",
    "..........obllbbbbbbbdo.........",
    ".o.......oblbbbbbbbbbdo......o..",
    ".oo......obbbbbbbbbbbdo.....oo..",
    ".obo.....obbbbbbbbbbddo....obo..",
    ".obbo.....obbbbbbbbddo....obbo..",
    ".obbbo....oobbbbbbboo....obbbo..",
    ".obbbbo..oobbbbbbbbdoo..obbbbo..",
    ".obbbbboobbbbbbbbbbbbdoobbbbbo..",
    ".obbdbbobbbbbbbbbbbbbdoobbdbbo..",
    "..obdbboobbbbbbbbbbbbbdoobbdbo..",
    "...obbo.obbbbbbbbbbbbbdo.obbo...",
    "....odo..obbbbbbbbbbbbdo..odo...",
    "..........obbbbbbbbbbbdo........",
    "..........obbbbbbbbbbbdo........",
    "..........obbbbbbbbbbdo.........",
    "....oo.....obbbbbbbbdo..........",
    "...obbo....obbbbbbbbdo..........",
    "...obbo..obbbbbbbbbbdo..........",
    "...obdo..obbbbddbbbbdo..........",
    "....obdoooobbbodobbbdo..........",
    "..........obbdo.obbdo...........",
    "..........obbdo.obbdo...........",
    ".........obbbdo.obbbdo..........",
    ".........oooooo.oooooo..........",
    "................................"
  ]
});
