// No.131 ツチノコン — 幻のツチノコ。ずんぐり体型でジャンプ移動（ノーマル）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 131,
  id: "tsuchinokon",
  name: "ツチノコン",
  category: "まぼろしモンスター",
  desc: "まぼろしと いわれる ずんぐり ヘビ。とぶように はねて やまを こえると いう うわさが ある。",
  stage: 2,
  types: ["normal"],
  stats: { hp: 88, atk: 74, def: 66, spd: 47 },
  catchRate: 110,
  evolvesTo: null,
  moves: [
    { name: "ずしんプレス", type: "normal", power: 65, acc: 95,  effect: "none" },
    { name: "ばねジャンプ", type: "normal", power: 0,  acc: 100, effect: "spd_up" },
    { name: "まぼろしぎり", type: "ghost",  power: 60, acc: 90,  effect: "none" },
    { name: "ほしなげ",     type: "normal", power: 50, acc: 100, effect: "none" }
  ],
  themeColor: "#45b860",
  palette: {
    "o": "#1c3220",  // アウトライン（暗緑）
    "g": "#45b860",  // メインの緑
    "d": "#2c8a44",  // 影の緑
    "l": "#a0e896",  // ハイライト
    "c": "#f6f3d4",  // おなかのクリーム
    "y": "#ffd94f",  // ほしの黄色
    "w": "#ffffff",  // 白目・ほしの中心
    "k": "#13241a"   // くちの中の暗色
  },
  front: [
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "..........................o.....",
    ".........................oyo....",
    ".......................oyywyyo..",
    ".........................oyo....",
    ".........................ogo....",
    "........ooooooooooooooo..ogo....",
    "......oolllgggggggggggoo.ogo....",
    ".....ollggggggggggggggddoogo....",
    "....olgggggggggggggggggddddo....",
    "...olgwwwgwwwggggggggggdddddo...",
    "...oggwowgwowggggggggggdddddo...",
    "...oggwwwgwwwggggggggggdddddo...",
    "...ogggggggggggggggggggdddddo...",
    "...ogokkkkkkkogggggggggdddddo...",
    "...olggggggggggggggggggdddddo...",
    "...oggcccccccccccccccccccdddo...",
    "...oggcccccccccccccccccccdddo...",
    "...oggcccccccccccccccccccdddo...",
    "...odggccccccccccccccccggdddo...",
    "....odggcccccccccccccgggdddo....",
    ".....odggggggggggggggggdddo.....",
    "......oooooooooooooooooooo......",
    "................................",
    "................................"
  ],
  back: [
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    "................................",
    ".....o..........................",
    "....oyo.........................",
    "..oyywyyo.......................",
    "....oyo.........................",
    "....ogo.........................",
    "....ogo..ooooooooooooooo........",
    "....ogo.oolllgggggggggggoo......",
    "....ogoollggggggggggggggddo.....",
    "....olgggggggggggggggggddddo....",
    "...olggggdggggggdggggggdddddo...",
    "...ogggdddggggdddggggdddddddo...",
    "...ogggggdggggggdggggggdddddo...",
    "...ogggggggggggggggggggdddddo...",
    "...ogggdddggggdddggggdddggddo...",
    "...olggggggggggggggggggdddddo...",
    "...ogggggggggggggggggggggdddo...",
    "...ogggggdgggggggdgggggggdddo...",
    "...ogggggggggggggggggggggdddo...",
    "...odggggggggggggggggggggdddo...",
    "....odgggggggggggggggggddddo....",
    ".....odggggggggggggggggdddo.....",
    "......oooooooooooooooooooo......",
    "................................",
    "................................"
  ]
});
