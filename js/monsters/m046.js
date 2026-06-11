// No.046 シンカイコウ — 深海の大アンコウ。大きな口と鋭い歯、提灯が妖しい（みず）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 46,
  id: "shinkaikou",
  name: "シンカイコウ",
  category: "しんかいモンスター",
  desc: "ふかい うみのそこでは ひかる ちょうちんだけが みえる。おおきな くちは なんでも まるのみに する。",
  stage: 2,
  types: ["water"],
  stats: { hp: 72, atk: 96, def: 58, spd: 44 },
  catchRate: 95,
  evolvesTo: null,
  moves: [
    { name: "しんかいガブリ", type: "water",  power: 70, acc: 90,  effect: "none" },
    { name: "くらやみしぶき", type: "water",  power: 50, acc: 100, effect: "none" },
    { name: "まるのみ",       type: "normal", power: 75, acc: 80,  effect: "none" },
    { name: "やみよのライト", type: "normal", power: 0,  acc: 100, effect: "atk_down" }
  ],
  themeColor: "#4a50d0",
  palette: {
    "o": "#0e1238",  // アウトライン（暗紺）
    "b": "#4a50d0",  // メインの深海青（テーマ色）
    "d": "#31368f",  // 影
    "l": "#8a92f0",  // ハイライト
    "y": "#ffe24a",  // ちょうちんの光
    "c": "#d6dcff",  // あご・はら
    "w": "#ffffff"   // するどい歯・白目
  },
  front: [
    "................................",
    "................................",
    "...............oyyo.............",
    "..............oywwyo............",
    "..............oyyyyo............",
    "...............oyyo.............",
    "..............o.................",
    ".............o..................",
    ".............o..................",
    "............oo..................",
    "............o...................",
    "..........ooooooooooo...........",
    "........oolllbbbbbbbboo.........",
    "......oolbbbbbbbbbbbbbboo.......",
    ".....olbbbbbbbbbbbbbbbbddo......",
    "....olbbbbbbbbbbbbbbbbbbddo.....",
    "...obbbbowbbbbbbbbbbbwobbbddo...",
    "...obbbbowbbbbbbbbbbbwobbbddo...",
    "...obbbbbbbbbbbbbbbbbbbbbbddo...",
    "...obboooooooooooooooooobbddo...",
    "...obbwoowoowoowoowoowoobbddo...",
    "...obboooooooooooooooooobbddo...",
    "...obboowoowoowoowoowoowbbddo...",
    "...obboooooooooooooooooobbddo...",
    "...obccccccccccccccccccccbddo...",
    "...obccccccccccccccccccccbddo...",
    "....obccccccccccccccccccbddo....",
    ".....obccccccccccccccccbddo.....",
    "......obbccccccccccccbbddo......",
    "....obbbboooooooooooobbbbddo....",
    "....obbdo............obbddo.....",
    "....ooooo............oooooo....."
  ],
  back: [
    "................................",
    "................................",
    "...............oyyo.............",
    "..............oywwyo............",
    "..............oyyyyo............",
    "...............oyyo.............",
    "..............o.................",
    ".............o..................",
    ".............o..................",
    "............oo..................",
    "............o...................",
    "..........ooooooooooo...........",
    "........oolllbbbbbbbboo.........",
    "......oolbbbbbbbbbbbbbboo.......",
    ".....olbbbbbbbbbbbbbbbbddo......",
    "....olbbbbbbbbbbbbbbbbbbddo.....",
    "...obbbbbbbbbbddbbbbbbbbbbddo...",
    "...obbbbbbbbbbddbbbbbbbbbbddo...",
    "...obbbbbbbbbbddbbbbbbbbbbddo...",
    "...obbbbbbbbbbddbbbbbbbbbbddo...",
    "...obbbbbbbbbbddbbbbbbbbbbddo...",
    "...obbbbbbbbbbddbbbbbbbbbbddo...",
    "...obbbbbbbbbbddbbbbbbbbbbddo...",
    "...obbbbbbbbbbddbbbbbbbbbbddo...",
    "...obbbbbbbbbbddbbbbbbbbbbddo...",
    "...obbbbbbbbbbddbbbbbbbbbbddo...",
    "....obbbbbbbbbddbbbbbbbbbddo....",
    ".....obbbbbbbbddbbbbbbbbddo.....",
    "......obbbbbbbddbbbbbbbddo......",
    "....obbbboooooooooooobbbbddo....",
    "....obbdo............obbddo.....",
    "....ooooo............oooooo....."
  ]
});
