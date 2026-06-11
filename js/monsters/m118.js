// No.118 テンリュウオー — 天空の竜王。雲をまとい、角が王冠（ドラゴン・stage3）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 118,
  id: "tenryuuoo",
  name: "テンリュウオー",
  category: "りゅうおうモンスター",
  desc: "てんくうの くもの うえに すむ りゅうの おう。つのは おうかんの かたちを しており かみなりぐもを したがえる。",
  stage: 3,
  types: ["dragon"],
  stats: { hp: 92, atk: 102, def: 78, spd: 93 },
  catchRate: 40,
  evolvesTo: null,
  moves: [
    { name: "テンクウハ",   type: "dragon",   power: 85, acc: 85,  effect: "none" },
    { name: "らいうんのキバ", type: "electric", power: 60, acc: 95,  effect: "paralyze" },
    { name: "くもをまとう",  type: "normal",   power: 0,  acc: 100, effect: "def_up" },
    { name: "おうのいちげき", type: "normal",   power: 70, acc: 90,  effect: "none" }
  ],
  themeColor: "#3d5fe0",
  palette: {
    "o": "#181838",  // アウトライン（暗紺）
    "b": "#3d5fe0",  // メインの青
    "d": "#2a41b0",  // 影の青
    "l": "#8ea6ff",  // ハイライト
    "c": "#f3e9c6",  // むねのクリーム
    "y": "#ffd866",  // 王冠の角
    "w": "#ffffff"   // 白目・雲
  },
  front: [
    "................................",
    "............o..o..o.............",
    "...........oyooyooyo............",
    "...........oyyoyyoyyo...........",
    "..........ooyyyyyyyyoo..........",
    "..........obbbbbbbbbbdo.........",
    "o.........obbbbbbbbbbdo.......o.",
    "oo.......obwwbbbbbbwwbdo.....oo.",
    "obo......obowbbbbbbowbdo....obo.",
    "obbo.....obbbbbbbbbbbbdo...obbo.",
    "obbbo....obbbboobbbbbdo...obbbo.",
    "obbbbo....obbbbbbbbbdo...obbbbo.",
    "obbbbbo...oobbbbbbboo...obbbbbo.",
    "obbdbbbo.oobccccccbdoo.obbbdbbo.",
    "obbdbbboobbbccccccbbbdoobbbdbbo.",
    ".obdbbboobbccccccccbbdoobbbdbo..",
    ".obdbbo.obbbccccccccbbdo.obbdbo.",
    "..obbo..obbbccccccccbbdo..obbo..",
    "...odo..obbbbccccccbbbdo...odo..",
    "........obbbbccccccbbbdo........",
    "........obbbbbccccbbbbdo........",
    "........obbbbbbbbbbbbbdo........",
    ".......obbbbbbbbbbbbbbbdo.......",
    "....oo.obbbbbbddbbbbbbbdo.oo....",
    "...owwoobbbbbbbbbbbbbbdoowwo....",
    "..owwwwoobbbbbbbbbbbboowwwwo....",
    ".owwwwwwoobbbbbbbbbboowwwwwwo...",
    "owwwwwwwoobbbbobbbbboowwwwwwwo..",
    "owwwwwwo.obbbdo.obbbdo.owwwwwwo.",
    ".owwwwo..obbbdo.obbbdo..owwwwo..",
    "..oooo...oooooo.oooooo...oooo...",
    "................................"
  ],
  back: [
    "................................",
    "............o..o..o.............",
    "...........oyooyooyo............",
    "...........oyyoyyoyyo...........",
    "..........ooyyyyyyyyoo..........",
    "..........obbbbbbbbbbdo.........",
    "o.........obbbbbbbbbbdo.......o.",
    "oo.......obbbbbbbbbbbbdo.....oo.",
    "obo......obllbbbbbbbbbdo....obo.",
    "obbo.....obbbbbbbbbbbbdo...obbo.",
    "obbbo....obbbbbbbbbbbdo...obbbo.",
    "obbbbo....obbbbbbbbbdo...obbbbo.",
    "obbbbbo...oobbbbbbboo...obbbbbo.",
    "obbdbbbo.oobbbbbbbbdoo.obbbdbbo.",
    "obbdbbboobbbbbbbbbbbbdoobbbdbbo.",
    ".obdbbboobbbbbbbbbbbbdoobbbdbo..",
    ".obdbbo.obbbbbbbbbbbbbdo.obbdbo.",
    "..obbo..obbbbbddbbbbbbdo..obbo..",
    "...odo..obbbbbddbbbbbbdo...odo..",
    "........obbbbbbddbbbbbdo........",
    "........obbbbbbddbbbbbdo........",
    "........obbbbbbddbbbbbdo........",
    ".......obbbbbbbddbbbbbbdo.......",
    "....oo.obbbbbbddbbbbbbbdo.oo....",
    "...owwoobbbbbbbbbbbbbbdoowwo....",
    "..owwwwoobbbbbbbbbbbboowwwwo....",
    ".owwwwwwoobbbbbbbbbboowwwwwwo...",
    "owwwwwwwoobbbbobbbbboowwwwwwwo..",
    "owwwwwwo.obbddo.obbddo.owwwwwwo.",
    ".owwwwo..obbddo.obbddo..owwwwo..",
    "..oooo...oooooo.oooooo...oooo...",
    "................................"
  ]
});
