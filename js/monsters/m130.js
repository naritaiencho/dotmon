// No.130 ヘビポ — つぶらな目の子ヘビ。しっぽの先が星型（ノーマル）
window.DEX = window.DEX || [];
window.DEX.push({
  no: 130,
  id: "hebipo",
  name: "ヘビポ",
  category: "こヘビモンスター",
  desc: "つぶらな ひとみの こヘビ。しっぽの さきの ほしを ふって なかまに あいずを おくる。",
  stage: 1,
  types: ["normal"],
  stats: { hp: 48, atk: 50, def: 38, spd: 64 },
  catchRate: 220,
  evolvesTo: { id: "tsuchinokon", level: 16 },
  moves: [
    { name: "かみかみ",     type: "normal", power: 35, acc: 100, effect: "none" },
    { name: "ほしのしっぽ", type: "normal", power: 50, acc: 95,  effect: "none" },
    { name: "とぐろまき",   type: "normal", power: 0,  acc: 100, effect: "def_up" },
    { name: "くさのしずく", type: "grass",  power: 45, acc: 100, effect: "none" }
  ],
  themeColor: "#4ec96a",
  palette: {
    "o": "#1c3220",  // アウトライン（暗緑）
    "g": "#4ec96a",  // メインの緑
    "d": "#2f9a4d",  // 影の緑
    "l": "#a8efa0",  // ハイライト
    "c": "#f6f3d4",  // おなかのクリーム
    "y": "#ffd94f",  // ほしの黄色
    "w": "#ffffff",  // 白目・ほしの中心
    "p": "#f4a4ae"   // ほっぺ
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
    "............ooooo...............",
    "..........oolllggoo.............",
    ".........olllgggggdo.....o......",
    ".........olwwwgwwwdo....oyo.....",
    ".........ogwowgwowdo..oyywyyo...",
    ".........ogwwwgwwwdo....oyo.....",
    ".........opgggggggpo.....o......",
    ".........ogggooogddo....ogo.....",
    ".........oggggggggdo....ogo.....",
    "..........ooooooooo.....odo.....",
    "......oooogggggggggoooooogo.....",
    ".....olggggggggggggggdddo.......",
    ".....oggggcccccccggggdddo.......",
    ".....ogggcccccccccgggdddo.......",
    ".....ogggcccccccccgggdddo.......",
    ".....ogggcccccccccgggdddo.......",
    ".....oggggcccccccggggdddo.......",
    ".....olggggggggggggggdddo.......",
    ".....odgggggggggggggddddo.......",
    "......oggggggggggggdddoo........",
    "......odgggggggggggdddo.........",
    ".......ooooooooooooooo..........",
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
    "............ooooo...............",
    "..........oolllggoo.............",
    ".....o...olllgggggdo............",
    "....oyo..olgggggggdo............",
    "..oyywyyooggggggggdo............",
    "....oyo..oggggggggdo............",
    ".....o...oggggggggdo............",
    "....ogo..oggggggggdo............",
    "....ogo..oggggggggdo............",
    "....odo...ooooooooo.............",
    "....ogoooogggggggggooooo........",
    ".....olggggggggggggggdddo.......",
    ".....ogggggdgggggdgggdddo.......",
    ".....oggggdddgggdddgggddo.......",
    ".....ogggggdgggggdggggddo.......",
    ".....olggggggggggggggdddo.......",
    ".....ogggggdgggggdgggdddo.......",
    ".....oggggdddgggdddggdddo.......",
    ".....odgggggggggggggddddo.......",
    "......oggggggggggggdddoo........",
    "......odgggggggggggdddo.........",
    ".......ooooooooooooooo..........",
    "................................",
    "................................"
  ]
});
